import { takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { forge, reload } from './campaign-fixture'
import { newCareer } from './new-career'
import { customerQuotes, sellToCustomer, access, requestFor } from './customer-trade'
import { introduce, propose } from './referrals'
import { journeyMinutes, routeBetween } from './atlas/roads'
import { contestFor, contestReport, entryFee, witnessedWin } from './contests'
import { declineRequest, deliverRequest, requestFits } from './customer-trade'
import { preset } from './forge-specs'
import { arrangeResale, currentOwner, resaleBids, resaleFunds } from './ownership'
import { collection } from './set-trade'
import { beginWork, resolveStage, stages, timed } from './workpiece'
import { advanceMinutes, advanceWork, rest } from './shift'
import { calendarMinute } from './transactions'

const buyer = (s,id:string) => s.customers.buyers.find(b => b.id === id)!
const leof = s => buyer(s,'leof')
const sailmaker = s => buyer(s,'saewyn')
const start = newCareer('independent',22)
start.signature = {m:16,initials:'A'}
Object.assign(start.shop,{xp:smithingXP(12),stock:Array(9).fill(32)})
forge(start,3,[1,1,1,1])
assert(sellToCustomer(start,customerQuotes(start,buyer(start,'nell'))[0]))
assert(introduce(start,propose(start,'nell','leof')!))
rest(start)
const beforeForge = reload(start)
forge(start,0,[1,1,1,6],[90,89,75])

function sale(budget:number) {
  const s = reload(start)
  leof(s).budget = budget
  assert(sellToCustomer(s,customerQuotes(s,leof(s))[0]))
  assert.equal(leof(s).sale.paid,99)
  assert.equal(leof(s).sale.id,2)
  assert(access(s,sailmaker(s)))
  return reload(s)
}
const rich = sale(138), poor = sale(110)
assert.deepEqual(leof(rich).sale,leof(poor).sale)
const due = rich.shop.day * 1440 + 600
const elapsed = due - calendarMinute(rich.shop)
for (const s of [rich,poor]) advanceMinutes(s,elapsed)
assert.equal(rich.customers.contests?.[0]?.result?.outcome,'win')
assert.equal(rich.customers.contests[0].result.witness.id,'saewyn')
assert.equal(requestFor(rich,sailmaker(rich))?.evidence?.itemId,2)
assert.equal(poor.customers.contests[0].result.outcome,'short')
assert(!poor.customers.contests[0].result.witness)
assert(!requestFor(poor,sailmaker(poor)))
const event = s => contestFor(s,leof(s).sale)!
const terms = requestFor(rich,sailmaker(rich))!
assert.deepEqual(terms.evidence,{source:'saewyn',itemId:2,dealId:'deal-2',score:75,contest:true})
assert.deepEqual([terms.price,terms.minimum,terms.need.part],[41,75,6])
assert.equal(event(rich).result!.spent,entryFee)
assert.equal(event(poor).result!.spent,0)
assert.equal(rich.silver,poor.silver)
assert.deepEqual({...rich.shop,identity:undefined},{...poor.shop,identity:undefined})
assert.equal(rich.shop.identity.overall,poor.shop.identity.overall+4)
assert.equal(rich.shop.identity.prestige,poor.shop.identity.prestige+2)
assert.equal(rich.shop.identity.families[0].renown,poor.shop.identity.families[0].renown+2)
assert.deepEqual(rich.customers.invitations,poor.customers.invitations)
assert(requestFor(poor,leof(poor)))
assert(resaleBids(poor,leof(poor).sale).length)
console.log('Seed 22 · Leof paid 99 for #2. Sæwyn saw the double cut and offered',terms.price,
  'for a dagger. At 11 left, no fee or news.',event(rich).result)

// The deadline is 10:00 on the day after the stock purchase.
const morning = sale(138)
rest(morning)
assert.equal(calendarMinute(morning.shop),due-180)
const worked = reload(morning)
advanceWork(worked,179)
assert(!event(worked).result)
const split = reload(worked)
advanceWork(split,1)
assert.deepEqual(split.customers,rich.customers)
assert.equal(split.shop.stamina,120)
assert.equal(rich.shop.stamina,40)
const trip = reload(morning)
const minutes = journeyMinutes(routeBetween('Acworth','Wulfhamstead').miles)
assert.equal(minutes,204)
advanceMinutes(trip,minutes)
advanceWork(split,minutes-180)
assert.deepEqual(split,trip)
const join = reload(morning)
advanceMinutes(join,minutes+1440*4)
advanceMinutes(morning,1440)
for (const s of [morning,split,trip,join]) {
  // Later mail can change independently of an already settled contest.
  assert.deepEqual(s.customers.contests,rich.customers.contests)
  assert.deepEqual(leof(s).sale,leof(rich).sale)
  assert.deepEqual(s.silver,rich.silver)
  assert.deepEqual(s.shop.shift.rep,rich.shop.shift.rep)
  const before = reload(s)
  assert.deepEqual(requestFor(s,sailmaker(s)),terms)
  assert.deepEqual(contestReport(event(s)),contestReport(event(rich)))
  assert.deepEqual(s,before)
}
console.log('Work at 09:59 and 10:00, 204 road minutes, sleep, four extra days and read-only replay agreed.')

// Make the same four parts with two different presets at the bench.
function design(intent:number) {
  const s = reload(beforeForge)
  assert(beginWork(s.shop,0,[1,1,1,6],s.signature,1,()=>{},undefined,preset(0,intent)))
  for (const stage of stages) assert(resolveStage(s,2,stage,timed,undefined,()=>{}))
  assert(sellToCustomer(s,customerQuotes(s,leof(s))[0]))
  advanceMinutes(s,elapsed)
  return s
}
const fast = design(0), long = design(1)
assert.equal(leof(fast).sale.paid,leof(long).sale.paid)
assert.deepEqual(leof(fast).sale.parts,leof(long).sale.parts)
assert.equal(contestReport(event(fast))!.outcome,'win')
assert.equal(requestFor(fast,sailmaker(fast))?.minimum,90)
assert.equal(contestReport(event(long))!.outcome,'loss')
assert(!requestFor(long,sailmaker(long)))
console.log('Same scores and four parts · Counterattack and Long reach recovered in',
  contestReport(event(fast))!.recovery,'and',contestReport(event(long))!.recovery,'ms. Only the first won.')

const dull = sale(138)
leof(dull).sale.results.grind.score = 74
advanceMinutes(dull,elapsed)
assert.equal(contestReport(event(dull))!.outcome,'win')
assert(!witnessedWin(dull,sailmaker(dull)))
const soft = sale(138)
leof(soft).sale.results.quench.score = 74
advanceMinutes(soft,elapsed)
assert.equal(contestReport(event(soft))!.outcome,'loss')
assert(!requestFor(soft,sailmaker(soft)))

for (const change of [
  s => leof(s).contacts = ['leof','cenric','wren','nell'],
  s => sailmaker(s).town = 'Wulfhamstead',
  s => sailmaker(s).stage = 'hammer',
]) {
  const s = sale(138)
  change(s)
  advanceMinutes(s,elapsed)
  assert.equal(event(s).result!.outcome,'win')
  assert(!contestReport(event(s)))
  assert(!requestFor(s,sailmaker(s)))
}
const old = sale(138)
delete old.customers.contests
advanceMinutes(old,1440*7)
assert(!old.customers.contests)
for (const change of [
  s => s.archive.push(reload(leof(s).sale)),
  s => delete leof(s).sale.finished,
  s => delete leof(s).sale.history,
  s => leof(s).sale.firstOwner = 'Nell',
  s => leof(s).sale.m = null,
  s => leof(s).sale.dealId = 'deal-7',
  s => s.shop.items.push(reload(leof(s).sale)),
  s => s.shop.equipped = 2,
  s => s.shop.sets = [{id:1,members:[2,9]}],
]) {
  const s = sale(138)
  change(s)
  advanceMinutes(s,elapsed)
  assert.deepEqual(s.customers.contests[0].result,{outcome:'withdrawn',spent:0})
  assert(!witnessedWin(s,sailmaker(s)))
}
console.log('Poor quench lost. Poor grind earned no work. No news from distant or private contacts, old saves or invalid custody.')

// An early resale replaces the plan. The second-hand purse pays once and
// the new owner's matching order stays open even after a loss.
const early = sale(138)
rest(early)
const [bid] = resaleBids(early,leof(early).sale)
assert(arrangeResale(early,bid))
const iven = s => buyer(s,'iven')
const match = requestFor(early,iven(early))!
assert(match.copy && takeRequest(early,match))
assert.equal(event(early).ownerId,'iven')
assert.equal(event(early).dealId,'deal-3')
assert.equal(event(early).course,'reach')
assert.equal(resaleFunds(early,iven(early)),40)
advanceMinutes(early,180)
assert(!event(early).result)
const later = reload(early)
advanceMinutes(later,1440)
assert.deepEqual(requestFor(later,iven(later)),match)
assert.equal(event(later).result!.outcome,'loss')
assert(!contestReport(event(later)))
assert.equal(resaleFunds(later,iven(later)),28)
assert.equal(currentOwner(later,leof(later).sale),iven(later).name)
assert.equal(later.silver,rich.silver)
assert.equal(later.customers.contests.length,1)
assert.equal(collection(later).length,2)
advanceMinutes(later,1440*3)
assert.equal(resaleFunds(later,iven(later)),28)
const late = reload(rich)
assert(arrangeResale(late,resaleBids(late,leof(late).sale)[0]))
advanceMinutes(late,1440*3)
assert.deepEqual(event(late),event(rich))
assert.equal(resaleFunds(late,iven(late)),40)
assert.deepEqual(requestFor(late,sailmaker(late)),terms)
console.log('Resale before the contest moved the plan to Iven. Resale after it preserved Leof’s report and charged no second fee.')

const held = sale(138)
held.travel = {destinations:['Hrafnaburh']}
const signed = requestFor(held,sailmaker(held))!
assert(!signed.evidence && takeRequest(held,signed))
advanceMinutes(held,elapsed)
assert.deepEqual(requestFor(held,sailmaker(held)),signed)
const passed = reload(rich)
assert(declineRequest(passed,terms))
assert(!requestFor(passed,sailmaker(passed)))
assert(requestFor(passed,leof(passed)))
const order = reload(rich)
assert(takeRequest(order,terms))
forge(order,3,[6,1,1,1])
const [fit] = requestFits(order,terms)
assert(deliverRequest(order,fit))
assert(!deliverRequest(reload(order),fit))
assert.equal(order.silver,rich.silver+terms.price)
assert.equal(sailmaker(order).sale.id,3)
assert.deepEqual(sailmaker(order).sale.agreement.terms,terms)
assert.deepEqual(event(order),event(rich))
assert.deepEqual(leof(order).sale,leof(rich).sale)
assert.equal(order.customers.contests.length,1)
console.log('An existing agreement held. Refusal left other work. The witness paid once for a new #3.')

// No edits to a purse. The player can make this trade-off at the counter.
const high = reload(beforeForge)
forge(high,0,[1,1,1,6],[90,90,75])
const fixed = reload(high)
const job = requestFor(fixed,leof(fixed))!
assert(takeRequest(fixed,job))
assert(deliverRequest(fixed,requestFits(fixed,job)[0]))
assert(sellToCustomer(high,customerQuotes(high,leof(high))[0]))
for (const state of [fixed,high]) advanceMinutes(state,elapsed)
assert.equal(fixed.silver-high.silver,39)
assert.deepEqual(leof(high).sale.finished,leof(fixed).sale.finished)
assert.deepEqual(event(fixed).result,{outcome:'short',spent:0})
assert(!requestFor(fixed,sailmaker(fixed)))
assert.equal(requestFor(high,sailmaker(high))!.price,41)
console.log('At quench 90, take the full 138 silver now or sell the same sword for 99 and pursue the witness’s 41-silver job.')

// Agnes wants a plain guard in this world. The same long design that
// failed Leof's test reaches her target, with a different local witness.
const hall = reload(beforeForge)
hall.shop.shift.rep = 2
assert(beginWork(hall.shop,0,[1,1,1,6],hall.signature,1,()=>{},undefined,preset(0,1)))
for (const stage of stages) assert(resolveStage(hall,2,stage,timed,undefined,()=>{}))
const agnes = buyer(hall,'agnes')
assert(sellToCustomer(hall,customerQuotes(hall,agnes)[0]))
advanceMinutes(hall,elapsed)
const far = contestFor(hall,agnes.sale)!
assert.equal(far.course,'reach')
assert.equal(contestReport(far)!.outcome,'win')
assert.equal(contestReport(far)!.witness.id,'osric')
assert.equal(requestFor(hall,buyer(hall,'osric'))!.minimum,90)
assert.deepEqual(agnes.sale.finished,leof(long).sale.finished)

// Two purchases by one carrier for the same morning. A transfer spends
// from a real purse, and each owner gets only one turn even on a long trip.
const busy = reload(early)
assert(declineRequest(busy,match))
forge(busy,0,[1,1,1,1])
assert(sellToCustomer(busy,customerQuotes(busy,iven(busy))[0]))
assert.equal(busy.customers.contests.length,2)
const reversed = reload(busy)
reversed.customers.contests.reverse()
for (const s of [busy,reversed]) {
  advanceMinutes(s,1440*4)
  assert.equal(event(s).result!.spent,12)
  assert.equal(resaleFunds(s,iven(s)),28)
  assert.deepEqual(contestFor(s,iven(s).sale)!.result,{outcome:'withdrawn',spent:0})
}
console.log('Agnes won the far cut before Osric. Iven entered only #2 with two swords due together in either array order.')
