import {unsafeEntry} from '../investigation.js'
import {bearing,dist2,rng} from '../world.js'
import {accessible,entryProblem,exposed} from './access.js'
import {inside} from './format.js'

// Only the host services requests. No callbacks or world objects in this
// state. The existing solo checkpoint copier preserves slot identities,
// cached routes and the independent, rewindable random streams.
export function createDeployment(forces,debug=false){
  const groups=forces.groups.filter(g=>g.enabled).map(spec=>({
    spec,f:+(spec.faction==='enemy'),remaining:spec.reserve,replacements:spec.replacements??0,
    units:[],sources:[],paths:new Map(),random:rng(spec.seed,true),cursor:0,
    next:spec.interval,pending:0,retry:0,deployed:0,starting:0,waves:0,awareness:'unaware'
  }))
  return {groups,locals:groups.filter(p=>p.spec.policy==='garrison'),fields:groups.filter(p=>p.spec.policy==='territorial'),
    cap:forces.cap,cursor:0,trace:debug?[]:null}
}

export function diagnostics(sim,pool,reason,at,unit){
  const log=sim.forces.trace
  if(!log)return
  if(log.length>=256)log.shift()
  log.push({time:sim.time,group:pool.spec.id,reason,remaining:pool.remaining,
    active:pool.units.filter(u=>u.hp>0).length,cap:pool.spec.cap,
    ...(at&&{x:at.x,z:at.z}),...(unit&&{slot:unit.id})})
}
export function forceStatus(sim){
  if(!sim.forces)return
  return {cap:sim.forces.cap,groups:sim.forces.groups.map(p=>({
    id:p.spec.id,policy:p.spec.policy,faction:p.spec.faction,remaining:p.remaining,
    replacements:p.replacements,deployed:p.deployed,starting:p.starting,
    pending:p.pending,waves:p.waves,awareness:p.awareness,cap:p.spec.cap,
    active:p.units.filter(u=>u.hp>0).map(u=>({id:u.id,x:u.x,z:u.z,leg:u.march,phase:u.phase,
      section:u.group?.index,role:u.patrol?'patrol':u.battle?'section':'sentry'}))
  })),trace:sim.forces.trace}
}

// Missed intervals cannot accumulate a backlog or reserve a vacancy.
// An unfinished wave stays queued without drawing a single additional seat.
export function request(pool){
  if(pool.pending||!pool.remaining)return false
  pool.pending=Math.min(pool.spec.wave,pool.remaining)
  pool.inWave=0
  return true
}

const living=u=>u.hp>0&&!u.waiting&&!u.dead
export function capacity(sim){
  let space=sim.forces.cap
  for(const u of sim.combatants)if(u.side>=2&&living(u))space--
  return space
}

function allowed(sim,pool,source,q,opening){
  const g=pool.spec,w=sim.world
  if(g.policy==='garrison'){
    if(!source.remaining||!source.alert||source.until<sim.time)return 'quiet'
    if(w.roomAt(q.x,q.z)?.forceId!==source.building||!inside(q,g.area))return 'shelter'
  }else{
    const gate=source.gate
    if(!inside(q,gate)||w.roomAt(q.x,q.z))return 'outside'
    if((!opening||sim.time>0)&&dist2(q,g.area)<(g.area.radius+g.setback)**2)return 'setback'
    if(w.blocked(gate.x,gate.z,.41)||!w.clear(q,gate,.36))return 'gate'
  }
  return entryProblem(sim,q,g.clearance,opening&&sim.time===0)
}

// Candidates are compiled from the assigned shelters or staging areas.
// Always recheck the complete exit/approach against current traffic. A
// successful path is reusable, but a cached path is never permission.
function pathOpen(sim,paths,source,q,u){
  const {world}=sim
  if(source.building){
    const {exits}=source
    for(let i=0;i<exits.length;i++){
      const {door,exit}=exits[source.door++%exits.length]
      if(unsafeEntry(sim,exit)||world.blocked(exit.x,exit.z,.42)||!world.clear(door,exit,.38)||!accessible(world,paths,q,door))continue
      source.exit=exit
      source.via=[door,exit]
      return true
    }
    return false
  }
  let from=source.gate??q
  for(const to of source.via){
    if(!accessible(world,paths,from,to))return false
    from=to
  }
  const front=u.force?.front
  if(!front)return true
  // The first-choice destination can be occupied by a moving vehicle.
  // Accept only a live approach to this formation's own tactical points.
  for(let i=0;i<front.points.length;i++){
    const index=(u.group.point+i)%front.points.length
    if(!accessible(world,paths,from,front.points[index]))continue
    source.destination=index
    return true
  }
  return false
}

function slot(pool,time,sim){
  const list=pool.units
  let ready=null,space=pool.spec.cap
  if(pool.spec.includeSquads)for(const u of sim.friendlies)if(!u.dead||u.waiting&&sim.operation?.support>1)space--
  for(const u of list){
    if(living(u))space--
    else if(!ready&&u.force===pool&&u.battle&&u.dead&&u.returnAt<=time)ready=u
  }
  return space>0&&ready
}

// One activation is atomic. Never charge a rejected candidate, an occupied
// slot, a repeated request, or a request belonging to another group.
export function admit(sim,pool,activate,opening=false){
  const {time}=sim
  if(!sim.forces.groups.includes(pool)||sim.status!=='live'||
    (opening?pool.spec.policy!=='territorial'||pool.starting>=(pool.openingSize??pool.spec.start):!pool.pending||!pool.remaining))return false
  const u=slot(pool,time,sim)
  if(!u||capacity(sim)<=0){
    diagnostics(sim,pool,u===false?'group cap':u?'map cap':'no slot')
    return false
  }
  const sources=opening&&time===0?pool.assembly:pool.sources
  if(!sources?.length)return false
  let reason='no candidate',q
  // A blocked building cannot monopolize a tick. Keep cursors moving so
  // crowded gates and large interiors get another sample next time.
  const budget=opening&&time===0?Math.max(...sources.map(s=>s.points.length))*sources.length:Math.min(8,sources.length*3)
  for(let i=0;i<budget;i++){
    const source=sources[pool.cursor++%sources.length]
    if(!source.points.length)continue
    q=source.points[source.cursor++%source.points.length]
    reason=allowed(sim,pool,source,q,opening)
    if(reason)continue
    if(!pathOpen(sim,pool.paths,source,q,u)){reason='route';continue}
    activate(sim,u,q,source,opening)
    if(!living(u))throw Error('Force activation did not occupy slot '+u.id)
    pool.deployed++
    if(opening){pool.starting++;pool.opening=pool.starting<pool.openingSize}
    else{
      pool.pending--
      pool.remaining--
      if(source.building)source.remaining--
      if(!pool.inWave++)pool.waves++
    }
    diagnostics(sim,pool,opening?'assembly':'activated',q,u)
    return true
  }
  diagnostics(sim,pool,reason,q)
  return false
}

// At most two groups per tick. Round-robin priority survives a full map.
// Rotate after success even if every other group must wait for capacity.
export function service(sim,activate){
  const d=sim.forces,n=d.groups.length
  if(sim.time<d.retry)return
  let tries=0
  for(let i=0;i<n&&tries<2;i++){
    const p=d.groups[d.cursor%n]
    if(!(p.pending||p.opening)||sim.time+1e-8<p.retry||p.spec.director&&sim.battlefield?.director?.reinforcements===0){d.cursor=(d.cursor+1)%n;continue}
    if(capacity(sim)<=0){diagnostics(sim,p,'map cap');d.retry=sim.time+.25;break}
    d.cursor=(d.cursor+1)%n
    tries++
    const accepted=admit(sim,p,activate,!!p.opening)
    p.retry=sim.time+(accepted?(p.spec.policy==='garrison'?.55:.1):.65)
  }
}

// Vehicle slots retain their authored routes. First deployment is a single
// authorized sortie, even when delayed. Convoys and recovery use this same
// check, before assigning a route or consuming any replacement credit.
export function supportProblem(sim,v,cost){
  const pool=v.pool
  if(!pool||!pool.spec.vehicles||cost>pool.replacements)return 'no support'
  if(sim.time<v.ready)return 'cooldown'
  const g=pool.spec,q=v.from
  if(sim.time>0){
    if(dist2(q,g.area)<(g.area.radius+g.setback)**2)return 'setback'
    if(exposed(sim,q,g.clearance,v.kind,bearing(q,v.to)))return 'observable'
  }
  if(v.kind==='heli'){
    if(sim.battlefield.vehicles.some(o=>o!==v&&o.active&&o.kind==='heli'&&dist2(o,q)<14**2))return 'occupied'
  }else{
    const margin=v.kind==='mg'?1:2.1
    if(sim.world.blocked(q.x,q.z,margin,v))return 'blocked'
    if(v.kind!=='mg'&&sim.world.trace(q,v.to,null,null,margin,false,true,null,v)<=1)return 'route'
  }
}

export function supportArrival(sim,v,cost){
  v.pool.replacements-=cost
  if(sim.territory&&!sim.territory.reason)sim.territory.replacements[v.f]-=cost
  diagnostics(sim,v.pool,cost?'vehicle replacement':'vehicle start',v.from)
}
