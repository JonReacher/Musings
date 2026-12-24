import { designLevels, fullStanding, orderStanding, standingLimit, weeklyLimit } from './progression'
import { post } from './cashbook'
import { level, take, type Shop } from './smithy'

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
// Named letters and exact copies can ask for a higher tier too. Never
// apply a new gate retroactively to an accepted agreement.
export function tierUnlocked(state, regionId:string, tier:number) {
  return tier === 1 || (level(state.shop) >= designLevels[tier] &&
    Math.max(reputation(state,river),reputation(state,regionId)) >= orderStanding[tier])
}

const currentWeek = (s:Shop) => Math.floor((s.day-1)/7)

export function earnedThisWeek(s:Shop, regionId:string) {
  return s.standingWeek?.week === currentWeek(s) ? s.standingWeek.earned[regionId] ?? 0 : 0
}

export function standingRoom(state, regionId:string) {
  const s:Shop = state.shop
  return Math.max(0, Math.min(weeklyLimit-earnedThisWeek(s,regionId),
    standingLimit(s.handForged ?? 0,s.priorStanding)-reputation(state,regionId)))
}

// All sources share the calendar week, including courier and midnight
// settlement. A penalty never refunds this week's earnings.
export function changeReputation(state, regionId: string, delta: number) {
  const s:Shop = state.shop
  if (delta > 0) {
    delta = Math.min(delta,standingRoom(state,regionId))
    if (!delta) return reputation(state,regionId)

    const week = currentWeek(s)
    if (s.standingWeek?.week !== week) s.standingWeek = {week,earned:{}}
    s.standingWeek.earned[regionId] = earnedThisWeek(s,regionId)+delta
  }
  const next = Math.max(0, Math.min(fullStanding,reputation(state, regionId) + delta))
  if (regionId === river) state.shop.shift.rep = next
  else (state.regions ??= {})[regionId] = next
  return next
}

// Record the actual award on receipts, even when a limit clips it to zero.
export function awardStanding(state, regionId:string, amount:number) {
  if (!amount) return 0
  const before = reputation(state,regionId)
  return changeReputation(state,regionId,amount) - before
}

export function orderReward(items: {quality:string}[]) {
  return items.length && items.every(item=>item.quality==='Masterwork') ? 2 : 1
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
