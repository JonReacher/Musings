import {$,$$,esc,toast} from '../../ridgeline/src/ui.js'
import {clamp,dist,mapBound,pos} from '../../ridgeline/src/world.js'
import {cleanForces,forceBudget,forceLimits} from '../../ridgeline/src/forces/format.js'
import {deploymentIssues} from '../../ridgeline/src/forces/geometry.js'
import {createGroup,copyGroup,fieldPins,importFormations,mirrorField,retainOwners} from './force-field.js'
import {setSupportLinks,supportLinks,assignShelter,generateGarrison,hearingShelters,candidates,emptyForces,forceMap,forceScene,populatePosts,presetCounts,suggest} from './force-draft.js'
import {button,forceFields,groupList} from './force-controls.js'
import {pickForce,pins} from './force-guides.js'

const get=(obj,path)=>path.split('.').reduce((o,k)=>o?.[k],obj)
const set=(obj,path,value)=>{
  const parts=path.split('.'),key=parts.pop()
  parts.reduce((o,k)=>o[k],obj)[key]=value
}

// One reversible transaction, including new building IDs. Keep draft
// history independent of map history and the expensive collision grid.
export class ForcePanel{
  constructor(editor){
    this.editor=editor
    this.scene=forceScene(editor.map)
    this.bound=mapBound(editor.map)
    this.layer=structuredClone(editor.map.forces??emptyForces())
    this.links=supportLinks(editor.map)
    this.past=[];this.future=[];this.preset='checkpoint'
    this.select(0)
    editor.choose('select')
    this.locked=$$('#screen .bar button:enabled')
    for(const b of this.locked)b.disabled=true
    editor.forcePanel=this
    $('.ed-body').classList.add('ed-operating')
    $('.ed-palette').insertAdjacentHTML('beforeend',`<div class="ed-op-settings force-list">
      <h2>AI &amp; Forces <small id="force-count"></small></h2>
      <div class="ed-io">${button('+ Garrison','new','','primary')}${button('+ Formation','field')}</div>
      ${editor.map.battlefield?.territory?button('Import both sides','import','','wide'):''}
      <div class="fx-list" id="force-groups"></div>
      <div class="ed-io">${button('Duplicate','copy')}${button('Delete','delete','','danger')}</div>
      <label class="ed-seed">Map AI cap<input id="force-cap" min="1" max="100" type="number" required></label>
      <small id="force-budget"></small><div id="force-issues" role="status"></div>
      <small>Mission owns objectives. Battlefield owns the Director and support. Apply returns to the map.</small>
    </div>`)
    $('.ed-inspector').insertAdjacentHTML('beforeend',`<div class="ed-op-review force-review">
      <div id="ed-op-detail"></div>
      <div class="ed-op-footer"><small id="force-status" role="status"></small>
        <div class="ed-io">${button('Cancel','cancel')}${button('Apply','apply','','primary')}</div>
      </div></div>`)
    $('#force-cap').onchange=e=>this.edit(e.target)
    $('#ed-op-detail').onchange=e=>this.edit(e.target)
    $('#ed-op-detail').onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input'))e.target.blur()}
    this.render()
    editor.inspect()
  }
  get group(){return this.layer.groups[this.index]}
  get pin(){return get(this.group,this.path)}
  select(index){
    this.index=index
    this.tab='setup';this.path='area';this.room=null;this.probe=null
    this.visible=this.group?.posts?.length||3
    this.patrols=this.group?.posts?.filter(p=>p.to).length??1
  }
  snapshot(){
    const {layer,index,tab,path,room,visible,patrols,links}=this
    return structuredClone({layer,index,tab,path,room,visible,patrols,links,ids:this.scene.ids})
  }
  restore({ids,...state}){
    this.scene.ids=ids
    Object.assign(this,state)
    this.placing=null
    this.render()
  }
  record(before){
    this.past.push(before)
    if(this.past.length>50)this.past.shift()
    this.future=[];this.ask=null
  }
  history(redo){
    const from=redo?this.future:this.past
    if(!from.length||this.editor.drag)return
    const to=redo?this.past:this.future
    to.push(this.snapshot())
    this.restore(from.pop())
  }
  check(){
    const {world,ids}=this.scene
    this.problem=null;this.error=null;this.invalid=false
    for(const {o,index} of this.scene.rooms)o.forceId=ids[index]
    let issues=[]
    try{
      world.map.forces=cleanForces(this.layer,this.bound)
      setSupportLinks(world.map,this.links)
      issues=deploymentIssues(world)
      this.problem=issues.find(v=>v.location.x!=null)?.location
      this.error=issues.find(v=>v.severity==='error')?.cause
    }catch(e){this.error=e.message;this.invalid=true}
    const budget=forceBudget({items:world.map.items,operations:world.map.operations,forces:this.layer})
    $('#force-budget').textContent=budget.initial+' starting seats · '+budget.peak+' peak demand · '+budget.slots+' fixed slots'
    this.issues=issues
    $('#force-issues').innerHTML=issues.map((v,i)=>{
      const text=esc(v.cause)+' '+esc(v.fix),type=v.severity==='error'?'red':'orange'
      return /^forces\.groups\.\d+/.test(v.location.field)||v.location.x!=null?
        `<button class="${type}" data-do="ed-force-issue" data-index="${i}">${text}</button>`:`<p class="${type}">${text}</p>`
    }).join('')
    const n=this.layer.groups.length
    $('#force-count').textContent=n+' group'+(n===1?'':'s')
    const list=$('#force-groups')
    list.innerHTML=groupList(this)
    const selected=list.querySelector('button[aria-pressed=true]')
    if(selected){
      if(selected.offsetTop<list.scrollTop)list.scrollTop=selected.offsetTop
      else if(selected.offsetTop+selected.offsetHeight>list.scrollTop+list.clientHeight)
        list.scrollTop=selected.offsetTop+selected.offsetHeight-list.clientHeight
    }
    $('#force-cap').value=this.layer.cap
    for(const action of ['copy','delete'])$('[data-do=ed-force-'+action+']').disabled=!this.group
    const load=$('[data-do=ed-force-import]')
    if(load)load.disabled=this.layer.groups.some(g=>g.policy==='territorial')
    $('[data-do=ed-force-apply]').disabled=this.invalid
    $('[data-do=ed-undo]').disabled=!this.past.length
    $('[data-do=ed-redo]').disabled=!this.future.length
    const notes=issues.filter(i=>i.severity==='warning').length
    this.status(this.error??('Deployment checks passed'+(notes?' · '+notes+' warning'+(notes>1?'s':''):'')),!!(this.error||notes))
    this.editor.draw()
  }
  status(message,warning=false){
    const el=$('#force-status')
    el.textContent=message;el.className=warning?'orange':'sea'
  }
  render(stay=false){
    this.ask=null
    const box=$('#ed-op-detail'),top=stay?box.scrollTop:0
    this.rooms=this.group?.posts?candidates(this.scene,this.layer,this.group):[]
    box.innerHTML=forceFields(this)
    this.range()
    box.scrollTop=top
    this.check()
  }
  range(){
    if(!$('#force-range'))return
    const counts=presetCounts(this.preset,this.group.seed)
    $('#force-range').textContent=counts.visible+' visible · '+counts.reserve+' concealed · seed '+this.group.seed
  }
  edit(el){
    if(!el.checkValidity()){toast(el.validationMessage);this.render(true);return}
    const g=this.group,d=el.dataset
    if(el.id==='force-preset'){this.preset=el.value;this.range();return}
    if(el.id==='force-pin'){this.path=el.value;this.render(true);return}
    if(d.force?.startsWith('@')){this[d.force.slice(1)]=+el.value;return}
    const before=this.snapshot()
    try{
      if(el.id==='force-cap')this.layer.cap=+el.value
      else if(d.support!=null)this.links[+d.support]=el.value
      else if(d.room!=null){
        const room=this.rooms.find(r=>r.index===+d.room)
        assignShelter(this.scene,this.layer,g,room,+el.value)
        this.room=room.index
      }else if(d.force){
        const value=el.type==='checkbox'?el.checked:el.type==='number'||el.hasAttribute('data-number')?+el.value:el.value.trim()
        if(d.force==='faction'&&value!==g.faction)retainOwners(this.editor.map,this.layer,this.links,value)
        if(d.force==='id')this.links=this.links.map(id=>id===g.id?value:id)
        set(g,d.force,value)
        cleanForces(this.layer,this.bound)
      }else return
      this.record(before)
      if(d.room!=null||el.type==='checkbox'||d.force==='name'||d.support!=null||d.force==='faction'||
        d.force==='reserve'&&this.tab==='shelters')this.render(true)
      else{
        if(g?.posts&&d.force?.startsWith('area.'))this.rooms=candidates(this.scene,this.layer,g)
        this.range();this.check()
      }
    }catch(e){this.restore(before);toast(e.message)}
  }
  frame(p=this.pin){
    const ed=this.editor
    if(!p)return
    if(ed.view)ed.view.framePoint(p)
    else ed.locate(p,Math.min(ed.maxZoom,2))
    ed.draw()
  }
  begin(p){
    if(!p||!this.group)return false
    const ed=this.editor,mode=this.placing
    const hit=!mode&&pickForce(this,p)
    if(!mode&&!hit)return false
    this.placing=null
    if(mode==='probe'){
      this.probe=ed.snapPoint(p)
      const n=hearingShelters(this.rooms,this.group,this.probe).length
      this.status(n+' assigned shelters in range · visibility checked during play')
      ed.draw()
      return true
    }
    if(hit?.room!=null){this.chooseRoom(hit.room,false);return true}
    if(hit){
      if(this.index!==hit.index)this.select(hit.index)
      this.path=hit.path
      this.tab=this.path==='area'?'setup':this.group.posts?'posts':'routes'
      this.render()
    }
    const drag=ed.drag={type:'force',from:p,before:this.snapshot(),resize:hit?.resize,moved:!!mode}
    if(mode==='sentry'||mode==='patrol'){
      const q={...ed.snapPoint(p),r:0}
      const i=this.group.posts.push(q)-1
      this.path='posts.'+i
      if(mode==='patrol'){
        q.to=pos(q.x,q.z+(q.z>0?-5:5))
        this.path+='.to'
      }
    }else if(Object.hasOwn(fieldPins,mode)){
      const q=ed.snapPoint(p)
      if(mode==='gates')q.radius=forceLimits.gate[2]
      if(mode==='destinations')q.radius=forceLimits.destination[2]
      this.path=mode+'.'+(this.group[mode].push(q)-1)
    }else if(mode==='move')Object.assign(this.pin,ed.snapPoint(p))
    if(drag.moved)ed.draw()
    return true
  }
  follow(p){
    const ed=this.editor,d=ed.drag
    if(dist(d.from,p)<.25)return
    if(d.resize){
      const [min,max]=this.path==='area'?forceLimits.area:this.path.startsWith('gates.')?forceLimits.gate:forceLimits.destination
      this.pin.radius=clamp(Math.round(dist(this.pin,p)),min,Math.min(max,this.bound))
    }
    else Object.assign(this.pin,ed.snapPoint(p))
    d.moved=true;ed.requestDraw()
  }
  cancelDrag(){this.restore(this.editor.drag.before)}
  finish(){
    const {moved,before}=this.editor.drag
    this.editor.drag=null
    if(moved)this.record(before)
    this.render(true)
  }
  chooseRoom(index,frame){
    this.room=index
    this.render(true)
    const el=$('[data-room="'+index+'"]')
    el?.scrollIntoView({block:'nearest'});el?.focus({preventScroll:true})
    if(frame)this.frame(this.scene.world.map.items[index])
  }
  confirm(key,text){
    if(this.ask===key)return true
    this.ask=key
    this.status(text+' Press again to confirm.',true)
    return false
  }
  action(id,b){
    const action=id.slice('ed-force-'.length),ed=this.editor
    if(ed.drag)return
    const {layer,group:g}=this,{groups}=layer
    const before=this.snapshot()
    this.placing=null
    if(this.ask!==(action==='mirror'?action+b.dataset.from:action))this.ask=null
    try{
      switch(action){
        case 'cancel':this.close();return
        case 'apply':{
          if(this.invalid||this.error&&!this.confirm(action,'Keep a draft with deployment errors?'))return
          if(!ed.map.forces&&!groups.length){this.close();return}
          if(!ed.map.forces&&ed.map.battlefield&&!this.confirm(action,'Replace implicit battlefield squads with the listed groups?'))return
          const next=forceMap(ed.map,layer,this.scene.ids,this.links)
          this.close();ed.change(()=>next);return
        }
        case 'import':
          this.links=importFormations(ed.map,layer)
          this.select(groups.length)
          break
        case 'mirror':
          if(!this.confirm(action+b.dataset.from,'Replace the balance settings on '+g.name+'?'))return
          mirrorField(groups.find(o=>o.id===b.dataset.from),g)
          break
        case 'new':case 'field':case 'copy':{
          if(groups.length>=forceLimits.groups)throw Error('Group limit reached.')
          if(action==='copy')copyGroup(layer,g)
          else createGroup(this.scene,layer,action==='field'?'territorial':'garrison')
          const added=groups.at(-1)
          if(added.policy==='territorial')retainOwners(ed.map,before.layer,this.links,added.faction)
          this.select(groups.length-1)
          break
        }
        case 'group':this.select(+b.dataset.index);this.render();return
        case 'issue':{
          const p=this.issues[+b.dataset.index].location
          const [,index,key,n]=/^forces\.groups\.(\d+)\.(\w+)\.?(\d*)/.exec(p.field)??[]
          if(index!=null){
            this.select(+index)
            if(key==='shelters'||key==='posts')this.tab=key
            else if(Object.hasOwn(fieldPins,key))this.tab='routes'
            else if(['start','cap','reserve'].includes(key))this.tab=this.group.posts?'pacing':'schedule'
            if(n&&['routes','posts'].includes(this.tab))this.path=key+'.'+n
            this.render()
          }
          if(p.x!=null)this.frame(p)
          return
        }
        case 'delete':
          if(!this.confirm(action,'Remove '+g.name+' and all its assignments?'))return
          groups.splice(this.index,1);this.select(Math.max(0,this.index-1));break
        case 'tab':
          this.tab=b.dataset.tab
          this.path=['posts','routes'].includes(this.tab)?pins(g)[1]?.path??'area':'area'
          this.render();return
        case 'move':case 'add':case 'probe':
          if(action==='add'){
            const key=g.posts?'posts':b.dataset.kind
            if(g[key].length>=forceLimits[key])throw Error('Marker limit reached.')
          }
          this.placing=b.dataset.kind??action
          this.status(action==='probe'?'Click a test event origin.':'Click the map or 3D view to place the marker.')
          return
        case 'remove':{
          const [key,i]=this.path.split('.')
          g[key].splice(+i,1)
          this.path=pins(g)[1]?.path??'area'
          break
        }
        case 'earlier':case 'later':{
          const i=+this.path.split('.')[1],j=i+(action==='later'?1:-1)
          if(!g.route[j])return
          g.route.splice(j,0,...g.route.splice(i,1))
          this.path='route.'+j
          break
        }
        case 'room':this.chooseRoom(+b.dataset.index,true);return
        case 'free':g.shelters.splice(+b.dataset.index,1);break
        case 'frame':this.frame();return
        case 'generate':case 'populate':
          if((g.posts.length||action==='generate'&&g.shelters.length)&&!this.confirm(action,'Replace existing placements?'))return
          if(action==='generate'){
            const {visible,patrols}=generateGarrison(this.scene,layer,g,this.preset)
            this.visible=visible;this.patrols=patrols
          }else populatePosts(this.scene,layer,g,this.visible,this.patrols)
          this.path=this.tab==='posts'&&g.posts.length?'posts.0':'area'
          break
        case 'allocate':suggest(this.scene,layer,g);break
        default:return
      }
      this.record(before);this.render(true)
      if(action==='copy')this.status(g.posts?'Copy disabled. Move its posts and assign independent shelters before enabling.':
        'Copy disabled. Set its assembly, gates and support links before enabling.')
    }catch(e){this.restore(before);toast(e.message)}
  }
  close(){
    const ed=this.editor
    ed.forcePanel=null
    $('.force-list').remove();$('.force-review').remove()
    $('.ed-body').classList.remove('ed-operating')
    for(const b of this.locked)b.disabled=false
    $('[data-do=ed-undo]').disabled=!ed.state.past.length
    $('[data-do=ed-redo]').disabled=!ed.state.future.length
    ed.cursor=null;ed.hadPad=null;ed.choose('select');ed.view?.update()
    ed.canvas.focus({preventScroll:true})
  }
}
