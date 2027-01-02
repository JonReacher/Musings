import {unsafeEntry} from './investigation.js'
// Optional rules for Studio operations. Simulation runs on the host.
// Stable unit slots let the existing renderer, orders and replication
// follow reinforcements without creating a second kind of actor.
import {entryProblem,accessible} from './forces/access.js'
import {capacity} from './forces/deployment.js'
import {dist2,bearing,point,pos} from './world.js'
import {openNotebook,recordSearch} from './notebook.js'
import {saveStage} from './checkpoint.js'
import {MAX_HP} from './combat.js'
import {issuedSquad} from './operation-plan.js'

const fired=(sim,condition,stage)=>{
  switch(condition){
    case 'alarm':return sim.seen
    case 'quiet':return !sim.seen
    case 'bonus':return sim.operation.bonus>0
    case 'missed':return !sim.operation.bonus
    case 'secure':return sim.operation.stages[stage-1].goals.some(g=>g.kind==='secure'&&g.done)
    default:return true
  }
}
const current=op=>op.stages[op.stage]
const usesCheckpoints=op=>op.stages.some(s=>s.goals.some(g=>g.holdPoint))
export const linkedSearch=(stage,point)=>stage.goals.find(g=>!g.done&&g.holdPoint&&stage.goals[g.after-1]===point)
const manual=g=>g.kind==='search'||g.kind==='disable'
const enabled=(stage,g)=>!g.done&&(!g.after||stage.goals[g.after-1].done)
const live=u=>u.hp>0
const pause=u=>{u.waiting=true;u.dead=true;u.hp=0}
function join(u,p){
  u.waiting=false;u.dead=false;u.hp=MAX_HP
  u.x=p.x;u.z=p.z;u.home=pos(p.x,p.z)
  u.previous={...u.home,lift:0}
  u.cool=.9
}
function finish(sim,reason){
  sim.operation.reason=reason
  sim.status=reason==='won'?'won':'lost'
}

// Only use the requested point if a soldier can actually walk out of it.
// If a formation would straddle a wall, close up on the leader's side.
export function operationSlot(world,anchor,wanted,units){
  function fits(p){
    return !world.blocked(p.x,p.z,.41)&&world.clear(anchor,p,.36)&&
      units.every(u=>!live(u)||dist2(p,u)>.9**2)
  }
  if(fits(wanted))return wanted
  for(const r of [1.55,2.65,3.9,5.2,6.5])for(let i=0;i<12;i++){
    const p=point(anchor,i*Math.PI/6,r)
    if(fits(p))return p
  }
  // Units can share a position in a very small room. Never transfer
  // a teammate through a solid just to achieve the requested spacing.
  return anchor
}
export function operationSquads(plan,squads){
  return [0,1].map(side=>issuedSquad(plan,squads?.[side],side))
}

function showObjectives(sim){
  const stage=current(sim.operation)
  sim.saved=false
  for(const g of stage.goals){
    g.active=enabled(stage,g)
    if(g.kind==='extract'&&g.active)sim.saved=true
  }
}
function enter(sim,index){
  const op=sim.operation,stage=op.stages[index]
  op.stage=index;op.since=sim.time
  if(stage.visibility!==-1)op.visibility=stage.visibility
  if(index)op.nextArrival=Math.max(op.nextArrival,sim.time+op.recovery)
  for(const p of op.posts)if(p.stage===index+1)p.armed=true
  sim.progress=0
  showObjectives(sim)
  if(index&&!op.story)sim.message('Stage '+(index+1)+'  /  '+stage.name)
}
export function startOperation(sim){
  const plan=sim.map.operation
  const op=sim.operation={...plan,stage:0,since:0,reason:'',bonus:0,visibility:sim.map.environment.visibility,
    stages:plan.stages.map(s=>({...s,goals:s.goals.map(g=>({...g,active:false,done:false,side:-1,
      actor:-1,elapsed:0,breach:0,taken:false,contested:false}))})),
    posts:plan.posts.map(p=>({...p,armed:false,due:null})),
    nextArrival:0,lastNotice:-10,nextSupport:0}
  for(const a of sim.friendlies)if(a.slot>=2&&op.support!==1)pause(a)
  for(const [i,g] of sim.guards.entries()){
    const p=op.posts[i]
    if(p.stage)pause(g)
  }
  if(op.story)openNotebook(sim)
  enter(sim,0)
}

export function operationTarget(sim,side){
  const list=current(sim.operation).goals,p=sim.players[side]
  let best=null
  for(const g of list){
    if(!g.active)continue
    if(g.side===side)return g
    if(!best||best.optional&&!g.optional||
      best.optional===g.optional&&(best.side!==-1&&g.side===-1||
      (best.side===-1)===(g.side===-1)&&dist2(p,g)<dist2(p,best)))best=g
  }
  return best??list[list.length-1]
}

// Capture unlocks the search, but somebody else must stay on the point.
// Check physical presence, so a Move order, a held pair and Bravo all work.
// A casualty can be revived until bleed-out. Only the last survivor can
// bypass an empty post, with a slower manual copy.
export function checkpointDuty(sim,g,p){
  if(!g.holdPoint)return null
  const point=current(sim.operation).goals[g.after-1]
  if(sim.guards.some(u=>inZone(sim,point,u)))return {point,contested:true,blocked:'Clear '+point.name}
  if(sim.friendlies.filter(u=>!u.dead).length===1)return {point,alone:true}
  if(!sim.friendlies.some(u=>u!==p&&u.transport==null&&inZone(sim,point,u)))
    return {point,blocked:(sim.coop?'Send a teammate to ':'Send a pair to ')+point.name}
  return {point}
}

export function operationInteraction(sim,p){
  const stage=current(sim.operation)
  let goal=null,locked=null
  for(const g of stage.goals){
    if(g.holdPoint&&!g.active&&!g.done&&sim.inReach(p,g))locked=stage.goals[g.after-1]
    if(!g.active||!manual(g)||!sim.inReach(p,g))continue
    if(!goal||dist2(p,g)<dist2(p,goal))goal=g
    if(g.side===p.side){goal=g;break}
  }
  if(!goal)return locked?{action:'needHelp',label:'Secure '+locked.name+' first'}:null
  if(goal.side!==-1)return {action:'busy',label:sim.players[goal.side].name+' · '+(goal.intel?'Searching':goal.name)+' '+Math.floor(100*goal.elapsed/goal.seconds)+'%'}
  const duty=checkpointDuty(sim,goal,p)
  if(duty?.blocked)return {action:'needHelp',label:duty.blocked}
  if(duty?.alone)return {action:'operation',goal,label:'Copy alone · '+goal.seconds*3+' s'}
  const verb=goal.kind==='disable'?'Disable '+(sim.vehicles[goal.vehicle].k==='armor'?'carrier':'truck'):goal.intel?'Search':'Search '+goal.code
  return {action:'operation',goal,label:verb+' · '+goal.seconds+' s'}
}
export function beginTask(sim,side,goal){
  const stage=current(sim.operation)
  if(stage.goals.some(g=>g.side===side))return
  goal.side=side;goal.actor=sim.players[side].id
  const seconds=goal.seconds*(checkpointDuty(sim,goal,sim.players[side])?.alone?3:1)
  sim.message((goal.intel?'Searching':goal.name)+'  /  Stay close for '+seconds+' s',side)
}

function updateManual(sim,g,dt){
  const vehicle=sim.vehicles[g.vehicle]
  if(vehicle&&!vehicle.integrity){g.elapsed=g.seconds;return}
  if(g.side<0)return
  const p=sim.players[g.side]
  const duty=checkpointDuty(sim,g,p)
  if(p.id!==g.actor||p.vault||!sim.inReach(p,g)||duty?.blocked){
    sim.message((g.intel?'Search':g.name)+' interrupted  /  '+(duty?.blocked??'Move closer and retry'),g.side)
    g.side=g.actor=-1;g.elapsed=0
    return
  }
  g.elapsed+=duty?.alone?dt/3:dt
  if(vehicle&&g.elapsed>=g.seconds-1e-8){
    // Field sabotage is slower than an AT round but needs no ammo. The
    // standard disabled hull, cover, smoke and map indicators take over.
    vehicle.integrity=0
    sim.soundAt(vehicle,20)
  }
}
export function inZone(sim,g,u,radius=4.8){
  return live(u)&&dist2(u,g)<radius*radius&&sim.world.clear(u,g,.08)
}
function tickGoal(sim,g,dt,radius){
  if(manual(g))updateManual(sim,g,dt)
  else if(g.kind==='survive')g.elapsed+=dt
  else{
    const inside=u=>inZone(sim,g,u,radius)
    if(g.kind==='extract'){
      const ready=sim.players.some(live)&&sim.players.every(p=>!live(p)||inside(p))
      sim.progress=g.elapsed=ready?g.elapsed+dt:0
    }else{
      const occupied=sim.friendlies.some(inside)
      const enemy=sim.guards.some(inside)
      if(occupied&&!g.taken){
        g.taken=true
        if(sim.notebook&&['secure','defend'].includes(g.kind)&&usesCheckpoints(sim.operation))
          sim.message(g.name+'  /  Hold for '+g.seconds+' s')
      }
      g.contested=enemy&&g.kind!=='hold'
      if(g.kind==='defend'){
        if(occupied&&!enemy)g.elapsed+=dt
        g.breach=g.taken&&enemy&&!occupied?g.breach+dt:0
        if(g.breach>=10-1e-8){
          const stage=current(sim.operation)
          const alternative=stage.mode==='any'&&stage.goals.some(other=>other!==g&&!other.optional)
          if(!g.optional&&!alternative){g.breach=10;finish(sim,'position');return}
          // A bonus or one route among several can be retaken. Losing
          // control of it cannot silently make that route mandatory.
          g.taken=false;g.elapsed=g.breach=0
          if(!sim.notebook)sim.message('Lost '+g.name+'  /  Retake to restart')
        }
      }else g.elapsed=occupied&&!g.contested?g.elapsed+dt:0
    }
  }
  if(g.elapsed<g.seconds-1e-8)return
  g.elapsed=g.seconds;g.done=true;g.active=false;g.side=g.actor=-1
  if(g.optional)sim.operation.bonus++
  if(g.intel){
    recordSearch(sim,g)
    sim.message('Notebook  /  '+g.intel.title)
  }else if(g.kind==='secure'&&linkedSearch(current(sim.operation),g)){
    const alone=sim.friendlies.filter(u=>!u.dead).length===1
    sim.message(g.name+' secured  /  '+(alone?'Copy the file manually':sim.coop?'Leave a teammate here during the search':'Leave a pair here during the search'))
  }else if(!sim.notebook||(['defend','disable'].includes(g.kind)&&usesCheckpoints(sim.operation))){
    sim.message((g.optional?'Bonus':'Complete')+'  /  '+g.name)
  }
}

// Once-only entries. A blocked approach postpones the arrival, never
// moves it outside the authored area or places a guard on top of a squad.
function reinforcements(sim){
  const op=sim.operation,t=sim.time
  if(op.support>1&&op.stage+1>=op.support&&t>=op.nextSupport){
    op.nextSupport=t+1
    if(!sim.guards.some(g=>live(g)&&dist2(g,op.rally)<12**2)){
      for(const u of sim.friendlies)if(u.waiting){
        const p=operationSlot(sim.world,op.rally,op.rally,sim.units)
        if(sim.forces&&(entryProblem(sim,p,6)||!sim.world.nav.path(p,sim.players[u.side]).length))continue
        join(u,p)
        if(sim.territory?.limits&&!sim.territory.reason)sim.territory.deployed[0]++
        u.heading=u.yaw=bearing(p,sim.players[u.side])
      }
      // A visible rally may have to wait. Independent operation posts
      // still get their own visibility, route and budget checks this tick.
      if(!sim.friendlies.some(u=>u.waiting)){
        op.nextSupport=Infinity
        sim.message('Second pair on the field')
      }
    }
  }
  if(!op.posts.length)return
  let count=0
  for(let i=0;i<op.posts.length;i++){
    if(live(sim.guards[i]))count++
    const p=op.posts[i]
    if(p.armed&&p.due===null&&fired(sim,p.trigger,p.stage))p.due=t+p.delay
  }
  if(t+1e-8<op.nextArrival||count>=op.cap)return
  for(const [i,post] of op.posts.entries()){
    const g=sim.guards[i]
    if(!g.waiting||post.due===null||t+1e-8<post.due)continue
    if(unsafeEntry(sim,g)||sim.forces&&(capacity(sim)<=0||entryProblem(sim,g,16)||
      !accessible(sim.world,sim.forces.operationPaths??=new Map(),post.at,post.to??sim.extract))||
      sim.friendlies.some(u=>live(u)&&(dist2(u,g)<16**2||
      dist2(u,g)<38**2&&sim.world.visible(u,g)))||
      sim.guards.some(other=>live(other)&&dist2(other,g)<1.4**2)){
      post.due=t+1
      continue
    }
    join(g,post.at)
    g.arrival=true
    if(sim.territory?.limits&&!sim.territory.reason)sim.territory.deployed[1]++
    op.nextArrival=t+op.interval
    if(!op.story&&t-op.lastNotice>=7){
      sim.message('Enemy reinforcements arriving')
      op.lastNotice=t
    }
    break
  }
}

export function advanceOperation(sim,dt,radius){
  const op=sim.operation,stage=current(op)
  if(!sim.friendlies.some(live))return finish(sim,'team')
  for(const g of stage.goals)if(g.active){
    tickGoal(sim,g,dt,radius)
    if(sim.status!=='live')return
  }
  const complete=stage.mode==='any'?stage.goals.some(g=>!g.optional&&g.done):
    stage.goals.every(g=>g.optional||g.done)
  if(complete){
    for(const g of stage.goals){g.active=false;g.side=g.actor=-1}
    let next=op.stage+1
    while(next<op.stages.length&&!fired(sim,op.stages[next].when))next++
    if(next===op.stages.length)return finish(sim,'won')
    enter(sim,next)
  }else showObjectives(sim)
  if(op.limit&&sim.time>=op.limit-1e-8)return finish(sim,'time')
  reinforcements(sim)
  if(complete)saveStage(sim)
}
