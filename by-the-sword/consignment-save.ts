import { names } from './atlas/roads'
import { askingPrice, district, prices, soundWeapon, stallDraw, stallLimit } from './consignment'
import { reserved } from './sets'
import { calendarMinute } from './transactions'

const positive = n=>Number.isSafeInteger(n) && n>0

// A portable file must carry one physical item per listing. The outbound
// manifest points at the listing, never a second copy in the rider's bag.
export function validStalls(state, held:Set<number>, outbound:Map<number,number>) {
  const {customers:world,shop:s} = state
  if (!world) return !outbound.size
  const {stalls=[],seed} = world
  if (!Number.isInteger(seed) || seed<0 || seed>0xffffffff ||
      !Array.isArray(stalls) || stalls.length>stallLimit) return false
  function matches(draw, id, town, day) {
    const expected = stallDraw(seed,id,town,day)
    return draw?.day===day && draw.sale===expected.sale && draw.owner===expected.owner
  }
  for (const buyer of world.buyers) {
    for (const p of [buyer.sale,...(buyer.repeats ?? [])]) {
      if (!p) continue
      held.add(p.id)
      const m = p.merchant
      if (m===undefined) continue
      if (!m || !soundWeapon(p) || !names.includes(m.town) || district(m.town).regionId!==m.regionId ||
          !prices.includes(m.ask) || p.patronId!==buyer.id || p.firstOwner!==buyer.name ||
          !positive(m.listed) || !positive(p.day) || m.listed>=p.day || p.day>s.day ||
          !positive(m.chance) || m.chance>94 || !matches(m.draw,p.id,m.town,p.day) ||
          m.draw.sale/2**32*100>=m.chance) return false
      const {gross,fee,net} = askingPrice(p,m.town,m.ask)
      if (m.gross!==gross || m.fee!==fee || p.paid!==net ||
          (m.serviceDue!==undefined && (m.serviceDue!==p.day+5 || m.draw.sale%3!==0)) ||
          (m.serviced!==undefined && (!positive(m.serviced) || !m.serviceDue ||
            m.serviced<m.serviceDue || m.serviced>s.day))) return false
    }
  }
  for (const l of stalls) {
    const item = l?.item
    if (!soundWeapon(item) || held.has(item.id) || reserved(s,item.id) || item.commission || item.returnDeal ||
        item.id===(s.equipped?.id ?? s.equipped) || !names.includes(l.town) || !prices.includes(l.ask) ||
        !positive(l.day) || outbound.get(item.id)!==l.arrives) return false
    if (l.arrives!==undefined) {
      if (!Number.isFinite(l.arrives) || l.arrives<=calendarMinute(s) ||
          l.day!==1+Math.floor(l.arrives/1440) || l.report) return false
      outbound.delete(item.id)
    } else if (l.day>s.day) return false
    if (!matches(l.next,item.id,l.town,Math.max(l.day,s.day)+1)) return false
    if (l.report!==undefined && (l.report?.day!==s.day || !prices.includes(l.report.ask) ||
        typeof l.report.text!=='string')) return false
    held.add(item.id)
  }
  return !outbound.size
}
