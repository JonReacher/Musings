import { admit, hasTrade } from './discovery'
import { post } from './cashbook'
import { stock } from './gifts'
import { members } from './sets'
import { transferRecord } from './provenance'
import { partName } from './partNames'
import { calendarMinute, claimItem } from './transactions'
import { lots } from './craft'
import type { Career } from './career'

// Never offer someone else's order or guess the fittings of an old relic.
export function daggers(state) {
  return stock(state).filter(item => item.type === 3 && item.parts?.length === 4 &&
    item.parts.every((part, i) => partName(3, i, part)))
}

export function guardOf(item) {
  return partName(3, 1, item.parts[1])
}

export type Demonstration = {
  minute: number
  itemId: number
  guard: string
  reply: string
}

export function wrenReply(item) {
  const guard = guardOf(item)
  return guard === 'Short' ? 'The short guard clears the lining.' :
    'Turn the ' + guard.toLowerCase() + ' guard outwards.'
}

export function showDraw(state, id: number, guard: string) {
  const item = daggers(state).find(a => a.id === id)
  if (state.demonstration || !item || guardOf(item) !== guard) return false
  state.demonstration = {
    minute: calendarMinute(state.shop), itemId: id, guard, reply: wrenReply(item),
  }
  const trust = state.trust ??= {}
  trust.wren = (trust.wren ?? 0) + 1
  return true
}

type PairQuote = {
  ids: number[]
  prices: number[]
  blade: string
  guard: string
  premium: number
  paid: number
}
export type PairSale = PairQuote & {
  dealId: string
  minute: number
  items: ReturnType<typeof daggers>
}

// This is an immediate offer from stock. No long-lived set reservations.
export const pairPremium = 10
export function pairQuote(state: Career): PairQuote | undefined {
  if (!state.demonstration || state.pairSale) return
  const eligible = daggers(state).filter(a =>
    ['Common','Fine','Masterwork'].includes(a.quality) && Number.isSafeInteger(a.value) && a.value > 0)
  const matches = new Map()
  for (const item of eligible) {
    const key = item.parts.slice(0,2).join('/')
    const first = matches.get(key)
    if (first && first.id !== item.id) {
      const premium = pairPremium
      return {
        ids:[first.id, item.id], prices:[first.value, item.value],
        blade:partName(3,0,item.parts[0]), guard:guardOf(item),
        premium, paid:first.value + item.value + premium,
      }
    }
    matches.set(key, item)
  }
}

export function sellPair(state: Career, quote: PairQuote) {
  const current = pairQuote(state)
  if (!current || current.blade !== quote.blade || current.guard !== quote.guard ||
      current.premium !== quote.premium || current.paid !== quote.paid ||
      current.ids.some((id,i) => id !== quote.ids[i] || current.prices[i] !== quote.prices[i])) return false
  const shop = state.shop!
  // The offer uses free stock. A named set can reserve either piece before confirmation.
  const pieces = members(shop, current.ids)
  if (!pieces) return false
  const serial = (state.dealSerial ?? 0) + 1
  const dealId = 'deal-' + serial
  const items = pieces.map(item => transferRecord(item, dealId, shop.day, 'Wren'))
  for (const id of current.ids) claimItem(shop, id)
  state.dealSerial = serial
  state.pairSale = { ...current, dealId, minute:calendarMinute(shop), items }
  post(state,'sales',current.paid,'Wren · dagger pair')
  return true
}

export const wharf = 'Hrafnaburh'
export const ironMerchant = { name: 'Wulfric', id: 'wulfric' } as const
export type Seller = 'nell' | typeof ironMerchant.id
export type Introduction = { by:'wren' | 'nell'; minute:number; cause:string }
export function askWren(state: Career, dealId: string) {
  if (state.supplier || !state.pairSale || state.pairSale.dealId !== dealId) return false
  admit(state,wharf,'Wren · iron merchant introduction')
  state.supplier = {by:'wren', minute:calendarMinute(state.shop), cause:dealId}
  return true
}

export const supplierTown = (seller: Seller) => seller === ironMerchant.id ? wharf : 'Wulfhamstead'
const day = (minute: number) => Math.floor(minute / 1440)
// The stall and prepaid assistant orders draw from the same daily supply.
export function supplierOffer(state: Career, seller: Seller) {
  const iron = seller === ironMerchant.id
  if (!hasTrade(state,supplierTown(seller)) || iron && !state.supplier) return
  const minute = calendarMinute(state.shop)
  const last = iron ? state.ironPurchase : state.woolfordTrade?.last
  const price = iron ? 6 : 2
  const sold = last != null && day(last) >= day(minute)
  return {
    minute, price, material:iron ? 4 : 1, sold,
    available:!sold && Number.isFinite(state.silver) && state.silver >= price,
  }
}

// A personal purchase still requires an actual arrival.
export function lotOffer(state: Career, seller: Seller) {
  if (state.travel?.underway || state.travel?.destinations.at(-1) !== supplierTown(seller)) return
  const offer = supplierOffer(state, seller)
  return offer && state.supplierVisit === state.travel.destinations.length
    ? {...offer, sold:true, available:false} : offer
}

export function orderLot(state: Career, seller: Seller, minute: number) {
  const offer = supplierOffer(state, seller)
  if (!offer?.available || offer.minute !== minute) return false
  post(state,'supplies',-offer.price,seller === ironMerchant.id ? 'Wulfric · iron' : 'Nell · charcoal')
  if (seller === ironMerchant.id) state.ironPurchase = minute
  else recordCharcoal(state,minute)
  return true
}

export function buyLot(state: Career, seller: Seller, minute: number) {
  const offer = lotOffer(state, seller)
  if (!offer?.available || !orderLot(state, seller, minute)) return false
  state.supplierVisit = state.travel!.destinations.length
  state.shop!.stock[offer.material] += 2
  lots(state.shop)
  return true
}

// Charcoal bought in a mixed basket also counts towards Nell’s introduction.
export function recordCharcoal(state: Career, minute: number) {
  const first = state.woolfordTrade?.first ?? minute
  state.woolfordTrade = {first, last:minute}
  if (day(first) < day(minute) && !state.supplier) {
    state.supplier = {by:'nell', minute, cause:'woolford-' + first + '-' + minute}
    admit(state,wharf,'Nell · iron merchant introduction')
  }
}
