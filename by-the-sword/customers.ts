import type { Kingdom } from './atlas/roads'
import type { Career, Piece } from './career'
import { fullRoster, localRoster, profiles } from './roster'
export { districts } from './roster'
import { partName } from './partNames'
import type { Stage } from './workpiece'

type Need = { type:number; line:string; slot:number; part:number }
export type CustomerRequest = {
  patronId:string; need:Need; stage:Stage; minimum:number; price:number; budget:number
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
  copyOffer?:CustomerRequest
  declinedUntil?:number
}
export type Customers = {
  seed:number; buyers:Buyer[]
  roster?:'expanded-v1'
  toolDays?:Record<number,number>
  invitations?:import('./referrals').Invitation[]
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

export function customerWorld(seed:number, expanded = false): Customers {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw Error('Invalid world seed')
  const people = expanded ? fullRoster : localRoster
  const pick = draws(seed), connection = draws(seed ^ 0x9e3779b9)
  const buyers = people.map(({regionId,town,id,name,role,faction,ties,stage,purse,needs,distant}) => {
    // Keep the old three draws per buyer. Expanded ties use their own stream.
    const away = pick(localRoster.filter(p => p.regionId !== regionId && !ties.includes(p.id)))
    const contacts = [...ties, expanded ? connection(distant) : away.id]
    const need = {...pick(needs.slice(0,2))}
    const budget = Math.round(purse * pick([.8,1,1.2]))
    return {id,name,role,faction,regionId,town,contacts,need,budget,stage,laterNeeds:laterNeeds(needs,need).map(n => ({...n}))}
  })
  const world:Customers = {seed,buyers}
  if (expanded) world.roster = 'expanded-v1'
  if (!validNetwork(world)) throw Error('Invalid customer network')
  return world
}

export function validNetwork(world:Customers) {
  if (!Array.isArray(world?.buyers) || (world.roster !== undefined && world.roster !== 'expanded-v1')) return false
  const people = world.roster ? fullRoster : localRoster
  if (world.buyers.length !== people.length) return false
  const byId = new Map(world.buyers.map(b => [b.id,b]))
  if (byId.size !== people.length) return false
  for (const {id,town,regionId,ties,distant} of people) {
    const b = byId.get(id)
    if (!b || b.town !== town || b.regionId !== regionId ||
        !Array.isArray(b.contacts) || b.contacts.length !== 4 || new Set(b.contacts).size !== 4 || b.contacts.includes(id) ||
        b.contacts.some(key => !byId.has(key)) || !ties.every((key,i) => b.contacts[i] === key) ||
        byId.get(b.contacts[3])!.regionId === b.regionId || (world.roster && !distant.includes(b.contacts[3])) ||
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

// An old independent autosave and its named copies must agree even when the
// player opens either one first. No prior meetings are inferred on migration.
export function restoreCustomers(state:Career) {
  if (state.shop?.independent) state.customers ??= customerWorld(21)
}
