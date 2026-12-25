import assert from 'node:assert/strict'
import { apprentice, invite } from './apprenticeship'
import { assistants, employed, hire, worker } from './assistants'
import { nextMorning, depart, forge, reload, smith } from './campaign-fixture'
import { acceptCommission, deliver } from './career'
import { choosePlan, disputedSale, plans } from './incident'
import { collection } from './set-trade'
import { advanceMinutes, rest } from './shift'
import { collect } from './supplies'
import { beginWork } from './workpiece'
import { buyTransport, dispatchTrip, stable, tripQuote } from './trade-trips'

const [mira,aldwin,hild] = assistants
const parts = [1,1,1,1]
const run = smith(), s = run.shop
Object.assign(run,{count:0, archive:[], silver:500})
s.day = 8
s.apprentice = {...apprentice(), morning:undefined, edwin:'delivered', shoes:true,
  toolDays:[1,2,3], hammer:true, quench:true, grind:true}
for (const person of assistants) assert(hire(run,person))
assert(buyTransport(run,'horse') && buyTransport(run,'wagon'))
const first = forge(run,3,parts)
assert(dispatchTrip(run,tripQuote(run,hild,'Acworth',{['item-'+first.id]:1})!))
assert(!s.apprentice.sale)
advanceMinutes(run,15)
assert.equal(s.apprentice.sale.id,first.id)
run.signature.m = 17
const knife = forge(run,5,parts)
while (s.day < 12) nextMorning(run)
invite(run)
assert(acceptCommission(run,0))
assert.equal(run.active.witnessId,first.id)
assert(!run.incident)

const legacy = reload(run)
delete legacy.shop.apprentice
assert(!deliver(legacy,false,legacy.shop.items[0]).incident)

// A late knife still pays. A later sale with the same title cannot replace it.
const late = reload(run)
while (late.shop.day <= late.active.due) nextMorning(late)
const repeat = reload(deliver(late,false,late.shop.items[0]))
assert.equal(repeat.trust.osric,0)
assert(choosePlan(repeat,disputedSale(repeat)!,plans.tally))
const original = reload(repeat.incident)
for (let i=0;i<3;i++) nextMorning(repeat)
invite(repeat)
assert(acceptCommission(repeat,0))
const next = deliver(repeat,false,forge(repeat,5,parts,undefined,repeat.active))
assert.deepEqual(next.incident,original)
assert.notEqual(next.archive[0].id,knife.id)
assert.equal(disputedSale(next),next.archive[1])

// A prepaid wagon trip, a local pickup and overdue wages span the handover.
assert(dispatchTrip(run,tripQuote(run,aldwin,'Wulfhamstead',{'supply-2':3})!))
assert(collect(run,'wood',1,mira))
worker(s,hild).debt = 3
advanceMinutes(run,5)
s.lots[1].splice(0,3,3,0,2)
s.lots[2][0] = 2
const before = reload(run)
const paid = reload(deliver(run,false,knife))
assert.throws(()=>deliver(paid,false,knife))
assert.equal(paid.silver,before.silver+paid.archive[0].paid)
assert.deepEqual(paid.shop.shift.staff,before.shop.shift.staff)
assert.deepEqual(paid.shop.shift.queue,before.shop.shift.queue)
assert.deepEqual(paid.incident,{id:'mill-deal-1',dealId:'deal-1',orderId:'letter-0',itemId:knife.id})
assert.equal(disputedSale(paid),collection(paid)[0])
assert.equal(disputedSale(paid)?.m,17)
assert.notEqual(paid.incident.itemId,paid.shop.apprentice.sale.id)
assert.equal(paid.incident.decision,undefined)
const old = reload(paid)
delete old.incident
rest(old)
invite(old)
assert(!old.incident)
for (const key of ['id','dealId','orderId','patronId','type','paid','m']) {
  const stale = reload(paid)
  delete stale.archive[0][key]
  assert(!disputedSale(stale))
  assert(!choosePlan(stale,stale.archive[0],plans.hammer))
  assert(!stale.incident.decision)
}
assert(!choosePlan(paid,reload(paid.archive[0]),plans.hammer))
assert(!choosePlan(paid,paid.archive[0],{...plans.hammer,debt:0} as any))
console.log('An assistant’s public sale earned the invitation. Only the first paid Osric handover raised a dispute.')

assert(!depart(paid))
for (const plan of Object.values(plans)) {
  const local = reload(paid)
  assert(choosePlan(local,local.archive[0],plan))
  const agreed = reload(local)
  assert.deepEqual(agreed,{...paid,incident:{...paid.incident,decision:{...plan,day:12}}})
  for (const other of Object.values(plans)) assert(!choosePlan(local,local.archive[0],other))
  const away = reload(depart(local))
  assert.deepEqual(local,agreed)
  assert.deepEqual(JSON.parse(away.recovery),agreed)
  assert.equal(away.destination,'Bastards Haven')
  assert.deepEqual(away.career.incident,agreed.incident)
  assert.deepEqual(employed(away.career.shop),assistants)
  assert.equal(worker(away.career.shop,hild).debt,3)
  assert.equal(worker(away.career.shop,mira).energy,worker(paid.shop,mira).energy)
  assert.deepEqual(away.career.shop.shift,paid.shop.shift)
  assert.deepEqual(away.career.shop.market,paid.shop.market)
  assert.equal(away.career.silver,paid.silver)
  assert.deepEqual(stable(away.career.shop),{horses:1,wagons:1,freeHorses:0,freeWagons:0})
  assert.deepEqual(disputedSale(away.career),paid.archive[0])
  assert.equal(away.pack.choice,plan.choice)
  if (plan.choice === 'supplies') {
    assert.equal(away.career.shop.stock[2],paid.shop.stock[2]-1)
    assert.equal(away.career.shop.stock[1],paid.shop.stock[1]-3)
    assert.deepEqual(away.pack.ore,[2])
    assert.deepEqual(away.pack.charcoal,[3,0,2])
    assert.deepEqual(away.career.shop.lots[1],paid.shop.lots[1].slice(3))
    assert.deepEqual(away.career.shop.lots[2],paid.shop.lots[2].slice(1))
    const short = reload(local)
    short.shop.stock[1] = 2
    assert(!depart(short))
  }
  // The same calendar must return the wagon exactly once in either copy.
  rest(away.career)
  rest(local)
  assert.deepEqual(away.career.shop.shift,local.shop.shift)
  assert.equal(away.career.silver,local.silver)
  assert.equal(stable(away.career.shop).freeWagons,1)
  assert.equal(away.career.shop.stock[2],paid.shop.stock[2]+3-away.pack.ore.length)
}
const busy = reload(paid)
assert(choosePlan(busy,busy.archive[0],plans.hammer))
const onRoad = reload(busy)
onRoad.travel = {destinations:[],underway:{target:'Thornburh',progress:.5,paused:true}}
assert(!depart(onRoad))
assert(beginWork(busy.shop,3,parts,busy.signature,1,()=>{}))
const reserved = reload(busy)
assert(!depart(busy))
assert.deepEqual(reload(busy),reserved)
console.log('All three plans survived reload and fixture departure with wages, stock, paid pickup and wagon trip intact.')
