import {defensive,fireMark,boundGoal} from '../response.js'
import {bearing,clamp,diff,dist2} from '../world.js'
import {coverSpot,peekSpot} from '../tactics.js'
import {marchGoal} from './entry.js'

// Steer consumes nodes within 22 cm. Settle just outside that tolerance.
const REACHED=.24
export const CONTACT_RANGE=48

// Stagger bounds across sections. One pair can cross at a run while
// the other works forward with rifles up. Break ranks for close contact.
function covering(sim,u,target){
  const g=u.group
  if(u.stress||dist2(u,u.last??target)<12**2||dist2(u,u.goal)<2**2)return true
  const urgent=g.order==='contest'&&sim.territory.held>=sim.battlefield.config.territory.hold/2
  const pair=Math.floor(sim.time/2.8+g.index*.73+g.f)%2
  return pair===(u.rank>>1)&&(!urgent||u.rank%2)
}

// Search at perception rate. Only take cover we can reach in one dash,
// and remember the observed angle rather than tracking through the wall.
export function seekCover(sim,u,target){
  const {time,battlefield:b}=sim
  if(!b.coverBudget||u.shelter||time<u.coverAfter||u.returning)return
  const low=defensive(sim,u)
  const danger=(u.stress||low)&&u.threat||target
  if(!danger||u.bound||!low&&!u.stress&&!covering(sim,u,target))return
  b.coverBudget--
  const taken=[]
  for(const ally of b.teams[u.group.f]){
    if(ally!==u&&ally.hp&&ally.shelter)taken.push(ally.shelter.spot)
  }
  const spot=coverSpot(sim,u,danger,7,taken,true)
  u.coverAfter=time+1.2
  if(!spot)return
  const last={x:danger.x,z:danger.z,crouch:danger.crouch,prone:danger.prone}
  u.shelter={spot,danger:last,phase:'move',until:time+2.6}
  u.routeTime=0
}

function shelterGoal(sim,u){
  const {time,world,battlefield:b}=sim,s=u.shelter
  if(!s)return null
  if(s.phase==='peek'&&(u.hit||u.pinTime>.8||u.reload)){
    s.phase='move'
    s.peek=null
    s.until=time+2.6
    u.routeTime=0
  }
  if(s.phase==='move'&&dist2(u,s.spot)<REACHED**2){
    s.phase='duck'
    s.until=time+.45+b.random()*.45
    u.routeTime=0
  }
  if(!u.returning){
    if(time<s.until)return s.peek??s.spot
    if(s.phase==='duck'){
      if((u.stress>.65||u.reload)&&time<s.until+1.5)return s.spot
      s.peek=peekSpot(world,u,s.danger,true)
      if(s.peek){
        s.phase='peek'
        s.until=time+1.9+Math.sqrt(dist2(u,s.peek))/1.6
        u.routeTime=0
        return s.peek
      }
    }
  }
  // A blocked dash, a blind corner or the end of a burst releases the
  // position. Resume the original march from here, never from the gate.
  u.shelter=null
  u.coverAfter=time+(u.stress?.4:1.8)
  u.routeTime=0
  return null
}

export function advanceSection(sim,u,dt){
  const {time,battlefield:b}=sim,g=u.group,target=sim.units[u.target]
  const base=u.base??b.config.bases[g.f],cover=shelterGoal(sim,u)
  const move=boundGoal(sim,u)
  const goal=cover||move||(u.returning?base:marchGoal(sim,u))
  const d=dist2(u,goal),tolerance=cover?REACHED:.85,hold=d<tolerance**2
  const duck=u.shelter?.phase==='duck',peek=u.shelter?.phase==='peek'
  const dash=cover&&!peek&&!duck&&d>2.4**2
  const ready=!u.returning&&!duck&&!dash
  const fire=ready&&target?.hp&&(!!cover||hold||covering(sim,u,target))
  const mark=fireMark(sim,u)??(u.rank===3&&g.until>time&&!(time<u.planUntil)?g.last:null)
  const suppress=ready&&!target&&mark&&dist2(u,mark)<CONTACT_RANGE**2
  u.crouch=!!(hold||!u.returning&&!dash&&(cover||fire||suppress||u.stress||defensive(sim,u)))
  u.sprinting=false

  // Steer first so the shot uses the new crouched muzzle, the actual
  // movement penalty and a fresh check of the lane past nearby allies.
  if(!hold&&!(u.failed&&u.routeTime>0)){
    const plan=!u.routeTime||!u.path.length
    if(!plan||b.navBudget){
      if(plan)b.navBudget--
      const search=u.force?.spec.policy==='garrison'&&!target&&!u.returning&&!u.approach[u.march]
      const speed=u.crouch?(u.stress?1.35:1.8):dash?6.1:search?2.35:5.65+(g.index%3)*.22-u.rank*.22
      sim.steer(u,goal,speed,dt,tolerance,!fire&&!suppress&&!peek)
      u.sprinting=!u.crouch&&u.moving>4.5
    }
  }
  if(fire&&sim.engage(u,target,dt,true))return
  if(suppress&&sim.engage(u,null,dt,true,mark))return
  u.aim=false;u.aimTarget=null;u.burst=0
  if(hold||peek){
    const watch=u.shelter?.danger??(defensive(sim,u)?u.threat:null)??u.watch??b.config.bases[1-g.f]
    u.yaw+=clamp(diff(bearing(u,watch),u.yaw),-2*dt,2*dt)
    if(hold&&u.force)u.phase=target?'engage':'search'
    else if(hold&&b.points[g.point].owner===g.f)u.phase='defend'
  }
}
