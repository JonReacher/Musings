// Host-only memory. A location can orient, protect or support a soldier.
// Only the normal perception scan can turn it into an aimed engagement.
import {bearing,dist2,point,pos} from './world.js'
import {locateShot,recentLoss} from './investigation.js'
import {inRange} from './engagement.js'
import {requestAssistance} from './forces/garrison.js'

function investigate(u,mark,seconds){
  if(!u.battle){
    if(!u.shelter&&!u.bound&&(!u.last||dist2(u.last,mark)>4**2))u.routeTime=0
    u.last=mark;u.phase='search';u.look=Math.max(u.look,seconds)
    u.alert=Math.max(u.alert,.32)
  }
  u.threat=mark
}

export function listen(sim,u,source,quiet=false){
  const fix=locateShot(sim,u,source,u.suspected)
  if(fix.count===1){
    u.reactAt=sim.time
    u.reviewed=0
    u.loud=false
  }
  u.loud||=!quiet
  u.suspected=fix
  u.heardUntil=sim.time+sim.firefight.silenceSeconds
  if(u.target!=null)return
  investigate(u,fix.point,sim.firefight.silenceSeconds+1)
  if(u.battle&&u.force?.spec.policy==='garrison'){
    u.watch=fix.point;u.reported=sim.time;u.searchUntil=sim.time+u.force.spec.alertFor
  }
}

export function observe(sim,u,mark){
  if(!u.lastSeen||sim.time-u.lastSeen.time>1.5)u.exposedSince=sim.time
  u.lastSeen={time:sim.time,point:mark}
  u.threat=mark
  u.last=mark
  if(u.bound&&dist2(mark,u.bound.mark)>6**2)endBound(u)
}

// Recheck the actual stop, including mobile obstacles, on a changed angle
// or a slow timer. Small bearing corrections must not restart the dash.
function checkShelter(sim,u){
  const s=u.shelter,mark=u.threat
  if(!s?.danger||!mark)return
  const changed=dist2(s.danger,mark)>5**2
  if(!changed&&sim.time<s.checkAt)return
  s.checkAt=sim.time+1
  const w=sim.world,p=s.spot
  if(w.blocked(p.x,p.z,.4)||!w.protected(mark,p,w.height(mark.x,mark.z)+1.62,w.height(p.x,p.z)+1.05)){
    u.shelter=null;u.routeTime=0;u.coverAfter=sim.time
  }else if(changed){
    s.danger=mark
    if(s.phase==='peek'){s.phase='move';s.peek=null;s.until=sim.time+2.5;u.routeTime=0}
  }
}

function endBound(u){
  u.bound=null;u.routeTime=0
}

// A short lateral bound with an unobstructed approach. Never replace an
// authored door, approach leg, patrol endpoint or formation destination.
function maneuver(sim,u,mark,opening){
  const w=sim.world,yaw=bearing(u,mark),sign=(u.id+Math.floor(sim.time/5))%2?1:-1
  for(const side of [sign,-sign]){
    const q=point(u,yaw+side*(opening?1.02:1.48),opening?7:5)
    if(w.blocked(q.x,q.z,.45)||!w.clear(u,q,.4)||recentLoss(sim,q))continue
    const area=u.force?.spec.area
    if(area&&dist2(area,q)>area.radius**2)continue
    if(!w.visible(q,mark,1.05,1.1)&&!w.protected(mark,q,w.height(mark.x,mark.z)+1.62,w.height(q.x,q.z)+1.05))continue
    u.bound={goal:q,until:sim.time+4,mark}
    u.routeTime=0
    return
  }
}

export function boundGoal(sim,u){
  if(!u.bound)return null
  const {goal,until}=u.bound
  if(u.stress||u.shelter||u.returning||sim.time>=until||dist2(u,goal)<.85**2){
    endBound(u)
    return null
  }
  return goal
}

// The first listener to review speaks for nearby posts or its own section.
// Receiving a report cannot trigger another call or count as hearing a shot.
function brief(sim,u,mark,visual,silent){
  const now=sim.time,team=[]
  for(const a of u.group?.units??sim.guards){
    if(!a.hp||a.battle!==u.battle||a.force!==u.force||dist2(a,u)>22**2||a.returning)continue
    if(a!==u&&a.suspected&&now<a.heardUntil&&dist2(mark,a.suspected.point)>12**2)continue
    if(now<a.planUntil&&dist2(a.report.point,mark)<7**2&&(!silent||a.report.silent))continue
    team.push(a)
  }
  if(!team.length)return
  const report={point:pos(mark.x,mark.z),time:now,visual,silent}
  let gunner,mover
  for(const a of team){
    a.areaFire=null
    a.report=report;a.planUntil=now+(silent?3:sim.firefight.suppressSeconds+1)
    if(a.target==null&&(!a.suspected||now>=a.heardUntil||visual))investigate(a,report.point,4)
    if(a.bound||a.stress||a.reload||!a.ammo||a.approach?.[a.march])continue
    if(!gunner||a.kit==='support'||gunner.patrol&&!a.patrol)gunner=a
  }
  // Do not blind-fire after a lone noise, a suppressed disturbance or
  // prolonged silence. Assign one covering weapon, with a rifle as backup.
  if(gunner&&!silent&&(visual||u.loud)&&inRange(sim,gunner,mark)&&
    !sim.world.protected(gunner,mark,sim.world.height(gunner.x,gunner.z)+1.05,sim.world.height(mark.x,mark.z)+1.1)){
    gunner.areaFire={mark:report.point,until:now+sim.firefight.suppressSeconds}
  }
  for(const a of team){
    if(a===gunner||a.shelter||a.stress||a.reload||a.bound||a.approach?.[a.march]||
      !(a.patrol||a.battle)||dist2(a,mark)<10**2)continue
    if(!mover||a.kit==='engineer')mover=a
  }
  if(mover&&(silent||gunner?.areaFire?.until>now||gunner?.target!=null))maneuver(sim,mover,mark,silent)
  if(!silent&&u.loud&&u.suspected?.count>=3)requestAssistance(sim,u,report.point)
}

// Invoked at the existing guard/section perception cadence, never per frame.
export function reassess(sim,u){
  checkShelter(sim,u)
  const {time}=sim,fix=u.suspected,seen=u.lastSeen
  const silent=fix&&time>=u.heardUntil
  const review=fix&&(silent?!fix.closed:fix.count-u.reviewed>=3)
  const lost=seen&&u.target==null&&!seen.shared&&time-seen.time<2
  if(!review&&!lost)return
  if(review){
    u.reviewed=fix.count
    if(silent)fix.closed=true
  }
  if(lost)seen.shared=true
  const visual=!!seen&&time-seen.time<2&&(!fix||seen.time>=fix.time)
  if(silent&&visual&&!lost)return
  const mark=visual?seen.point:fix.point
  if(time<u.planUntil&&u.report&&dist2(mark,u.report.point)<7**2&&(!silent||u.report.silent))return
  if(u.battle&&(!u.force||u.force.spec.director)&&sim.battlefield.director?.phase==='lull')return
  u.planUntil=0
  brief(sim,u,mark,visual,!!silent&&!visual)
}

export function defensive(sim,u){
  // The initiating round gets its first sweep before anyone can duck.
  return u.target==null&&(sim.time>u.reactAt&&sim.time<u.heardUntil||sim.time<u.planUntil)
}
export function fireMark(sim,u){
  const order=u.areaFire
  if(!order||u.battle&&(!u.force||u.force.spec.director)&&sim.battlefield.director?.phase==='lull'||
    u.target!=null||u.stress||sim.time>=order.until||u.bound||
    dist2(order.mark,u.threat??order.mark)>7**2)return null
  return order.mark
}
