import { publicWork } from './identity'
import { marketRoom, absorb } from './merchant'
import { courier } from './assistants'
import { post } from './cashbook'
import { learning, spreadWord } from './apprenticeship'
import { forgeLevel, level } from './smithy'
import { ranks } from './craft'
import { profiles } from './roster'
import { dismantle, members, memberWeight, pairing, reserved, setValue } from './sets'
import { awardStanding, claimItem, orderReward, reputation, river } from './transactions'
import { transferRecord } from './provenance'

export const negotiatingStanding = 4
export const buyers = {
  collector: { name: 'Aldith the collector', region: 'woolford', town: 'Woolford' },
  iven: { name: 'Quartermaster Iven', region: river, town: 'River Gate' },
}
type Buyer = keyof typeof buyers
export function terms(state, buyer: Buyer, higher: boolean) {
  const standing = reputation(state,buyers[buyer].region)
  return { minimum: higher ? 'Fine' : 'Common', higher, standing,
    unlocked: !higher || standing >= negotiatingStanding }
}

export function pairAvailable(state) {
  return !!state.mail?.pair && canOfferPair(state)
}

export function canOfferPair(state) {
  const s = state.shop
  return !learning(s) && level(s) >= forgeLevel(s,3,1)
}

export function pairTerms(state, higher: boolean) {
  return { ...terms(state,'collector',higher), price: higher ? 110 : 100 }
}

export function acceptPair(state, higher: boolean) {
  const { price, minimum, unlocked } = pairTerms(state,higher)
  if (!pairAvailable(state) || !unlocked || state.pairOrder) return false
  if (state.mail) delete state.mail.pair
  const serial = state.pairSerial = (state.pairSerial ?? 0) + 1
  state.pairOrder = { orderId:'pair-'+serial, higher, minimum, price, buyer:'collector' }
  return true
}

export function quoteSet(state, id: number, buyer: Buyer, higher: boolean) {
  const s = state.shop
  const set = s.sets?.find(entry => entry.id === id)
  if (!set || !Object.hasOwn(buyers,buyer)) return
  const items = members(s,set.members)
  if (!items || items.some(item => item.commission || !item.parts ||
      s.sets.filter(entry=>entry.members.includes(item.id)).length !== 1 ||
      reserved(s,item.id) !== set)) return
  return priceSet(state,set,items,buyer,higher)
}

// The two numbered members may be at the counter or on the road.
export function priceSet(state,set,items,buyer:Buyer,higher:boolean) {
  const id = set.id
  const match = pairing(items)
  if (!match || items.some(item=>item.returnDeal)) return
  const [a,b] = items
  const ordinary = setValue(items)
  const pair = items.every(item => item.type === 3)
  const order = pair && buyer === 'collector' ? state.pairOrder : undefined
  if (order && higher !== order.higher) return
  const offer = terms(state,buyer,higher)
  const minimum = order?.minimum ?? offer.minimum
  const weakest = ranks.indexOf(a.quality) <= ranks.indexOf(b.quality) ? a : b
  const premium = buyer === 'collector' ? Math.round(ordinary * .25) : 0
  const base = ordinary + premium
  const price = order?.price ?? (higher ? Math.round(base * 1.1) : base)
  if (!Number.isSafeInteger(price) || price <= 0) return
  const weights = items.map(memberWeight)
  const saturated = !order && items.some((item,k)=>marketRoom(state.shop,buyers[buyer].region,item.type).remaining <=
    items.slice(0,k).filter(other=>other.type===item.type).length)
  const reason = saturated ? 'Market full. Try another buyer or return tomorrow.' :
    !order && !offer.unlocked ?
    'Needs '+negotiatingStanding+' standing in '+buyers[buyer].town+'.' :
    buyer === 'collector' && match !== 'Matching guards' ? 'Aldith wants the same guard on both pieces.' :
    buyer === 'iven' && (a.tier !== b.tier || (pair &&
      (!weights.every(Number.isFinite) || Math.abs(Math.round(weights[0]*100)-Math.round(weights[1]*100)) > 5))) ?
      'Iven needs the same tier and dagger weights within 0.05 kg.' :
    ranks.indexOf(weakest.quality) < ranks.indexOf(minimum) ?
      '#'+weakest.id+' is '+(weakest.quality || 'ungraded')+'. Both pieces must be '+minimum+' or better.' : ''
  return {
    id, buyer, higher, orderId: order?.orderId, name: set.name, minimum, price,
    ordinary, adjustment: price - ordinary, weakest: weakest.id, reason,
    items: items.map((item,i) => ({ id:item.id, quality:item.quality, value:item.value, weight:weights[i],
      tier:item.tier, guard:item.parts[1], grind:item.results?.grind?.score })),
  }
}
type Quote = NonNullable<ReturnType<typeof quoteSet>>
export type SetSale = {
  standing?:number; dealId:string; day:number; rider?:string; client:string; regionId:string; quote:Quote
  items:import('./career').Piece[]
}

// Reprice before the first mutation. No callback or save can run between
// releasing the reservation, moving both pieces and posting the payment.
export function sellSet(state, quote?: Quote) {
  if (!quote || quote.reason || courier(state.shop,quote.orderId)) return false
  const now = quoteSet(state,quote.id,quote.buyer,quote.higher)
  if (!now || now.reason || JSON.stringify(now) !== JSON.stringify(quote)) return false
  const s = state.shop
  const pieces = members(s,now.items.map(i=>i.id))!
  dismantle(s,now.id)
  for (const piece of pieces) claimItem(s,piece.id)
  recordSetSale(state,now,pieces)
  return true
}

export function recordSetSale(state, now:Quote, pieces, rider?:string) {
  const s = state.shop
  const buyer = buyers[now.buyer]
  const serial = (state.dealSerial ?? 0) + 1
  const dealId = 'deal-' + serial
  const localMark = pieces.some(piece=>spreadWord(s,piece)) && buyer.region===river ? 1 : 0
  const standing = localMark + awardStanding(state,buyer.region,orderReward(pieces)-localMark)
  const sale = {
    standing, dealId, day:s.day, ...(rider && {rider}), client:buyer.name, regionId:buyer.region, quote:now,
    items:pieces.map(item=>transferRecord(item,dealId,s.day,buyer.name)),
  }
  for (const piece of pieces) publicWork(state,piece,now.buyer,!!now.orderId)
  if (now.orderId) delete state.pairOrder
  else for (const item of pieces) absorb(s,buyer.region,item.type)
  state.dealSerial = serial
  ;(state.setSales ??= []).unshift(sale)
  if (!rider) post(state,'sales',now.price,buyer.name+' · matched set')
}

export const privateSale=(p:import('./career').Piece)=>p.patronId==='wren' || p.client==='Wren'

export function collection(state) {
  const sets = (state.setSales ?? []).flatMap(sale=>sale.items.map(item=>({
    ...item, title:sale.quote.name, client:sale.client, setPrice:sale.quote.price,
    day:sale.day, regionId:sale.regionId, patronId:sale.quote.buyer,
    setMembers:sale.items.map(piece=>'#'+piece.id).join(' & '), orderId:sale.quote.orderId,
  })))
  // Wren buys loose stock. Her receipt stays separate from the public set market.
  const pair = state.pairSale
  if (pair) for (const item of pair.items) sets.push({
    ...item, title:'The matched pair', client:'Wren', patronId:'wren', setPrice:pair.paid,
    setMembers:pair.ids.map(id=>'#'+id).join(' & '),
  })
  // Keep older entries stable when they predate deal numbers.
  const sequence = item => Number(item.dealId?.split('-')[1]) || 0
  const stockSales = state.customers?.buyers.flatMap(b => b.sale ? [b.sale,...(b.repeats ?? [])] : []) ?? []
  const sales = [...sets,...stockSales,...(state.customers?.marketSales ?? []),...(state.cashSales ?? []),...state.archive]
  // Village orders already hold the numbered weapons and the single payment.
  // Project each handover under the same order and item IDs as earlier Echoes.
  const deliveries = state.shop?.shift?.deliveries ?? []
  if (deliveries.length) {
    const seen = new Set(sales.map(p=>p.dealId+'/'+p.id))
    for (const {id,orderId,day,patronId,regionId,items} of deliveries) {
      const client = profiles.get(patronId)?.name
      if (id<2 || !orderId || !day || !client) continue
      for (const item of items ?? []) {
        const key = orderId+'/'+item.id
        if (!item.id || seen.has(key)) continue
        seen.add(key)
        sales.push({...transferRecord(item,orderId,day,client),orderId,day,client,patronId,
          regionId:regionId ?? river,title:'Village order'})
      }
    }
  }
  return sales.sort((a,b)=>(b.day??0)-(a.day??0) || sequence(b)-sequence(a))
}
