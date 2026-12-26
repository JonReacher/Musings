import { hasTrade } from './discovery'
import { ironToll, townCondition } from './commerce'
import { consignments, deliveryMinutes, handOver, loadDelivery, unload, type Consignment, type Delivery } from './cargo'
import { delay, finance, financeOffer, payout, settleVenture, ventureId, type Venture } from './venture'
import { post } from './cashbook'
import { districts } from './roster'
import { publicWork } from './identity'
import { rememberMarket } from './echoes'
import { recordToolSale } from './toolGoods'
import { recordDemand } from './demand'
import { spreadWord } from './apprenticeship'
import { assistants, onNotice, worker, type Assistant } from './assistants'
import { journeyMinutes, names, routeBetween, type Kingdom } from './atlas/roads'
import { billets, bundles } from './billets'
import { ironMerchant, orderLot, recordCharcoal, supplierOffer, supplierTown, type Seller } from './contacts'
import { absorb, cashBid, toolKind, toolBid } from './merchant'
import { lots, toolBatches } from './craft'
import { stock } from './gifts'
import { scarcity, weeklyStock, receive, remaining, reserveWeekly, supplies, type Supply } from './supplies'
import { calendarMinute, claimItem } from './transactions'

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
  consignment?: Consignment
}
export const selling = (o: Offer) => !!o.consignment || o.tool != null || o.itemId != null
export const lotLabel = (o: Offer, quantity = o.size) =>
  o.label + (quantity === 1 ? '' : ' × ' + quantity)
export function marketOffers(state, town: Kingdom) {
  const s = state.shop
  if (!hasTrade(state,town)) return []
  const stockLevel = weeklyStock(s,town)
  const event=townCondition(s,town), toll=ironToll(s,town)
  const news=(kind:number)=>event?.kind===kind?' · '+event.title:''
  const offers: Offer[] = supplies.map(good => {
    const available = stockLevel ? remaining(s,good,stockLevel) : wagonLoad
    return {id:'supply-' + (good.material ?? good.id), label:good.label, supply:good,
      price:good.price+toll*good.metal, size:good.count, limit:Math.min(wagonLoad,available),
      note:stockLevel ? available+' available'+(toll && good.metal?' · Road toll included':'') : ''}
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
  const region = districts.find(d=>d.town===town)!.regionId
  toolBatches.forEach((tool,i) => {
    const bid = toolBid(s,i,1,region)
    const count = s.shift.goods[i]
    offers.push({id:'tool-' + i, label:tool.name, tool:i, price:bid.sale, size:tool.count,
      limit:Math.min(bid.remaining,Math.floor(count / tool.count)), note:count + ' in stock · '+bid.remaining+' batches wanted'+news(toolKind(i))})
  })
  for (const item of stock(state)) {
    if (item.id === (s.equipped?.id ?? s.equipped)) continue
    const bid = cashBid(state,item,region)
    offers.push({id:'item-' + item.id, itemId:item.id, label:item.name + ' #' + item.id,
      size:1, limit:Number(!!bid.remaining), price:bid.price, note:item.quality+' · '+bid.remaining+' wanted'+news(item.type)})
  }
  if (town==='Wulfhamstead') offers.push(financeOffer(s))
  return [...consignments(state,town),...offers]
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
  reserved?:boolean
  stallId?:number
  handover?: number
  delivery?: Delivery
  venture?: Venture
}

// Count both legs from the manifest, including a full refusal. A horse
// can carry a third lot only when every lot on that leg is a weapon.
export function capacity(lines:Line[]) {
  let out=0, back=0, weaponsOut=0, weaponsBack=0, reserve=0
  for (const line of lines) {
    const n = line.quantity/line.size
    if (line.consignment) {
      reserve += line.consignment.ids.length
    } else if (selling(line) || line.id===ventureId) {
      out += n
      if (line.itemId) weaponsOut += n
    } else {
      back += n
      if (line.supply?.id==='dagger') weaponsBack += n
    }
  }
  const needsWagon = (lots:number, weapons:number)=>lots+reserve > (lots===weapons ? 3 : horseLoad)
  const wagon = needsWagon(out,weaponsOut) || needsWagon(back,weaponsBack)
  return {out:out+reserve,back:back+reserve,wagon,reserve}
}

export function tripQuote(state, person: Assistant, town: Kingdom, counts: Counts, stall=false) {
  if (!hasTrade(state,town)) return
  const s = state.shop, w = worker(s,person)
  const region = districts.find(d=>d.town===town)!.regionId
  const reserved = new Map<number,number>()
  const offers = marketOffers(state,town)
  const lines: Line[] = []
  let delivery:Offer|undefined
  let cost = 0, income = 0
  const stock = weeklyStock(s,town)
  const allowance = {metal:0, fuel:0}
  for (const [id,n] of Object.entries(counts)) {
    if (n === 0) continue
    const offer = offers.find(o => o.id === id)
    if (!offer || !Number.isInteger(n) || n < 1 || (n > offer.limit && !(stall && offer.itemId && n===1))) return
    const quantity = n * offer.size
    let total = offer.tool == null ? offer.price * n : toolBid(s,offer.tool,n,region).sale
    if (offer.itemId && !stall) {
      const item = s.items.find(i=>i.id===offer.itemId)
      const prior = reserved.get(item.type) ?? 0
      total = cashBid(state,item,region,prior).price
      if (!total) return
      reserved.set(item.type,prior+1)
    }
    if (offer.consignment) {
      if (delivery) return
      delivery = offer
    }
    if (selling(offer)) income += total
    else cost += total
    if (stock) {
      allowance.metal += n * (offer.supply?.metal ?? (offer.billet ? 1 : 0))
      allowance.fuel += n * (offer.supply?.fuel ?? 0)
    }
    lines.push({...offer,quantity,total})
  }
  const surcharge = scarcity(s,town,allowance.metal)
  cost += surcharge
  const {miles} = routeBetween('Acworth', town)
  const venture = !!counts[ventureId]
  const ids = [...(delivery?.consignment?.ids ?? []),...lines.flatMap(l=>l.itemId ? [l.itemId] : [])]
  if (new Set(ids).size!==ids.length || ids.some(id=>s.items.filter(item=>item.id===id).length!==1)) return
  const {out,back,wagon,reserve} = capacity(lines)
  const legMinutes = delivery ? deliveryMinutes(town) : journeyMinutes(miles)
  const minutes = 2 * legMinutes + (counts.acworth ? billets[0].minutes : 15)
  const energy = 8 + Math.ceil(miles / 10)
  const load = Math.max(out,back)
  const {freeHorses, freeWagons} = stable(s)
  const reason = !w.hired ? 'Hire this assistant first' : w.debt ? 'Pay overdue wages first' :
    onNotice(s,person) ? person.name + ' has given notice. See Assistants.' :
    w.queue.length ? person.name + ' is busy' :
    freeHorses < 1 ? 'No horse available. Buy a horse at Trade or wait for one to return.' :
    w.energy < energy ? person.name + ' needs ' + energy + ' stamina. Rest or choose a closer market.' :
    venture && lines.length!==1 ? 'Send Nell’s shipment on its own. Clear other goods first.' :
    !load ? 'Choose goods to buy or sell' :
    load > wagonLoad ? 'A wagon holds up to ' + wagonLoad + ' lots each way' :
    stock && (allowance.metal > stock.metal || allowance.fuel > stock.fuel) ? 'This order exceeds '+town+'’s weekly stock.' :
    wagon && freeWagons < 1 ? 'No wagon available. Reduce the load or buy a wagon at Trade.' :
    state.silver < cost ? (cost - state.silver) + ' silver short. Purchases must be prepaid.' : ''
  return {person,town,counts:{...counts},minute:calendarMinute(s),minutes,miles,legMinutes,energy,allowance,
    out,back,wagon,cost,surcharge,income,lines,reason,delivery,venture,reserve}
}

type Quote = NonNullable<ReturnType<typeof tripQuote>>
export function dispatchTrip(state, preview: Quote) {
  const {person,town,counts} = preview
  const q = tripQuote(state,person,town,counts)
  if (!q || q.reason || q.minute !== preview.minute || q.cost !== preview.cost ||
      q.income !== preview.income || q.out !== preview.out || q.back !== preview.back ||
      JSON.stringify(q.lines)!==JSON.stringify(preview.lines)) return false
  const s = state.shop, w = worker(s,person)
  if (!reserveWeekly(s,town,q.allowance)) return false
  // Only a single supplier can serve this town. Its prepaid lot includes the daily claim.
  const order = q.lines.find(line => line.seller)
  if (order?.seller && !orderLot(state,order.seller,q.minute)) return false
  if (town === 'Wulfhamstead' && !order && q.lines.some(line => line.supply?.id === 'charcoal'))
    recordCharcoal(state,q.minute)
  if (q.venture) post(state,'investments',-q.cost,'Nell · wool shipment')
  else post(state,'supplies',-(q.cost - (order?.total ?? 0)),person.name+' · '+town+' goods')
  const pieces = []
  const region = districts.find(d=>d.town===town)!.regionId
  for (const line of q.lines) {
    if (line.itemId) {
      const item = claimItem(s,line.itemId)
      absorb(s,region,item.type)
      pieces.push(item)
    }
    if (line.tool != null) {
      absorb(s,region,toolKind(line.tool),line.quantity/line.size)
      s.shift.goods[line.tool] -= line.quantity
    }
  }
  lots(s)
  w.energy -= q.energy
  const trade:Trade = {town,reserved:true,wagon:q.wagon,miles:q.miles,legMinutes:q.legMinutes,lines:q.lines,
    cost:q.cost,income:q.income-(q.delivery?.price ?? 0),pieces}
  if (q.delivery || q.venture) trade.handover = q.minute+q.legMinutes
  if (q.delivery) trade.delivery = loadDelivery(s,q.delivery)
  if (q.venture) trade.venture = finance(state)
  w.queue.push({name:'Trade in ' + town, day:s.day, left:q.minutes, trade})
  return true
}

export function tripActivity(q: {trade:Trade; left:number}) {
  const {town,miles,legMinutes = miles} = q.trade
  if (q.trade.venture?.outcome==='delay' && !q.trade.handover && q.left>legMinutes+15)
    return 'Wool delayed in '+town
  if (q.trade.stallId && q.trade.handover) return 'Taking #'+q.trade.stallId+' to '+town
  if (q.trade.delivery && q.trade.handover) return 'Delivering to '+town
  return miles && q.left > legMinutes + 15 ? 'Riding to ' + town :
    q.left > legMinutes ? 'Trading in ' + town : 'Returning from ' + town
}

// A handover changes ownership or the return time, never the purse.
// Consume its timestamp before continuing toward home.
export function visitBuyer(state, person:Assistant, q) {
  const t:Trade = q.trade
  if (t.handover===undefined || t.handover>calendarMinute(state.shop)) return
  if (t.stallId) {
    const listing = state.customers.stalls.find(l=>l.item.id===t.stallId && l.arrives===t.handover)
    delete listing.arrives
    state.shop.shift.message = person.name+' left #'+t.stallId+' at the stall in '+t.town+'.'
  }
  delete t.handover
  if (t.delivery) {
    handOver(state,t.delivery,person.id)
    t.income += t.delivery.receipt!.amount
    state.shop.shift.message = t.delivery.label+' · '+t.delivery.receipt!.note
  }
  if (t.venture?.outcome==='delay') {
    q.left += delay
    state.shop.shift.message = 'Nell’s shipment is delayed one day. '+person.name+' will wait in Wulfhamstead.'
  }
}

export function finishTrip(state, person: Assistant, trade: Trade) {
  const s = state.shop
  for (const line of trade.lines) {
    if (line.tool != null) recordToolSale(state,line.tool,line.quantity/line.size)
    if (line.supply) receive(s,line.supply,line.quantity / line.size)
    if (line.material != null) s.stock[line.material] += line.quantity
    if (line.billet) (s.billets ??= {})[line.billet] = bundles(s,line.billet) + line.quantity
  }
  lots(s)
  const cargo = trade.delivery
  if (cargo) unload(s,cargo)
  const venture = trade.venture
  const paid = venture ? (venture.outcome==='loss' ? 0 : payout) : trade.income
  const payment = cargo?.receipt?.amount ?? 0
  if (payment) post(state,'sales',payment,person.name+' · '+cargo!.label+' · '+cargo!.receipt!.dealId)
  const label = venture ? 'Nell · wool shipment' : trade.town
  post(state,'sales',paid-payment,person.name+' · '+label+' return')
  const region = districts.find(d=>d.town===trade.town)?.regionId
  if (region) for (const item of trade.pieces) {
    if (!trade.reserved) absorb(s,region,item.type)
    recordDemand(state,region,item)
    // Several pieces can share a trip. The manifest includes the reduced
    // bid for each further weapon, while the return pays once for the lot.
    const line = trade.lines.find(l=>l.itemId===item.id)
    if (line?.total) rememberMarket(state,item,region,line.total)
    publicWork(state,item)
  }
  const news = trade.pieces.some(item => spreadWord(s,item))
  const totals = [trade.cost && '−'+trade.cost,paid && '+'+paid].filter(Boolean).join(' · ')
  const receipt = [trade.town,trade.stallId && 'Consigned #'+trade.stallId,venture && settleVenture(s,venture),cargo?.label,cargo?.receipt?.note,
    !venture && totals && totals+' silver',news && '+1 renown'].filter(Boolean).join(' · ')
  ;(s.shift.receipts ??= {})[person.id] = receipt
  s.shift.message = person.name + ' returned from ' + receipt
}
