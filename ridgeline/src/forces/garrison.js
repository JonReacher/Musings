import {bearing,diff,dist2,eye,point,pos} from '../world.js'
import {issuePatrol} from '../patrol.js'
import {ENEMY_RANGE} from '../engagement.js'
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
    if(!g.hp||g.battle||dist2(g,victim)>ENEMY_RANGE**2||
      Math.abs(diff(g.yaw,bearing(g,victim)))>.91||!sim.world.visible(g,victim,eye(g),1.1))continue
    if(g.phase!=='engage'){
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
    const g=pool.spec,quiet=kind==='disturbance'
    const reach=quiet?Math.min(noise,g.response):g.response
    if(dist2(origin,g.area)>(g.area.radius+reach)**2)continue
    let heard=false
    for(const s of pool.sources){
      if(!s.remaining||dist2(origin,s.at)>reach**2)continue
      heard=true
      if(quiet)continue
      if(!s.alert||time-s.reported>.75){
        s.alert=pos(origin.x,origin.z)
        s.reported=time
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
      if(!u.patrol)u.interest=bearing(u,origin)
    }
  }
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

// Search a reachable part of the local sector near the sound. Never feed
// a player reference into section contact or tracking.
export function investigation(world,source,pool){
  const {area}=pool.spec,{alert}=source
  const center=inside(alert,area)?alert:point(area,bearing(area,alert),area.radius*.8)
  for(let i=0;i<5;i++){
    const q=point(center,pool.random()*Math.PI*2,3+pool.random()*6)
    if(inside(q,area)&&!world.roomAt(q.x,q.z)&&!world.blocked(q.x,q.z,.46)&&
      world.nav.reachable(source.exit,q))return q
  }
  return source.exit
}
