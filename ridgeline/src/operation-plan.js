// A template is a starting set of editable orders. Nothing in the
// simulation branches on its name. Scenery and rooms stay on the map.
import {at,actors,deploymentWorld,dist,MAX_GUARDS} from './world.js'
import {normalizeSquad} from './kits.js'

export const templates={
  assault:'Assault',defense:'Counterattack',raid:'Search and extract',
  sabotage:'Vehicle sabotage',survival:'Survival',cooperative:'Split operation'
}
export const goalKinds={
  secure:'Secure',hold:'Hold',defend:'Defend',search:'Search',
  disable:'Disable vehicle',survive:'Survive',extract:'Extract'
}
export const issueModes={
  personal:'Player squad',assault:'Assault team',recon:'Recon patrol',
  armor:'Anti-armor team',medical:'Medical support',random:'Vary team'
}
export const oppositionModes={mixed:'Mixed patrol',rifles:'Rifle squad',mobile:'Light patrol',random:'Vary force'}
export const motorPools={all:'All vehicles',trucks:'Trucks only',armor:'Carriers only',none:'None',random:'Vary vehicles'}
export const stageConditions={always:'Always',alarm:'Alarm raised',quiet:'Undetected',bonus:'Any bonus completed',missed:'No bonus yet'}
export const triggers={start:'Stage starts',alarm:'Alarm raised',bonus:'Any bonus completed',secure:'Point secured'}
export const times={map:'Map default',day:'Day',night:'Night',random:'Day or night'}
// Includes the reserve. The live cap remains 20, even on a long operation.
export const MAX_POSTS=32
export const canHoldPoint=(stage,g)=>g.kind==='search'&&g.after>0&&
  stage.goals[g.after-1]?.kind==='secure'
// Older peers drop unrecognized rules on import. Negotiate this format
// only when the mission actually needs the extra reserve or linked tasks.
export const squadPlan=map=>map?.version===5&&!!map.operations?.some(op=>
  op.posts.length>MAX_GUARDS||op.posts.some(p=>p.trigger==='secure')||
  op.stages.some(s=>s.goals.some(g=>g.holdPoint)))

// Issued kit changes are local to a deployment. Each player keeps their
// leader and compatible personal builds. Bravo complements Alpha.
const presets={
  assault:[['grenadier','support','rifleman','engineer'],['engineer','rifleman','support','recon']],
  recon:[['recon','rifleman','support','miner'],['support','engineer','rifleman','recon']],
  armor:[['heavy','rifleman','engineer','support'],['engineer','support','recon','heavy']],
  medical:[['rifleman','support','rifleman','grenadier'],['rifleman','recon','rifleman','engineer']]
}
export function issuedSquad(operation,personal,side=0){
  const choices=normalizeSquad(personal)
  const lineup=presets[operation?.issue]?.[side]
  if(lineup)lineup.forEach((kit,i)=>{
    if(choices[i+1].split('|')[0]!==kit)choices[i+1]=kit
  })
  return choices
}
export const zone=({x,z},radius=0)=>({x,z,radius})
export function createPost(p){
  return {at:zone(p),to:p.to?zone(p.to):null,r:p.r??0,stage:0,trigger:'start',delay:0,coop:false}
}
const durations={secure:5,hold:20,defend:45,search:3,disable:6,survive:75,extract:2}
const focus=map=>map.collectIntel&&map.intel?.[0]||at(map,'prisoner')
export function createGoal(map,kind='secure'){
  return {name:goalKinds[kind],kind,at:zone(kind==='extract'?at(map,'extract'):focus(map)),
    seconds:durations[kind],optional:false,after:0}
}
export function createStage(map){
  return {name:'Take the point',mode:'all',when:'always',visibility:-1,goals:[createGoal(map)]}
}

// Reuse checked positions from the classic mission. Also allow authors to
// start an operation on a work in progress and then repair the markers.
export function createOperation(map,template='assault'){
  if(!Object.hasOwn(templates,template))throw Error('Choose an operation template.')
  const alpha=at(map,'alpha'),bravo=at(map,'bravo'),exit=at(map,'extract'),center=focus(map)
  let world
  try{world=deploymentWorld(map.version===5?{...map,version:4}:map)}catch{}
  const open=p=>!world||!world.blocked(p.x,p.z,.43)&&world.nav.reachable(alpha,p)&&world.nav.reachable(bravo,p)
  const around=(p,test,distances=[7,12,18,25,32])=>{
    for(const d of distances)for(const [x,z] of [[1,0],[-1,0],[0,-1],[0,1],[1,-1],[-1,1],[-1,-1],[1,1]]){
      const v={x:p.x+x*d,z:p.z+z*d}
      if(Math.max(Math.abs(v.x),Math.abs(v.z))<=(world?.bound??80)-1&&test(v)&&open(v))return v
    }
  }
  const op={name:templates[template],brief:'',template,level:'regular',limit:0,
    cap:6,interval:9,jitter:6,recovery:12,time:'map',visibility:-1,mist:-1,
    issue:'personal',opposition:'mixed',vehicles:'all',alpha:zone(alpha),bravo:zone(bravo),
    exit:zone(exit),support:1,rally:zone(alpha),posts:[],stages:[]}
  const stage=(name,...goals)=>op.stages.push({...createStage(map),name,goals})
  const task=(kind,name,p=center,seconds)=>({...createGoal(map,kind),name,at:zone(p),...(seconds?{seconds}:{})})
  const leave=()=>stage('Withdrawal',task('extract','Reach extraction',exit))
  const threats=map.items.filter(o=>actors.includes(o.k))
  const safe=p=>[alpha,bravo].every(a=>dist(a,p)>=16)&&op.posts.every(o=>dist(p,o.at)>=2)
  for(const p of threats){
    if(!safe(p)||!open(p)||p.to&&!open(p.to))continue
    const post=createPost(p)
    if(op.posts.length>=op.cap)post.stage=1
    op.posts.push(post)
  }
  if(!op.posts.length&&world){
    // A blank field still provides a playable encounter.
    for(let i=0;i<4;i++){
      const p=around(center,safe)
      if(!p)break
      op.posts.push(createPost({...p,r:2,to:i===0?center:null}))
    }
  }
  if(template==='defense'||template==='survival'){
    op.issue=template==='defense'?'assault':'medical'
    op.posts.forEach((post,i)=>{
      if(i>0){post.stage=1;post.delay=5+i*3}
      post.to=dist(post.at,center)>=1?zone(center):null
    })
    if(template==='defense')stage('Hold the line',task('defend','Defend the position'))
    else stage('Last stand',task('survive','Survive the assault'))
  }else if(template==='raid'){
    op.time='random';op.mist=95;op.issue='recon'
    stage('Find the records',task('search','Recover the files'))
    leave()
  }else if(template==='sabotage'){
    op.issue='armor'
    const vehicle=map.items.find(o=>o.k==='armor'||o.k==='truck')
    const point=vehicle&&around(vehicle,p=>dist(vehicle,p)<=12,[4,5,7,9])
    stage('Motor pool',task('disable','Disable the vehicle',point??center))
    leave()
  }else if(template==='cooperative'){
    const other=map.intel?.[1]??around(center,()=>true,[16,23,9])??exit
    stage('Split the squads',task('search','Search the post'),task('secure','Clear the approach',other))
    leave()
  }else{
    stage('Break through',task('secure','Take the point'))
    leave()
  }
  return op
}
