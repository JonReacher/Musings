import type { Kingdom } from './atlas/roads'
import type { Career } from './career'
import { townCondition } from './commerce'
import { draw } from './discovery'
import { trades } from './traditions'

// These are businesses, not additional candidates for the customer book.
// Apprentices can hear about a bid before visiting the actual workshop.
export const houses:Record<Kingdom,{name:string; smith:string; saying:string}> = {
  Acworth:{name:'The Split Oak',smith:'Hemma',saying:'Bring the knife back with the handle worn through. Then I’ll know you liked it.'},
  Wulfhamstead:{name:'Red Thread',smith:'Cuthred',saying:'My wife dyes the wool. That bit of red in the grip pays for both our dinners.'},
  Hrafnaburh:{name:'The Ninth Rib',smith:'Una',saying:'The shipwright carries one axe for oak and another for the apprentice to borrow.'},
  Thornburh:{name:'Thorn & Rose',smith:'Alwyn',saying:'A guard ought to look well enough at table to excuse the sword under it.'},
  Thorncastel:{name:'The Hind',smith:'Sigrun',saying:'A man will spend a year’s pay on a head and lose it for want of a penny strap.'},
  Brackenford:{name:'Low Water',smith:'Wiga',saying:'I take my hooks out in a punt before I put a price on them.'},
  Stanburh:{name:'Three Bells',smith:'Burga',saying:'I apprenticed to a bell founder. I can still hear a bad casting two streets off.'},
  Oakhaven:{name:'Green Bough',smith:'Dene',saying:'My father set those ash trees. I’ll sell you the wood. The trees stay in the family.'},
  Dunstanmere:{name:'The Bittern',smith:'Frida',saying:'There’s a bird worked into each cap. The reeds are the hard part.'},
  'Ashwold Keep':{name:'The Ash Crown',smith:'Godwine',saying:'The count keeps his old sword on the wall and wears my plain one to the wars.'},
  'Bastards Haven':{name:'Salt & Cinder',smith:'Orri',saying:'The sea has rusted every boast I ever made it. I spare my breath now.'},
  Eorlstan:{name:'Gilt Scabbard',smith:'Eadgyth',saying:'I paid for this roof with one small clasp. The next clasp paid for the king’s roof.'},
}

export const seats = Object.keys(houses) as Kingdom[]
export const fortnight = (day:number)=>Math.floor((day-1)/14)

export function rival(state:Career,town:Kingdom) {
  const s=state.shop!, seed=state.customers!.seed, id=seats.indexOf(town)
  const term=fortnight(s.day)
  const chance=(cycle:number,stream:number)=>draw(seed,cycle+1,5200+id*17+stream)
  const past=state.house?.dealings?.[town]
  const type=trades[town].type
  const regional=townCondition(s,town)
  const weather=regional?.kind===type ? regional.rate : 0
  // Reconstruct a moving two-season order book, even at places the smith
  // has never been. A lost bid gives that workshop a lasting advantage.
  let name=0
  for (let i=Math.max(0,term-2);i<=term;i++) name+=Math.floor(chance(i,2)*12)
  const prestige=8+Math.floor(chance(0,1)*24)+name+Math.min(20,term)+(past?.won ?? 0)*3
  const retirement=term>=4 && chance(term,3)<.16
  const busy=!retirement && chance(term,4)<.24+weather/100
  const retiring=retirement || !!(past?.help && term>=3 && chance(term,6)<.28)
  return {...houses[town],town,type,term,prestige,busy:busy&&!retiring,retiring,
    help:past?.help ?? 0,won:past?.won ?? 0,owned:!!state.house?.branches?.some(b=>b.town===town && b.acquired)}
}

// Only a known rival or an established local counter changes the bid
// on finished stock. This rate never changes merchant capacity.
export function rivalry(c:Career,town:Kingdom,type:number) {
  if (!c.customers || !c.shop?.independent || !c.house || !town) return 0
  const outlet=c.house.branches?.find(b=>b.town===town)
  if (!outlet && !c.house.dealings?.[town]) return 0
  const bonus=outlet && !outlet.shut ? outlet.specialty===type?9:3 : 0
  if (trades[town]?.type!==type) return bonus
  const r=rival(c,town)
  if (r.owned) return bonus+(outlet?.shut?0:4)
  if (r.busy || r.retiring) return bonus+4
  return bonus+Math.max(-6,Math.min(3,r.help-Math.floor(r.prestige/20)))
}

export function competingBid(state:Career,town:Kingdom,type:number) {
  if (!state.customers || !state.shop?.independent || !Object.hasOwn(houses,town)) return
  const other=rival(state,town)
  if (other.owned || other.busy || other.retiring || other.type!==type) return
  const discount=Math.max(0,Math.min(6,1+Math.floor(other.prestige/16)-other.help))
  if (discount) return {name:other.name,discount}
}

export function yieldBid(state:Career,name:string) {
  const town=seats.find(t=>houses[t].name===name)
  if (!town) return
  const house=state.house ??= {}
  const rivals=house.dealings ??= {}
  const r=rivals[town] ??= {}
  r.won=(r.won ?? 0)+1
}
