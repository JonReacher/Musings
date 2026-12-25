import { traitsFor } from './relationships'
import type { Kingdom } from './atlas/roads'
import type { Career, Piece } from './career'
import { fullRoster, profiles } from './roster'
export { districts } from './roster'
import { partName } from './partNames'
import type { Stage } from './workpiece'

type Need = { type:number; line:string; slot:number; part:number }
export type CustomerRequest = {
  visit?:import('./relationships').Visit
  patronId:string; need:Need; stage:Stage; minimum:number; price:number; budget:number
  tier?:number // Minimum design tier. Older agreements have only their named fittings.
  contrast?:{slot:number; part:number; from?:number}
  service?:string
  masterwork?:'double'|'reach'
  source?:'blackfen'
  copy?:{parts:number[]; name?:string}
  evidence?:{source:string; dealId:string; itemId:number; score?:number; contest?:boolean}
}
export type Agreement = { terms:CustomerRequest; day:number }
type Purchase = Piece & { agreement?:Agreement }
export type Buyer = {
  id:string; name:string; role:string; faction:string
  regionId:string; town:Kingdom
  contacts:string[]; budget:number; stage:Stage; need:Need
  laterNeeds?:Need[]
  sale?:Purchase
  repeats?:Purchase[]
  accepted?:Agreement
  enquiry?:number
  visit?:import('./relationships').Visit
  barter?:{day:number;weapon:Piece}
  met?:{day:number; reason:string}
  traits?:import('./relationships').Traits
  copyOffer?:CustomerRequest
  declinedUntil?:number
}
export type Customers = {
  seed:number; buyers:Buyer[]
  toolDays?:Record<number,number>
  invitations?:import('./referrals').Invitation[]
  stalls?:import('./consignment').Listing[]
  recentSales?:import('./demand').MarketSale[]
  marketSales?:import('./regional-markets').MarketReceipt[]
  resales?:import('./sword-history').Resale[]
  showings?:import('./influence').Showing[]
  contests?:import('./contests').Contest[]
}

// Keep the first draw and first receipt intact.
export function latestPurchase(b:Buyer) {
  return b.repeats?.at(-1) ?? b.sale
}

// The first repeat predates explicit receipt IDs in the agreement.
export function contrastPurchase(b:Buyer, change:NonNullable<CustomerRequest['contrast']>) {
  if (change.from == null || change.from === b.sale?.id) return b.sale
  return b.repeats?.findLast(p => p.id === change.from)
}

function laterNeeds(needs:Need[], first:Need) {
  return needs.filter(n => n.type !== first.type || n.slot !== first.slot || n.part !== first.part)
}

export function nextNeed(b:Buyer) {
  if (!b.sale) return b.need
  // Older saves store only the first draw. Their agreed jobs remain frozen.
  const later = b.laterNeeds ?? laterNeeds(profiles.get(b.id)!.needs,b.need)
  const index = (b.repeats?.length ?? 0) % (later.length+1)
  return later[index] ?? b.need
}

function draws(seed:number) {
  let n = seed
  return function pick<T>(pool:T[]) {
    n = (Math.imul(n,1664525) + 1013904223) >>> 0
    return pool[Math.floor(n / 2**32 * pool.length)]
  }
}

const purseDraws = [.8,1,1.2]

export function customerWorld(seed:number): Customers {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw Error('Invalid world seed')
  const pick = draws(seed)
  const buyers = fullRoster.map(({regionId,town,id,name,role,faction,ties,stage,purse,household,needs,distant}) => {
    const contacts = [...ties,pick(distant)]
    const need = {...pick(needs.slice(0,2))}
    const budget = Math.round(purse * pick(purseDraws)) + household
    return {id,name,role,faction,regionId,town,contacts,need,budget,stage,traits:traitsFor(seed,id),laterNeeds:laterNeeds(needs,need).map(n => ({...n}))}
  })
  const world:Customers = {seed,buyers}
  if (!validNetwork(world)) throw Error('Invalid customer network')
  return world
}

export function validNetwork(world:Customers) {
  if (!Array.isArray(world?.buyers) || world.buyers.length !== fullRoster.length) return false
  const byId = new Map(world.buyers.map(b => [b.id,b]))
  if (byId.size !== fullRoster.length) return false
  for (const {id,town,regionId,ties,distant} of fullRoster) {
    const b = byId.get(id)
    if (!b || b.town !== town || b.regionId !== regionId ||
        !Array.isArray(b.contacts) || b.contacts.length !== 4 || new Set(b.contacts).size !== 4 || b.contacts.includes(id) ||
        b.contacts.some(key => !byId.has(key)) || !ties.every((key,i) => b.contacts[i] === key) ||
        byId.get(b.contacts[3])!.regionId === b.regionId || !distant.includes(b.contacts[3]) ||
        !Number.isSafeInteger(b.budget) || b.budget <= 0 || !b.need || !partName(b.need.type,b.need.slot,b.need.part)) return false
  }
  // Check reach from each independent entry into the trade, even for directed ties.
  for (const start of ['osric','nell','cenric']) {
    const seen = new Set([start])
    for (const id of seen) for (const next of byId.get(id)!.contacts) seen.add(next)
    if (seen.size !== byId.size) return false
  }
  return true
}

// A partial book has no paths to the missing towns. Rebuild its network
// once, keeping the existing buyers' purchases and outstanding work.
export function restoreCustomers(state:Career) {
  if (!state.shop?.independent && !state.shop?.apprentice) return
  const world = state.customers ??= customerWorld(21)
  // Earlier books saved the personal draw alone. The funded totals are
  // above all three old draws. Preserve custom budgets and signed terms.
  for (const b of world.buyers) {
    const profile = profiles.get(b.id)
    b.traits ??= traitsFor(world.seed,b.id)
    if (profile?.household && purseDraws.some(f => Math.round(profile.purse*f) === b.budget))
      b.budget += profile.household
  }
  if (world.buyers.length === fullRoster.length) return
  const saved = new Map(world.buyers.map(b=>[b.id,b]))
  world.buyers = customerWorld(world.seed).buyers.map(b=>{
    const previous = saved.get(b.id)
    return previous ? {...previous,contacts:b.contacts} : b
  })
}
