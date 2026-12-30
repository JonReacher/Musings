// The host samples after movement, revives and all weapon impacts at 30 Hz.
// Only the host transitions the result. A replica replaces these public fields.
export function startTerritory(sim){
  const zone=sim.map.battlefield.territory
  if(!zone)return
  sim.territory={counts:[0,0],leader:-1,held:0,reserves:[0,0],active:[0,0]}
  countForces(sim)
}

export function countForces({units,territory:t,map}){
  const zone=map.battlefield.territory,r2=zone.radius**2
  const {counts,active}=t
  counts.fill(0)
  active.fill(0)
  // The slot table is canonical. The same soldier may also be a player,
  // squad member, battle target, passenger or guard, or switch roles.
  for(let i=0;i<units.length;i++){
    const u=units[i]
    if(u.id!==i||u.hp<=0||u.dead||u.waiting||u.side>1&&!u.battle)continue
    const f=+(u.side===2)
    active[f]++
    if(u.transport!=null||u.incapacitated)continue
    if((u.x-zone.x)**2+(u.z-zone.z)**2<=r2)counts[f]++
  }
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
  if(sim.status!=='live'||dt<=0)return
  countForces(sim)
  const leader=superior(t.counts,zone)
  if(leader!==t.leader){
    if(t.leader!==-1)sim.message(forces[t.leader]+' superiority lost')
    t.leader=leader
    t.held=0
    sim.message(leader===-1?'City contested':forces[leader]+' forces have achieved superiority')
  }
  if(leader!==-1){
    t.held+=dt
    if(t.held+1e-8>=zone.hold){
      t.held=zone.hold
      sim.status=leader===0?'won':'lost'
    }
  }
  if(!t.active[0]&&!t.active[1]&&!t.reserves[0]&&!t.reserves[1])sim.status='draw'
}
