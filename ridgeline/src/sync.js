import {bearing,dist2} from './world.js'
import {contact,up} from './ballistics.js'
import {clearShot,assisting} from './combat.js'
import {focusShot,groupOf,groups,seesGuard} from './sim.js'

// Numbers belong to a leader, not to a guard's global unit ID. Bit 0 is
// Pair 1, bit 1 is Pair 2. Each soldier has at most one numbered assignment.
export const createSync=()=>({targets:[],assignments:[0,0,0,0]})
const selected=group=>group===0?3:group
const feedback=(sim,side,text)=>sim.emit('msg',{text,side,topic:'sync'})
const liveGuard=g=>g?.role==='guard'&&g.hp>0
export function liveMask(sim,side,group=0){
  let mask=0
  if(sim.players[side]?.hp>0&&sim.players[side].transport==null)for(const a of sim.squads[side])if(a.hp>0)mask|=1<<groupOf(a)
  return mask&selected(group)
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

// Both the field and map use only human designations. A radio report,
// incoming shot or objective warning cannot reveal a guard's position.
export function guardMarker(sim,side,g){
  if(!liveGuard(g))return null
  return visibleID(sim,side,g)??(g.known>0?{number:0}:null)
}

function sightLine(sim,a,g){
  if(!a.hp||a.rescue!=null||a.attending!=null||assisting(sim,a)||
    a.cool>0||a.reload>0||!a.ammo||a.melee||a.vault||a.zoom)return null
  if(!focusShot(sim.world,a,g))return null
  // Require a clear firing lane before choosing a precise aim point.
  // A second guard can cross the lane even when the terrain is clear.
  const from={x:a.x,z:a.z,y:up(a)},to={x:g.x,z:g.z,y:up(g)-.32}
  if(contact(sim.world,from,to,sim.guards).hit!==g)return null
  to.y=up(g)
  const impact=contact(sim.world,from,to,sim.guards)
  if(impact.hit===g&&impact.head&&clearShot(sim,a,g,to.y))return 'head'
  return clearShot(sim,a,g,to.y-.32)?'body':null
}

// At most 4^4 combinations. Maximize distinct targets covered, then
// minimize crowding and favor the clearest view. Lower numbers break ties in
// roster order, e.g. four clear rifles on three IDs produce 1,1,2,3.
function assign(sim,side){
  const {targets,assignments}=sim.sync[side]
  const options=sim.squads[side].map(a=>{
    const ids=[]
    for(const {number,mask,id} of targets)if(mask & (1<<groupOf(a))){
      const aim=sightLine(sim,a,sim.units[id])
      if(aim)ids.push({number,clear:aim==='head'})
    }
    return ids.length?ids:[{number:0,clear:false}]
  })
  const picks=[],count=[0,0,0,0,0]
  let bestCovered=-1,bestCrowding=Infinity,bestClear=-1
  function visit(slot,covered,crowding,quality){
    if(slot===4){
      if(covered>bestCovered||covered===bestCovered&&
        (crowding<bestCrowding||crowding===bestCrowding&&quality>bestClear)){
        bestCovered=covered;bestCrowding=crowding;bestClear=quality
        for(let i=0;i<4;i++)assignments[i]=picks[i]
      }
      return
    }
    for(const {number,clear} of options[slot]){
      picks[slot]=number
      const prior=count[number]++
      visit(slot+1,covered+(number&&prior===0?1:0),crowding+prior,quality+Number(clear))
      count[number]--
    }
  }
  visit(0,0,0,0)
}

function resetAim(sim,side,k){
  for(const a of sim.squads[side])if(groupOf(a)===k){
    a.target=null;a.aimTarget=null;a.aim=false;a.settle=0
  }
}

// Recheck on the host after movement and casualties. A mark with no firing
// line stays numbered so a moving pair can pick it up en route.
export function updateSync(sim,side){
  const plan=sim.sync[side]
  if(!plan.targets.length)return
  const available=liveMask(sim,side)
  let active=0
  for(const t of plan.targets){
    t.mask&=liveGuard(sim.units[t.id])?available:0
    active|=t.mask
  }
  plan.targets=plan.targets.filter(t=>t.mask)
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
  if(active)assign(sim,side)
  else plan.assignments.fill(0)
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
    sim.message('No IDs for '+groups[group],side)
    return false
  }
  remove(sim,side,mask)
  feedback(sim,side,groups[group]+'  /  IDs cleared')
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
  if(tag && (tag.mask & mask)===mask){
    tag.mask&=~mask
    updateSync(sim,side)
    feedback(sim,side,groups[group]+'  /  ID '+tag.number+' removed')
    sim.emit('ping',{side});sim.stats.commands++
    return true
  }
  const first=!plan.targets.length
  if(tag)tag.mask|=mask
  else{
    const number=[1,2,3,4].find(n=>!plan.targets.some(t=>t.number===n))
    if(!number)return fail('Four IDs in use. Select a numbered guard to remove it.')
    tag={id:g.id,number,mask}
    plan.targets.push(tag)
    plan.targets.sort((a,b)=>a.number-b.number)
  }
  updateSync(sim,side)
  const recipients=sim.squads[side].filter(a=>mask & (1<<groupOf(a)))
  const ready=recipients.filter(a=>plan.assignments[a.slot]===tag.number).length
  const status=ready?ready+' ready':recipients.some(a=>sightLine(sim,a,g))?'All rifles assigned':'No clear shot'
  feedback(sim,side,groups[group]+'  /  ID '+tag.number+' · '+status)
  sim.emit('order',{side,group,cmd:'sync',silent:!first});sim.stats.commands++
  return true
}

// Called only after a real leader shot. Never redirect a blocked rifle to
// another ID in the instant between the final HUD update and the trigger.
export function releaseSync(sim,side){
  const plan=sim.sync[side]
  if(!plan.targets.length||sim.status!=='live'||!sim.players[side]?.hp)return 0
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
