import {locateShot,recentLoss} from '../investigation.js'
import {bearing,diff,dist2,eye,point,pos} from '../world.js'
import {issuePatrol} from '../patrol.js'
import {ENEMY_RANGE,sightLimit} from '../engagement.js'
import {inside} from './format.js'
import {diagnostics,request} from './deployment.js'
import {shelterPlan} from './geometry.js'

export function prepareGarrison(sim,pool,add,buildings){
  const {spec:g,random}=pool
  for(const p of g.posts){
    const u=add('guard',2,-1,p,p.to?bearing(p,p.to):p.r*Math.PI/2)
    u.force=pool;u.cool=random()*.4;u.focus=random()*10
    if(u.patrol)sim.firstPatrols[u.id]=sim.world.nav.path(u,u.patrol)
    sim.guards.push(u);sim.combatants.push(u);pool.units.push(u)
  }
  issuePatrol(sim,pool.units,null)
  pool.starting=pool.deployed=g.posts.length
  for(const {building,count} of g.shelters){
    const room=buildings.get(building)
    const {points,exits}=shelterPlan(sim.world,room,g.area)
    // A deterministic rotation changes which door and bay answer first.
    pool.sources.push({building,at:pos(room.x,room.z),points,exits,remaining:count,
      cursor:Math.floor(random()*points.length),door:Math.floor(random()*exits.length),until:-1})
  }
  pool.cursor=Math.floor(random()*pool.sources.length)
  pool.next=Infinity
  pool.until=-1
}

// An observed casualty can start an investigation, even if the shot was
// suppressed. The witness knows where their comrade fell, not who fired.
export function witnessLoss(sim,victim){
  for(const g of sim.guards){
    if(!g.hp||g.battle||dist2(g,victim)>Math.min(ENEMY_RANGE,sightLimit(sim))**2||
      Math.abs(diff(g.yaw,bearing(g,victim)))>.91||!sim.world.visible(g,victim,eye(g),1.1))continue
    if(g.phase!=='engage'&&!(sim.time<g.heardUntil)){
      g.phase='search';g.look=7;g.routeTime=0;g.last=pos(victim.x,victim.z)
      g.alert=Math.max(.5,g.alert)
    }
    localEvent(sim,victim,'witness')
    break
  }
}

// Only simulated combat calls this. Never relay a reserve's mobilization
// or a presentation event as a second alarm. The sector is a broad phase,
// then each shelter is tested in metres from the actual event origin.
export function localEvent(sim,origin,kind,noise=0){
  if(!sim.forces||sim.status!=='live')return
  const {time}=sim
  for(const pool of sim.forces.locals){
    const g=pool.spec,quiet=kind==='disturbance'||kind==='quietShot'
    const reach=quiet?Math.min(noise,g.response):g.response
    if(dist2(origin,g.area)>(g.area.radius+reach)**2)continue
    // A defender's own gun and a witnessed casualty can raise the alarm,
    // but neither should overwrite a recent bearing to incoming fire.
    const shot=kind==='shot'&&origin.side!==2&&origin.f!==1
    let heard=false
    for(const s of pool.sources){
      if(!s.remaining||dist2(origin,s.at)>reach**2)continue
      heard=true
      if(quiet)continue
      if(shot||!s.alert||time-s.reported>.75&&time>s.bearingUntil){
        if(shot)s.fix=locateShot(sim,s.at,origin,s.fix)
        s.alert=shot?s.fix.point:pos(origin.x,origin.z)
        s.reported=time
        s.bearingUntil=shot?time+10:time
      }
      s.until=time+g.alertFor
    }
    if(!heard)continue
    if(quiet){
      if(pool.until<time){
        pool.awareness='suspicious'
        pool.suspicious=time+6
      }
      continue
    }
    if(pool.until<time){
      pool.awareness='alerted'
      pool.next=time+g.delay
      diagnostics(sim,pool,kind,origin)
    }
    pool.until=time+g.alertFor
    // Keep posts and patrol endpoints. A distant sentry can look toward a
    // disturbance without being given a target or a new march order.
    for(let i=0;i<g.posts.length;i++){
      const u=pool.units[i]
      if(!u.hp||u.phase==='engage'||dist2(u,origin)>reach**2)continue
      u.alert=Math.max(u.alert,.32)
      if(!shot&&!u.patrol)u.interest=bearing(u,origin)
    }
  }
}

// Reinforce only the caller's already alerted shelters. A radio call can
// refresh their search assignment but cannot extend the response radius,
// skip the initial delay, spend a wave or wake another sector.
export function requestAssistance(sim,u,mark){
  const pool=u.force,t=sim.time
  if(pool?.spec.policy!=='garrison'||!pool.remaining||t>pool.until||t<pool.nextCall)return
  let answered=false
  for(const s of pool.sources){
    if(!s.remaining||t>s.until)continue
    s.alert=pos(mark.x,mark.z);s.reported=t;s.bearingUntil=t+5
    s.until=t+pool.spec.alertFor
    answered=true
  }
  if(!answered)return
  pool.nextCall=t+pool.spec.interval
  pool.until=t+pool.spec.alertFor
  diagnostics(sim,pool,'support requested',u,u)
  advanceGarrison(sim,pool)
}

export function advanceGarrison(sim,pool){
  const t=sim.time
  if(t>pool.until){
    pool.pending=0
    pool.awareness=t<pool.suspicious?'suspicious':pool.until>=0&&t<pool.until+12?'searching':'unaware'
    return
  }
  if(!pool.remaining||t+1e-8<pool.next||pool.pending)return
  const available=pool.sources.reduce((n,s)=>n+(s.until>=t?s.remaining:0),0)
  if(!available)return
  const tempo=pool.spec.director?sim.battlefield.director?.reinforcements??1:1
  if(!tempo)return
  request(pool)
  pool.pending=Math.min(pool.pending,available)
  pool.next=t+pool.spec.interval/tempo
  pool.awareness='engaged'
}

// Sweep the reported side of the sector. Spread successive pairs across
// different positions, with a smaller sweep for a cramped checkpoint.
export function investigation(sim,u,from,report){
  const {world}=sim,{random,spec:{area},units}=u.force
  const center=inside(report,area)?report:point(area,bearing(area,report),area.radius*.72)
  const radius=Math.min(36,area.radius*.8)
  for(let i=0;i<12;i++){
    const q=point(center,random()*Math.PI*2,radius*(.26+random()*.74))
    if(!inside(q,area)||dist2(from,q)<Math.min(8,radius*.45)**2||
      recentLoss(sim,q)||world.roomAt(q.x,q.z)||world.blocked(q.x,q.z,.46))continue
    if(units.some(a=>a!==u&&a.hp&&dist2(a.goal??a,q)<Math.min(6,radius*.35)**2))continue
    if(world.nav.reachable(from,q))return q
  }
  return null
}

// Called at the section's staggered perception rate. Finish the door route,
// let cover and combat take priority, then resume a walking search. Once
// the report goes cold the same soldiers patrol the wider settlement.
export function searchSector(sim,u,target){
  const {time}=sim
  if(target){
    u.watch=pos(target.x,target.z);u.reported=time;u.searchUntil=time+u.force.spec.alertFor
  }
  if(u.approach[u.march]||u.returning||u.shelter)return
  const unsafe=recentLoss(sim,u.goal)
  if(!unsafe){
    if(target||u.stress||time<u.searchAt)return
    if(!u.failed&&dist2(u,u.goal)>.85**2&&u.departed>=u.reported)return
    if(!u.searchAt){
      u.searchAt=time+.7+u.force.random()*1.9
      return
    }
  }
  const report=time<u.searchUntil?u.watch:u.force.spec.area
  const goal=investigation(sim,u,u,report)
  if(!goal){u.searchAt=time+1.5;return}
  u.goal=goal;u.departed=time;u.searchAt=0
  u.routeTime=0;u.failed=false;u.lastAdvance=time
}
