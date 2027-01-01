import {$,$$,btn,esc,toast} from '../../ridgeline/src/ui.js'
import {clamp,dist,deploymentWorld,round} from '../../ridgeline/src/world.js'
import {gridName} from '../../ridgeline/src/editor-state.js'
import {issueModes,oppositionModes,MAX_POSTS,canHoldPoint} from '../../ridgeline/src/operation-plan.js'
import {nextSeed} from '../../ridgeline/src/operation-picker.js'
import {canMoveGoal,changeGoal,changeStage,markerAt,OperationDraft,operationPoints} from './operation-draft.js'
import {configuration,inspector,navigation} from './operation-controls.js'
import {operationGuides,pickOperation} from './operation-guides.js'
import {refreshPackChart} from './pack-controls.js'

const field=name=>$('#ed-op-'+name)
const button=name=>$('[data-do="ed-op-'+name+'"]')
const vehicles=map=>map.items.filter(o=>o.k==='truck'||o.k==='armor')
const coord=p=>'X '+p.x+' · Z '+p.z
const empty=s=>s===''||s==null
const serial=items=>JSON.stringify(items.map(o=>[o.k,o.x,o.z,o.r,o.s]))

export function operationSummary(map){
  const el=$('.ed-operations span')
  if(!el)return
  const n=map.version===5?map.operations.length:0
  el.textContent=n?n+' · '+(map.deployment.index?map.operations[map.deployment.index-1].name:'Classic'):'Add stages'
  el.title=el.textContent
}

export class OperationPanel{
  constructor(editor,locate=false){
    this.editor=editor
    this.draft=new OperationDraft(editor.map)
    this.before=editor.sel
    this.pins=[];this.points=[]
    this.template='assault';this.coop=false
    this.seedView=false;this.placing=false
    this.motors=vehicles(editor.map)
    this.originalKey=this.chartKey=serial(this.motors)
    editor.choose('select')
    editor.cursor=null
    this.locked=$$('#screen .bar button:enabled,[data-do=ed-undo]:enabled,[data-do=ed-redo]:enabled')
    for(const b of this.locked)b.disabled=true
    $('.ed-palette').insertAdjacentHTML('beforeend',`
      <div class="ed-op-settings">
        <div id="ed-op-config"></div>
        <div id="ed-op-nav"></div>
      </div>`)
    $('.ed-inspector').insertAdjacentHTML('beforeend',`
      <div class="ed-op-review">
        <div id="ed-op-detail"></div>
        <div class="ed-op-footer">
          <div id="ed-op-rollout" aria-live="polite" hidden></div>
          <div id="ed-op-status" role="status"></div>
          <div id="ed-op-actions" class="ed-io">
            ${btn('Cancel','ed-op-cancel','','slim')+btn('Apply','ed-op-apply','check','slim primary')}
          </div>
        </div>
      </div>`)
    $('.ed-readout').insertAdjacentHTML('beforeend','<span id="ed-op-guide"></span>')
    $('.ed-body').classList.add('ed-operating')
    for(const box of $$('.ed-op-settings,.ed-op-review')){
      box.parentNode.scrollTop=0
      box.oninput=e=>{if(!e.target.matches('select'))this.input(e.target)}
      // Capture also sees the controller's non-bubbling select events.
      box.addEventListener('change',e=>{if(e.target.matches('select'))this.input(e.target)},true)
      box.onfocusout=e=>{
        this.typing=null
        if(['point.x','point.z'].includes(e.target.dataset.field)&&Number.isFinite(e.target.valueAsNumber)){
          e.target.value=round(e.target.valueAsNumber)
          e.target.setAttribute('aria-invalid',String(!e.target.checkValidity()))
        }
      }
      box.onkeydown=e=>{
        if(e.key==='Enter'&&e.target.matches('input')){
          e.preventDefault()
          if(this.timer)this.check()
          editor.canvas.focus({preventScroll:true})
        }
      }
    }
    editor.operationPanel=this;editor.hadPad=null
    this.render()
    this.check()
    if(locate)this.locate()
    editor.inspect()
    editor.canvas.focus({preventScroll:true})
  }

  render(reset=false,draw=true){
    this.typing=null
    const el=document.activeElement,active=el?.id
    const attrs=el?.dataset.do?.startsWith('ed-op-')?Object.entries(el.dataset):null
    const scroll=reset?0:field('detail').scrollTop
    field('config').innerHTML=configuration(this)
    this.nav(reset)
    field('detail').innerHTML=inspector(this)
    field('detail').scrollTop=scroll
    const next=active?.startsWith('ed-op-')?document.getElementById(active):
      attrs?$$('.ed-operating button').find(b=>attrs.every(([k,v])=>b.dataset[k]===v)&&!b.disabled):null
    if(next){
      if(el.classList.contains('nav'))next.classList.add('nav')
      next.focus({preventScroll:true})
    }
    if(draw)this.updateView()
  }
  nav(reveal=false){
    const scroll=$('.ed-op-list')?.scrollTop??0
    field('nav').innerHTML=navigation(this.draft)
    const list=$('.ed-op-list')
    if(!list)return
    list.scrollTop=scroll
    const active=list.querySelector('[aria-pressed=true]')
    if(!active||!reveal)return
    const parent=list.getBoundingClientRect(),child=active.getBoundingClientRect()
    if(child.top<parent.top)list.scrollTop+=child.top-parent.top
    else if(child.bottom>parent.bottom)list.scrollTop+=child.bottom-parent.bottom
  }
  change(fn,reset=true){
    this.draft.record()
    fn()
    this.placing=false
    this.render(reset,false)
    this.check()
  }
  history(redo){
    if(!this.draft.history(redo))return
    this.placing=false
    this.render(true,false);this.check()
  }
  input(el){
    const path=el.dataset.field,d=this.draft
    if(!path)return
    const value=el.type==='number'?empty(el.value)?null:el.valueAsNumber:
      el.type==='checkbox'?el.checked:el.hasAttribute('data-number')?Number(el.value):el.value
    if(path==='template'){
      this.template=value
      if(!d.op)this.render()
      return
    }
    if(path==='coop'){this.coop=value;this.check();return}
    if(path==='end'){this.focus({end:value==='end'});return}
    const typing=el.type==='number'||el.type==='text'
    if(!typing||this.typing!==el)d.record()
    this.typing=typing?el:null
    const [group,key]=path.split('.')
    if(path==='deployment.index'){d.select(value);this.seedView=false}
    else if(path==='patrol')d.patrol(value==='patrol')
    else if(path==='goal.kind')d.kind(value)
    else d[group][key]=group==='point'&&key!=='radius'&&Number.isFinite(value)?round(value):value
    if(group==='goal')for(const g of d.stage.goals){
      if(!g.holdPoint||!canHoldPoint(d.stage,g))delete g.holdPoint
    }
    if(path==='post.stage'&&!value&&d.post.trigger==='secure')d.post.trigger='start'
    if(d.op?.support<2&&d.focus.site==='rally')d.focus.site='alpha'
    if(!typing){
      this.placing=false
      this.render(path==='deployment.index',false)
      this.check()
      return
    }
    // Do not replace an input between blur and the next click. Text can
    // contain temporary invalid edits. Defer the shared route check, never
    // publish the old preview, and group each field into a single undo.
    el.setAttribute('aria-invalid',String(!el.checkValidity()||el.type==='text'&&el.required&&!el.value.trim()))
    button('undo').disabled=false;button('redo').disabled=true
    if(path==='op.name')field('index').selectedOptions[0].textContent=d.deployment.index+' · '+value
    if(key==='name'||key==='delay'||group==='point')this.nav()
    this.pending()
  }
  pending(){
    clearTimeout(this.timer)
    this.preview=null;this.issue=null
    button('apply').disabled=true
    button('preview').disabled=true
    field('status').textContent='Checking all routes…'
    field('rollout').hidden=true
    this.timer=setTimeout(()=>this.check(),165)
  }

  // One call validates every operation, both leaders and every alternate,
  // then uses Commander's real deployment algorithm for this seed.
  check(){
    clearTimeout(this.timer);this.timer=null
    this.preview=null;this.roll=null;this.issue=null
    const d=this.draft,ed=this.editor
    try{
      this.preview=d.candidate()
      if(this.preview.version===5){
        this.roll=deploymentWorld(this.preview,this.preview.deployment,this.coop).map
      }
    }catch(error){
      this.issue={message:error.message,operation:error.index,point:error.point,marker:error.marker}
    }
    if(!this.roll?.operation)this.seedView=false
    this.points=d.op?operationPoints(d.op,this.roll):[]
    const zoneName=field('zone-name'),p=d.point
    if(zoneName&&p)zoneName.textContent=zoneName.dataset.caption+' · '+gridName(p,ed.chart.bound)
    button('apply').disabled=!this.preview||this.preview===d.map
    const confirm=field('status'),issue=this.issue
    if(issue){
      const jump=issue.operation&&(issue.point||issue.operation!==d.deployment.index)
      confirm.className='red'
      confirm.innerHTML=esc(issue.message)+
        (jump?btn('Show','ed-op-locate','pin','slim'):'')+
        (this.preview?'<span>Apply keeps a draft. Fix routes before play.</span>':'')
    }else{
      confirm.className=this.preview.version!==d.map.version?'orange':'sea'
      confirm.textContent=!d.operations.length?
        d.map.version===5?'Apply keeps the Classic mission as version 4.':'Add an operation to create a version 5 mission.':
        'Routes clear · '+(d.map.version<5?'Apply upgrades to version 5.':'Apply in one undo step.')
    }
    ed.breakpoint=issue?.operation===d.deployment.index?issue.point:null
    this.updateView()
  }
  updateView(){
    const {draft:d,editor:ed}=this
    const roll=this.roll,plan=roll?.operation
    this.resolved=!!(this.seedView&&plan)
    if(button('preview')){
      button('preview').disabled=!plan||!!this.timer
      button('preview').setAttribute('aria-pressed',String(this.resolved))
      button('edit').setAttribute('aria-pressed',String(!this.resolved))
    }
    const guide=field('guide')
    guide.textContent=!d.op?'Classic mission':this.placing?'Click centre · Drag radius':
      this.resolved?(this.coop?'Co-op':'Solo')+' · Seed '+d.deployment.seed:'Drag to move · Dashed alternate or bonus'
    ed.canvas.dataset.mode=this.placing?'op-place':'operations'
    field('rollout').hidden=!this.resolved
    // Show the deployment's geometry in both views. A pure seed, marker,
    // weather or stage change should not rebuild an identical set of props.
    const motors=this.resolved?vehicles(roll):this.motors
    const key=this.resolved?serial(motors):this.originalKey
    if(this.chartKey!==key){
      this.chartKey=key
      this.geometryKey=key===this.originalKey?null:{}
      ed.chart.map=this.geometryKey?roll:d.map
      refreshPackChart(ed)
    }
    this.scene=null
    if(this.resolved){
      const environment={...roll.environment}
      const step=['stage','goal'].includes(d.focus.tab)?d.focus.stage:0
      for(let i=0;i<=step;i++){
        const s=plan.stages[i]
        if(s.visibility>=0&&(s.when==='always'||i===step))environment.visibility=s.visibility
      }
      this.scene={...roll,environment}
      const fog=environment.visibility?environment.visibility+' m fog':'Normal haze'
      const active=this.points.find(p=>p.area===d.zone)
      const post=active?.focus.tab==='enemy'?plan.posts.find(p=>p.slot===active.focus.post):null
      const selected=active?.id==='bravo'&&!this.coop?'Co-op only':
        active?.resolved?coord(active.resolved)+(post?.stage?' · '+post.delay+' s delay':''):active?'Co-op only':''
      const lines=[
        (environment.time==='night'?'Night':'Day')+' · '+fog+' · '+(plan.limit?plan.limit+' s':'Untimed'),
        issueModes[plan.issue]+' · '+oppositionModes[plan.opposition],
        plan.posts.length+' enemy slot'+(plan.posts.length===1?'':'s')+' · '+motors.length+' vehicle'+(motors.length===1?'':'s'),
        selected?'Seed · '+selected:''
      ]
      field('rollout').innerHTML=lines.filter(Boolean).map(line=>'<span>'+esc(line)+'</span>').join('')
    }
    if(ed.view)ed.view.overviewMap=null
    ed.draw()
  }
  focus(part){
    if(button('confirm'))this.check()
    this.placing=false
    Object.assign(this.draft.focus,{other:false,end:false},part)
    this.render(true)
  }
  frame(target){
    const ed=this.editor,d=this.draft
    const selected=this.points.find(p=>p.area===d.zone)
    const p=target??(this.resolved&&selected?.resolved||d.point)
    if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.z)||Math.max(Math.abs(p.x),Math.abs(p.z))>ed.chart.bound)return
    if(ed.view){
      ed.view.toggleMarkers(true)
      const distance=clamp((p.radius||5)*2.75,19,200)
      Object.assign(ed.view.pose,{x:ed.view.within(p.x),z:ed.view.within(p.z),distance})
      ed.view.update()
    }else ed.locate(p,clamp(ed.chart.bound/Math.max(27,(p.radius||0)*1.3),1,ed.maxZoom))
    ed.cursor=null;ed.draw()
    ed.canvas.focus({preventScroll:true})
  }
  locate(){
    const issue=this.issue,d=this.draft
    if(!issue)return
    const {operation,point}=issue
    if(operation&&operation!==d.deployment.index)this.change(()=>d.select(operation))
    if(!point)return
    const match=markerAt(this.points,point,issue.marker)
    if(match)this.focus(match)
    this.frame(point)
  }
  draw(view){operationGuides(this,view)}

  begin(p){
    const d=this.draft,ed=this.editor
    if(!d.op||!p)return false
    const pin=!this.placing&&pickOperation(this,p)
    if(pin){
      this.focus({...pin.focus,other:pin.other})
      if(this.resolved)return true
    }
    if(!pin&&!this.placing||!d.point)return false
    const to=this.placing?{...d.point,...ed.snapPoint(p)}:{...d.point}
    ed.drag={type:'operation',from:p,to,moved:false}
    ed.cursor=p;ed.draw()
    return true
  }
  follow(p){
    const ed=this.editor,{from,to}=ed.drag,original=this.draft.point
    if(this.placing){
      const r=dist(to,p)
      if(r>1||ed.drag.moved){to.radius=clamp(Math.round(r),0,40);ed.drag.moved=true}
    }else if(dist(from,p)>.1||ed.drag.moved){
      Object.assign(to,ed.snapPoint({x:original.x+p.x-from.x,z:original.z+p.z-from.z}))
      ed.drag.moved=true
    }
    ed.cursor=p
    ed.requestDraw()
  }
  finish(){
    const ed=this.editor,{moved,to}=ed.drag
    ed.drag=null
    if(this.placing||moved)this.change(()=>Object.assign(this.draft.point,to),false)
    else ed.draw()
  }
  stop(){
    if(!this.placing)return false
    this.placing=false;this.render()
    return true
  }

  confirm(kind){
    const last=this.draft.operations.length===1
    const text=kind==='remove-stage'?'Remove this stage and all its objectives? Arrivals move to the stage taking its place.':
      last?'Remove the last operation, deployment settings and their custom fields? The Classic mission stays.':
      'Remove this operation and all its custom fields?'
    field('status').className='orange'
    field('status').innerHTML=esc(text)+`<div class="ed-io">
      ${btn('Keep','ed-op-keep','','slim')}${btn('Remove','ed-op-confirm','bin','slim danger','data-kind="'+kind+'"')}</div>`
    button('apply').disabled=true
    button('keep').focus()
  }
  action(id,b){
    const ed=this.editor,d=this.draft,{focus:f}=d
    if(ed.drag)return
    const index=Number(b?.dataset.index)
    if(this.timer)this.check()
    const action=id.slice('ed-op-'.length)
    if(button('confirm')&&!['keep','confirm'].includes(action))this.check()
    if(action==='cancel'){this.close();return}
    if(action==='apply'){
      if(!this.preview||button('apply').disabled||ed.map!==d.map)return
      this.close()
      if(ed.change(()=>this.preview,true))toast('Operations applied. Undo restores the previous mission set.')
      return
    }
    if(action==='remove'||action==='remove-stage'){this.confirm(action);return}
    if(action==='keep'){this.check();return}
    if(action==='confirm'){
      if(b.dataset.kind==='remove')this.change(()=>d.remove())
      else this.change(()=>{
        changeStage(d.op,f.stage,0)
        f.stage=Math.min(f.stage,d.op.stages.length-1);f.goal=0
      })
      return
    }
    switch(action){
      case 'undo':case 'redo':this.history(action==='redo');return
      case 'open':this.change(()=>d.select(index));return
      case 'add':case 'copy':case 'recipe':
        if(d.operations.length>=8)return
        this.seedView=false
        this.change(()=>d.add(action==='copy'?null:b.dataset.template??this.template))
        return
      case 'roll':
        this.seedView=true
        this.change(()=>{d.deployment.seed=nextSeed(d.deployment.seed)},false)
        return
      case 'edit':case 'preview':
        this.seedView=action==='preview'
        this.placing=false;this.render()
        return
      case 'tab':this.focus({tab:b.dataset.tab});return
      case 'site':this.focus({site:b.dataset.site});return
      case 'support':this.focus({tab:'starts',site:'rally'});return
      case 'post':this.focus({tab:'enemy',post:index});return
      case 'stage':this.focus({tab:'stage',stage:index,goal:0});return
      case 'goal':this.focus({tab:'goal',goal:index});return
      case 'add-stage':
        if(d.op.stages.length<8)this.change(()=>d.addStage())
        return
      case 'add-goal':
        if(d.stage.goals.length>=4)return
        this.seedView=false
        this.change(()=>d.addGoal());this.arm(true)
        return
      case 'add-post':
        if(d.op.posts.length>=MAX_POSTS)return
        this.seedView=false
        this.change(()=>d.addPost(ed.snapPoint(ed.view?.pose??ed.mapPoint(.5,.5))))
        this.arm(true)
        return
      case 'remove-post':
        this.change(()=>{
          d.op.posts.splice(f.post,1)
          f.post=Math.max(0,Math.min(f.post,d.op.posts.length-1));f.end=false;f.other=false
        })
        return
      case 'remove-goal':case 'earlier-goal':case 'later-goal':{
        const delta=action==='remove-goal'?0:action==='earlier-goal'?-1:1
        if(delta&&!canMoveGoal(d.stage,f.goal,delta))return
        this.change(()=>{
          changeGoal(d.stage,f.goal,delta)
          f.goal=Math.min(f.goal+delta,d.stage.goals.length-1)
          f.other=false
        })
        return
      }
      case 'earlier-stage':case 'later-stage':{
        const delta=action==='earlier-stage'?-1:1
        this.change(()=>{changeStage(d.op,f.stage,delta);f.stage+=delta})
        return
      }
      case 'other':case 'remove-other':
        this.seedView=false
        this.change(()=>d.alternate(action==='other'),false)
        if(action==='other')this.arm(true)
        return
      case 'primary':case 'secondary':this.focus({other:action==='secondary',end:f.end});return
      case 'frame':this.frame();return
      case 'place':this.arm(!this.placing);return
      case 'locate':this.locate();return
    }
  }
  arm(enabled){
    this.placing=enabled;this.seedView=false
    this.render()
    this.editor.view?.toggleMarkers(true)
    if(enabled)this.editor.frame.scrollIntoView({block:'nearest'})
    this.editor.canvas.focus({preventScroll:true})
  }
  close(){
    const ed=this.editor
    clearTimeout(this.timer)
    ed.operationPanel=null
    ed.chart.map=ed.map
    if(this.chartKey!==this.originalKey)refreshPackChart(ed)
    ed.breakpoint=ed.status.point
    for(const b of this.locked)b.disabled=false
    $('.ed-op-settings').remove();$('.ed-op-review').remove();field('guide').remove()
    $('.ed-body').classList.remove('ed-operating')
    ed.cursor=null;ed.hadPad=null
    ed.choose('select',this.before)
    ed.view?.update()
    ed.canvas.focus({preventScroll:true})
  }
}
