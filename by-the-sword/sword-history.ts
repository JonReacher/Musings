import type { Career, Piece } from './career'
import type { Buyer } from './customers'
import { partName } from './partNames'
import { collection } from './set-trade'
import { reserved } from './sets'

export type Resale = {
  itemId:number; originalDealId:string; dealId:string; minute:number
  fromId:string; from:string; toId:string; to:string; price:number
}

export function resaleFor(state:Career, piece:Piece) {
  return state.customers?.resales?.find(r => r.itemId === piece.id && r.originalDealId === piece.dealId)
}

export function currentOwner(state:Career, piece:Piece) {
  return resaleFor(state,piece)?.to ?? piece.firstOwner
}

// The same entry credits the seller and debits the bidder. Each starts with
// one purse for second-hand work, separate from the limit on a new commission.
export function resaleFunds(state:Career, buyer:Buyer) {
  const balance = (state.customers?.resales ?? []).reduce((funds,r) =>
    funds + (r.fromId === buyer.id ? r.price : r.toId === buyer.id ? -r.price : 0),buyer.budget)
  // A second-hand buyer pays the entry out of the same purse as the sword.
  return (state.customers?.contests ?? []).reduce((left,c) =>
    c.ownerId === buyer.id && c.dealId !== c.originalDealId ? left - (c.result?.spent ?? 0) : left,balance)
}

type Sword = Piece & Required<Pick<Piece,'id'|'dealId'|'firstOwner'|'day'|'patronId'|'client'|'paid'|'parts'>>

export function trackable(state:Career, piece:Piece):piece is Sword {
  if (!state.shop?.independent || !state.customers || piece.type !== 0 || !piece.client || !piece.firstOwner ||
      !piece.patronId || piece.patronId === 'wren' || !piece.dealId || !Number.isInteger(piece.m) ||
      ![piece.day,piece.paid,piece.id].every(v => v != null && Number.isSafeInteger(v) && v > 0) ||
      piece.parts?.length !== 4 || !piece.parts.every((v,i) => partName(0,i,v))) return false
  // Exclude sets, private work, prototype pieces and ordinary letters.
  if (piece.honor) return true
  const buyer = state.customers.buyers.find(b => b.id === piece.patronId)
  return buyer?.sale?.dealId === piece.dealId || !!buyer?.repeats?.some(r => r.dealId === piece.dealId)
}

export function recordedSword(state:Career, id:number, dealId:string) {
  const s = state.shop!
  const matches = collection(state).filter(p => p.id === id)
  const piece:Piece = matches[0]
  if (matches.length !== 1 || piece.dealId !== dealId || !trackable(state,piece) ||
      piece.day > s.day ||
      reserved(s,id) || (s.equipped?.id ?? s.equipped) === id ||
      s.items.some(p => p.id === id) || s.pending.some(p => p.id === id) ||
      s.held?.some(group => group.some(p => p.id === id)) || state.shipments?.some(g => g.item.id === id) ||
      s.shift?.deliveries?.some(d => d.items?.some(p => p.id === id))) return

  // A regrind before sale is fine. Require exactly one recorded handover.
  const transfers = piece.history?.filter(h => 'dealId' in h)
  if (transfers?.length === 1 && transfers[0].dealId === piece.dealId &&
      transfers[0].day === piece.day && transfers[0].owner === piece.firstOwner) return piece
}
