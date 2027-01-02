import {$,$$,btn,esc,read,toast,write} from '../../ridgeline/src/ui.js'
import {editorJSON} from '../../ridgeline/src/editor-state.js'
import {checkMission,clamp,dist,mapBound} from '../../ridgeline/src/world.js'
import {barrageKinds,incidentKinds} from '../../ridgeline/src/inferno/config.js'
import {battleMap,battlePreset,startBattle,supportRow} from './battle-draft.js'
import {battleFields} from './battle-controls.js'
import {startTerritory,factions,factionNames,mirrorForces,pins,sidePins,territoryWarnings} from './territory-draft.js'
import {pickBattle} from './battle-guides.js'

const sections={director:'Director',points:'Territory',bases:'Bases',vehicles:'Support',barrages:'Barrages',events:'Events'}
const zoneSections={zone:'Control zone',friendly:'Friendly',enemy:'Enemy',...sections,points:'Positions'}
const kinds={vehicles:['tank','apc','heli','mg'],barrages:barrageKinds,events:incidentKinds}
const limits={vehicles:12,barrages:8,events:24}
const button=(label,action,icon='',style='',attr='')=>btn(label,'ed-battle-'+action,icon,'slim '+style,attr)
const options=names=>names.map(n=>`<option>${esc(n)}</option>`).join('')
const pinText=({label,p})=>label+' · '+p.x+', '+p.z
const storage='battlePresets'
const nameOf=(section,index,q)=>{
  if(section==='zone')return 'Territorial Supremacy'
  if(factions.includes(section))return factionNames[factions.indexOf(section)]+' forces'
  if(section==='points')return q.name
  if(section==='bases')return index?'Hostile base':'Ranger base'
  if(section==='vehicles')return (q.f?'Hostile · ':'Ranger · ')+q.kind.toUpperCase()
  return q.kind
}

export class BattlePanel{
  constructor(editor){
    this.editor=editor
    this.battle=editor.map.battlefield?JSON.parse(editorJSON(editor.map.battlefield)):null
    this.past=[];this.future=[]
    this.section=this.battle?.territory?'zone':'director';this.index=0
    editor.choose('select')
    this.locked=$$('#screen .bar button:enabled')
    for(const b of this.locked)b.disabled=true
    editor.battlePanel=this
    $('.ed-body').classList.add('ed-operating')
    $('.ed-palette').insertAdjacentHTML('beforeend',`<div class="ed-op-settings bf-left">
      <h2>Battlefield</h2><div id="bf-tabs" class="fx-tabs"></div>
      <div id="bf-rows" class="fx-list"></div>
      <div id="bf-create"></div><div id="bf-warnings"></div>
      <details id="bf-saved"><summary>My battlefield presets</summary><div></div></details>
      <div id="bf-enable"></div>
    </div>`)
    $('.ed-inspector').insertAdjacentHTML('beforeend',`<div class="ed-op-review">
      <div id="ed-op-detail"></div>
      <div class="ed-op-footer">
        <small id="bf-status" role="status"></small>
        <div class="ed-io">${button('Cancel','cancel')}${button('Apply','apply','check','primary')}</div>
      </div>
    </div>`)
    $('#ed-op-detail').onchange=e=>this.edit(e.target)
    $('#ed-op-detail').onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input'))e.target.blur()}
    this.presets()
    this.render()
    editor.inspect()
  }
  presets(){
    const stored=read(storage,[])
    this.saved=JSON.stringify(stored)
    this.list=Array.isArray(stored)?stored.filter(p=>typeof p?.name==='string'&&p.battle):[]
    $('#bf-saved div').innerHTML=`<label class="field">Name<input maxlength="32" id="bf-name" placeholder="Name this battlefield"></label>
      ${button('Save current','save','save','wide')}
      ${this.list.length?`<label class="field">Saved layouts<select id="bf-user">${options(this.list.map(p=>p.name))}</select></label>
        <div class="ed-io">${button('Load','load')}${button('Delete','forget','bin','danger')}</div>`:'<small>No layouts saved in this browser.</small>'}`
  }
  store(action){
    const current=read(storage,[])
    if(!Array.isArray(current)||current.length!==this.list.length||JSON.stringify(current)!==this.saved)
      throw Error('Stored layouts changed or unreadable. Reopen Battlefield to refresh.')
    const save=action==='save',name=$('#bf-name').value.trim()
    if(save&&!name)throw Error('Name the preset first.')
    const i=save?current.findIndex(p=>p.name===name):$('#bf-user').selectedIndex
    if(i>=0&&!this.confirm(action+i,save?'Replace this saved preset?':'Delete this saved preset?'))return
    if(i>=0)current.splice(i,1)
    if(save)current.unshift({name,battle:battlePreset(this.battle)})
    if(!write(storage,current))throw Error('This browser could not save the presets.')
    this.presets();this.check()
    toast(save?'Battlefield saved in this browser.':'Saved preset removed.')
  }
  confirm(key,text){
    if(this.ask===key){this.ask=null;return true}
    this.ask=key
    toast(text+' Press again to confirm.')
    return false
  }
  get faction(){return factions.indexOf(this.section)}
  get row(){
    if(this.section==='zone')return this.battle.territory
    if(this.faction!==-1)return this.battle.territory.sides[this.faction]
    return this.section==='director'?this.battle:this.battle?.[this.section]?.[this.index]
  }
  get marker(){return this.faction===-1?null:sidePins(this.row)[this.index]}
  get point(){
    if(this.section==='zone')return this.row
    if(this.faction!==-1)return this.marker.p
    if(this.section==='vehicles')return this.end?this.row?.to:this.row?.from
    if(['points','bases','barrages'].includes(this.section))return this.row
  }
  snapshot(){return structuredClone({battle:this.battle,section:this.section,index:this.index,end:this.end})}
  record(before=this.snapshot()){
    this.past.push(before);this.future=[]
    if(this.past.length>50)this.past.shift()
    this.ask=null
  }
  history(redo){
    this.placing=false;this.addPin=null
    const from=redo?this.future:this.past
    if(!from.length||this.editor.drag)return
    ;(redo?this.past:this.future).push(this.snapshot())
    Object.assign(this,from.pop())
    this.render()
  }
  check(){
    const {editor:ed,battle:b}=this
    let message=b?'Routes clear · '+b.squads*8+' infantry slots':'Independent warfare off'
    const zone=b?.territory
    if(zone)message='Routes clear · '+zone.sides.map(s=>s.start).join(' / ')+' starting infantry'
    if(ed.map.forces)message=b?'Routes clear · AI & Forces owns deployments':'Battlefield off · Forces unchanged'
    this.preview=null
    this.problem=null
    try{
      const candidate=battleMap(ed.map,b)
      if(b)checkMission(candidate)
      this.preview=candidate
    }catch(error){
      this.problem=error.point
      message=error.message+(error.point?' ('+error.point.x+', '+error.point.z+')':'')
    }
    $('#bf-warnings').innerHTML=territoryWarnings(b,ed.map.forces).map(text=>`<p class="orange">${esc(text)}</p>`).join('')
    if(zone&&this.section==='zone'){
      $('#bf-rows').innerHTML=`<p><b>${zone.radius} m radius</b><br>${zone.ratio} to 1 for ${zone.hold} s</p>
        ${ed.map.forces?'<p>Manage deployments in AI &amp; Forces. Positions guide the Director.</p>':`<p>${zone.sides.map((side,f)=>factionNames[f]+' · '+side.start+' + '+side.reserve).join('<br>')}</p>
        <p>Use Friendly or Enemy to set deployments. Positions guide the battle inside the circle.</p>`}`
    }
    $('#bf-status').textContent=message
    $('#bf-status').className=this.preview?'sea':'orange'
    $('[data-do=ed-battle-apply]').disabled=!this.preview
    $('[data-do=ed-battle-save]').disabled=!b||!this.preview
    $('[data-do=ed-undo]').disabled=!this.past.length
    $('[data-do=ed-redo]').disabled=!this.future.length
    ed.draw()
  }
  render(stay=false){
    const {battle:b,section:s,index:i,row}=this
    this.ask=null
    const box=$('#ed-op-detail'),scroll=stay?box.scrollTop:0
    const zone=b?.territory,side=this.faction!==-1
    const forces=this.editor.map.forces
    const tabs=zone?forces?{zone:'Control zone',...sections,points:'Positions'}:zoneSections:sections
    $('#bf-tabs').innerHTML=b?Object.entries(tabs).map(([key,name])=>`<button data-do="ed-battle-tab" data-section="${key}" aria-pressed="${key===s}">${name}</button>`).join(''):''
    const rows=$('#bf-rows')
    const rowButton=(label,j)=>`<div><button data-do="ed-battle-row" data-row="${j}" aria-pressed="${i===j}">${esc(label)}</button></div>`
    rows.innerHTML=side?sidePins(row).map((pin,j)=>rowButton(pinText(pin),j)).join(''):!b?'<p>Enable the Director and support tools or load a saved layout.</p>':s==='director'?
      `<p>${zone?'Territorial Supremacy':forces?'AI &amp; Forces':b.squads+' squads per side'}<br>${b.vehicles?.length??0} support routes<br>${b.barrages?.length??0} bombardment regions<br>${b.events?.length??0} incident rules</p>`:
      (b[s]??[]).map((q,j)=>rowButton((j+1)+' · '+nameOf(s,j,q),j)).join('')||'<p>Add the first entry below.</p>'
    rows.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'})
    $('#bf-create').innerHTML=side?`
      <label class="field">Place a pin<select id="bf-pin">${Object.entries(pins).map(([k,n])=>
        `<option value="${k}">${n}</option>`).join('')}</select></label>
      <div class="ed-io">${button('Add','pin','plus')}${button('Remove','unpin','bin','danger',
        this.marker.key!=='route'&&row[this.marker.key].length===1?'disabled':'')}</div>
      ${button('Mirror to '+factionNames[1-this.faction],'mirror','','wide')}
      <small>Mirror copies force settings. Each side keeps its own pins and routes.</small>`:b&&kinds[s]?`<label class="field">New entry<select id="bf-kind">${options(kinds[s])}</select></label>
      <div class="ed-io">${button('Add','add','plus','',(b[s]?.length??0)>=limits[s]?'disabled':'')}${button('Remove','remove','bin','danger',row?'':'disabled')}</div>`:''
    if(side)$('#bf-pin').value=this.marker.key
    $('#bf-enable').innerHTML=(zone?forces?button('Use mission goals','unzone','flag','wide'):'':button('Territorial Supremacy','territory','flag','wide'))+
      (b?button(forces?'Disable Battlefield':'Disable warfare','disable','','wide'):button(forces?'Enable Battlefield':'Enable warfare','enable','plus','primary wide'))
    if(!b)box.innerHTML=forces?`<h2>Battlefield</h2><p>Enable Battlefield to add Director pacing, support routes and incidents. Choose Territorial Supremacy for a control zone victory. AI &amp; Forces stays independent of either choice.</p>`:`<h2>Choose an objective</h2><p>Territorial Supremacy sets victory by infantry strength in a control zone. Choose Enable warfare to keep your current objective.</p><p>For concealed, finite arrivals set up AI &amp; Forces first. Without explicit groups this panel uses legacy reinforcement rules.</p><p>Three control points and two reinforcement bases share your rescue or intel mission. Add support routes, bombardment regions and incident rules, then choose a director preset.</p><p>Try Ash Crossing in Open for a working example. Apply checks the routes and saves one undo step.</p>`
    else if(!row)box.innerHTML=`<h2>${sections[s]}</h2><p>Select a type and choose Add. Each entry can be edited or removed separately.</p>`
    else box.innerHTML=`<h2>${s==='director'?'Battle intensity':esc(nameOf(s,i,row))}</h2>
      ${this.point?`<div class="ed-io">${button('Frame','frame','target')}${button('Move','move','pin')}</div>
        <small>${s==='zone'?'Drag the center to move the circle or its square edge handle to resize it.':s==='vehicles'?'Drag the start or end pin. Move picks a new start, then drag to aim.':'Drag a pin or use Move and click a new centre.'}</small>`:''}
      <div class="fx-fields">${battleFields(b,s,i,this.editor.map)}</div>`
    box.scrollTop=scroll
    this.check()
  }
  edit(el){
    const path=el.dataset.battleField
    if(!path||!this.row)return
    if(!el.checkValidity()){toast(el.validationMessage);this.render(true);return}
    const value=el.type==='checkbox'?el.checked:el.value===''?undefined:
      el.type==='number'||el.hasAttribute('data-number')?Number(el.value):el.value
    this.record()
    const parts=path.split('.'),key=parts.pop(),target=parts.reduce((obj,k)=>obj[k],this.row)
    if(value===undefined)delete target[key]
    else target[key]=value
    if(this.faction!==-1&&(key==='x'||key==='z'))
      $('#bf-rows [aria-pressed=true]').textContent=pinText(this.marker)
    if(this.section==='barrages'&&key==='kind'){
      if(value==='distant')this.row.cosmetic=true
      if(value!=='flare')this.row.radius=Math.min(12,this.row.radius)
    }
    if(el.tagName==='SELECT'||el.type==='checkbox'||key==='name'||key==='squads')this.render(true)
    else this.check()
  }
  frame(){
    const p=this.point,ed=this.editor
    if(!p)return
    if(ed.view)ed.view.framePoint(p)
    else ed.locate(p,Math.min(ed.maxZoom,2))
    ed.draw()
  }
  begin(p){
    if(!p||!this.battle)return false
    const picked=!this.placing&&pickBattle(this,p)
    if(picked){Object.assign(this,picked);this.render()}
    if(!this.point||!picked&&!this.placing)return false
    const ed=this.editor
    ed.drag={type:'battle',from:p,before:this.snapshot(),moved:this.placing}
    if(this.addPin){
      const key=this.addPin,side=this.row
      const n=side[key].push({...ed.snapPoint(p)})-1
      this.index=sidePins(side).findIndex(pin=>pin.key===key&&pin.n===n)
      this.addPin=null
    }
    if(this.placing)Object.assign(this.point,ed.snapPoint(p))
    ed.draw()
    return true
  }
  follow(p){
    const ed=this.editor,d=ed.drag
    if(dist(d.from,p)<.25)return
    if(this.section==='zone'&&this.end){
      this.row.radius=clamp(Math.round(dist(this.row,p)),4,mapBound(ed.map))
    }else{
      const point=this.placing&&this.section==='vehicles'?this.row.to:this.point
      Object.assign(point,ed.snapPoint(p))
    }
    d.moved=true;ed.requestDraw()
  }
  cancelDrag(){Object.assign(this,this.editor.drag.before);this.placing=false}
  finish(){
    const {moved,before}=this.editor.drag
    this.editor.drag=null
    if(moved)this.record(before)
    this.placing=false;this.render()
  }
  action(id,b){
    const ed=this.editor,key=id.slice('ed-battle-'.length)
    if(ed.drag)return
    this.placing=false;this.addPin=null
    try{
      switch(key){
        case 'cancel':this.close();return
        case 'apply':{
          if(!this.preview)return
          const preview=this.preview
          this.close();ed.change(()=>preview)
          return
        }
        case 'load':{
          const data=this.list[$('#bf-user').selectedIndex]
          const layout=battlePreset(data.battle)
          this.record();this.battle=layout;this.section=layout.territory?'zone':'director';this.index=0;this.end=false;break
        }
        case 'save':case 'forget':this.store(key);return
        case 'unzone':
          this.record();delete this.battle.territory;this.section='director';this.index=0;this.end=false;break
        case 'territory':{
          const next=startTerritory(ed.map,this.battle??undefined)
          this.record();this.battle=next;this.section='zone';this.index=0;this.end=false;break
        }
        case 'mirror':{
          if(this.faction===1&&(this.row.start<10||this.row.cap<10))
            throw Error('Friendly forces need at least ten places for co-op.')
          this.record();mirrorForces(this.battle.territory,this.faction)
          toast('Force settings copied to '+factionNames[1-this.faction]+'.');break
        }
        case 'pin':{
          const group=$('#bf-pin').value
          if(this.row[group].length>=(group==='route'?12:8))throw Error('Pin limit reached for '+pins[group]+'.')
          this.placing=true;this.addPin=group;this.end=false
          $('#bf-status').textContent='Click the map to place '+pins[group].toLowerCase()+' '+(this.row[group].length+1)+'.'
          return
        }
        case 'unpin':{
          const {key,n}=this.marker
          if(key!=='route'&&this.row[key].length===1)return
          this.record();this.row[key].splice(n,1);this.index=Math.max(0,this.index-1);break
        }
        case 'enable':{
          const config=startBattle(ed.map)
          this.record();this.battle=config;this.section='director';break
        }
        case 'disable':
          if(!this.confirm('disable',ed.map.forces?'Remove the Battlefield setup and vehicle routes? Force groups stay.':'Remove warfare and all schedules from the draft?'))return
          this.record();this.battle=null;this.section='director';break
        case 'tab':this.section=b.dataset.section;this.index=0;this.end=false;break
        case 'row':this.index=+b.dataset.row;this.end=false;break
        case 'add':{
          const q=supportRow(this.section,$('#bf-kind').value,ed.map,this.battle)
          this.record()
          const list=this.battle[this.section]??=[]
          this.index=list.push(q)-1;this.end=false
          break
        }
        case 'remove':
          this.record();this.battle[this.section].splice(this.index,1);this.index=Math.max(0,this.index-1)
          break
        case 'frame':this.frame();return
        case 'move':
          this.end=false;this.placing=true
          $('#bf-status').textContent='Choose a new position on the map.'
          return
      }
      this.render()
    }catch(error){toast(error.message)}
  }
  close(){
    const ed=this.editor
    ed.battlePanel=null
    $('.ed-op-settings').remove();$('.ed-op-review').remove()
    $('.ed-body').classList.remove('ed-operating')
    for(const b of this.locked)b.disabled=false
    $('[data-do=ed-redo]').disabled=!ed.state.future.length
    ed.cursor=null;ed.hadPad=null
    ed.choose('select')
    ed.view?.update()
    ed.canvas.focus({preventScroll:true})
  }
}
