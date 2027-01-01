import { treatment } from './rare-stock'
import { assistants, worker } from './assistants'
import { billet } from './billets'
import type { Piece } from './career'
import type { Workpiece } from './workpiece'
import { drawLength, hasMeasurements } from './forge-specs'
import { swordNames } from './sword-names'
import { materials } from './smithy'
import type { OrderRef } from './transactions'

type Occasion = { purpose: string; firstRank: number; owner?: string; ownerId?: string }
// Key by the brief, so a routine repeat customer never confers eligibility.
export const occasions: Record<string, Occasion> = {
  'Last Crossing': { purpose: 'Retirement of the river captain', firstRank: 51, owner: 'Mara’s brother', ownerId: 'mara-brother' },
  'The Winter Hall': { purpose: 'Guild exhibition', firstRank: 41 },
  'The Orchard': { purpose: 'Presentation at court', firstRank: 35 },
  'Vigil': { purpose: 'Hall ceremony', firstRank: 31 },
  'The King’s Oath': { purpose: 'Oath hall', firstRank: 11 },
}

// In v1 the signed, measured item itself is the design record. Older items
// have the same optional render fields but no evidence of their origin.
export function appearance(item) {
  return {
    ...(item.treatment && {treatment:item.treatment}),
    type: item.type ?? 0, parts: item.parts, f: item.f ?? 0, m: item.m ?? 16,
    initials: item.initials ?? '', wear: item.wear ?? 0,
    values: hasMeasurements(item) ? item.finished.values : item.drawn,
  }
}

export type ForgePiece = Workpiece | Piece

// Only the master's lessons use scrap. Paid work follows the frozen design,
// then the draw actually achieved. A repair keeps the finished measurements.
export function forgeAppearance(piece?: ForgePiece) {
  if (!piece) return { type: 3, parts: [1,1,1,1], wear: .65 }
  if (!('stage' in piece)) return piece
  const { type, parts, plan, results, treatment, stamp } = piece
  const drawn = plan && results.hammer
    ? [drawLength(type, parts, plan, results.hammer), plan.values[1]]
    : plan?.values
  return { type, parts, treatment, ...stamp, drawn, wear: piece.stage === 'grind' ? .16 : .65 }
}

export function origin(day: number, commission?: OrderRef) {
  return { forge: 'River Gate', day, commission: commission && { ...commission } }
}

export function naming(state, job, item) {
  if (item.type !== 0) return { reason: '' }
  if (item.history?.some(event => event.dealId) || item.honor)
    return { reason: 'Already handed over.' }
  const original = item.origin?.commission
  if (!original || original.orderId !== job.orderId || original.patronId !== job.patronId)
    return { reason: 'No record of forging this sword for this patron’s order.' }
  if (!job.occasion) return { reason: 'No special occasion recorded for this order.' }
  for (const stage of ['hammer', 'quench', 'grind']) {
    const score = item.results?.[stage]?.score
    if (!Number.isFinite(score) || score < 90)
      return { reason: 'Needs 90 in every stage · ' + stage + ' ' + (score ?? 'unknown') + '.' }
  }
  if (item.quality !== 'Masterwork') return { reason: 'Needs Masterwork after skill and stage limits.' }
  const used = new Set(state.archive.map(p => p.honor?.rank))
  const start = job.occasion.firstRank - 1
  const group = Math.floor(start / 10) * 10
  for (let i = 0; i < 10; i++) {
    const rank = group + (start + i) % 10 + 1
    // No current patron is a High King.
    if (rank !== 1 && swordNames[rank - 1] && !used.has(rank))
      return { reason: '', honor: { rank, name: swordNames[rank - 1] } }
  }
  return { reason: 'Every available name of this rank has been given.' }
}

export function transferRecord(item, dealId: string, day: number, owner: string) {
  const snapshot = structuredClone(item)
  delete snapshot.edgePasses
  return {
    ...snapshot,
    dealId,
    firstOwner: item.firstOwner ?? owner,
    history: [...(snapshot.history ?? []), { day, owner, dealId }],
  }
}

export function restoreSerials(state) {
  const s = state.shop
  // Restore the finish on old v14 heirlooms from their immutable sale.
  for (const item of s.items) if (item.returnDeal && !item.treatment) {
    const receipt=state.buybacks?.find(b=>b.dealId===item.returnDeal && b.itemId===item.id)
    if (!receipt) continue
    const source=[...state.archive,...(state.setSales ?? []).flatMap(sale=>sale.items),
      ...(state.customers?.buyers ?? []).flatMap(b=>[b.sale,...(b.repeats ?? [])])]
      .find(p=>p?.id===item.id && p?.dealId===receipt.originalDealId)
    if (source?.treatment) item.treatment=source.treatment
  }
  const records = [...s.items, ...s.pending, ...(s.held ?? []).flat(), ...state.archive, ...(state.cashSales ?? []),
    ...(state.house?.cargo ?? []).map(g=>g.lot), ...(state.house?.branches ?? []).flatMap(b=>[
      ...b.stock,...(b.batch?.ids ?? []).map(id=>({id}))
    ]),
    ...(s.discovery?.exchanges ?? []).map(e=>e.weapon),
    ...(state.customers?.marketSales ?? []), ...(state.customers?.stalls ?? []).map(l=>l.item),
    ...(state.customers?.buyers ?? []).flatMap(b => [b.barter?.weapon,b.sale,...(b.repeats ?? [])]),
    ...(state.pairSale?.items ?? []), ...(state.setSales ?? []).flatMap(sale=>sale.items),
    ...(state.shipments ?? []).map(g => g.item), ...(s.shift?.deliveries ?? []).flatMap(d => d.items ?? [])]
  for (const pattern of s.patterns ?? []) s.serial = Math.max(s.serial,pattern.id)
  if (s.shift) for (const person of assistants) for (const q of worker(s,person).queue) {
    if (q.copyId) s.serial = Math.max(s.serial,q.copyId)
    if (q.trade) records.push(...(q.trade.pieces ?? []),...(q.trade.delivery?.pieces ?? []))
    const id = q.trade?.delivery?.set?.id
    if (id) s.setSerial = Math.max(s.setSerial ?? 0,id)
  }
  for (const set of s.sets ?? []) s.serial = Math.max(s.serial, ...set.members)
  for (const record of [...records,...(state.customers?.resales ?? []),...(state.buybacks ?? []),state.succession]) {
    if (Number.isSafeInteger(record?.id)) s.serial = Math.max(s.serial, record.id)
    const deal = /^deal-(\d+)$/.exec(record?.dealId)
    if (deal && Number.isSafeInteger(+deal[1])) state.dealSerial = Math.max(state.dealSerial ?? 0,+deal[1])
  }
}

export function evidence(item) {
  const lines = []
  if (item.honor) lines.push(item.honor.name + ' · Rank ' + item.honor.rank)
  if (item.id) lines.push('#' + item.id + (materials[item.material] ? ' · ' + materials[item.material] : ''))
  if (item.masterId) lines.push((item.branch?item.branch+' · Workshop':'Staff')+' copy of #'+item.masterId)
  if (item.merchant) {
    const {town,gross,fee,ask,serviced} = item.merchant
    lines.push(town+' · '+ask+' · '+gross+' silver − '+fee+' commission · '+item.paid+' received')
    if (serviced) lines.push('Day '+serviced+' · Edge restored at River Gate')
  }
  if (item.freight) lines.push(item.gross+' silver − '+item.freight+' freight · '+item.paid+' received')
  const extra=treatment(item.treatment)
  if (extra) lines.push(extra.name+' · '+extra.use)
  if (item.source) lines.push('Billet from ' + billet(item.source)?.name)
  if (item.origin) lines.push(item.origin.forge + ' · Forged day ' + item.origin.day)
  if (item.results) lines.push(['hammer','quench','grind'].map(stage =>
    stage + ' ' + (item.results[stage]?.score ?? '—') +
      (item.results[stage]?.assistant ? ' ('+assistants.find(a=>a.id===item.results[stage].assistant)?.name+')' : '')).join(' · '))
  if (item.occasion) lines.push(item.occasion.purpose)
  for (const event of item.history ?? []) {
    if (event.kind === 'regrind') lines.push('Day '+event.day+' · Reground '+event.section+' · '+event.before+' → '+event.after)
    else lines.push('Day ' + event.day + ' · ' + event.owner + ' · ' + event.dealId)
  }
  return lines.length ? '<div class="by">' + lines.join('<br>') + '</div>' : ''
}
