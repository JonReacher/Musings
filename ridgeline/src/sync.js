import {countdown} from './firing.js'
import {groupOf,groupName} from './squad.js'
import {sightAngles} from './handling.js'
import {bearing,diff,dist,dist2,eyes,point} from './world.js'
import {contact,up} from './ballistics.js'
import {clearShot,assisting} from './combat.js'
import {sightLimit} from './engagement.js'
import {focusShot,seesGuard} from './sim.js'

// Numbers belong to a leader, not to a guard's global unit ID. Bit 0 is
// the first group, bit 1 the second. Each soldier has at most one numbered assignment.
export const createSync=(count=4)=>({targets:[],player:0,assignments:Array(count).fill(0)})
const selected=group=>group===0?3:group
const feedback=(sim,side,text)=>sim.emit('msg',{text,side,topic:'sync'})
const liveGuard=g=>g?.role==='guard'&&g.hp>0&&!g.dead&&!g.waiting

// Both HUDs see the longest remaining mark. Only the originating squad
// can use its own clock for attention, even after a simultaneous tag.
export function markContact(g,side,seconds,tagged){
  const marks=g.marks??=[0,0]
  marks[side]=Math.max(marks[side],seconds)
  g.known=Math.max(...marks)
  if(tagged)g.tagged=Math.max(g.tagged,seconds)
}
export function ageMarks(g,dt){
  g.known=countdown(g.known,dt)
  g.tagged=countdown(g.tagged,dt)
  if(!g.known)g.marks=null
  else if(g.marks){
    for(let side=0;side<2;side++)g.marks[side]=countdown(g.marks[side],dt)
  }
}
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
  if(!ready&&!(g.known>0)&&!seesGuard(sim.world,sim.players[side],g))return null
  return {number:tag.number,ready}
}

// The field and map share the same sight checks for both kinds of ID.
export function guardMarker(sim,side,g){
  if(!liveGuard(g)||sim.units[g.id]!==g)return null
  const local=visibleID(sim,side,g)
  if(local)return local
  // A partner's ID is a plain contact, never a local number or a ready rifle.
  if(g.known>0||sim.coop&&visibleID(sim,1-side,g))return {number:0}
  return null
}

function sightLine(sim,a,g){
  if(!a.hp||a.bandage||dist2(a,g)>sightLimit(sim)**2||a.transport!=null||a.rescue!=null||a.attending!=null||assisting(sim,a)||
    a.cool>0||a.reload>0||!a.ammo||a.melee||a.vault||a.zoom)return null
  // Trace both heights independently. Low cover may leave only the head
  // exposed, and a crossing guard can block an otherwise clear sightline.
  const from={x:a.x,z:a.z,y:up(a)},to={x:g.x,z:g.z,y:up(g)}
  if(focusShot(sim.world,a,g,0,sim.squadRange)&&clearShot(sim,a,g,to.y)){
    const impact=contact(sim.world,from,to,sim.guards)
    if(impact.hit===g&&impact.head)return 'head'
  }
  to.y-=.32
  return focusShot(sim.world,a,g,undefined,sim.squadRange)&&clearShot(sim,a,g,to.y)&&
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
function addID(plan,id,mask){
  const number=[1,2,3,4,5].find(n=>!plan.targets.some(t=>t.number===n))
  const tag={id,number,mask}
  plan.targets.push(tag)
  plan.targets.sort((a,b)=>a.number-b.number)
  return tag
}

// A shared ping or scanner can add a mark, never toggle an existing one off.
export function markGuard(sim,side,g){
  const plan=sim.sync[side],mask=liveMask(sim,side)
  if(!mask||!liveGuard(g))return
  const tag=plan.targets.find(t=>t.id===g.id)
  if(!tag){
    if(plan.targets.length>=capacity(sim,side))return
    addID(plan,g.id,mask).timed=true
  }
  updateSync(sim,side)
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
  for(const t of plan.targets){
    const g=sim.units[t.id]
    t.mask&=liveGuard(g)&&(!t.timed||g.marks?.[side]>0)?available:0
  }
  plan.targets=plan.targets.filter(t=>t.mask)
  if(plan.targets.length>limit)plan.targets.length=limit
  // A volley reserves rifles without changing their normal fire rule,
  // even if the player edits that rule or sends a new route while aiming.
  let active=0
  for(const t of plan.targets)active|=t.mask
  for(const [k,o] of sim.teams[side].entries()){
    const reserved=!!(active & (1<<k))
    if(reserved!==(o.preSync!=null))resetAim(sim,side,k)
    if(reserved)o.preSync=o.roe
    else delete o.preSync
  }
  if(plan.targets.length)assign(sim,side,angles)
  else{plan.assignments.fill(0);plan.player=0}
}

// Removing the last assignment explicitly also retracts that leader's
// mark. Firing a volley releases the rifles but leaves optical tags up.
function unmark(sim,side,t,mask){
  t.mask&=~mask
  if(t.mask)return
  const g=sim.units[t.id]
  if(!g?.marks)return
  g.marks[side]=0
  g.known=g.marks[1-side]
  g.tagged=Math.min(g.tagged,g.known)
  if(!g.known)g.marks=null
  if(sim.pings[side]?.id===t.id)sim.pings[side]=null
}

export function clearSync(sim,side,group=0){
  if(sim.status!=='live'||!sim.players[side]?.hp||![0,1,2].includes(group))return false
  const mask=selected(group)
  if(!sim.sync[side].targets.some(t=>t.mask & mask)){
    sim.message('No IDs for '+groupName(sim,side,group),side)
    return false
  }
  for(const t of sim.sync[side].targets)unmark(sim,side,t,mask)
  updateSync(sim,side)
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
  if(tag&&(tag.mask & mask)===mask){
    unmark(sim,side,tag,mask)
    updateSync(sim,side)
    feedback(sim,side,groupName(sim,side,group)+'  /  ID '+tag.number+' removed')
    sim.emit('ping',{side});sim.stats.commands++
    return true
  }
  const first=!plan.targets.length
  if(tag){tag.mask|=mask;delete tag.timed}
  else{
    if(plan.targets.length>=capacity(sim,side))return fail('All IDs in use. Remove a mark to free a slot.')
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
  for(const t of plan.targets)t.mask=0
  updateSync(sim,side)
  feedback(sim,side,fired?'Sync shot  /  '+fired+(fired===1?' rifle':' rifles'):'Sync shot  /  No clear shot')
  return fired
}
