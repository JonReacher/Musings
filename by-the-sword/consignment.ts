import { markRate } from './identity'
import { treatment } from './rare-stock'
import { hasTrade } from './discovery'
import { marketRoom, cashBid } from './merchant'
import { settleCash } from './apprenticeship'
import { assistants, worker, type Assistant } from './assistants'
import { journeyMinutes, journeyState, names, rebelSeat, routeBetween, type Kingdom } from './atlas/roads'
import type { Career, Piece } from './career'
import { post } from './cashbook'
import { marketVariant, ranks, value, shortBlade } from './craft'
import { availableStock, recordPurchase, returnDay } from './customer-trade'
import { nextNeed, type Buyer } from './customers'
import { demand, recentFamily } from './demand'
import { audiences, pledged, rival } from './influence'
import { openToWork, unavailable } from './referrals'
import { districts, profiles } from './roster'
import { embargo } from './seasons'
import { pairing } from './sets'
import { advanceMinutes, advanceWork } from './shift'
import { grade, slots } from './smithy'
import { buybackFor, resaleFor } from './sword-history'
import { tripQuote } from './trade-trips'
import { claimItem } from './transactions'

export const stallLimit = 3, commission = 15
export const prices = ['Quick','Fair','Ambitious'] as const
export type Ask = typeof prices[number]
type Weapon = {treatment?:string; id:number; type:number; tier:number; parts:number[]; quality:string; value:number; m:number; f?:number}
type Draw = {day:number; sale:number; owner:number}
export type Listing = {
  item:Weapon; town:Kingdom; ask:Ask; day:number; arrives?:number
  next:Draw
  report?:{day:number; ask:Ask; text:string}
}
export type MerchantSale = {
  town:Kingdom; regionId:string; ask:Ask; gross:number; fee:number; listed:number
  draw:Draw; chance:number; serviceDue?:number; serviced?:number
}
export type Visit = {id:number; town:Kingdom; ask:Ask}

export function stalls(state:Career) {
  return state.customers?.stalls ?? []
}
export function district(town:Kingdom) {
  return districts.find(d=>d.town===town)!
}
export function soundWeapon(item:Weapon) {
  return item && Number.isSafeInteger(item.id) && item.id>0 && Number.isInteger(item.m) &&
    Number.isSafeInteger(item.value) && item.value>0 && ranks.indexOf(item.quality)>=1 &&
    Array.isArray(item.parts) && item.parts.length===slots[item.type]?.length &&
    item.parts.every(p=>Number.isInteger(p) && p>0 && p<=10) && item.tier===Math.max(...item.parts.map(grade))
}
export function stallStock(state:Career):Weapon[] {
  return state.customers ? availableStock(state).filter(soundWeapon) : []
}

// A price change never changes the draw. Keep tomorrow's two tickets
// with the item, even while it is travelling or waiting for a buyer.
export function stallDraw(seed:number, id:number, town:Kingdom, day:number):Draw {
  let n = seed ^ Math.imul(id,0x9e3779b9) ^ Math.imul(day,0x85ebca6b) ^ Math.imul(names.indexOf(town)+1,0xc2b2ae35)
  function draw() {
    n = Math.imul(n ^ n>>>16,0x7feb352d)
    n = Math.imul(n ^ n>>>15,0x846ca68b)
    n ^= n>>>16
    return n>>>0
  }
  return {day,sale:draw(),owner:draw()}
}

export function askingPrice(item:Weapon, town:Kingdom, ask:Ask) {
  // Respect the finished appraisal as well as the tier and quality ceiling.
  const base = Math.min(item.value,value(item.type,item.tier,ranks.indexOf(item.quality))+(treatment(item.treatment)?.price??0))
  const percent = {Quick:82,Fair:104,Ambitious:114}[ask]
  const gross = Math.max(1,Math.round(base*percent/100)) + (town===rebelSeat ? Math.ceil(base*.025) : 0)
  const fee = Math.round(gross*commission/100)
  return {gross,fee,net:gross-fee}
}

const tastes:Partial<Record<Kingdom,[number,string]>> = {
  'Ashwold Keep':[0,'Household swords'], Eorlstan:[0,'Court swords'],
  Hrafnaburh:[1,'Shipwrights’ axes'], Oakhaven:[1,'Woodcutters’ axes'],
  Brackenford:[3,'Belt knives'], Dunstanmere:[2,'Levy polearms'],
  Stanburh:[4,'Guard maces'], Thornburh:[3,'Guild daggers'], Thorncastel:[2,'Watch polearms'],
}

function crowd(state:Career, item:Weapon, town:Kingdom) {
  const plain = !item.f && item.parts.slice(1).every(p=>p===1)
  const match = stalls(state).some(l=>l.town===town && !l.arrives && l.item.id!==item.id && pairing([item,l.item]))
  if (town==='Acworth') return {taste:'Plain working blades',suited:plain && (item.type===0 || shortBlade(item.type))}
  if (town==='Wulfhamstead') return {taste:'Matching guards, pommels or decorated work',suited:!!match || !plain}
  if (town===rebelSeat) return {taste:'Back alley · Higher bids, even from a patron’s rival',suited:true}
  const [type,taste] = tastes[town]!
  return {taste,suited:item.type===type}
}

// Visitors can buy away from home. Residents, the merchant's regulars
// and a fitting they already want each make a buyer more likely.
function shoppers(state:Career, item:Weapon, town:Kingdom) {
  const shadow = town===rebelSeat
  const patron = pledged(state)
  const opponent = patron && rival(patron.id)
  const day = state.shop!.day
  return state.customers!.buyers.flatMap(b=>{
    const need = nextNeed(b)
    if (need.type!==item.type || b.accepted || b.copyOffer || returnDay(b)>day ||
        !Number.isSafeInteger(b.budget) || b.budget<1 || unavailable(state,b) || !openToWork(state,b.id) ||
        (!shadow && (b.id===opponent || b.id==='wren'))) return []
    const regular = shadow && profiles.get(b.id)?.category==='Outlaws and rebels'
    const weight = (b.town===town ? 6 : 1) + (item.parts[need.slot]===need.part ? 3 : 0) +
      (regular ? 6 : 0) + (b.id===opponent ? 80 : 0)
    return [{buyer:b,weight}]
  })
}

export function stallQuote(state:Career, item:Weapon, town:Kingdom, ask:Ask) {
  const {regionId} = district(town)
  const {taste,suited} = crowd(state,item,town)
  const {gross,fee,net} = askingPrice(item,town,ask)
  const interested = shoppers(state,item,town)
  const buyers = interested.filter(p=>p.buyer.budget>=gross)
  const locals = buyers.filter(p=>p.buyer.town===town).length
  const {count,recovery} = demand(state,regionId,item.type,item.parts[0],3)
  const sold = recentFamily(state,regionId,item.type)
  const war = embargo(state.shop!)
  const levy = !!war && (item.type===2 || war.town===town && war.weapon===item.type)
  const shape = marketVariant(state.customers!.seed,item.type)
  const preferred = town==='Acworth' || town==='Wulfhamstead' ?
    (item.parts[0]>5) === ((shape===1)===(town==='Acworth')) : false
  const traffic = .8 + Math.min(3,locals)*.1 + (suited ? .32 : 0) + (preferred ? .1 : 0)
  const quality = .9 + (ranks.indexOf(item.quality)-1)*.15
  const {remaining} = marketRoom(state.shop!,regionId,item.type)
  const chance = hasTrade(state,town) && remaining && buyers.length ? Math.max(1,Math.min(94,Math.round(
    {Quick:49,Fair:27,Ambitious:12}[ask] * traffic * quality * (1+markRate(state.shop!,item.type)/50) * (levy ? 1.65 : 1) /
    (1 + sold*.32 + count*.28)))) : 0
  return {remaining,ask,gross,fee,net,chance,buyers,locals,balked:interested.length-buyers.length,
    taste,suited,levy,sold,recovery,regionId}
}

export function courierQuote(state:Career, item:Weapon, town:Kingdom, person:Assistant) {
  // The same load, stable, fatigue, debt and availability checks as a trade trip.
  return tripQuote(state,person,town,{['item-'+item.id]:1},true)
}

export function consign(state:Career, {id,town,ask}:Visit, rider?:string) {
  const s = state.shop!, world = state.customers
  if (!world || !hasTrade(state,town) || !names.includes(town) || !prices.includes(ask) || stalls(state).length>=stallLimit) return false
  const item = stallStock(state).find(i=>i.id===id)
  const {current,underway} = journeyState(state.travel)
  if (!item || underway) return false
  const listing:Listing = {item,town,ask,day:s.day,next:stallDraw(world.seed,id,town,s.day+1)}
  if (rider!==undefined) {
    const person = assistants.find(a=>a.id===rider)
    if (!person || current!=='Acworth' || town===current) return false
    const trip = courierQuote(state,item,town,person)
    if (!trip || trip.reason || !claimItem(s,id)) return false
    const {minute,legMinutes,minutes,energy,miles} = trip
    const handover = listing.arrives = minute+legMinutes
    listing.day = 1+Math.floor(handover/1440)
    listing.next = stallDraw(world.seed,id,town,listing.day+1)
    const w = worker(s,person)
    w.energy -= energy
    w.queue.push({name:'Consign #'+id,day:s.day,left:minutes,trade:{
      town,miles,legMinutes,handover,stallId:id,wagon:false,lines:[],pieces:[],income:0,cost:0,
    }})
  } else if (current!==town || !claimItem(s,id)) return false
  ;(world.stalls ??= []).push(listing)
  return true
}

export function reprice(state:Career, id:number, ask:Ask) {
  const listing = stalls(state).find(l=>l.item.id===id)
  if (!listing || listing.ask===ask || !prices.includes(ask)) return false
  listing.ask = ask
  return true
}

export function collectionMinutes(state:Career, listing:Listing) {
  const {current} = journeyState(state.travel)
  return 15+2*journeyMinutes(routeBetween(current,listing.town).miles)
}
// The merchant can buy an unsold piece outright at the same cash rate.
// Never pay against a promise while the actual weapon is still on the road.
export function cashOut(state:Career, id:number) {
  const held = stalls(state)
  const listing = held.find(l=>l.item.id===id)
  if (!listing || listing.arrives || !cashBid(state,listing.item,district(listing.town).regionId).remaining) return ''
  held.splice(held.indexOf(listing),1)
  return settleCash(state,listing.item,district(listing.town).regionId)
}
export function collectListing(state:Career, id:number) {
  const held = stalls(state)
  const listing = held.find(l=>l.item.id===id)
  if (!listing || listing.arrives || journeyState(state.travel).underway) return false
  // Take it off sale before the trip can cross midnight.
  held.splice(held.indexOf(listing),1)
  advanceMinutes(state,collectionMinutes(state,listing))
  state.shop!.items.unshift(listing.item)
  return true
}

function selectBuyer(buyers:{buyer:Buyer;weight:number}[], ticket:number) {
  let target = ticket / 2**32 * buyers.reduce((sum,b)=>sum+b.weight,0)
  for (const {buyer,weight} of buyers) {
    target -= weight
    if (target<0) return buyer
  }
  return buyers.at(-1)!.buyer
}

export function settleStalls(state:Career) {
  const s = state.shop!, held = stalls(state)
  for (const listing of [...held]) {
    const {item,town,ask,next} = listing
    if (listing.arrives || next.day!==s.day) continue
    const q = stallQuote(state,item,town,ask)
    if (next.sale/2**32*100>=q.chance) {
      const count = Math.min(1+next.owner%4,q.balked)
      const text = !q.remaining ? 'The merchant has enough of this family today.' :
        !q.buyers.length && !count ? 'Nobody here needs this kind of weapon today.' :
        q.sold>=2 ? 'Too many of this kind sold here this week. Try another design.' :
        count && (ask!=='Quick' || !q.buyers.length) ?
          (count===1 ? 'One shopper' : count+' shoppers')+' liked it but balked at the price.' :
          !q.suited ? 'Slow trade. This crowd prefers '+q.taste.toLowerCase()+'.' :
          'Buyers compared the work but left without a sale.'
      listing.report = {day:s.day,ask,text}
      listing.next = stallDraw(state.customers!.seed,item.id,town,s.day+1)
      continue
    }
    const buyer = selectBuyer(q.buyers,next.owner)
    const merchant:MerchantSale = {town,regionId:q.regionId,ask,gross:q.gross,fee:q.fee,
      listed:listing.day,draw:next,chance:q.chance}
    if (next.sale%3===0 && buyer.budget>=q.gross+repairFee) merchant.serviceDue = s.day+5
    // At the back alley counter one actual neighbour can report a rival sale.
    const witness = town===rebelSeat && pledged(state)?.id===rival(buyer.id) && ['mara','wren'].includes(buyer.id) ?
      audiences(state,buyer).find(a=>!a.fee && a.routes.some(r=>r.to===rival(buyer.id))) : undefined
    held.splice(held.indexOf(listing),1)
    recordPurchase(state,buyer,item,q.net,witness,merchant)
    s.shift!.message = buyer.name+' bought #'+item.id+' in '+town+' · +'+q.net+' silver after commission.'
  }
}

export function merchantSales(state:Career) {
  return (state.customers?.buyers ?? []).flatMap(b=>[b.sale,...(b.repeats ?? [])])
    .filter((p):p is Piece & {merchant:MerchantSale}=>!!p?.merchant)
    .sort((a,b)=>b.day!-a.day! || b.id!-a.id!)
}

export const repairFee = 5
export function repairs(state:Career) {
  return merchantSales(state).filter(p=>p.merchant.serviceDue!<=state.shop!.day &&
    !p.merchant.serviced && !resaleFor(state,p) && !buybackFor(state,p))
}
export function restoreEdge(state:Career, id:number) {
  const {current,underway} = journeyState(state.travel)
  if (current!=='Acworth' || underway) return false
  const sale = repairs(state).find(p=>p.id===id)
  if (!sale) return false
  advanceWork(state,30)
  sale.merchant.serviced = state.shop!.day
  const trust = state.trust ??= {}
  trust[sale.patronId!] = (trust[sale.patronId!] ?? 0)+1
  post(state,'sales',repairFee,'Edge restored · #'+id+' · '+sale.client)
  return true
}
