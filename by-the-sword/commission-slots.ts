import type { Career } from './career'
import type { Buyer } from './customers'

export const commissionLimit = 4
export type Mail = {
  day:number
  letters:{index:number; day:number}[]
  pair?:number
}

export function received(b:Buyer) {
  return !!(b.accepted || b.copyOffer || b.enquiry)
}

// Count the promises themselves. A draft, a reserved piece, and a rider
// carrying it are three states of the same promise.
export function occupied(state:Career) {
  const s = state.shop, a = s?.apprentice
  return (s?.shift?.orders.length ?? 0) +
    Number(a?.invitation != null || a?.edwin === 'accepted') +
    Number(!!state.active) + (state.otherBriefs?.length ?? 0) +
    (state.mail?.letters.length ?? 0) + Number(!!state.pairOrder || !!state.mail?.pair) +
    (state.customers?.buyers.filter(received).length ?? 0)
}

export const hasRoom = (state:Career) => occupied(state) < commissionLimit
