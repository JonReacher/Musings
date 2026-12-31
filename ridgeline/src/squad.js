// Each commander has two order slots. Solo assigns a pair to each slot,
// co-op assigns one soldier. Switching leaders changes who fills the slot.
export const COOP_ROSTER_SIZE=3
export const groups=['All four','Pair 1','Pair 2']
export const groupOf=u=>Math.floor(u.slot/u.groupSize)
export function groupMembers(sim,side,k){
  const squad=sim.squads[side],size=squad.length/2
  return squad.slice(k*size,(k+1)*size)
}
export function groupName(sim,side,group){
  if(sim?.coop)return group?sim.squads[side][group-1].name:'Both'
  if(!group&&sim?.operation&&sim.squads[side].some(u=>u.waiting))return 'All active'
  return groups[group]
}
