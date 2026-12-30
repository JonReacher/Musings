import {effectCost,effectLoad} from './effect-cost.js'
import {EffectGroups,groupControls} from './effect-groups.js'
import {triggerFields,editTrigger} from './effect-triggers.js'
import {$,btn,esc,toast} from '../../ridgeline/src/ui.js'
import {hit,configureEffects,editorFields} from '../../ridgeline/src/editor-state.js'
import {actors,singles,dist,pos,round,clamp} from '../../ridgeline/src/world.js'
import {effects,effectById} from '../../ridgeline/src/studio-effects.js'
import {cueModes,defaultCue,MAX_CUES} from '../../ridgeline/src/studio-cues.js'
import {pickEffect} from './effect-guides.js'
import {effectFields} from './effect-library.js'

const option=(value,label,active)=>`<option value="${value}" ${active===value?'selected':''}>${esc(label)}</option>`
const button=(label,key,icon='',style='',attr='')=>btn(label,'ed-layer-'+key,icon,'slim '+style,attr)
const field=(cue,key,label,min,max,step=1)=>`<label>${label}<input data-fx-field="${key}" type="number" min="${min}" max="${max}" step="${step}" value="${cue[key]}" required></label>`
const modes={point:'Point',area:'Area',direction:'Directional',path:'Path',global:'Global · listener',attached:'Attach to prop'}
const hint={point:'Click on the map to place a source.',area:'Drag from the centre to set the spread.',direction:'Drag from the source to aim.',path:'Drag a line between the first and last source.',global:'The effect follows the local player.',attached:'Click a building, vehicle or other prop.'}
// The mixer throttles simultaneous copies of one sound, and the
// illumination pool has only one slot. Use a single sampled position.
const single=c=>c.id==='environment.flare'||c.id.startsWith('audio.')
const usesHeight=c=>!['environment.power','audio.flyover','audio.tracks'].includes(c.id)
const copy=c=>({...editorFields('',c),...(c.to?{to:{...editorFields('',c.to)}}:{})})

function translate(q,dx,dz){
  for(const p of q.to?[q,q.to]:[q]){p.x=round(p.x+dx);p.z=round(p.z+dz)}
}

export class EffectPanel{
  constructor(editor,record){
    this.editor=editor
    this.selected=new Set()
    this.visible=true
    this.arm(record??effects[0])
    this.placing=!!record
    editor.choose('select')
    editor.fxPanel=this
    $('.ed-body').classList.add('ed-operating')
    $('.ed-palette').insertAdjacentHTML('beforeend',`<div class="ed-op-settings">
      <div class="row between"><h2>Effects</h2>${button('Library','library','layers')}</div>
      <label class="field">New effect<select id="fx-type">
        ${effects.map(e=>option(e.id,e.name,this.source.id)).join('')}</select></label>
      <label class="field">Placement<select id="fx-mode"></select></label>
      <div class="ed-io">${button('Place','place','plus','primary')}${button('Select','select','cross')}</div>
      <div id="fx-presets"></div>
      <small id="fx-hint"></small>
      <div class="row between"><span id="fx-total" class="cap"></span>${button('Hide pins','visible','eye')}</div>
      <div class="fx-list"></div>
    </div>`)
    $('.ed-inspector').insertAdjacentHTML('beforeend',`<div class="ed-op-review">
      <div id="ed-op-detail"></div>
      <div class="ed-op-footer">
        <div id="fx-message" role="status"></div>
        <div class="ed-io">${button('Done','done','check','primary')}${button('Playtest','test','play')}</div>
      </div></div>`)
    this.groups=new EffectGroups(this)
    $('#fx-type').onchange=e=>{this.arm({id:e.target.value});this.render()}
    $('#fx-mode').onchange=e=>{this.groups.pending=null;this.mode=e.target.value;this.placing=true;this.selected.clear();this.render()}
    $('#ed-op-detail').onchange=e=>this.edit(e.target)
    $('#ed-op-detail').onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input'))e.target.blur()}
    const list=$('.fx-list')
    list.onchange=e=>this.select(+e.target.dataset.index,true)
    const type=$('#fx-type')
    const drag=$('[data-do=ed-layer-place]')
    drag.draggable=true
    drag.ondragstart=e=>{
      if(this.mode==='global'){e.preventDefault();return}
      this.groups.pending=null
      e.dataTransfer.setData('application/x-ghost-effect',type.value)
      e.dataTransfer.effectAllowed='copy'
    }
    const workspace=$('.ed-workspace')
    workspace.ondragover=e=>{if(e.dataTransfer.types.includes('application/x-ghost-effect'))e.preventDefault()}
    workspace.ondrop=e=>{
      if(!e.dataTransfer.getData('application/x-ghost-effect'))return
      e.preventDefault()
      const p=editor.view?editor.view.pointer(e):editor.chart.fromEvent(e)
      if(p){this.placing=true;this.begin(p);if(editor.drag)this.finish()}
    }
    this.render()
    editor.inspect()
  }
  get stored(){return this.editor.map.studioEffects?.cues??[]}
  get cues(){return this.editor.drag?.layer??this.stored}
  get active(){return [...this.selected].map(i=>this.stored[i]).filter(Boolean)}
  arm(record){
    if(this.groups)this.groups.pending=null
    this.source={...defaultCue(record.id),...(record.fields?{}:record)}
    this.mode=cueModes(record.id).includes('direction')?'direction':'point'
    this.placing=true
    this.selected.clear()
  }
  render(keepFields=false){
    const {editor:ed,selected}=this
    $('[data-do=ed-undo]').disabled=!ed.state.past.length
    for(const i of selected)if(!this.stored[i])selected.delete(i)
    const c=this.active[0],many=selected.size>1
    $('#fx-type').value=this.source.id
    $('#fx-mode').innerHTML=cueModes(this.source.id).map(m=>option(m,modes[m],this.mode)).join('')
    const pending=this.groups.pending
    $('#fx-hint').textContent=pending?'Click the map to place '+pending.name+'.':
      this.placing?hint[this.mode]:'Drag a pin to move it. Use the boxes to select several.'
    $('#fx-total').textContent=this.stored.length+' / '+MAX_CUES+' sources'
    $('[data-do=ed-layer-place] span').textContent=this.mode==='global'?'Add global':this.placing?'Placing':'Place'
    $('[data-do=ed-layer-visible] span').textContent=this.visible?'Hide pins':'Show pins'
    const list=$('.fx-list')
    list.innerHTML=this.stored.map((q,i)=>`<div>
      <input type="checkbox" data-index="${i}" aria-label="Include effect ${i+1}" ${selected.has(i)?'checked':''}>
      <button data-do="ed-layer-pick" data-index="${i}" aria-pressed="${selected.has(i)}">${i+1} · ${esc(effectById(q.id).name)}<small>${q.group?esc(q.group)+' · ':''}${q.disabled?'Off · ':''}${modes[q.mode]}${q.mode==='global'?'':' · '+q.x+', '+q.z}</small></button></div>`).join('')
    const box=$('#ed-op-detail')
    if(!keepFields){
      const last=list.querySelector('button[aria-pressed=true]')
      if(last&&(last.offsetTop+last.offsetHeight>list.scrollTop+list.clientHeight||last.offsetTop<list.scrollTop))
        list.scrollTop=last.offsetTop
      box.innerHTML=c?`<h2>${many?selected.size+' selected':esc(effectById(c.id).name)}</h2>
        <div class="ed-io">${button('Duplicate','duplicate','copy')}${button('Delete','delete','bin','danger')}</div>
        <div class="ed-io">${button(c.disabled?'Enable':'Disable','toggle','eye')}${button('Frame','frame','target','',''+(c.mode==='global'?'disabled':''))}</div>
        ${many?'<small>Values show the first selection. Each change applies to all selected sources.</small>':''}
        ${groupControls(c)}<div class="fx-fields">${this.fields(c,many)}</div>`:
        pending?`<h2>${esc(pending.name)}</h2><p>Click the map to place ${pending.cues.length} editable sources. Choose Select to cancel.</p>`:
        `<h2>${esc(effectById(this.source.id).name)}</h2><p>${esc(effectById(this.source.id).description)}</p>
          <p>Choose a placement and press Place, or drag the Place button onto the map. Select a source to edit its timing and properties.</p>`
      box.scrollTop=0
    }
    const load=effectLoad(ed.map)
    $('#fx-message').innerHTML=(c&&!many?'<div class="sea">'+esc(effectCost(c).label)+'</div>':'')+
      esc(load.label)+(load.warnings.length?'<div class="orange">'+esc(load.warnings[0])+' See Performance.</div>':'')
    ed.draw()
  }
  fields(c,many){
    const edge=this.editor.chart.bound-1,coord=(key,label)=>field(c,key,label,-edge,edge,.01)
    let html=''
    if(!many&&c.mode!=='attached'&&c.mode!=='global')html+=coord('x','X (m)')+coord('z','Z (m)')
    if(!many&&c.mode==='path')html+=field({'to.x':c.to.x},'to.x','End X',-edge,edge,.01)+field({'to.z':c.to.z},'to.z','End Z',-edge,edge,.01)
    if(this.active.every(o=>o.mode==='area'))html+=field(c,'spread','Spread (m)',1,100,.1)
    if(this.active.every(o=>o.count!=null)){
      if(!this.active.some(single))html+=field(c,'count','Instances',1,12)
      else html+='<small>Concurrent copies of a sound or flare share a channel. Use staggered starts for several. One path instance plays at its midpoint.</small>'
    }
    if(this.active.every(usesHeight))html+=field(c,'height','Height (m)',0,60,.01)
    if(this.active.every(o=>o.id===c.id))html+=effectFields(c)
    html+=triggerFields(c,this.editor.map,this.active)
    html+='<h3>Timing</h3>'+field(c,'delay','Start (s)',0,3600,.1)+field(c,'interval',c.trigger?'Cooldown (s)':'Repeat (s)',0,3600,.1)+
      field(c,'until','Stop at (s)',0,3600,.1)+field(c,'jitter','Variation (%)',0,100)+field(c,'chance','Chance (%)',0,100)+
      `<label>Time of day<select data-fx-field="time">${['any','day','night'].map(t=>option(t,t,c.time)).join('')}</select></label>
      <small>Zero ${c.trigger?"cooldown allows one attempt":"repeat plays once"}. Use at least 0.5 s to repeat. Stop 0 has no deadline.</small>`
    return html
  }
  change(fn,keep=false){
    const ok=this.editor.change(draft=>{
      const cues=draft.studioEffects?.cues??[]
      fn(cues)
      configureEffects(draft,cues)
    })
    this.render(ok&&keep)
    return ok
  }
  edit(el){
    const key=el.dataset.fxField
    if(!key)return
    if(!el.checkValidity()){toast(el.validationMessage);this.render();return}
    this.change(cues=>{
      for(const i of this.selected){
        const o=cues[i],v=el.type==='number'?el.valueAsNumber:el.value
        if(key.startsWith('trigger.'))editTrigger(o,key,v)
        else if(key.startsWith('to.'))o.to[key.slice(3)]=v
        else o[key]=v
      }
    },key!=='trigger.kind')
  }
  select(i,add=false){
    this.groups.pending=null
    this.placing=false
    if(!add)this.selected.clear()
    if(this.selected.has(i))this.selected.delete(i)
    else this.selected.add(i)
    this.render()
  }
  begin(p){
    if(!p)return false
    const ed=this.editor
    if(this.groups.pending){this.groups.stamp(ed.snapPoint(p));return true}
    const layer=this.stored.map(copy)
    let index,end=false
    if(this.placing){
      const a=ed.snapPoint(p),c={...this.source,...a,mode:this.mode}
      if(c.mode==='area'){c.spread=8;c.count=single(c)?1:3}
      if(c.mode==='path'){c.to={x:a.x+(a.x>0?-10:10),z:a.z};c.count=single(c)?1:3}
      if(c.mode==='attached'){
        const i=hit(ed.map,p)?.index,o=ed.map.items[i]
        if(!o||actors.includes(o.k)||singles.includes(o.k)){toast('Choose a scenery object.');return true}
        Object.assign(c,{x:o.x,z:o.z,item:i})
      }
      index=layer.push(c)-1
      this.visible=true
    }else{
      const pin=pickEffect(this,p)
      if(!pin)return false
      index=pin.index;end=pin.end
      if(!this.selected.has(index))this.select(index)
      if(layer[index].mode==='attached')return true
    }
    ed.drag={type:'layer',from:p,layer,index,end,moved:false}
    ed.draw()
    return true
  }
  follow(p){
    const ed=this.editor,d=ed.drag,{index,layer,from,end}=d,c=layer[index]
    if(!d.moved&&dist(from,p)<.25)return
    d.moved=true
    const target=ed.snapPoint(p)
    if(this.placing){
      if(c.mode==='area')c.spread=clamp(Math.round(dist(c,target)),1,100)
      if(c.mode==='path')c.to=target
      if(c.mode==='direction'){
        c.direction=(360+Math.round(Math.atan2(target.x-c.x,c.z-target.z)*180/Math.PI))%360
        if(c.distance!=null)c.distance=clamp(Math.round(dist(c,target)),3,300)
      }
    }else if(end)c.to=target
    else{
      const origin=this.stored[index],q=ed.snapPoint(pos(origin.x+p.x-from.x,origin.z+p.z-from.z))
      for(const i of this.selected){
        if(['global','attached'].includes(layer[i].mode))continue
        layer[i]=copy(this.stored[i])
        translate(layer[i],q.x-origin.x,q.z-origin.z)
      }
    }
    ed.requestDraw()
  }
  finish(){
    const ed=this.editor,{layer,index,moved}=ed.drag
    ed.drag=null
    if(this.placing){
      this.placing=false
      this.selected=new Set([index])
      this.change(a=>a.push(layer[index]))
    }else if(moved)this.change(a=>{
      for(const i of this.selected){
        const {x,z,to}=layer[i]
        Object.assign(a[i],{x,z})
        if(to)Object.assign(a[i].to,to)
      }
    })
    else ed.draw()
  }
  history(redo){
    this.placing=false;this.groups.pending=null
    this.editor.doHistory(redo?'redo':'undo')
    this.render()
  }
  frame(){
    const o=this.active[0],ed=this.editor
    if(!o||o.mode==='global')return
    if(ed.view)ed.view.framePoint(o)
    else ed.locate(o,Math.min(ed.maxZoom,2))
    ed.draw()
  }
  action(id,b){
    const ed=this.editor
    if(ed.drag)return
    if(id.startsWith('ed-layer-group-'))return this.groups.action(id.slice(15))
    if(id!=='ed-layer-visible')this.groups.pending=null
    switch(id.slice(9)){
      case 'done':this.close();return
      case 'test':this.close();ed.action('ed-test');return
      case 'library':this.close();ed.action('ed-effects');return
      case 'frame':this.frame();return
      case 'pick':this.select(+b.dataset.index);return
      case 'select':this.placing=false;break
      case 'place':
        this.placing=true;this.selected.clear()
        if(this.mode==='global'){this.begin(pos(0,0));this.finish();return}
        break
      case 'visible':this.visible=!this.visible;break
      case 'toggle':{
        const disabled=!this.active[0].disabled
        return this.change(a=>{for(const i of this.selected)a[i].disabled=disabled})
      }
      case 'delete':return this.change(a=>{
        for(const i of [...this.selected].sort((a,b)=>b-a))a.splice(i,1)
        this.selected.clear()
      })
      case 'duplicate':{
        const indices=[...this.selected]
        return this.change(a=>{
          this.selected.clear()
          for(const i of indices){
            const c=copy(a[i])
            if(!['attached','global'].includes(c.mode))translate(c,c.x>0?-2:2,0)
            this.selected.add(a.push(c)-1)
          }
        })
      }
    }
    this.render()
  }
  close(){
    const ed=this.editor
    ed.fxPanel=null
    const workspace=$('.ed-workspace')
    workspace.ondrop=workspace.ondragover=null
    $('.ed-op-settings').remove();$('.ed-op-review').remove()
    $('.ed-body').classList.remove('ed-operating')
    ed.cursor=null;ed.hadPad=null
    ed.choose('select')
    ed.view?.update()
    ed.canvas.focus({preventScroll:true})
  }
}
