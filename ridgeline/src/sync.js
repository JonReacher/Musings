import {groupOf,groupName} from './squad.js'
import {spots,answering} from './engagement.js'
import {sightAngles} from './handling.js'
import {bearing,diff,dist,dist2,eyes,point} from './world.js'
import {contact,up} from './ballistics.js'
import {clearShot,assisting} from './combat.js'
import {focusShot,seesGuard} from './sim.js'

// Numbers belong to a leader, not to a guard's global unit ID. Bit 0 is
// the first group, bit 1 the second. Each soldier has at most one numbered assignment.
export const createSync=(count=4)=>({targets:[],player:0,assignments:Array(count).fill(0)})
const selected=group=>group===0?3:group
const feedback=(sim,side,text)=>sim.emit('msg',{text,side,topic:'sync'})
const liveGuard=g=>g?.role==='guard'&&g.hp>0
export function liveMask(sim,side,group=0){
  let mask=0
  if(!sim.players[side]?.hp||sim.players[side].transport!=null)return 0
  for(const a of sim.squads[side])if(a.hp>0)mask|=1<<groupOf(a)
  // A lone leader still has one personal mark, but no pair to address.
  return !mask&&!group?3:mask&selected(group)
}

export function assignedGuard(sim,a){
  const plan=sim.sync[a.side],number=plan?.assignments[a.slot]
  if(!number)return null
  const g=sim.units[plan.targets.find(t=>t.number===number)?.id]
  return liveGuard(g)?g:null
}

// A mark persists while the target is out of sight. Its on-screen position
// may only follow a live sighting, a legacy shared ping or a ready rifle.
export function visibleID(sim,side,g){
  const plan=sim.sync[side],tag=plan.targets.find(t=>t.id===g.id)
  if(!tag||!liveGuard(g))return null
  const ready=plan.assignments.includes(tag.number)
  if(!ready&&!(g.known>0)&&!(tag.auto&&sim.squads[side].some(a=>spots(sim,a,g)))&&!seesGuard(sim.world,sim.players[side],g))return null
  return {number:tag.number,ready}
}

// The field and map share the same sight checks for both kinds of ID.
export function guardMarker(sim,side,g){
  if(!liveGuard(g))return null
  return visibleID(sim,side,g)??(g.known>0?{number:0}:null)
}

function sightLine(sim,a,g){
  if(!a.hp||a.transport!=null||a.rescue!=null||a.attending!=null||assisting(sim,a)||
    a.cool>0||a.reload>0||!a.ammo||a.melee||a.vault||a.zoom)return null
  // Trace both heights independently. Low cover may leave only the head
  // exposed, and a crossing guard can block an otherwise clear sightline.
  const from={x:a.x,z:a.z,y:up(a)},to={x:g.x,z:g.z,y:up(g)}
  if(focusShot(sim.world,a,g,0)&&clearShot(sim,a,g,to.y)){
    const impact=contact(sim.world,from,to,sim.guards)
    if(impact.hit===g&&impact.head)return 'head'
  }
  to.y-=.32
  return focusShot(sim.world,a,g)&&clearShot(sim,a,g,to.y)&&
    contact(sim.world,from,to,sim.guards).hit===g?'body':null
}

// Reserve the guard under the actual sight before recoil. Prefer an exact
// intersection, then the closest visible silhouette within a small cone.
function playerID(sim,side,targets,angles){
  if(targets.length<2)return 0
  const p=sim.players[side],from=eyes(p),{yaw,pitch}=angles??sightAngles(p)
  const far={...point(from,yaw,sim.world.sight),y:from.y+Math.tan(pitch)*sim.world.sight}
  const hit=contact(sim.world,from,far,sim.guards).hit
  if(hit)return targets.find(t=>t.id===hit.id)?.number??0
  let best=Infinity,number=0
  for(const t of targets){
    const g=sim.units[t.id],d=dist(from,g)
    if(d>sim.world.sight)continue
    const x=Math.abs(diff(bearing(from,g),yaw))
    const y=Math.max(0,Math.abs(pitch-Math.atan2(up(g)-.68-from.y,d))-Math.atan2(.78,d))
    const error=x*x+y*y
    if(error<best&&error<(.055+Math.atan2(.335,d))**2&&seesGuard(sim.world,p,g)){
      best=error;number=t.number
    }
  }
  return number
}

// Up to four rifles and five IDs. Try skipping a slot too, so a soldier with
// one possible shot can take it even if another rifle can see every ID.
function assign(sim,side,angles){
  const plan=sim.sync[side],{targets,assignments}=plan
  const single=targets.length===1
  plan.player=playerID(sim,side,targets,angles)
  const options=sim.squads[side].map(a=>{
    const ids=[]
    for(const {number,mask,id} of targets)if(number!==plan.player&&mask & (1<<groupOf(a))){
      const aim=sightLine(sim,a,sim.units[id])
      if(aim)ids.push({number,clear:aim==='head'})
    }
    return ids
  })
  if(single){
    options.forEach((list,i)=>assignments[i]=list[0]?.number||0)
    return
  }
  const picks=[]
  let best=-1
  function visit(slot,used,count,score){
    if(slot===options.length){
      if(score>best){
        best=score
        for(let i=0;i<slot;i++)assignments[i]=picks[i]
      }
      return
    }
    if(count<targets.length-1)for(const {number,clear} of options[slot]){
      const bit=1<<number
      if(used&bit)continue
      picks[slot]=number
      visit(slot+1,used|bit,count+1,score+10+Number(clear))
    }
    picks[slot]=0
    visit(slot+1,used,count,score)
  }
  visit(0,0,0,0)
}

export const capacity=(sim,side)=>sim.rosters[side]?.filter(u=>u.hp>0&&!u.waiting).length??0
function addID(plan,id,mask,auto=false){
  const number=[1,2,3,4,5].find(n=>!plan.targets.some(t=>t.number===n))
  const tag={id,number,mask}
  if(auto)tag.auto=true
  plan.targets.push(tag)
  plan.targets.sort((a,b)=>a.number-b.number)
  return tag
}

// Passive sightings must not replace explicit orders or prevent self-defence.
// A cleared or spent contact has to leave sight before it can be called again.
export function scanContacts(sim,side){
  const p=sim.players[side],plan=sim.sync[side],contacts=sim.contacts[side]
  if(!p.hp||p.transport!=null)return
  let mask=0
  for(const [k,o] of sim.teams[side].entries()){
    if(['return','sync'].includes(o.roe)&&!['recon','focus','suppress'].includes(o.mode))mask|=1<<k
  }
  mask&=liveMask(sim,side)
  const manual=plan.targets.some(t=>!t.auto)
  const seen=new Set()
  for(const g of sim.guards){
    if(!g.hp||!sim.squads[side].some(a=>spots(sim,a,g)))continue
    seen.add(g.id)
    if(!contacts.has(g.id))contacts.set(g.id,sim.time)
    if(manual){contacts.set(g.id,null);continue}
    const start=contacts.get(g.id)
    if(!mask||start===null||sim.time-start<.35||answering(sim,p,g)||
      plan.targets.length>=capacity(sim,side)||plan.targets.some(t=>t.id===g.id))continue
    addID(plan,g.id,mask,true)
    contacts.set(g.id,null)
  }
  for(const id of contacts.keys())if(!seen.has(id))contacts.delete(id)
  for(const t of plan.targets)if(t.auto){
    t.mask&=seen.has(t.id)&&!answering(sim,p,sim.units[t.id])?mask:0
  }
}

// A shared ping or scanner can add a mark, never toggle an existing one off.
export function markGuard(sim,side,g){
  const plan=sim.sync[side],mask=liveMask(sim,side)
  if(!mask||!liveGuard(g))return
  const tag=plan.targets.find(t=>t.id===g.id)
  if(tag){if(tag.auto)tag.mask=mask;delete tag.auto}
  else{
    if(!makeRoom(sim,side))return
    addID(plan,g.id,mask)
  }
  sim.contacts[side].set(g.id,null)
  updateSync(sim,side)
}

function makeRoom(sim,side){
  const plan=sim.sync[side]
  if(plan.targets.length<capacity(sim,side))return true
  const index=plan.targets.findLastIndex(t=>t.auto)
  if(index<0)return false
  plan.targets.splice(index,1)
  return true
}

function resetAim(sim,side,k){
  for(const a of sim.squads[side])if(groupOf(a)===k){
    a.target=null;a.aimTarget=null;a.aim=false;a.settle=0
  }
}

// Recheck on the host after movement and casualties. A mark with no firing
// line stays numbered so a moving pair can pick it up en route.
export function updateSync(sim,side,angles){
  const plan=sim.sync[side]
  if(!plan.targets.length)return
  const available=liveMask(sim,side)
  const limit=capacity(sim,side)
  for(const t of plan.targets)t.mask&=liveGuard(sim.units[t.id])?available:0
  plan.targets=plan.targets.filter(t=>t.mask)
  while(plan.targets.length>limit){
    const index=plan.targets.findLastIndex(t=>t.auto)
    plan.targets.splice(index,1)
  }
  let active=0
  for(const t of plan.targets)if(!t.auto)active|=t.mask
  for(const [k,o] of sim.teams[side].entries()){
    if(active & (1<<k)){
      if(o.preSync!=null)continue
      o.preSync=o.roe;o.roe='sync'
      // A focus or suppression order otherwise bypasses the fire rule.
      if(o.mode==='focus'||o.mode==='suppress'){
        o.mode='hold';o.mark=null;o.target=null
      }
    }else{
      if(o.preSync==null)continue
      if(o.roe==='sync')o.roe=o.preSync
      delete o.preSync
    }
    resetAim(sim,side,k)
  }
  if(plan.targets.length)assign(sim,side,angles)
  else{plan.assignments.fill(0);plan.player=0}
}

function remove(sim,side,mask){
  for(const t of sim.sync[side].targets)t.mask&=~mask
  updateSync(sim,side)
}

// Explicit orders can replace a pair's rule without canceling its partner.
export function dropSyncPair(sim,side,k){
  remove(sim,side,1<<k)
}

export function clearSync(sim,side,group=0){
  if(sim.status!=='live'||!sim.players[side]?.hp||![0,1,2].includes(group))return false
  const mask=selected(group)
  if(!sim.sync[side].targets.some(t=>t.mask & mask)){
    sim.message('No IDs for '+groupName(sim,side,group),side)
    return false
  }
  remove(sim,side,mask)
  feedback(sim,side,groupName(sim,side,group)+'  /  IDs cleared')
  sim.emit('ping',{side});sim.stats.commands++
  return true
}

export function identify(sim,side,group,point){
  const p=sim.players[side]
  if(sim.status!=='live'||!p||![0,1,2].includes(group))return false
  const fail=text=>{sim.message(text,side);return false}
  if(!p.hp)return fail('Wait for a revive to issue orders')
  const g=Number.isSafeInteger(point?.id)&&sim.units[point.id]
  if(!liveGuard(g)||!Number.isFinite(point.x)||!Number.isFinite(point.z)||dist2(g,point)>9||
    dist2(p,g)>sim.world.sight**2||!seesGuard(sim.world,p,g))return fail('Aim at a visible guard to assign an ID')
  updateSync(sim,side)
  const mask=liveMask(sim,side,group),plan=sim.sync[side]
  if(!mask)return fail('No soldier available')
  let tag=plan.targets.find(t=>t.id===g.id)
  sim.contacts[side].set(g.id,null)
  if(tag&&!tag.auto&&(tag.mask & mask)===mask){
    tag.mask&=~mask
    updateSync(sim,side)
    feedback(sim,side,groupName(sim,side,group)+'  /  ID '+tag.number+' removed')
    sim.emit('ping',{side});sim.stats.commands++
    return true
  }
  const first=!plan.targets.some(t=>!t.auto)
  if(tag){tag.mask=tag.auto?mask:tag.mask|mask;delete tag.auto}
  else{
    if(!makeRoom(sim,side))return fail('All IDs in use. Remove a mark to free a slot.')
    tag=addID(plan,g.id,mask)
  }
  updateSync(sim,side)
  const recipients=sim.squads[side].filter(a=>mask & (1<<groupOf(a)))
  const ready=recipients.filter(a=>plan.assignments[a.slot]===tag.number).length
  const status=plan.player===tag.number?'Your target':ready?ready+' ready':recipients.some(a=>sightLine(sim,a,g))?'All rifles assigned':'No clear shot'
  feedback(sim,side,groupName(sim,side,group)+'  /  ID '+tag.number+' · '+status)
  sim.emit('order',{side,group,cmd:'sync',silent:!first});sim.stats.commands++
  return true
}

// Re-solve at discharge, after the last movement and before applying recoil to the reticle.
export function releaseSync(sim,side,angles){
  const plan=sim.sync[side]
  if(!plan.targets.length||sim.status!=='live'||!sim.players[side]?.hp)return 0
  updateSync(sim,side,angles)
  if(!plan.targets.length)return 0
  let fired=0
  for(const a of sim.squads[side]){
    const g=assignedGuard(sim,a),aim=g&&sightLine(sim,a,g)
    if(!aim)continue
    a.yaw=bearing(a,g)
    if(sim.fireAI(a,g,null,aim))fired++
  }
  remove(sim,side,3)
  feedback(sim,side,fired?'Sync shot  /  '+fired+(fired===1?' rifle':' rifles'):'Sync shot  /  No clear shot')
  return fired
}
