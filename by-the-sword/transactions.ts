import { post } from './cashbook'
import { take, type Shop } from './smithy'

export type OrderRef = { patronId: string; orderId: string; regionId: string }
export const river = 'river-gate'

// Move ownership out of stock, including the equipped slot. Never look up by array position.
export function claimItem(shop: Shop, id: number) {
  const i = shop.items.findIndex((item) => item.id && item.id === id)
  return i < 0 ? null : take(shop, i)
}
export function transferItem(shop: Shop, id: number, destination: any[]) {
  const item = claimItem(shop, id)
  if (item) destination.push(item)
  return item
}

export function reputation(state, regionId: string) {
  return regionId === river ? state.shop.shift.rep : (state.regions?.[regionId] ?? 0)
}
export function changeReputation(state, regionId: string, delta: number) {
  const next = Math.max(0, reputation(state, regionId) + delta)
  if (regionId === river) state.shop.shift.rep = next
  else (state.regions ??= {})[regionId] = next
  return next
}

export type Shipment = {
  id: string
  patronId: string
  regionId: string
  item: any
  fee: number
  arrival: number
  status: 'sent' | 'arrived' | 'answered'
  reply?: string
}
export const calendarMinute = (s) => (s.day - 1) * 1440 + s.shift.minute
export function dispatchGift(
  state,
  itemId: number,
  patronId: string,
  regionId: string,
  fee: number,
  arrival: number,
) {
  if (
    !Number.isSafeInteger(fee) ||
    fee < 0 ||
    fee > state.silver ||
    !Number.isFinite(arrival) ||
    arrival <= calendarMinute(state.shop) ||
    !patronId ||
    !regionId
  )
    return null
  const item = claimItem(state.shop, itemId)
  if (!item) return null
  post(state,'expenses',-fee,'Gift carriage · #'+itemId)
  const shipment: Shipment = {
    id: 'gift-' + itemId,
    patronId,
    regionId,
    item,
    fee,
    arrival,
    status: 'sent',
  }
  state.shipments ??= []
  state.shipments.push(shipment)
  return shipment
}
export function advanceShipments(state) {
  for (const gift of state.shipments ?? [])
    if (gift.status === 'sent' && gift.arrival <= calendarMinute(state.shop))
      gift.status = 'arrived'
}
export function answerGift(state, id: string, reply: string, delta: number) {
  const gift = state.shipments?.find((g) => g.id === id)
  if (gift?.status !== 'arrived') return false
  gift.reply = reply
  gift.status = 'answered'
  changeReputation(state, gift.regionId, delta)
  return true
}
