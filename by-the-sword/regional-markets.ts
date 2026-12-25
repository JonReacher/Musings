import { markRate, publicWork } from './identity'
import { marketVariant } from './craft'
import { post } from './cashbook'
import { spreadWord } from './apprenticeship'
import type { Career, Piece } from './career'
import { availableStock } from './customer-trade'
import { marketRoom, absorb } from './merchant'
import { reputation } from './transactions'
import { demand, recordDemand } from './demand'
import { destinations } from './gifts'
import { partName } from './partNames'
import { transferRecord } from './provenance'
import { embargo, musterPremium } from './seasons'
import { advanceWork } from './shift'
import { grade, slots } from './smithy'
import { calendarMinute, claimItem, river } from './transactions'

export const markets = destinations.filter(d => d.id === river || d.id === 'woolford')
export const marketMinutes = 30

export function marketStock(state:Career) {
  if (!state.shop?.independent || !state.customers) return []
  return availableStock(state).filter(i => i.parts.length === slots[i.type]?.length &&
    i.parts.every((p,k) => partName(i.type,k,p)))
}

// Each family draws one of the two design variants at each tier. The
// other market favours its counterpart. Leave the customer draw untouched.
export function marketPrice(state:Career, regionId:string, type:number, part:number, value:number) {
  const market = markets.find(m => m.id === regionId)!
  const local = regionId === river
  // The lowest bit chooses daggers. The next five choose the other families.
  const variant = marketVariant(state.customers!.seed,type)
  const preferred = grade(part) + ((variant === 0) === local ? 0 : 5)
  const war = embargo(state.shop!)
  const muster = war?.town===market.kingdom && war.weapon===type ? musterPremium : 0
  const premium = Math.max(0, Math.round(value*markRate(state.shop!,type)/100)) + (part === preferred ? 10 : 6) + muster + Math.min(5,Math.floor(reputation(state,regionId)/10))
  const {count,discount,recovery} = demand(state,regionId,type,part,premium)
  const bonus = premium - discount
  const base = Math.round(value*.4)
  const fee = local ? 0 : market.fee
  // A timed wholesale bid must leave room for the smith to do better
  // through a customer. A zero-value Forge preview shows the bonus alone.
  const ceiling = Math.floor(value*.8)
  const paid = value ? Math.min(ceiling,base+bonus-fee) : bonus-fee
  const gross = paid+fee
  const closed = !local && state.shop!.day % 7 === 0
  const {remaining} = marketRoom(state.shop!,regionId,type)
  return {remaining,regionId,preferred,premium,muster,count,recovery,bonus,base,ceiling,gross,fee,paid,closed}
}

export function regionalQuote(state:Career, id:number, regionId:string) {
  if (!markets.some(m => m.id === regionId)) return
  const item = marketStock(state).find(i => i.id === id)
  if (!item) return
  const {type,value,parts} = item
  return {id,type,value,parts:[...parts],minute:calendarMinute(state.shop),
    ...marketPrice(state,regionId,type,parts[0],value)}
}

type Quote = NonNullable<ReturnType<typeof regionalQuote>>
export type MarketReceipt = Piece & { gross:number; freight:number }

// The factor buys at the workshop. Freight comes out of the bid. No
// assistant, map journey, gift, second payment or future delivery is due.
export function sellAtMarket(state:Career, preview:Quote) {
  const q = regionalQuote(state,preview.id,preview.regionId)
  if (!q || !q.remaining || q.closed || q.paid < q.base || JSON.stringify(q) !== JSON.stringify(preview)) return false
  const s = state.shop!
  const client = markets.find(m => m.id === q.regionId)!.name + ' traders'
  const serial = (state.dealSerial ?? 0) + 1
  const item = claimItem(s,q.id)
  if (!item) return false
  const record = transferRecord(item,'deal-'+serial,s.day,client)
  const sales = state.customers!.marketSales ??= []
  sales.push({...record,regionId:q.regionId,client,title:'Market sale · '+client,day:s.day,
    gross:q.gross,freight:q.fee,paid:q.paid,gain:0})
  state.dealSerial = serial
  post(state,'sales',q.paid,client+' · #'+q.id+(q.fee ? ' after freight' : ''))
  spreadWord(s,item)
  absorb(s,q.regionId,item.type)
  recordDemand(state,q.regionId,item)
  publicWork(state,item)
  advanceWork(state,marketMinutes)
  return true
}
