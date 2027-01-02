import {at,dist2,pos,rng} from '../world.js'
import {squadSeats} from './strength.js'
import {admit,request} from './deployment.js'

// Use the city's 1.65 m ranks, clipped to each authored staging disk.
// Even the largest gate has at most 127 candidate sites. Keep the lists
// separate so two neighboring entrances do not share a retry cursor.
export function staging(world,g,opening){
  const random=rng(g.seed^(opening?0x117d:0x9581))
  return (opening?g.starts:g.gates).map((pin,index)=>{
    const gate=opening?{...pin,radius:9.9}:pin
    const rings=Math.min(6,Math.floor(gate.radius/1.65+1e-8))
    const angle=random()*Math.PI*2,points=[]
    for(let ring=0;ring<=rings;ring++){
      const slots=ring*6||1,r=ring*(rings===6?gate.radius/6:1.65)
      for(let j=0;j<slots;j++){
        const a=angle+j*Math.PI*2/slots
        const q=pos(gate.x+r*Math.cos(a),gate.z+r*Math.sin(a))
        if(Math.max(Math.abs(q.x),Math.abs(q.z))>world.bound-1||world.roomAt(q.x,q.z)||
          world.blocked(q.x,q.z,.41)||!world.clear(q,gate,.36))continue
        points.push(q)
      }
    }
    return {index,gate,points,cursor:0,via:opening?[]:g.route}
  })
}

// A local front supplies positions to the existing city section planner.
// It can exist without any Battlefield preset or control objective.
export function prepareField(sim,pool){
  const g=pool.spec
  pool.front={points:g.destinations.map(p=>({...p,owner:-1,pressure:0,count:[0,0]})),
    sectors:g.destinations.map((_,i)=>i),sections:[]}
  pool.assembly=staging(sim.world,g,true)
  pool.sources=staging(sim.world,g,false)
  const seats=g.includeSquads?squadSeats(sim):0
  pool.openingSize=Math.max(0,g.start-seats)
  pool.opening=pool.openingSize>0
}

export function assemble(sim,pool,activate){
  while(pool.opening&&admit(sim,pool,activate,true)){}
  // A jeep or player formation may occupy an assembly site. Any stragglers
  // now have to come through screened rear gates like later arrivals.
  pool.assembly=null
  pool.retry=pool.opening?2:0
  pool.cursor=0
}

export function advanceField(sim,pool){
  if(sim.time+1e-8<pool.next)return
  const {interval}=pool.spec
  pool.next+=interval*(1+Math.floor(Math.max(0,sim.time-pool.next)/interval))
  if(!pool.opening)request(pool)
}

// A switch of objective never transfers ownership. Older route entries
// can infer an owner only in the unambiguous single-formation case.
export function supportOwner(layer,v){
  const groups=layer.groups.filter(g=>g.policy==='territorial'&&+(g.faction==='enemy')===v.f)
  if(v.force!==undefined)return groups.find(g=>g.id===v.force)
  return groups.length===1?groups[0]:undefined
}

export function validateField(world,g,issue,reachable,taken){
  for(const key of ['starts','gates','route','destinations'])for(const [i,p] of g[key].entries()){
    const path=key+'.'+i
    reachable(p,path)
    if(key==='starts'||key==='gates'){
      if(world.roomAt(p.x,p.z))
        issue('staging',path,'A staging point is indoors.','Choose an exterior assembly ground or gate.',p)
      if(key==='gates'&&Math.max(Math.abs(p.x),Math.abs(p.z))+p.radius>world.bound)
        issue('boundary',path,'The gate extends beyond the field.','Keep the entire staging disk on the map.',p)
    }
  }
  for(const {index,gate,points} of staging(world,g,false)){
    if(points.length&&['alpha','bravo'].some(k=>{
      const p=at(world.map,k)
      return dist2(p,gate)<g.clearance**2||dist2(p,gate)<=world.sight**2&&world.visible(p,gate,1.62,1.7)
    }))issue('visible','gates.'+index,'A commander may see this gate from the start.',
      'Expect delayed waves or choose a covered entrance. Visibility is retested in play.',gate,'warning')
    if(!points.length)issue('staging','gates.'+index,'This gate has no usable standing room.','Choose open ground.',gate)
    else if(points.length<Math.min(g.wave,g.reserve))
      issue('narrow','gates.'+index,'A wave may queue at this narrow entrance.','Widen the gate or add another route.',gate,'warning')
  }
  const starts=staging(world,g,true)
  let left=g.start-(g.includeSquads?5:0)
  for(let i=0;left>0&&i<127;i++)for(const s of starts){
    const p=s.points[i]
    if(!p||!left||taken.some(q=>dist2(p,q)<1.15**2))continue
    taken.push(p);left--
  }
  if(left>0)issue('assembly','starts',left+' starting soldiers lack assembly space.',
    'Add a clear assembly point, separate the formations or reduce starting strength.',g.starts[0])
}
