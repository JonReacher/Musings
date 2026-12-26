import { publicWork } from './identity'
import type { Kingdom } from './atlas/roads'
import type { Stage } from './workpiece'
import { admit } from './discovery'
import {
  advanceShipments,
  answerGift,
  calendarMinute,
  awardStanding, reputation,
  dispatchGift,
  river,
  type Shipment,
} from './transactions'
import { reserved } from './sets'
import { types } from './smithy'

// The market and guild accept unsolicited parcels. A letter opens the next address.
export type Destination = {
  id:string; name:string; kingdom:Kingdom; kind:string; patron:string; contact:string
  type:number; stage:Stage; taste:string; fee:number; minutes:number; refers?:string; via?:string
}
export const destinations: Destination[] = [
  {
    id: river,
    name: 'River Gate',
    kingdom: 'Acworth',
    kind: 'Home',
    patron: 'mara',
    contact: 'Lady Mara',
    type: 0,
    stage: 'hammer',
    taste: 'even shaping',
    fee: 1,
    minutes: 60,
  },
  {
    id: 'woolford',
    name: 'Woolford',
    kingdom: 'Wulfhamstead',
    kind: 'Market',
    patron: 'nell',
    contact: 'Nell the factor',
    type: 3,
    stage: 'grind',
    taste: 'a clean finish',
    fee: 3,
    minutes: 180,
    refers: 'ashwick',
  },
  {
    id: 'bellminster',
    name: 'Bellminster',
    kingdom: 'Thornburh',
    kind: 'Guild',
    patron: 'roan',
    contact: 'Guildmaster Roan',
    type: 0,
    stage: 'quench',
    taste: 'a sound quench',
    fee: 5,
    minutes: 300,
    refers: 'highcourt',
  },
  {
    id: 'ashwick',
    name: 'Ashwick',
    kingdom: 'Ashwold Keep',
    kind: 'Estate',
    patron: 'enid',
    contact: 'Lady Enid',
    type: 0,
    stage: 'grind',
    taste: 'a clean finish',
    fee: 6,
    minutes: 420,
    via: 'woolford',
  },
  {
    id: 'highcourt',
    name: 'Highcourt',
    kingdom: 'Eorlstan',
    kind: 'Royal seat',
    patron: 'steward',
    contact: 'Royal Steward',
    type: 0,
    stage: 'hammer',
    taste: 'even shaping',
    fee: 9,
    minutes: 600,
    via: 'bellminster',
  },
]
export const place = (id: string) => destinations.find((d) => d.id === id)
export type Letter = Shipment & { recognition?: number; introduction?: string; linkedStanding?: number; displayed?:boolean }
export const letters = (state): Letter[] => state.shipments ?? []
export const known = (state, d: Destination) =>
  !d.via ||
  state.archive?.some((p) => p.patronId === d.patron) ||
  letters(state).some((g) => g.introduction === d.id || g.patronId === d.patron)

// An address may accept parcels before the patron introduces themselves.
export function namedContact(state, d:Destination) {
  return letters(state).some(g=>g.introduction===d.id || (g.regionId===d.id && g.status==='answered')) ||
    state.customers?.buyers.some(b=>b.id===d.patron && (b.met || b.sale || b.accepted)) ||
    state.archive?.some(p=>p.patronId===d.patron) || state.active?.patronId===d.patron
    ? d.contact : undefined
}

export function stock(state) {
  const sent = new Set(letters(state).map((g) => g.item.id))
  return state.shop.items.filter(
    (item) =>
      Number.isSafeInteger(item.id) && item.id > 0 && !reserved(state.shop,item.id) && !item.commission && !item.returnDeal && !sent.has(item.id),
  )
}

export function fit(item, d: Destination) {
  const score = item.results?.[d.stage]?.score
  if (item.type !== d.type)
    return { good: false, reason: 'I was looking for a ' + types[d.type].toLowerCase() + '.' }
  if (score != null && score < 70)
    return { good: false, reason: 'I need ' + d.taste + ' (' + d.stage + ' ' + score + '/100).' }
  return {
    good: true,
    reason:
      score == null
        ? 'Just the design I asked for.'
        : 'You gave me ' + d.taste + ' (' + d.stage + ' ' + score + '/100).',
  }
}

export function nextCourier(state, d: Destination) {
  return letters(state).reduce(
    (time, g) => (g.patronId === d.patron ? Math.max(time, g.arrival + 1440) : time),
    0,
  )
}

export function sendGift(state, itemId: number, regionId: string, save: () => void) {
  const d = place(regionId),
    now = calendarMinute(state.shop)
  if (
    !Number.isFinite(state.silver) ||
    !d ||
    !known(state, d) ||
    now < nextCourier(state, d) ||
    !stock(state).some((item) => item.id === itemId)
  )
    return null
  const gift = dispatchGift(state, itemId, d.patron, d.id, d.fee, now + d.minutes)
  if (gift) save()
  return gift
}

// Run before serializing the career. The answer and any linked standing are one save.
export function settleGifts(state) {
  advanceShipments(state)
  let changed = false
  for (const gift of letters(state)) {
    if (gift.status !== 'arrived') continue
    const d = place(gift.regionId)
    if (!d || d.patron !== gift.patronId) continue
    const { good, reason } = fit(gift.item, d)
    const first = good && !letters(state).some((g) => g.patronId === d.patron && (g.displayed || g.recognition))
    const linked = first && d.refers ? place(d.refers) : undefined
    const delta = first ? 2 : good ? 1 : 0
    const reply =
      (good ? 'I’ll display it here. ' : 'Thank you. I’ve passed it to the town stores. ') +
      reason +
      (linked ? ' I’ve written to ' + linked.contact + ' at ' + linked.name + '.' : '')
    const before = reputation(state,gift.regionId)
    if (!answerGift(state, gift.id, reply, delta)) continue
    gift.recognition = reputation(state,gift.regionId)-before
    if (good) {
      gift.displayed = true
      publicWork(state,gift.item,d.patron)
      admit(state,d.kingdom,d.contact+' · displayed gift')
    }
    if (linked) {
      admit(state,linked.kingdom,d.contact+' · letter of introduction')
      gift.introduction = linked.id
      gift.linkedStanding = awardStanding(state, linked.id, 1)
    }
    changed = true
  }
  return changed
}
