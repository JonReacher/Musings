import {forceLimitsForRound} from '../forces/strength.js'
import {transmit} from '../notebook.js'
import {territorialRules} from './config.js'
import {newReport,recordControl} from './report.js'
// The host samples after movement, revives and all weapon impacts at 30 Hz.
// Only the host transitions the result. A replica replaces these public fields.
export function startTerritory(sim){
  const b=sim.map.battlefield
  if(!b.territory)return
  // Mission can also be constructed directly from a programmatic map.
  if(!b.territory.sides){
    const territory={...b.territory,...territorialRules(b.territory,b.bases)}
    sim.map={...sim.map,battlefield:{...b,territory}}
  }
  const limits=sim.map.forces?forceLimitsForRound(sim):null
  const sides=limits??sim.map.battlefield.territory.sides
  const initial=limits?limits.map(s=>s.initial):[sim.friendlies.length,0]
  sim.territory={counts:[0,0],leader:-1,held:0,reason:'',active:[0,0],report:newReport(),
    reserves:sides.map(s=>s.reserve),replacements:sides.map(s=>s.replacements),
    starting:initial,deployed:initial.slice(),...(limits?{limits}:{})}
}

export function countForces({units,territory:t,map}){
  const zone=map.battlefield.territory,r2=zone.radius**2
  const {counts,active}=t
  counts.fill(0)
  active.fill(0)
  let squads=0
  // The slot table is canonical. The same soldier may also be a player,
  // squad member, battle target, passenger or guard, or switch roles.
  for(let i=0;i<units.length;i++){
    const u=units[i]
    if(u.id!==i||u.hp<=0||u.dead||u.waiting||u.side>1&&!u.battle&&!(map.forces&&u.side===2))continue
    const f=+(u.side===2)
    active[f]++
    if(u.transport!=null||u.incapacitated)continue
    if((u.x-zone.x)**2+(u.z-zone.z)**2<=r2){
      counts[f]++
      if(u.side<2)squads|=1<<u.side
    }
  }
  if(!t.report.samples.length)t.report.samples.push([0,...counts])
  return squads
}

export function superior([a,b],{ratio,minimum}){
  // Allow decimal ratios such as 1.1 at the exact boundary.
  if(a>=minimum&&a+1e-9>=b*ratio)return 0
  if(b>=minimum&&b+1e-9>=a*ratio)return 1
  return -1
}
const forces=['Friendly','Enemy']
export function advanceTerritory(sim,dt){
  const {territory:t,map}=sim,zone=map.battlefield.territory
  if(sim.status!=='live'||dt<=0||t.reason)return
  const squads=countForces(sim)
  const leader=superior(t.counts,zone),changed=leader!==t.leader
  if(changed){
    if(!sim.operation&&t.leader!==-1)sim.message(forces[t.leader]+' superiority lost')
    t.leader=leader
    t.held=0
    if(leader!==-1)t.report.countdowns[leader]++
    if(!sim.operation)sim.message(leader===-1?'City contested':forces[leader]+' forces have achieved superiority')
  }
  if(leader!==-1)t.held+=dt
  const outcome=territoryOutcome(t,zone,sim.time)
  if(outcome){
    if(sim.operation){
      t.outcome=outcome.status
      transmit(sim,t.outcome)
    }else sim.status=outcome.status
    t.reason=outcome.reason
    if(t.reason==='hold')t.held=zone.hold
  }else if(sim.operation&&changed&&leader===1)transmit(sim,'request')
  recordControl(sim,dt,squads)
}

// Both peers use the same precedence on the final tick. Only Alpha steps
// the clock. Bravo validates the received outcome against the host totals.
export function territoryOutcome(t,zone,elapsed,sides=t.limits??zone.sides){
  if(t.leader!==-1&&t.held+1e-8>=zone.hold)
    return {status:t.leader===0?'won':'lost',reason:'hold'}
  if(!t.active[0]&&!t.active[1]&&!t.reserves[0]&&!t.reserves[1]&&
    sides.every((side,f)=>t.starting[f]>=side.start))return {status:'draw',reason:'elimination'}
  if(zone.timeLimit&&elapsed+1e-8>=zone.timeLimit){
    const difference=zone.resolution==='majority'?t.counts[0]-t.counts[1]:0
    return {status:difference>0?'won':difference<0?'lost':'draw',reason:'time'}
  }
  return null
}
