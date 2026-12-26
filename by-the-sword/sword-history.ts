import { storyOf } from './echo-witness'
import { assistants, worker } from './assistants'
import type { Career, Piece } from './career'
import type { Buyer } from './customers'
import { occasions } from './provenance'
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

export function buybackFor(state:Career, piece:Pick<Piece,'id'|'dealId'>) {
  return state.buybacks?.find(b => b.itemId === piece.id && b.originalDealId === piece.dealId)
}

// The patron may have paid for a gift. Only the recipient can sell it.
export function firstOwnerId(piece:Piece) {
  if (piece.firstOwner===piece.client) return piece.patronId
  const occasion = occasions[piece.title ?? '']
  return occasion?.owner===piece.firstOwner ? occasion?.ownerId : undefined
}

export function currentOwner(state:Career, piece:Piece, history=storyOf(state,piece)) {
  if (state.succession && state.succession.itemId===piece.id) return state.succession.heir
  if (piece.returnDeal || buybackFor(state,piece)) return 'You'
  return history.find(e=>e.heir)?.heir ?? resaleFor(state,piece)?.to ?? piece.firstOwner
}

// The same entry credits the seller and debits the bidder. Each starts with
// one purse for second-hand work, separate from the limit on a new commission.
export function resaleFunds(state:Career, buyer:Buyer) {
  const balance = (state.customers?.resales ?? []).reduce((funds,r) =>
    funds + (r.fromId === buyer.id ? r.price : r.toId === buyer.id ? -r.price : 0),buyer.budget)
  const returned = (state.buybacks ?? []).reduce((funds,b) =>
    b.fromId === buyer.id ? funds+b.paid+(b.settled != null ? b.balance : 0) : funds,balance)
  // A second-hand buyer pays the entry out of the same purse as the sword.
  return (state.customers?.contests ?? []).reduce((left,c) =>
    c.ownerId === buyer.id && c.dealId !== c.originalDealId ? left - (c.result?.spent ?? 0) : left,returned)
}

type Sword = Piece & Required<Pick<Piece,'id'|'dealId'|'firstOwner'|'day'|'patronId'|'client'|'paid'|'parts'>>

export function trackable(state:Career, piece:Piece):piece is Sword {
  if (!state.shop || !state.customers || piece.type !== 0 || !piece.client || !piece.firstOwner ||
      !piece.patronId || piece.patronId === 'wren' || !piece.dealId || !Number.isInteger(piece.m) ||
      ![piece.day,piece.paid,piece.id].every(v => v != null && Number.isSafeInteger(v) && v > 0) ||
      piece.parts?.length !== 4 || !piece.parts.every((v,i) => partName(0,i,v))) return false
  // Exclude sets, private work, prototype pieces and ordinary letters.
  if (piece.honor) return true
  const buyer = state.customers.buyers.find(b => b.id === piece.patronId)
  return buyer?.sale?.dealId === piece.dealId || !!buyer?.repeats?.some(r => r.dealId === piece.dealId)
}

// A receipt is evidence of a sale, never a second physical weapon.
export function committedElsewhere(state:Career, id:number) {
  const s = state.shop!
  return state.house?.branches?.some(b=>b.stock.some(p=>p.id===id) || b.batch?.ids.includes(id)) ||
    state.house?.cargo?.some(g=>g.lot.id===id) ||
    state.customers?.stalls?.some(l=>l.item.id===id) || s.pending?.some(p => p.id === id) || s.held?.some(group => group.some(p => p.id === id)) ||
    state.shipments?.some(g => g.item.id === id) || s.shift?.deliveries?.some(d => d.items?.some(p => p.id === id)) ||
    (s.shift && assistants.some(a=>worker(s,a).queue.some(q=>q.copyId===id || q.item?.id===id ||
      q.trade?.pieces.some(p=>p.id===id) || q.trade?.delivery?.pieces.some(p=>p.id===id))))
}

export function heldByOwner(state:Career, id:number) {
  const s = state.shop!
  return !reserved(s,id) && (s.equipped?.id ?? s.equipped) !== id && !s.items.some(p=>p.id===id) &&
    !state.buybacks?.some(b=>b.itemId===id) && !committedElsewhere(state,id)
}

// A regrind before sale is fine. Require exactly one recorded handover.
export function handedOver(piece:Piece, day:number) {
  const transfers = piece.history?.filter(h => 'dealId' in h)
  return transfers?.length === 1 && transfers[0].dealId === piece.dealId &&
    transfers[0].day === day && transfers[0].owner === piece.firstOwner
}

export function recordedSword(state:Career, id:number, dealId:string) {
  const matches = collection(state).filter(p => p.id === id)
  const piece:Piece = matches[0]
  if (matches.length === 1 && piece.dealId === dealId && trackable(state,piece) &&
      piece.day <= state.shop!.day && heldByOwner(state,id) && handedOver(piece,piece.day)) return piece
}
