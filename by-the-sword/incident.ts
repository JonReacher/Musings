import { knifeType } from './craft'
import type { Career, Piece } from './career'
import { names } from './marks'

// Terms for one pack, conditional on departure. No loan, withdrawal or
// change to staff accounts takes place at the River Gate bench.
export const plans = {
  hammer: { choice:'hammer', creditor:'master', debt:8, ally:null },
  tally: { choice:'tally', creditor:null, debt:0, ally:'osric' },
  supplies: { choice:'supplies', creditor:null, debt:0, ally:null, ore:1, charcoal:3 },
} as const
export type Plan = typeof plans[keyof typeof plans]
export type Incident = {
  id: string
  itemId: number
  orderId: string
  dealId: string
  decision?: Plan & { day:number }
}

function millKnife(piece: Piece): piece is Piece & {id:number; orderId:string; dealId:string} {
  return piece.patronId === 'osric' && piece.title === 'The working knife' &&
    piece.type === knifeType && Number.isSafeInteger(piece.id) && (piece.id ?? 0) > 0 &&
    !!piece.orderId && !!piece.dealId && !!names[piece.m] && (piece.day ?? 0) > 0 && (piece.paid ?? 0) > 0
}

// Only a new paid handover can create the warning. The blade that earned
// the invitation (including an assistant's sale) is a different object.
export function dispute(state: Career, piece: Piece): Incident | undefined {
  const sale = state.shop?.apprentice?.sale
  if (state.incident || !sale || sale.id === piece.id || !millKnife(piece)) return state.incident
  return {
    id:'mill-' + piece.dealId, itemId:piece.id, orderId:piece.orderId, dealId:piece.dealId,
  }
}

export function disputedSale(state: Career) {
  const event = state.incident
  if (!event) return
  return state.archive.find(p => p.id === event.itemId && p.dealId === event.dealId &&
    p.orderId === event.orderId && millKnife(p))
}

export function choosePlan(state: Career, sale: Piece, plan: Plan) {
  const event = state.incident
  if (!event || event.decision || !state.shop || disputedSale(state) !== sale ||
      plans[plan.choice] !== plan) return false
  event.decision = { ...plan, day:state.shop.day }
  return true
}
