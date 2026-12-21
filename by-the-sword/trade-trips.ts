import { post } from './cashbook'
import { recordDemand } from './demand'
import { spreadWord } from './apprenticeship'
import { assistants, worker, type Assistant } from './assistants'
import { journeyMinutes, names, routeBetween, type Kingdom } from './atlas/roads'
import { billets, bundles } from './billets'
import { ironMerchant, orderLot, recordCharcoal, supplierOffer, supplierTown, type Seller } from './contacts'
import { lots, quoteLot, toolBatches } from './craft'
import { stock } from './gifts'
import { weeklyStock, receive, remaining, reserveWeekly, supplies, type Supply } from './supplies'
import { calendarMinute, claimItem, river } from './transactions'

export const horseLoad = 2, wagonLoad = 10
export const stablePrices = { horse: 40, wagon: 25 }
type Transport = keyof typeof stablePrices
const owned = (s, kind: Transport) => s.shift.stable?.[kind] ?? 0

// Count the trips themselves. Reloading or returning never needs a separate unlock.
export function stable(s) {
  const trips = assistants.map(p => worker(s,p).queue[0]?.trade).filter(Boolean)
  const horses = owned(s,'horse'), wagons = owned(s,'wagon')
  return {horses, wagons, freeHorses:horses - trips.length,
    freeWagons:wagons - trips.filter(t => t.wagon).length}
}

export function buyTransport(state, kind: Transport) {
  const s = state.shop, price = stablePrices[kind]
  if (!(state.silver >= price) || owned(s,kind) >= assistants.length) return false
  post(state,'investments',-price,'Stable · '+kind)
  const equipment = s.shift.stable ??= {}
  equipment[kind] = owned(s,kind) + 1
  return true
}

export type Offer = {
  id: string
  label: string
  size: number
  limit: number
  price: number
  note?: string
  seller?: Seller
  supply?: Supply
  material?: number
  billet?: string
  tool?: number
  itemId?: number
}
export const selling = (o: Offer) => o.tool != null || o.itemId != null
export const lotLabel = (o: Offer, quantity = o.size) =>
  o.label + (quantity === 1 ? '' : ' × ' + quantity)
export function marketOffers(state, town: Kingdom) {
  const s = state.shop
  const stockLevel = weeklyStock(s,town)
  const offers: Offer[] = supplies.map(good => {
    const available = stockLevel ? remaining(s,good,stockLevel) : wagonLoad
    return {id:'supply-' + (good.material ?? good.id), label:good.label, supply:good,
      price:good.price, size:good.count, limit:Math.min(wagonLoad,available), note:stockLevel ? available + ' available' : ''}
  })
  for (const b of billets) if (b.name === town)
    offers.push({id:b.id, label:b.name + ' billet', billet:b.id, price:b.price, size:1,
      limit:stockLevel?.metal ?? wagonLoad})
  for (const seller of ['nell',ironMerchant.id] as const) if (supplierTown(seller) === town) {
    const lot = supplierOffer(state, seller)
    offers.push({
      id:seller, seller, label:seller === 'nell' ? 'Nell’s charcoal' : 'Wulfric’s wrought iron',
      price:lot?.price ?? 0, material:lot?.material, size:2, limit:lot && !lot.sold ? 1 : 0,
      note:!lot ? 'Introduction needed' : lot.sold ? 'Sold out today' : 'One lot daily',
    })
  }
  toolBatches.forEach((tool,i) => {
    const count = s.shift.goods[i]
    offers.push({id:'tool-' + i, label:tool.name, tool:i, price:tool.price, size:tool.count,
      limit:Math.min(wagonLoad,Math.floor(count / tool.count)), note:count + ' in stock'})
  })
  for (const item of stock(state)) {
    if (item.id === (s.equipped?.id ?? s.equipped)) continue
    offers.push({id:'item-' + item.id, itemId:item.id, label:item.name + ' #' + item.id,
      size:1, limit:1, price:item.value || 5, note:item.quality})
  }
  return offers
}

type Counts = Record<string, number>
type Line = Offer & { quantity:number; total:number }
type Trade = {
  town: Kingdom
  wagon: boolean
  miles: number
  legMinutes: number
  lines: Line[]
  cost: number
  income: number
  pieces: any[]
}

export function tripQuote(state, person: Assistant, town: Kingdom, counts: Counts) {
  if (!names.includes(town)) return
  const s = state.shop, w = worker(s,person)
  const offers = marketOffers(state,town)
  const lines: Line[] = []
  let cost = 0, income = 0, out = 0, back = 0, weaponsOut = 0, weaponsBack = 0
  const stock = weeklyStock(s,town)
  const allowance = {metal:0, fuel:0}
  for (const [id,n] of Object.entries(counts)) {
    if (n === 0) continue
    const offer = offers.find(o => o.id === id)
    if (!offer || !Number.isInteger(n) || n < 1 || n > offer.limit) return
    const quantity = n * offer.size
    const total = offer.tool == null ? offer.price * n :
      quoteLot(s,9 + offer.tool,quantity,offer.price / offer.size)
    if (selling(offer)) { out += n; income += total }
    else { back += n; cost += total }
    if (offer.itemId) weaponsOut += n
    if (offer.supply?.id === 'dagger') weaponsBack += n
    if (stock) {
      allowance.metal += n * (offer.supply?.metal ?? (offer.billet ? 1 : 0))
      allowance.fuel += n * (offer.supply?.fuel ?? 0)
    }
    lines.push({...offer,quantity,total})
  }
  const {miles} = routeBetween('Acworth', town)
  const legMinutes = journeyMinutes(miles)
  const minutes = 2 * legMinutes + (counts.acworth ? billets[0].minutes : 15)
  const energy = 8 + Math.ceil(miles / 10)
  const load = Math.max(out,back)
  const needsWagon = (lots: number, weapons: number) => lots > (weapons === lots ? 3 : horseLoad)
  const wagon = needsWagon(out,weaponsOut) || needsWagon(back,weaponsBack)
  const {freeHorses, freeWagons} = stable(s)
  const reason = !w.hired ? 'Hire this assistant first' : w.debt ? 'Pay overdue wages first' :
    w.queue.length ? person.name + ' is busy' :
    freeHorses < 1 ? 'No horse available. Buy a horse at Trade or wait for one to return.' :
    w.energy < energy ? person.name + ' needs ' + energy + ' stamina. Rest or choose a closer market.' :
    !load ? 'Choose goods to buy or sell' :
    load > wagonLoad ? 'A wagon holds up to ' + wagonLoad + ' lots each way' :
    stock && (allowance.metal > stock.metal || allowance.fuel > stock.fuel) ? 'This order exceeds '+town+'’s weekly stock.' :
    wagon && freeWagons < 1 ? 'No wagon available. Reduce the load or buy a wagon at Trade.' :
    state.silver < cost ? (cost - state.silver) + ' silver short. Purchases must be prepaid.' : ''
  return {person,town,counts:{...counts},minute:calendarMinute(s),minutes,miles,legMinutes,energy,allowance,
    out,back,wagon,cost,income,lines,reason}
}

type Quote = NonNullable<ReturnType<typeof tripQuote>>
export function dispatchTrip(state, preview: Quote) {
  const {person,town,counts} = preview
  const q = tripQuote(state,person,town,counts)
  if (!q || q.reason || q.minute !== preview.minute || q.cost !== preview.cost ||
      q.income !== preview.income || q.out !== preview.out || q.back !== preview.back) return false
  const s = state.shop, w = worker(s,person)
  if (!reserveWeekly(s,town,q.allowance)) return false
  // Only a single supplier can serve this town. Its prepaid lot includes the daily claim.
  const order = q.lines.find(line => line.seller)
  if (order?.seller && !orderLot(state,order.seller,q.minute)) return false
  if (town === 'Wulfhamstead' && !order && q.lines.some(line => line.supply?.id === 'charcoal'))
    recordCharcoal(state,q.minute)
  post(state,'supplies',-(q.cost - (order?.total ?? 0)),person.name+' · '+town+' goods')
  const pieces = []
  for (const line of q.lines) {
    if (line.itemId) pieces.push(claimItem(s,line.itemId))
    if (line.tool != null) s.shift.goods[line.tool] -= line.quantity
  }
  lots(s)
  w.energy -= q.energy
  const trade: Trade = {town,wagon:q.wagon,miles:q.miles,legMinutes:q.legMinutes,lines:q.lines,cost:q.cost,income:q.income,pieces}
  w.queue.push({name:'Trade in ' + town, day:s.day, left:q.minutes, trade})
  return true
}

export function tripActivity(q: {trade:Trade; left:number}) {
  const {town,miles,legMinutes = miles} = q.trade
  return miles && q.left > legMinutes + 15 ? 'Riding to ' + town :
    q.left > legMinutes ? 'Trading in ' + town : 'Returning from ' + town
}

export function finishTrip(state, person: Assistant, trade: Trade) {
  const s = state.shop
  for (const line of trade.lines) {
    if (line.supply) receive(s,line.supply,line.quantity / line.size)
    if (line.material != null) s.stock[line.material] += line.quantity
    if (line.billet) (s.billets ??= {})[line.billet] = bundles(s,line.billet) + line.quantity
  }
  lots(s)
  post(state,'sales',trade.income,person.name+' · '+trade.town+' return')
  const region = trade.town === 'Acworth' ? river : trade.town === 'Wulfhamstead' ? 'woolford' : undefined
  if (region) for (const item of trade.pieces) recordDemand(state,region,item)
  const news = trade.pieces.some(item => spreadWord(s,item))
  const receipt = trade.town + (trade.cost ? ' · −' + trade.cost : '') +
    (trade.income ? ' · +' + trade.income : '') + ' silver' + (news ? ' · +1 renown' : '')
  ;(s.shift.receipts ??= {})[person.id] = receipt
  s.shift.message = person.name + ' returned from ' + receipt
}
