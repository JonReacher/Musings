import { takeRequest, takeLetter } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { nextMorning, forge, reload } from './campaign-fixture'
import { accounts } from './accounts'
import { crossing, evening } from './accounts-fixture'
import { assistants, hire, payArrears } from './assistants'
import { concessionPrice } from './billets'
import { deliverRequest, fenOffer, masterworkOffer, requestFits, requestFor } from './customer-trade'
import { advanceMinutes, assign, assignments, buyBillet, cancelAssignment, delegate, rest, secureIron } from './shift'
import { localStock } from './supplies'
import { beginWork } from './workpiece'
import { lateWorld, servedWorld, sword, workshop } from './replay-fixture'
import { deliver } from './career'

// Last Crossing. A save between the two payments must not turn a 30-silver
// fee into 36. A late handover loses only the matching finish bonus.
for (const late of [false,true]) {
  const start = crossing()
  assert.deepEqual(accounts(start).letters,[{title:'Last Crossing',deposit:6,due:24}])
  assert.equal(start.silver,6)
  const s = reload(start)
  assert.equal(takeLetter(s,1),false)
  const item = forge(s,0,[1,1,1,1],[90,90,90],s.active)
  s.finish = s.active.finish
  if (late) s.shop.day = s.active.due+1
  const expected = 24+item.value+(late ? 0 : 5)
  const paid = reload(deliver(s,false,item))
  assert.equal(paid.archive[0].paid,expected)
  assert.equal(paid.silver,6+expected)
  assert.throws(()=>deliver(paid,false,item))
  console.log('Last Crossing', {late, value:item.value, deposit:s.silver, handover:expected, total:paid.silver})
  assert.equal(paid.accounts?.deposits,6)
  assert.equal(paid.accounts?.sales,expected)
}

function balance(s) {
  const original = JSON.stringify(s)
  const a = accounts(s)
  assert.equal(a.book.opening+a.change,s.silver)
  assert.equal(JSON.stringify(s),original)
  assert.deepEqual(accounts(reload(s)),a)
  return a
}

// An existing deposit predates the cashbook. Its remaining fee stays
// visible without reconstructing any deposit from the letter or archive.
const old = reload(crossing())
delete old.accounts
assert.equal(balance(old).book.opening,6)
const due = deliver(old,false,forge(old,0,[1,1,1,1],undefined,old.active))
assert.equal(balance(due).book.deposits,0)
assert.equal(balance(due).book.sales,109)
assert.equal(balance(due).letters.length,0)

const trip = reload(evening())
const start = balance(trip)
assert.deepEqual([trip.silver,start.book.hiring,start.book.investments,start.book.supplies,start.book.refunds],
  [2,-60,-65,-30,2])
assert.deepEqual([start.transport,start.yard.freeHorses,start.yard.freeWagons,start.wages,start.stock,
  start.prepaid,start.cargo,start.netWorth],[65,0,0,8,0,28,40,135])
const whole = reload(trip)
advanceMinutes(whole,423)
advanceMinutes(trip,15)
const midnight = balance(trip)
assert.deepEqual([trip.silver,midnight.book.wages,midnight.debt,midnight.netWorth],[0,-2,6,127])
assert.deepEqual(midnight.payroll.map(w=>[w.name,w.debt,w.paid,w.proceeds]),[['Mira',2,26,40],['Aldwin',4,2,0]])
assert(!payArrears(trip,assistants[0]))
const split = reload(trip)
advanceMinutes(split,15)
assert.equal(balance(split).prepaid,26)
advanceMinutes(split,392)
assert.equal(balance(split).cargo,40)
assert.equal(split.silver,0)
advanceMinutes(split,1)
assert.deepEqual(reload(split),reload(whole))
const returned = balance(split)
assert.deepEqual([split.silver,returned.prepaid,returned.cargo,returned.stock,returned.debt,returned.netWorth],
  [40,0,0,28,6,127])
assert.equal(returned.yard.freeHorses,1)
assert.equal(returned.yard.freeWagons,1)
for (const p of assistants.slice(0,2)) {
  assert(payArrears(split,p))
  assert(!payArrears(split,p))
}
assert.equal(balance(split).netWorth,127)
assert.equal(split.silver,34)
assert.equal(split.accounts.wages,-8)
const legacy = reload(trip)
delete legacy.accounts
advanceMinutes(legacy,408)
assert.equal(balance(legacy).book.opening,0)
assert.equal(balance(legacy).book.sales,40)
assert.equal(legacy.accounts.supplies,0)
console.log('Two hires, prepaid pickups and cargo, midnight arrears, one return and debt repayment reconciled.')

// Both kinds of staff reservation keep their input value while waiting.
// A midnight shortfall across all six queues must never become negative cash.
const crew = reload(workshop(22))
crew.silver = 201
for (const person of assistants) assert(hire(crew,person))
const beforeWork = balance(crew)
assert(delegate(crew.shop,0,1))
assert(assign(crew.shop,assignments(crew.shop)[0]))
const working = balance(crew)
assert.equal(working.inWork,3)
assert.equal(working.netWorth,beforeWork.netWorth)
assert(cancelAssignment(crew,1))
assert.equal(balance(crew).inWork,1)
assert.equal(balance(crew).netWorth,beforeWork.netWorth)
rest(crew)
const short = balance(crew)
assert.deepEqual([crew.silver,short.book.wages,short.wages,short.debt],[0,-21,24,3])
assert.equal(short.payroll.at(-1).debt,3)

const rich = lateWorld()
const agnes = s=>s.customers.buyers.find(b=>b.id==='agnes')
const regular = s=>masterworkOffer(s,agnes(s))!
const quote = s=>fenOffer(s,regular(s))
const unavailable = workshop(22)
unavailable.silver = concessionPrice-1
assert(!secureIron(unavailable))
assert(!buyBillet(unavailable,'blackfen'))
assert(!unavailable.accounts)
const initial = balance(rich)
assert.equal(initial.book.recent.length,12)
assert.equal(initial.book.sales,rich.silver)
assert.equal(quote(rich),undefined)
const tight = servedWorld(42)
tight.shop.xp = smithingXP(62)
assert(secureIron(tight))
assert.equal(regular(tight).price,172)
assert(!quote(tight))
const capped = reload(rich)
agnes(capped).budget = 190
assert(secureIron(capped))
assert.equal(quote(capped)!.price,190)
const solo = reload(rich)
const standard = regular(solo)
assert.equal(standard.price,184)
assert(takeRequest(solo,standard))
const promised = reload(solo)
assert(secureIron(promised))
assert.deepEqual(requestFor(promised,agnes(promised)),standard)
assert(!quote(promised))
const plain = sword(solo,standard,1)
assert(deliverRequest(solo,requestFits(solo,standard)[0]))
assert.equal(solo.silver,rich.silver+184)
assert.equal(balance(solo).book.sales-initial.book.sales,184)

const investor = reload(rich)
assert(secureIron(investor))
assert(!secureIron(investor))
assert.equal(balance(investor).netWorth,initial.netWorth)
const special = quote(investor)!
assert.deepEqual([special.price,special.source,regular(investor).price],[202,'blackfen',184])
assert(!takeRequest(reload(rich),special))
assert(!takeRequest(investor,{...special,price:203}))
assert(takeRequest(investor,special))
investor.shop.market = {...localStock(investor.shop),metal:0}
assert(buyBillet(investor,'blackfen'))
assert(!buyBillet(investor,'acworth'))
assert(!buyBillet(reload(investor),'blackfen'))
assert.equal(balance(investor).netWorth,initial.netWorth)
const specialist = reload(investor)
assert.deepEqual(requestFor(specialist,agnes(specialist)),special)
specialist.shop.items.push({...plain,id:++specialist.shop.serial})
const wrong = requestFits(specialist,special)[0]
assert.match(wrong.reason,/Blackfen/)
assert(!deliverRequest(specialist,wrong))
const before = specialist.shop.stock[4]
const patterned = sword(specialist,special,1,'blackfen')
assert.equal(specialist.shop.stock[4],before-2)
assert.equal(specialist.shop.billets.blackfen,0)
assert.deepEqual(patterned.finished,plain.finished)
const fit = requestFits(specialist,special)[0]
assert.equal(fit.reason,'')
assert(deliverRequest(specialist,fit))
assert(!deliverRequest(specialist,fit))
assert.equal(specialist.silver,rich.silver-240-6+202)
assert.equal(agnes(specialist).repeats.at(-1).source,'blackfen')
assert.equal(balance(specialist).book.sales-initial.book.sales,202)
rest(solo)
rest(specialist)
advanceMinutes(solo,180)
advanceMinutes(specialist,180)
assert.equal(solo.customers.contests.at(-1).result.spent,12)
assert.equal(specialist.customers.contests.at(-1).result.outcome,'short')
assert.equal(specialist.silver,rich.silver-240-6+202)
while (specialist.shop.day < 141) nextMorning(specialist)
assert(buyBillet(specialist,'blackfen'))
assert(!buyBillet(specialist,'blackfen'))
const previous = balance(specialist)
assert(beginWork(specialist.shop,0,[1,1,1,1],specialist.signature,1,()=>{},undefined,undefined,'blackfen'))
const progress = balance(specialist)
assert.equal(progress.inWork,10)
assert.equal(progress.netWorth,previous.netWorth)
console.log('Same 135 sales · solo earned 184 and Agnes entered. Blackfen rights cost 240, weekly billet 6, bid 202, no entry.')
