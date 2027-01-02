// Public totals for Territorial Supremacy. Never expose the size or
// availability of a concealed pool. Each field formation keeps its own
// authoritative ledger, even when it shares a faction with another.
export const squadSeats=sim=>sim.friendlies.filter(u=>!u.waiting||sim.operation?.support>1).length

export function fieldReserves(map){
  if(!map.forces)return map.battlefield?.territory?.sides?.map(s=>s.reserve)
  const result=[0,0]
  for(const g of map.forces.groups)if(g.enabled&&g.policy==='territorial')result[+(g.faction==='enemy')]+=g.reserve
  return result
}

export function forceLimitsForRound(sim){
  const {map,friendlies,guards}=sim
  const sides=[friendlies,guards].map(units=>{
    const initial=units.filter(u=>!u.waiting).length
    return {initial,start:initial,cap:units.length,extra:units.length-initial,reserve:0,replacements:0}
  })
  for(const g of map.forces.groups)if(g.enabled){
    const side=sides[+(g.faction==='enemy')]
    if(g.policy==='garrison'){
      side.initial+=g.posts.length
      side.start+=g.posts.length
      side.cap+=Math.min(g.cap,g.posts.length+g.reserve)
      side.extra+=g.reserve
    }else{
      side.start+=g.start-(g.includeSquads?squadSeats(sim):0)
      side.cap+=g.cap
      side.reserve+=g.reserve
      if(g.vehicles)side.replacements+=g.replacements
    }
  }
  sides[0].cap=Math.min(sides[0].cap,map.forces.cap+friendlies.length)
  sides[1].cap=Math.min(sides[1].cap,map.forces.cap)
  return sides
}
