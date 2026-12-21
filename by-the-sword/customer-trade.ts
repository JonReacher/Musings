import { spreadWord } from './apprenticeship'
import { offers, firstBriefReturn, type Career } from './career'
import { wharf } from './contacts'
import type { Buyer } from './customers'
import { stock } from './gifts'
import { partName } from './partNames'
import { transferRecord } from './provenance'
import { claimItem } from './transactions'

// These are ways to find someone buying loose stock. No letters, introductions,
// standing or trust are created by reading the book or by knowing a name.
export function access(state:Career, buyer:Buyer) {
  const s = state.shop!
  const visited = state.travel?.destinations.includes(buyer.town)
  const tools = state.customers!.toolDays
  const id = buyer.id
  if (buyer.sale) return ''
  if (id === 'wren') return state.demonstration ? '' : 'Show Wren a dagger in the journal.'
  if (id === 'wulfric') return !state.supplier ? 'Ask Wren after her pair sale or buy Nell’s charcoal on two days.' :
    visited ? '' : 'Visit Wulfric in '+wharf+'.'
  if (id === 'edwin') return tools?.[1] || s.shift.deliveries?.some(o => o.patronId === id) ? '' : 'Sell a batch of horseshoes.'
  if (id === 'matthias') return tools || s.shift.rep ? '' : 'Sell nails or horseshoes, or earn local renown.'
  if (id === 'agnes') return s.shift.rep >= 2 ? '' : 'Earn two River Gate renown.'
  if (id === 'collector') return ''
  if (id === 'cenric') return visited || tools?.[0] ? '' : 'Sell nails or visit '+buyer.town+'.'
  if (id === 'ulf') return visited || tools?.[1] ? '' : 'Sell horseshoes or visit '+buyer.town+'.'
  if (['osric','mara','iven','nell'].includes(id)) {
    if (offers(state).some(j => j.patronId === id)) return ''
    const until = firstBriefReturn(state,id)
    if (until && until > s.day) return 'Declined until day '+until+'.'
    return 'Find their sword work in Commissions. Reach Smithing 12 or earn renown.'
  }
  return visited ? '' : 'Visit '+buyer.town+' on the map.'
}

// Keep personal and public evidence separate. The smith can remember a
// private meeting without revealing it to other customers.
export function acquaintance(state:Career, buyer:Buyer) {
  const id = buyer.id
  return !!buyer.sale || state.archive.some(p => p.patronId === id) ||
    state.shop!.shift.deliveries?.some(o => o.patronId === id) ||
    state.setSales?.some(s => s.quote.buyer === id) ||
    (id === 'wren' && !!state.demonstration) || (id === 'nell' && !!state.woolfordTrade) ||
    (id === 'wulfric' && state.ironPurchase != null)
}

// A buyer can tell the smith what a contact likes. This is a hint for the
// bench, never access to the contact, an endorsement or a second-hand sale.
export function tasteSource(state:Career, target:Buyer) {
  return state.customers?.buyers.find(b => b.sale && b.contacts.includes(target.id))
}

export const partBonus = 8, stageBonus = 6, goodScore = 75

// A single purchase from existing stock, independent of all commissioned work.
export function customerQuotes(state:Career, buyer:Buyer) {
  const s = state.shop!
  if (!s.independent || buyer.sale || access(state,buyer)) return []
  const {type,slot,part} = buyer.need
  const counts = new Map<number,number>()
  for (const item of s.items) counts.set(item.id,(counts.get(item.id) ?? 0)+1)
  return stock(state).flatMap(item => {
    if (item.type !== type || item.m == null || !item.parts || item.id === (s.equipped?.id ?? s.equipped) ||
        !['Common','Fine','Masterwork'].includes(item.quality) ||
        !Number.isSafeInteger(item.value) || item.value <= 0 ||
        counts.get(item.id) !== 1) return []
    const style = partName(type,slot,item.parts[slot])
    if (!style) return []
    const fitting = item.parts[slot] === part
    const score = item.results?.[buyer.stage]?.score
    const bid = item.value + (fitting ? partBonus : 0) + (score >= goodScore ? stageBonus : 0)
    const paid = Math.min(buyer.budget, bid)
    return [{id:item.id, patronId:buyer.id, value:item.value, style, fitting, score, paid, bid}]
  })
}

type Quote = ReturnType<typeof customerQuotes>[number]

export function sellToCustomer(state:Career, quote:Quote) {
  const buyer = state.customers?.buyers.find(b => b.id === quote.patronId)
  if (!buyer) return false
  const current = customerQuotes(state,buyer).find(q => q.id === quote.id)
  if (!current || !Number.isSafeInteger(current.paid) || current.paid < current.value ||
      JSON.stringify(current) !== JSON.stringify(quote)) return false
  const s = state.shop!
  const serial = (state.dealSerial ?? 0) + 1
  const item = s.items.find(i => i.id === current.id)
  const record = transferRecord(item,'deal-'+serial,s.day,buyer.name)
  if (!claimItem(s,current.id)) return false
  state.dealSerial = serial
  state.silver += current.paid
  buyer.sale = {...record, patronId:buyer.id, regionId:buyer.regionId, client:buyer.name,
    day:s.day, title:'Stock sale · '+buyer.name, paid:current.paid, gain:0}
  if (buyer.id !== 'wren') spreadWord(s,item)
  return true
}
