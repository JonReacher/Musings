import { bundles } from './billets'
import { localStock } from './supplies'
import type { Offer } from './trade-trips'

export const stake = 24, payout = 36, delay = 1440
export const ventureId = 'nell-shipment'
type Result = 'profit'|'delay'|'loss'
export type Venture = {week:number; outcome:Result}
export type Financing = {
  week:number; status:'away'|Result
  favor?:{ by:'nell'; earned:number; spent?:number }
}

export function financeOffer(s):Offer {
  const book:Financing = s.financing
  const week = localStock(s).week
  const blocked = book?.status==='away' ? 'Shipment already on the road' :
    book?.week===week ? 'Next shipment · Day '+((week+1)*7+1) : ''
  return {id:ventureId,label:'Nell’s wool shipment',size:1,price:stake,limit:blocked ? 0 : 1,
    note:blocked || 'Send alone once a week. 60% chance of '+payout+' silver on time, 20% of '+payout+
      ' a day late, 20% of losing all '+stake+'.'+(!book?.favor ? ' First success earns a free billet from Nell.' : '')}
}

// One offer per market week. Changing the rider, waiting a few minutes
// or restoring before departure cannot reroll the fate of the same wool.
export function outcome(seed:number, week:number):Result {
  let n = seed ^ Math.imul(week+1,0x9e3779b9)
  n = Math.imul(n ^ (n>>>16),0x45d9f3b)
  const roll = ((n ^ (n>>>16))>>>0)%5
  return roll===0 ? 'loss' : roll===1 ? 'delay' : 'profit'
}

export function finance(state):Venture {
  const s = state.shop, week = localStock(s).week
  s.financing = {...s.financing,week,status:'away'}
  return {week,outcome:outcome(state.customers?.seed ?? 0,week)}
}

export function settleVenture(s, venture:Venture) {
  const book:Financing = s.financing
  book.status = venture.outcome
  if (book.status==='loss') return 'Wool lost · −'+stake+' silver'
  const earned = !book.favor
  book.favor ??= {by:'nell',earned:s.day}
  return (book.status==='delay' ? 'Wool a day late' : 'Wool sold')+' · +'+payout+' silver'+
    (earned ? ' · Nell owes a favor at Trade' : '')
}

export function redeemFavor(s) {
  const favor = s.financing?.favor
  if (favor?.by!=='nell' || favor.spent) return false
  favor.spent = s.day
  ;(s.billets ??= {}).wulfhamstead = bundles(s,'wulfhamstead')+1
  return true
}
