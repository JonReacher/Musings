// Field loads share the weapon's supply, trajectory and zero. Keep the
// selection on the soldier, separate from immutable Armory builds.
export const TRACER=1
export const loads=[
  {name:'Standard',hint:'Balanced range and suppression',spread:1,suppression:1},
  {name:'Tracer',hint:'Bright trail reveals your firing lane',spread:1,suppression:1},
  {name:'Match',hint:'Tighter groups, less suppression',spread:.68,suppression:.64},
  {name:'CQB',hint:'More damage up close, less at range',spread:1,suppression:1,close:true}
]
export const loadFor=u=>(u.drawn?u.sideLoad:u.primaryLoad)??0
// The imported Studio mission carries its title, not a campaign file ID.
export const isTracerMission=map=>/^\s*cinder[\s_-]+lane[\s_:–—-]+inferno\s*$/i.test(map.name)

export function issueLoads(sim){
  const load=isTracerMission(sim.map)?TRACER:0
  for(const u of sim.combatants)u.primaryLoad=u.sideLoad=load
}

export function loadedDamage(damage,load,start,end){
  if(!loads[load].close)return damage
  const distance=Math.hypot(end.x-start.x,end.y-start.y,end.z-start.z)
  // Full advantage inside 10 m, equal at 30 m, falling off to 50 m.
  return Math.round(damage*(1+Math.max(-.24,Math.min(.24,(30-distance)*.012))))
}
