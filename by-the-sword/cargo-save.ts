import { validStalls } from './consignment-save'
import { assistants, worker } from './assistants'
import { names } from './atlas/roads'
import { deliveryMinutes, destination } from './cargo'
import { acceptedBriefs } from './career'
import { groups } from './commission-work'
import { localStock } from './supplies'
import { capacity, selling, stable, wagonLoad } from './trade-trips'
import { calendarMinute } from './transactions'
import { delay, outcome, stake, ventureId } from './venture'

const whole = n=>Number.isSafeInteger(n) && n>=0
const same = (a,b)=>JSON.stringify(a)===JSON.stringify(b)

// A returning courier carries the original pieces OR a receipt linked
// to Collection. The board must still own any unfulfilled promise.
function validDelivery(state,t,rider) {
  const d = t.delivery
  const loads = t.lines.filter(l=>l.consignment)
  const line = loads[0]
  if (!d || !Array.isArray(d.pieces) || loads.length!==1 || line.label!==d.label ||
      typeof d.label!=='string' || !d.orderId || d.orderId!==line.consignment.orderId) return false
  const {setId,ids} = line.consignment
  if (!Array.isArray(ids) || ids.length!==(setId ? 2 : 1) || new Set(ids).size!==ids.length ||
      !ids.every(n=>whole(n) && n>0)) return false
  const receipt = d.receipt
  if ((t.handover===undefined)!==!!receipt ||
      (receipt && (!whole(receipt.amount) || typeof receipt.note!=='string'))) return false
  const sales = t.lines.reduce((sum,l)=>sum+(!l.consignment && selling(l) ? l.total : 0),0)
  if (t.income!==sales+(receipt?.amount ?? 0)) return false
  const job = acceptedBriefs(state).find(j=>j.orderId===d.orderId)
  if (receipt?.amount) {
    if (d.pieces.length || d.set || job || state.pairOrder?.orderId===d.orderId || !receipt.dealId) return false
    const sale = (setId ? state.setSales : state.archive)?.find(a=>a.dealId===receipt.dealId)
    return sale?.rider===rider && (setId ?
      sale.quote?.orderId===d.orderId && sale.quote.id===setId && sale.quote.price===receipt.amount &&
        Array.isArray(sale.items) && same(ids,sale.items.map(i=>i.id)) :
      sale.orderId===d.orderId && sale.id===ids[0] && sale.paid===receipt.amount)
  }
  if (receipt?.dealId || !same(ids,d.pieces.map(p=>p?.id))) return false
  if (setId) return t.town==='Wulfhamstead' && state.pairOrder?.orderId===d.orderId &&
    d.set?.id===setId && same(ids,d.set.members) && !state.shop.sets?.some(set=>set.id===setId) &&
    d.pieces.every(i=>i.type===3 && Array.isArray(i.parts) && !i.commission)
  return !d.set && !!job && Array.isArray(job.focus) && job.focus.length>0 &&
    t.town===destination(job) && d.pieces[0].commission?.orderId===job.orderId
}

export function validCargo(state) {
  const s = state.shop, book = s.financing
  if (book!==undefined) {
    if (!book || !s.shift || !whole(book.week) || book.week>localStock(s).week ||
        !['away','profit','delay','loss'].includes(book.status)) return false
    const f = book.favor
    if ((book.status==='profit' || book.status==='delay') && !f) return false
    if (f!==undefined && (f?.by!=='nell' || !whole(f.earned) || !f.earned || f.earned>s.day ||
      (f.spent!==undefined && (!whole(f.spent) || f.spent<f.earned || f.spent>s.day)))) return false
  }
  if (!s.shift) return state.customers?.stalls===undefined
  const orders = new Set()
  const outbound = new Map<number,number>()
  const held = new Set([...s.items,...groups(s).flat(),...state.archive,
    ...(state.customers?.marketSales ?? []), ...(state.pairSale?.items ?? []),
    ...(s.shift.deliveries ?? []).flatMap(d=>d.items ?? []),
    ...(state.setSales ?? []).flatMap(sale=>sale.items ?? []),
    ...(state.shipments ?? []).map(g=>g.item)].map(p=>p?.id))
  let financed = false
  for (const person of assistants) {
    const w = worker(s,person)
    for (const [i,q] of w.queue.entries()) {
      if (q.copyId) held.add(q.copyId)
      if (q.item?.id) held.add(q.item.id)
      const t = q.trade
      if (!t) continue
      if (!Array.isArray(t.lines) || !Array.isArray(t.pieces)) return false
      for (const item of t.pieces) {
        if (!item?.id || held.has(item.id)) return false
        held.add(item.id)
      }
      if (t.stallId!==undefined) {
        if (!whole(t.stallId) || !t.stallId || i || !w.hired || !names.includes(t.town) || t.town==='Acworth' ||
            t.legMinutes!==deliveryMinutes(t.town) || t.delivery || t.venture || t.pieces.length || t.lines.length ||
            t.wagon || t.income!==0 || t.cost!==0 || !Number.isFinite(q.left) || q.left<=0) return false
        const home = t.legMinutes+15
        if (t.handover!==undefined) {
          const until = t.handover-calendarMinute(s)
          if (!Number.isFinite(until) || until<=0 || until>t.legMinutes || Math.abs(q.left-home-until)>1e-6 ||
              outbound.has(t.stallId) || !Array.isArray(state.customers?.stalls) ||
              !state.customers.stalls.some(l=>l?.item?.id===t.stallId && l.town===t.town)) return false
          outbound.set(t.stallId,t.handover)
        } else if (q.left>home) return false
        continue
      }
      if (t.delivery===undefined && t.venture===undefined && t.handover===undefined &&
          !t.lines.some(l=>l?.consignment || l?.id===ventureId)) continue
      if (i || !w.hired || !Number.isFinite(q.left) || q.left<=0 || !names.includes(t.town) ||
          t.legMinutes!==deliveryMinutes(t.town) || !whole(t.income) || !whole(t.cost) ||
          !t.lines.every(l=>l && whole(l.total) && whole(l.quantity/l.size) && l.quantity>0 &&
            (!l.consignment || Array.isArray(l.consignment.ids))) || !!t.delivery===!!t.venture) return false
      const {out,back,wagon} = capacity(t.lines)
      if (t.wagon!==wagon || Math.max(out,back)>wagonLoad) return false
      const home = t.legMinutes+(t.lines.some(l=>l.id==='acworth') ? 45 : 15)
      const until = t.handover-calendarMinute(s)
      if (t.handover!==undefined ? !Number.isFinite(until) || until<=0 || until>t.legMinutes ||
          Math.abs(q.left-home-until)>1e-6 : q.left>home+(t.venture?.outcome==='delay' ? delay : 0)) return false
      if (t.venture) {
        if (financed || book?.status!=='away' || t.venture.week!==book.week ||
            t.venture.outcome!==outcome(state.customers?.seed ?? 0,book.week) || t.town!=='Wulfhamstead' ||
            t.lines.length!==1 || t.lines[0].id!==ventureId || t.cost!==stake || t.income || t.pieces.length) return false
        financed = true
      } else {
        if (!validDelivery(state,t,person.id) || orders.has(t.delivery.orderId)) return false
        orders.add(t.delivery.orderId)
        for (const p of t.delivery.pieces) {
          if (held.has(p.id)) return false
          held.add(p.id)
        }
      }
    }
  }
  if (!validStalls(state,held,outbound)) return false
  const {freeHorses,freeWagons} = stable(s)
  return financed===(book?.status==='away') && freeHorses>=0 && freeWagons>=0
}
