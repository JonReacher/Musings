import {playWorld} from '../../ridgeline/src/approach.js'
// Real host simulation. Unlike walk, keep all actors, collision, perception,
// victory conditions and weapon rules live. A stationary observer is a
// reproducible probe, not a bot attempting to solve the mission.
import {Mission} from '../../ridgeline/src/sim.js'
import {round} from '../../ridgeline/src/world.js'
import {DEFAULT_SQUAD} from '../../ridgeline/src/kits.js'
import {inside} from '../../ridgeline/src/forces/format.js'
import {capacity,forceStatus} from '../../ridgeline/src/forces/deployment.js'
import {exposed} from '../../ridgeline/src/forces/access.js'

export function combat(map,{index=0,seed=map.deployment?.seed??map.seed,seconds=30,fire='quiet',side=0,coop=false}={}){
  if(!map.forces)throw Error('Choose a mission with an AI & Forces layer.')
  if(!Number.isInteger(index)||index<0||index>(map.operations?.length??0))throw Error('Select operation 0 (classic) or a valid operation number.')
  if(!Number.isInteger(seed)||seed<0||seed>4294967295)throw Error('Use an unsigned 32-bit seed.')
  if(!Number.isInteger(seconds)||seconds<1||seconds>3600)throw Error('Choose 1–3600 seconds.')
  if(!['quiet','suppressed','loud'].includes(fire))throw Error('Choose quiet, suppressed or loud fire.')
  if(side!==0&&!(coop&&side===1))throw Error('Use side 0, or side 1 with --coop.')
  const squads=[DEFAULT_SQUAD.slice(),DEFAULT_SQUAD.slice()]
  if(fire==='loud')[squads[side][0],squads[side][2]]=[squads[side][2],squads[side][0]]
  const world=playWorld(map,{index,seed},coop)
  const sim=new Mission(world.map,{world,battleSeed:seed,coop,squads,forceDebug:true})
  const d=sim.forces,inputs=sim.inputs[side],admissions=[],events=[],issues=[],deferred=Object.create(null)
  const ids=new Set(),steps=seconds*30
  let peak=0
  function issue(reason,p,entry){
    if(issues.length<20)issues.push({reason,group:p?.spec.id,time:round(sim.time),entry})
  }
  for(const pool of d.groups)for(const u of pool.units){
    if(ids.has(u.id)||u.force!==pool||u.battle&&u.group.force!==pool)issue('ownership',pool)
    ids.add(u.id)
  }
  function inspect(){
    const active=d.cap-capacity(sim)
    peak=Math.max(peak,active)
    if(active>d.cap)issue('shared cap')
    for(const p of d.groups){
      let count=0
      for(const u of p.units)if(u.hp>0)count++
      if(count>p.spec.cap)issue('group cap',p)
      if(p.remaining<0||p.deployed-p.starting!==p.spec.reserve-p.remaining)issue('reserve',p)
      if(p.spec.policy==='garrison'&&p.sources.reduce((n,s)=>n+s.remaining,0)!==p.remaining)issue('allocation',p)
    }
    for(const e of d.trace){
      const pool=d.groups.find(p=>p.spec.id===e.group),g=pool.spec
      if(e.reason==='activated'||e.reason==='assembly'){
        const u=sim.units[e.slot]
        if(u?.force!==pool)issue('wrong slot',pool,e)
        if(e.reason==='activated'||e.time>0){
          if(exposed(sim,e,g.clearance,'infantry'))issue('observable entry',pool,e)
          if(g.policy==='garrison'?sim.world.roomAt(e.x,e.z)?.forceId!==u.source:!g.gates.some(p=>inside(e,p)))
            issue('outside source',pool,e)
        }
        admissions.push({...e,time:round(e.time),source:u.source})
      }else if(['shot','alarm','blast','witness','vehicle start','vehicle replacement','replanned'].includes(e.reason))
        events.push({...e,time:round(e.time)})
      else{
        const causes=deferred[e.group]??={}
        causes[e.reason]=(causes[e.reason]??0)+1
      }
    }
    d.trace.length=0
  }
  inspect()
  for(let i=0;i<steps&&sim.status==='live'&&!issues.length;i++){
    // One real trigger press above the horizon, with no scripted hits.
    inputs.fire=fire!=='quiet'&&i===6
    if(fire!=='quiet')inputs.pitch=.65
    sim.step(1/30)
    inspect()
  }
  if(fire!=='quiet'&&!sim.stats.shots)issue('test shot did not fire')
  return {ok:!issues.length,mode:'combat',threats:'live',index,seed,coop,fire,side,
    status:sim.status,seconds:round(sim.time),peak,cap:d.cap,shots:sim.stats.shots,
    alarms:sim.stats.alarms,events,admissions,deferred,groups:forceStatus(sim).groups,issues}
}
