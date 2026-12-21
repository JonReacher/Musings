import { billets, bundles } from './billets'
import { supplies, supplyQuantity, receive } from './supplies'
import { recordCharcoal } from './contacts'
import { advanceWork } from './shift'
import { calendarMinute } from './transactions'
import type { Career } from './career'

export const marketGoods = [
  ...supplies.map(good => ({...good, display:supplyQuantity(good,1)})),
  { ...billets[1], display:'Wulfhamstead billet' },
]
type Product = typeof marketGoods[number]
export type Basket = Partial<Record<Product['id'],number>>

// Only a completed visit opens the market. Charge for the whole consignment
// once, never for browsing, route animation, reloading or replaying history.
export function marketQuote(state: Career, basket: Basket) {
  const trip = state.travel
  if (!trip || trip.underway || state.marketVisit === trip.destinations.length || trip.destinations.at(-1) !== 'Wulfhamstead') return
  let price = 0
  for (const [id, count] of Object.entries(basket)) {
    const good = marketGoods.find(g => g.id === id)
    if (!good || !Number.isSafeInteger(count) || count < 0) return
    price += count * good.price
  }
  return {
    minute:calendarMinute(state.shop), price, minutes:billets[1].minutes,
    allowed:Number.isSafeInteger(price) && price > 0 && price <= state.silver,
  }
}

export function buyMarket(state: Career, basket: Basket, minute: number) {
  const quote = marketQuote(state,basket)
  if (!quote?.allowed || quote.minute !== minute) return false
  const s = state.shop!
  state.marketVisit = state.travel!.destinations.length
  state.silver -= quote.price
  if (basket.charcoal) {
    state.supplierVisit = state.marketVisit
    recordCharcoal(state,minute)
  }
  advanceWork(state,quote.minutes)
  for (const good of marketGoods) {
    const count = basket[good.id]
    if (!count) continue
    if (good.id === 'wulfhamstead') {
      s.billets ??= {}
      s.billets[good.id] = bundles(s,good.id) + count
    } else receive(s,good,count)
  }
  return true
}
