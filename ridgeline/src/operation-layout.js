// Validate the most restrictive version (all parked vehicles). A variant
// may omit a vehicle but never add a solid or move a doorway. Every region
// has an exact fallback connected to both squads in this common layout.
import {actors,dist,dist2,item,pos,rng,round} from './world.js'
import {cleanSelection} from './operation-format.js'

const dedicated=map=>map.forces?.groups.flatMap(g=>g.enabled&&g.posts?g.posts:[])??[]
export const centers=zone=>zone.alternates?[zone,...zone.alternates]:zone.other?[zone,zone.other]:[zone]
const apart=(p,points,metres)=>points.every(q=>dist2(p,q)+1e-9>=metres*metres)
const motor=o=>o.k==='truck'||o.k==='armor'
const open=(w,p)=>Math.max(Math.abs(p.x),Math.abs(p.z))<=w.bound-1&&!w.blocked(p.x,p.z,.41)

function nearestMotor(vehicles,point){
  let best=null,limit=12**2
  for(const v of vehicles){
    const d=dist2(point,v)
    if(d<=limit&&(!best||d<limit)){limit=d;best=v}
  }
  return best
}
function linked(goals,j,i){
  while(goals[j].after){
    j=goals[j].after-1
    if(j===i)return true
  }
  return false
}
function others(stage,i){
  const goals=stage.goals,result=[]
  if(goals[i].kind!=='survive')for(let j=0;j<goals.length;j++){
    if(j!==i&&goals[j].kind!=='survive'&&!linked(goals,Math.max(j,i),Math.min(j,i)))result.push(j)
  }
  return result
}
const zoneFor=(op,goal)=>goal.kind==='extract'?op.exit:goal.at

// Identify the actual marker, not just its coordinates. A stage can
// deliberately reuse a position that another stage has already cleared.
function markerKey(op,p){
  for(const key of ['alpha','bravo','exit','rally'])if(centers(op[key]).includes(p))return key
  for(const [i,post] of op.posts.entries())for(const key of ['at','to']){
    if(post[key]&&centers(post[key]).includes(p))return 'p'+i+key
  }
  for(const [j,s] of op.stages.entries())for(const [i,g] of s.goals.entries())
    if(centers(g.at).includes(p))return 'g'+j+'-'+i
}

export function checkOperations(w){
  const vehicles=w.map.items.filter(motor)
  for(const [index,op] of w.map.operations.entries()){
    const problem=(message,point)=>{
      throw Object.assign(Error(op.name+' · '+message),{index:index+1,point,marker:markerKey(op,point)})
    }
    const starts=[...centers(op.alpha),...centers(op.bravo)]
    // A bad start invalidates routes to otherwise usable points. Diagnose
    // the blocked start first so Locate selects the actual offending pin.
    function clearance(zone,label){
      for(const p of centers(zone))if(!open(w,p))
        problem(label+(p===zone?'':' alternate')+' is blocked. Move the center onto open ground.',p)
    }
    clearance(op.alpha,'Alpha')
    clearance(op.bravo,'Bravo')
    function check(zone,label){
      if(zone!==op.alpha&&zone!==op.bravo)clearance(zone,label)
      for(const p of centers(zone)){
        const name=label+(p===zone?'':' alternate')
        if(starts.some(s=>s!==p&&!w.nav.reachable(s,p)))
          problem(name+' needs a route from every Alpha and Bravo start.',p)
      }
    }
    check(op.alpha,'Alpha')
    check(op.bravo,'Bravo')
    for(const p of centers(op.bravo))if(!apart(p,centers(op.alpha),3))
      problem('Separate Alpha and Bravo by at least 3 m.',p)
    check(op.exit,'Extraction')
    if(op.support>1)check(op.rally,'Support')
    const occupied=[]
    for(const [i,post] of op.posts.entries()){
      const label='Enemy '+(i+1)
      check(post.at,label)
      if(post.to)check(post.to,label+' patrol end')
      for(const p of centers(post.at)){
        if(post.to)for(const q of centers(post.to)){
          if(!apart(q,[p],1))problem(label+' patrol must be at least 1 m long.',q)
          if(!w.nav.reachable(p,q))problem(label+' cannot reach its patrol end.',q)
        }
        if(!post.stage){
          if(!apart(p,starts,16))problem(label+' must start at least 16 m from both leaders or arrive later.',p)
          if(!apart(p,occupied,1.4))problem(label+' needs 1.4 m of space from another starting enemy.',p)
        }
      }
      if(!post.stage)occupied.push(...centers(post.at))
    }
    for(const [j,stage] of op.stages.entries())for(const [i,g] of stage.goals.entries()){
      const label='Stage '+(j+1)+' · '+'ABCD'[i]+' '+g.name
      const zone=zoneFor(op,g)
      check(zone,label)
      if(zone.alternates){
        const points=centers(zone)
        for(const [n,p] of points.entries())if(!apart(p,points.slice(0,n),1))
          problem(label+' needs distinct candidate positions at least 1 m apart.',p)
      }
      for(const p of centers(zone)){
        if(g.kind==='disable'&&!nearestMotor(vehicles,p))
          problem(label+' needs a truck or carrier within 12 m. Mark an open spot beside it.',p)
        for(const k of others(stage,i))if(k<i&&!apart(p,centers(zoneFor(op,stage.goals[k])),5))
          problem(label+' must be at least 5 m from '+'ABCD'[k]+' or follow it.',p)
      }
    }
  }
}

// Separate streams keep a weather edit from moving the enemy or a co-op
// slot from advancing the solo sequence. Mix adjacent numeric seeds before
// using the game's deterministic generator. The scenery seed stays put.
function stream(seed,channel){
  let x=seed^Math.imul(channel+1,0x9e3779b9)
  x=Math.imul(x^(x>>>16),0x7feb352d)
  x=Math.imul(x^(x>>>15),0x846ca68b)
  return rng(x^(x>>>16))
}
function sample(w,zone,random,allowed){
  const center=zone.alternates?centers(zone)[Math.floor(random()*(1+zone.alternates.length))]:zone.other&&random()<.5?zone.other:zone
  if(center.radius){
    for(let i=0;i<20;i++){
      const p=pos(round(center.x+(2*random()-1)*center.radius),round(center.z+(2*random()-1)*center.radius))
      if(dist2(center,p)>center.radius**2||!open(w,p)||!w.clear(center,p,.41))continue
      if(allowed(p))return p
    }
  }
  return pos(center.x,center.z)
}

// A player may need to complete the entire plan alone. Count every route
// and interaction, even the optional branches, at a conservative walk.
function safeDuration(w,op,starts){
  if(!op.limit)return 0
  let time=0
  for(const start of starts){
    let p=start,cost=20
    for(const stage of op.stages)for(const g of stage.goals){
      cost+=g.seconds+8
      if(g.kind==='survive')continue
      let path=w.nav.path(p,g)
      if(!path.length&&dist2(p,g)>1){
        // Two narrow lanes can each have a clear approach from the
        // start, yet no grid link across their corner. Budget the full
        // walk back through that known junction instead of a shortcut.
        const back=w.nav.path(p,start),out=w.nav.path(start,g)
        if(!back.length||!out.length)
          throw Object.assign(Error(op.name+' · No route to '+g.name+'.'),{index:op.index,point:g})
        path=back.concat(out)
      }
      for(const q of path){cost+=dist(p,q)/2.5;p=q}
      p=g
    }
    time=Math.max(time,cost)
  }
  return Math.max(op.limit,Math.ceil(time))
}

export function resolveOperation(w,selection,coop){
  const map=w.map,{index,seed}=cleanSelection(selection,map.operations.length)
  if(!index)return null
  const plan=map.operations[index-1]
  const pick=(channel,values)=>values[Math.floor(stream(seed,channel)()*values.length)]
  const vehicles=map.items.filter(motor),required=new Set()
  const postsInPlace=dedicated(map)
  const foeCenters=plan.posts.filter(p=>!p.stage).flatMap(p=>centers(p.at)).concat(postsInPlace)
  // A direct line to a spawn region's center doesn't guarantee a link
  // out of a long, sub-grid alley. Preserve every route checked above,
  // even when the other pin ultimately falls back to its exact center.
  const anchors=[plan.exit]
  if(plan.support>1)anchors.push(plan.rally)
  for(const p of plan.posts){anchors.push(p.at);if(p.to)anchors.push(p.to)}
  for(const s of plan.stages)for(const g of s.goals)if(g.kind!=='extract')anchors.push(g.at)
  const sites=anchors.flatMap(centers)
  const startFits=(p,others)=>apart(p,foeCenters,16)&&apart(p,others,3)&&
    others.every(q=>w.nav.reachable(p,q))&&sites.every(q=>w.nav.reachable(p,q))
  const alpha=sample(w,plan.alpha,stream(seed,10),p=>startFits(p,centers(plan.bravo)))
  const bravo=sample(w,plan.bravo,stream(seed,11),p=>startFits(p,[alpha]))
  const starts=[alpha,bravo]
  const reachable=p=>starts.every(s=>w.nav.reachable(s,p))
  const avoidExit=plan.stages.flatMap(stage=>{
    const i=stage.goals.findIndex(g=>g.kind==='extract')
    return i<0?[]:others(stage,i).flatMap(j=>centers(stage.goals[j].at))
  })
  const exit=sample(w,plan.exit,stream(seed,12),p=>apart(p,avoidExit,5)&&reachable(p))
  const rally=plan.support>1?sample(w,plan.rally,stream(seed,13),reachable):alpha
  const posts=[],occupied=postsInPlace.slice()
  for(const [i,post] of plan.posts.entries()){
    if(post.coop&&!coop)continue
    // Leave room for every later center, including overlapping regions.
    const reserved=post.stage?[]:plan.posts.slice(i+1).filter(p=>!p.stage).flatMap(p=>centers(p.at))
    const at=sample(w,post.at,stream(seed,100+i),p=>reachable(p)&&
      (post.stage||apart(p,starts,16)&&apart(p,reserved,1.4)&&apart(p,occupied,1.4))&&
      (!post.to||centers(post.to).every(q=>dist2(p,q)>=1&&w.nav.reachable(p,q))))
    if(!post.stage)occupied.push(at)
    const to=post.to&&sample(w,post.to,stream(seed,130+i),p=>apart(p,[at],1)&&reachable(p)&&w.nav.reachable(at,p))
    const delay=post.stage?post.delay+Math.floor(stream(seed,160+i)()*(plan.jitter+1)):0
    posts.push({at,to,r:post.r,stage:post.stage,trigger:post.trigger,delay,slot:i})
  }
  const stages=plan.stages.map((stage,j)=>{
    const goals=[]
    for(const [i,g] of stage.goals.entries()){
      const reserved=others(stage,i).flatMap(k=>{
        if(stage.goals[k].kind==='extract')return [exit]
        return k<i?[goals[k]]:centers(stage.goals[k].at)
      })
      const p=g.kind==='extract'?exit:sample(w,g.at,stream(seed,200+j*4+i),p=>
        apart(p,reserved,5)&&reachable(p)&&(g.kind!=='disable'||nearestMotor(vehicles,p)))
      const vehicle=g.kind==='disable'?nearestMotor(vehicles,p):null
      if(vehicle)required.add(vehicle)
      goals.push({name:g.name,kind:g.kind,seconds:g.seconds,after:g.after,optional:g.optional,
        ...(g.holdPoint?{holdPoint:true}:{}),...(g.intel?{intel:g.intel}:{}),...p,code:'ABCD'[i],vehicle})
    }
    return {...stage,goals}
  })
  const enabled=vehicles.filter((v,i)=>required.has(v)||plan.vehicles==='all'||
    plan.vehicles==='trucks'&&v.k==='truck'||plan.vehicles==='armor'&&v.k==='armor'||
    plan.vehicles==='random'&&stream(seed,300+i)()<.5)
  for(const stage of stages)for(const g of stage.goals)g.vehicle=g.vehicle?enabled.indexOf(g.vehicle):-1
  const allowed=new Set(enabled)
  const items=map.items.filter(o=>!actors.includes(o.k)&&(!motor(o)||allowed.has(o)))
  for(const o of items){
    if(o.k==='alpha')Object.assign(o,alpha)
    if(o.k==='bravo')Object.assign(o,bravo)
    if(o.k==='extract')Object.assign(o,exit)
  }
  for(const p of posts){
    const o=item(p.to?'patrol':'guard',p.at.x,p.at.z,p.r)
    if(p.to)o.to=p.to
    items.push(o)
  }
  const clock=plan.time==='random'?pick(1,['night','day']):plan.time
  const visibility=plan.mist>=0?pick(2,[plan.visibility,plan.mist]):plan.visibility
  const environment={...map.environment}
  if(visibility!==-1)environment.visibility=visibility
  if(clock!=='map')environment.time=clock
  const operation={name:plan.name,brief:plan.brief??'',template:plan.template,index,seed,level:plan.level,limit:plan.limit,
    cap:plan.cap,interval:plan.interval,recovery:plan.recovery,
    issue:plan.issue==='random'?pick(3,['assault','recon','armor','medical']):plan.issue,
    opposition:plan.opposition==='random'?pick(4,['mixed','rifles','mobile']):plan.opposition,
    vehicles:plan.vehicles,support:coop?0:plan.support,rally,posts,stages}
  if(plan.story)operation.story=plan.story
  operation.limit=safeDuration(w,operation,starts)
  return {items,environment,operation,rebuild:enabled.length!==vehicles.length}
}
