import { hasTrade } from './discovery'
import { ironToll } from './commerce'
import { post } from './cashbook'
import { names, rebelSeat } from './atlas/roads'
import { embargo, havenIron } from './seasons'
import { billets, bundles } from './billets'
import { scarcity, daggerShortfall, fenUnclaimed, localStock, nellOrder, supplies, supplyQuantity, receive, reserveWeekly, weeklyStock } from './supplies'
import { recordCharcoal } from './contacts'
import { advanceWork } from './shift'
import { calendarMinute } from './transactions'
import type { Career } from './career'

const goods = [...supplies, billets[1], havenIron]
type Product = typeof goods[number]
export function marketGoods(state: Career) {
  const trip=state.travel
  const town=trip?.destinations.at(-1)
  if (!town || !hasTrade(state,town) || !names.includes(town) || town==='Acworth' || trip.underway ||
      state.marketVisit === trip.destinations.length) return []
  const toll=ironToll(state.shop!,town)
  return goods.filter(g=>{
    if (g.id==='blackfen') return town===rebelSeat && embargo(state.shop!) && fenUnclaimed(state.shop!)
    return g.id!=='wulfhamstead' || town==='Wulfhamstead'
  }).map(g=>toll && 'metal' in g && g.metal?{...g,price:g.price+toll}:g)
}
export type Basket = Partial<Record<Product['id'],number>>

// Only a completed visit opens the market. Charge for the whole consignment
// once, never for browsing, route animation, reloading or replaying history.
export function marketQuote(state: Career, basket: Basket) {
  const available = marketGoods(state)
  if (!available.length) return
  const town = state.travel!.destinations.at(-1)!
  const stock = weeklyStock(state.shop!,town)
  const allowance = {metal:0,fuel:0}
  let price = 0
  for (const [id, count] of Object.entries(basket)) {
    const good = available.find(g => g.id === id)
    if (!good || !Number.isSafeInteger(count) || count < 0) return
    price += count * good.price
    allowance.metal += count * ('metal' in good ? good.metal : Number(id!=='blackfen'))
    allowance.fuel += count * ('fuel' in good ? good.fuel : 0)
  }
  price += scarcity(state.shop!,town,allowance.metal)
  const fits = (basket.blackfen ?? 0)<=1 &&
    (!stock || (allowance.metal <= stock.metal && allowance.fuel <= stock.fuel))
  return {
    town,stock,allowance,fits,
    minute:calendarMinute(state.shop), price, minutes:billets[1].minutes,
    allowed:fits && Number.isSafeInteger(price) && price > 0 && price <= state.silver,
  }
}

export function buyMarket(state: Career, basket: Basket, minute: number) {
  const quote = marketQuote(state,basket)
  if (!quote?.allowed || quote.minute !== minute) return false
  const s = state.shop!
  if (!reserveWeekly(s,quote.town,quote.allowance)) return false
  if (basket.blackfen) s.blackfen!.collectedWeek = localStock(s).week
  const lesson = quote.town === 'Wulfhamstead' && nellOrder(state)
  state.marketVisit = state.travel!.destinations.length
  const receipt = goods.filter(g=>basket[g.id]).map(g=>supplyQuantity(g,basket[g.id]!)).join(', ')
  post(state,'supplies',-quote.price,quote.town+' · '+receipt)
  if (basket.charcoal && state.travel!.destinations.at(-1)==='Wulfhamstead') {
    state.supplierVisit = state.marketVisit
    recordCharcoal(state,minute)
  }
  advanceWork(state,quote.minutes)
  for (const good of goods) {
    const count = basket[good.id]
    if (!count) continue
    if ('minutes' in good) {
      s.billets ??= {}
      s.billets[good.id] = bundles(s,good.id) + count
    } else receive(s,good,count)
  }
  if (lesson) {
    const {iron,coal} = daggerShortfall(s)
    if (!iron && !coal) s.apprentice!.nellVisit = state.marketVisit
  }
  return true
}
