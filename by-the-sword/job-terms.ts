import { treatments } from './rare-stock'
import { knows } from './discovery'
import { finishes, finishBonus, type Career } from './career'
import { designLevels } from './progression'
import { need } from './craft'
import { matchTerms } from './patrol'
import { matching, orderCount, villagePay, visitors } from './shift'
import { partName } from './partNames'
import { materials, slots, tiers, types, type Shop } from './smithy'

// Portraits use text nodes. The journal and board render these same lines
// beneath the speaker’s words. Only accepted orders have a fixed due date.
type PatronJob = Omit<NonNullable<Career['active']>, 'due'> & { due?: number }

export function patronTerms(job: PatronJob, day: number) {
  const tier = job.tier
  const metal = materials[Math.max(job.material ?? 4, tier + 3)]
  const due = job.due ?? day + job.days - 1
  const late = day > due
  const stages = job.focus.join(', ')
  const scores = job.minimum ? 'Required · '+stages+' ≥ '+job.minimum+(job.focus.length > 1 ? ' each' : '') :
    'Preferred · '+stages+' (no minimum)'
  const balance = job.fee - job.deposit
  const pay = job.deposit ?
    job.fee+' silver fee · '+job.deposit+' deposit '+(job.due ? 'received' : 'on acceptance')+
      ', '+balance+' silver plus stock value on delivery.' :
    job.fee+' silver plus stock value on delivery.'
  return [
    'Forge one signed '+types[job.type].toLowerCase()+'. At Trade, review the finish in Commissions and choose Deliver.',
    'Smithing '+Math.max(need(job.type,tier)+(job.index===8 ? 50 : 0),designLevels[tier])+' · Tier '+tiers[tier-1]+'+ · '+metal+' or better'+(job.index === 8 ? ' · Masterwork required' : ''),
    scores,
    ...(job.diagrams ?? []).map(d=>'Blueprint '+(job.due?'received':'on acceptance')+' · '+
      partName(job.type,d.slot,d.part ?? d.tier)+' '+slots[job.type][d.slot].toLowerCase()),
    job.matchParts ? matchTerms(job) : job.request ? 'Requested parts and handling help earn a referral. Both are optional for pay.' : '',
    'Due day '+due+(job.due ? '' : ' if accepted today')+' · '+pay,
    late ? 'Late delivery still pays the balance and stock value. No finish bonus or trust.' :
      finishes[job.finish] ? 'Optional · +'+finishBonus+' silver for '+finishes[job.finish]+' on time.' : '',
    job.parcel ? 'One gift of '+treatments[job.parcel].name+(job.due?' received':' on acceptance')+' · Optional at the Forge.' : '',
    'Bring your own metal and charcoal.',
  ].filter(Boolean)
}

// A village order expires at the start of its saved due day. The smith
// needs the last day on which the Deliver button will still work.
export function villageTerms(s: Shop, order) {
  const i = order.id
  const [, , readings, , days] = visitors[i]
  const count = orderCount(order)
  const completed = s.shift.deliveries?.filter(o => o.id === i && o.batches === order.batches).length ?? 0
  const small = i === 0 ? [
    'Thirty nails for the mill door. I’ll send word to Edwin if you can fill the order.',
    'The miller wants another shutter hung. Can you spare thirty nails?',
    'I’ve three loose boards on the grain wagon. Thirty nails should do it.',
  ] : [
    'Osric spoke well of your work. Can you shoe the bay mare?',
    'The carter’s gelding needs four new shoes before the next run.',
  ]
  const linesForJob = order.batches ? small : readings
  const line = linesForJob[completed % linesForJob.length]
  const pieces = i < 2 ? [] : matching(s,i)
  const have = i < 2 ? s.shift.goods[i] : pieces.length
  const goods = ['nails','horseshoes','marked daggers','sword with a Swept guard'][i]
  const due = (order.due ?? s.day + days) - 1
  const lines = [
    'Bring '+count+' '+goods+'. '+(i < 2 ? 'Forge → Tools · Any grade.' : 'Forge · Common or better.'),
    have+' / '+count+' in stock · Choose Deliver from stock at Trade → Commissions.',
    (order.pay ?? villagePay(s,i,order.batches))+' silver on delivery · +1 trust · +1 renown'+(i<2?'':' (2 for all Masterwork)')+' within limits',
    'Deliver by end of day '+due+(order.due ? '' : ' if accepted today')+'. Missing it costs the order, 1 trust and 1 renown.',
  ]
  if (order.id===3 && !order.due && !knows(s,0,1,2)) lines.push('Agnes supplies the Swept guard blueprint on acceptance.')
  if (order.batches) lines.push('On delivery, Trade restocks the ore for this job for purchase.')
  return { line, lines, have, count, pieces }
}
