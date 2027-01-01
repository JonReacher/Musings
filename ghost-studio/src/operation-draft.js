// The operation editor owns only the orders and selection. The original
// map can have a million height samples and is shared across these edits.
// editorJSON restores unknown nested author fields before we copy or sort.
import {at,clone,dist,mapBound} from '../../ridgeline/src/world.js'
import {editorJSON,editableMap,configureOperations} from '../../ridgeline/src/editor-state.js'
import {createGoal,createOperation,createPost,createStage,goalKinds,zone} from '../../ridgeline/src/operation-plan.js'

function unique(list,label){
  const names=new Set(list.map(o=>o.name.trim().toLowerCase()))
  let n=1,value=label.trim()||'Operation'
  while(names.has(value.toLowerCase())){
    const suffix=' '+(++n)
    value=(label.trim()||'Operation').slice(0,28-suffix.length).trimEnd()+suffix
  }
  return value
}

function move(list,i,delta){
  if(delta&&list[i+delta])list.splice(i+delta,0,...list.splice(i,1))
  else if(!delta&&list.length>1)list.splice(i,1)
}

// Stage events and goal prerequisites use one-based positions. Keep the
// same targets through a reorder. Deleting an event's stage moves it to
// the stage that takes its place, or to the last one on the list.
export function changeStage(op,i,delta){
  const old=op.stages.slice()
  move(op.stages,i,delta)
  const at=n=>op.stages.indexOf(old[n-1])+1||Math.min(n,op.stages.length)
  if(op.support>1)op.support=at(op.support)
  for(const post of op.posts)if(post.stage)post.stage=at(post.stage)
  op.stages[0].when='always'
}

export function changeGoal(stage,i,delta){
  const old=stage.goals.slice()
  move(stage.goals,i,delta)
  for(const goal of stage.goals){
    if(goal.after)goal.after=stage.goals.indexOf(old[goal.after-1])+1
    if(!goal.after)delete goal.holdPoint
  }
}
export function canMoveGoal(stage,i,delta){
  if(!stage.goals[i+delta])return false
  const j=Math.min(i,i+delta)
  return stage.goals[j+1].after!==j+1
}

export const startFocus=()=>({tab:'rules',stage:0,goal:0,post:0,site:'alpha',end:false,other:false})

export class OperationDraft{
  constructor(map){
    this.map=map
    const dynamic=map.version===5
    this.operations=dynamic?JSON.parse(editorJSON(map.operations)):[]
    this.deployment=dynamic?JSON.parse(editorJSON(map.deployment)):{index:0,seed:map.seed}
    this.focus=startFocus()
    this.past=[];this.future=[]
  }
  get op(){return this.operations[this.deployment.index-1]}
  get stage(){return this.op?.stages[this.focus.stage]}
  get goal(){return this.stage?.goals[this.focus.goal]}
  get post(){return this.op?.posts[this.focus.post]}
  get zone(){
    const {tab,site,end}=this.focus
    if(tab==='starts')return this.op?.[site]
    if(tab==='goal')return this.goal?.kind==='extract'?this.op.exit:this.goal?.at
    if(tab==='enemy')return end?this.post?.to:this.post?.at
    return null
  }
  get point(){return this.focus.other?this.zone?.other:this.zone}
  snapshot(){
    const {operations,deployment,focus}=this
    return clone({operations,deployment,focus})
  }
  record(){
    this.past.push(this.snapshot())
    if(this.past.length>30)this.past.shift()
    this.future.length=0
  }
  history(redo){
    const from=redo?this.future:this.past,to=redo?this.past:this.future
    if(!from.length)return false
    to.push(this.snapshot())
    Object.assign(this,from.pop())
    return true
  }
  select(index){
    this.deployment.index=index
    this.focus=startFocus()
  }
  add(template){
    const op=template?createOperation(this.map,template):clone(this.op)
    op.name=unique(this.operations,op.name)
    this.operations.push(op)
    this.select(this.operations.length)
  }
  remove(){
    const i=this.deployment.index
    if(!i)return
    this.operations.splice(i-1,1)
    this.select(Math.min(i,this.operations.length))
  }
  addStage(){
    const stage=createStage(this.map)
    stage.name=unique(this.op.stages,stage.name)
    this.op.stages.push(stage)
    this.focus={...startFocus(),tab:'stage',stage:this.op.stages.length-1}
  }
  addGoal(){
    const stage=this.stage,goal=createGoal(this.map)
    goal.name=unique(stage.goals,goal.name)
    stage.goals.push(goal)
    this.focus={...this.focus,tab:'goal',goal:stage.goals.length-1,other:false}
  }
  kind(value){
    const goal=this.goal,factory=createGoal(this.map,goal.kind),next=createGoal(this.map,value)
    if(goal.name===goalKinds[goal.kind])goal.name=next.name
    if(goal.seconds===factory.seconds)goal.seconds=next.seconds
    goal.kind=value
    this.focus.other=false
  }
  addPost(p){
    const post=createPost(p)
    if(this.op.posts.filter(q=>!q.stage).length>=this.op.cap)post.stage=1
    this.op.posts.push(post)
    this.focus={...startFocus(),tab:'enemy',post:this.op.posts.length-1}
  }
  patrol(enabled){
    this.post.to=enabled?nextPoint(this.post.at,mapBound(this.map)):null
    this.focus.end=enabled
    this.focus.other=false
  }
  alternate(enabled){
    if(enabled)this.zone.other=nextPoint(this.zone,mapBound(this.map))
    else delete this.zone.other
    this.focus.other=enabled
  }
  // Produce a separate candidate. The map edit, full history and autosave
  // still happen exactly once, on Apply. Cancel never upgrades old files.
  candidate(){
    if(!this.operations.length&&this.map.version!==5)return this.map
    const next=editableMap(this.map)
    configureOperations(next,this.operations,this.deployment)
    return next
  }
}

function nextPoint(p,bound){
  return zone({x:p.x+(p.x+8>bound-1?-8:8),z:p.z},p.radius)
}

// Keep all alternatives available to repair, including overlapping
// markers. The rendered seed can omit co-op-only slots for solo play.
export function operationPoints(op,roll=null){
  const plan=roll?.operation
  const points=[]
  function mark(id,code,area,focus,resolved,extra={}){
    if(area)points.push({id,code,area,focus,resolved,...extra})
  }
  for(const [site,code] of [['alpha','A'],['bravo','B'],['exit','EX'],['rally','R']]){
    if(site==='rally'&&op.support<2)continue
    const point=plan&&(site==='rally'?plan.rally:at(roll,site==='exit'?'extract':site))
    mark(site,code,op[site],{tab:'starts',site},point)
  }
  op.posts.forEach((post,i)=>{
    const chosen=plan?.posts.find(p=>p.slot===i)
    for(const end of [false,true]){
      const key=end?'to':'at'
      mark('p'+i+key,''+(i+1),post[key],{tab:'enemy',post:i,end},chosen?.[key],
        {coop:post.coop,facing:post.r,arrival:post.stage})
    }
  })
  op.stages.forEach((s,i)=>s.goals.forEach((goal,j)=>{
    if(goal.kind==='extract')return
    const code=(i+1)+String.fromCharCode(65+j)
    mark('g'+i+'-'+j,code,goal.at,{tab:'goal',stage:i,goal:j},plan?.stages[i].goals[j],
      {optional:goal.optional,after:goal.after})
  }))
  return points
}

// Validation can refer to either circle and to either end of a patrol.
export function markerAt(points,point,key){
  let tolerance=.01
  let best
  for(const marker of points){
    if(key&&marker.id!==key)continue
    for(const other of [false,true]){
      const q=other?marker.area.other:marker.area
      if(!q)continue
      const d=dist(point,q)
      if(d<=tolerance){best={...marker.focus,other};tolerance=d}
    }
  }
  return best
}
