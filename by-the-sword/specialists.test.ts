import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { assistants, hire, fire, worker } from './assistants'
import { deliver, selectJob } from './career'
import { forge, reload } from './campaign-fixture'
import { order, plain, team } from './specialist-fixture'
import { assemble, dismantle } from './sets'
import { restoreSerials } from './provenance'
import { take } from './smithy'
import { parseSave, serializeSave } from './save-file'
import { advanceMinutes, cancelAssignment, delegate, rest } from './shift'
import { collect } from './supplies'
import { abandon, resolveStage, stages, timed } from './workpiece'
import { train, specialty, designate, bookCopy, cancelCopy, benchJobs } from './specialists'

const [mira,aldwin,hild] = assistants
const portable = data => parseSave(serializeSave({name:'River Gate',date:1,data})).data
const start = order()
const paid = start.shop.pending[0]
assert(collect(start,'wood',1,aldwin))
assert(train(start.shop,mira,paid.id,'hammer'))
assert(!train(start.shop,aldwin,paid.id,'hammer'))
assert(!abandon(start.shop,paid.id,assert.fail))
assert(!resolveStage(start,paid.id,'hammer',timed,undefined,assert.fail))
advanceMinutes(start,15)
const state = portable(start)
const s = state.shop!
assert.deepEqual([s.shift.queue[0].left,s.shift.staff.aldwin.queue[0].left],[80,15])
assert.deepEqual([accounts(state).inWork,accounts(state).prepaid,accounts(state).wages],[7,2,8])
assert(delegate(s,2,1,mira))
assert(cancelAssignment(state,1,mira))
assert(!cancelAssignment(state,0,mira))
assert.deepEqual(s.shift.staff.aldwin,start.shop.shift.staff.aldwin)
assert.deepEqual(s.stock,start.shop.stock)
advanceMinutes(state,80)
assert.equal(specialty(s,mira,'hammer'),10)
assert.equal(s.energy,68)
assert.deepEqual(s.pending[0],reload(paid))
assert.equal(s.stock[0],602)
assert.equal(accounts(state).prepaid,0)
assert.equal(s.xp,smithingXP(62))
assert(train(s,mira,paid.id,'hammer'))
advanceMinutes(state,95)
assert.equal(specialty(s,mira,'hammer'),20)
assert.equal(s.pending[0].stage,'quench')
assert.equal(s.pending[0].results.hammer!.assistant,'mira')
assert.equal(s.stamina,120)
assert.equal(s.stock[4],596)
assert(!train(s,mira,paid.id,'hammer'))
for (const stage of ['quench','grind'] as const)
  assert(resolveStage(state,paid.id,stage,timed,undefined,()=>{}))
assert.equal(s.items[0].commission.orderId,state.active!.orderId)
assert.equal(s.items[0].quality,'Common')
const sold = deliver(state,false,s.items[0])
assert.equal(sold.archive[0].id,paid.id)
assert.equal(sold.shop.identity.families[0].made,0,'Mira did the hammer work')
assert.equal(sold.shop.identity.prestige,0)
assert.equal(sold.shop.identity.craft,0)
assert.equal(rest(sold),true)
assert.equal(accounts(sold).book.wages,-8)
console.log('Mira retried the same paid hammer stage while Aldwin collected two wood. Mara received #1.')

// Waiting lesson, held work and independent cancellation.
const queued = order()
const shop = queued.shop
assert(delegate(shop,2,1,mira))
assert(collect(queued,'wood',2,aldwin))
const saved = reload(queued)
assert(train(shop,mira,1,'hammer'))
assert(cancelAssignment(queued,1,mira))
assert(!cancelAssignment(queued,1,mira))
assert.deepEqual(reload(queued),saved)
assert(train(shop,mira,1,'hammer'))
selectJob(queued,null)
const personal = forge(queued,3,plain)
assert(!designate(shop,personal.id))
assert.equal(specialty(shop,mira,'hammer'),10)
assert.equal(shop.held![0][0].stage,'hammer')
assert(train(shop,mira,1,'hammer'))
advanceMinutes(queued,95)
assert.equal(shop.held![0][0].stage,'quench')
assert.equal(shop.pending.length,0)
assert(fire(queued,mira) && hire(queued,mira))
assert.equal(specialty(shop,mira,'hammer'),20)

// The same smith's hand work, a staff-assisted order and two stock patterns.
const trained = team()
const yard = trained.shop
const [dagger,original,assisted] = yard.items
assert.equal(original.quality,'Masterwork')
assert.equal(assisted.quality,'Common')
assert(assisted.commission)
assert(!designate(yard,assisted.id))
delete assisted.commission
assert(!designate(yard,assisted.id))
assert(!designate(yard,99))
assert(designate(yard,original.id))
assert(!designate(yard,original.id))
const one = portable(trained)
const pair = assemble(yard,[original.id,dagger.id],'River pair')!
assert(pair && !designate(yard,dagger.id))
assert(dismantle(yard,pair.id))
assert(designate(yard,dagger.id))
assert(assemble(yard,[original.id,dagger.id],'Keep both'))
const before = reload(yard.items)
const cash = trained.silver
assert(bookCopy(one.shop!,2) && bookCopy(yard,2))
const two = portable(trained)
two.shop!.lots![1][0] = 3
const fuel = reload(two.shop!.lots![1])
assert(bookCopy(two.shop!,3))
assert(!bookCopy(two.shop!,2))
assert(!cancelCopy(two.shop!,4))
assert.equal(two.shop!.billets!.blackfen,0)
assert.deepEqual(benchJobs(two.shop!).map(j=>j.minutes),[270,540])
assert.equal(accounts(two).inWork,14)
advanceMinutes(two,110)
const midway = portable(two)
assert.deepEqual(benchJobs(midway.shop!).map(j=>j.minutes),[160,430])
assert(cancelAssignment(midway,0,mira))
assert(!cancelCopy(midway.shop!,5))
assert.deepEqual(midway.shop!.lots![1],fuel)
assert.equal(midway.shop!.billets!.blackfen,1)
assert.deepEqual(midway.shop!.stock,yard.stock)
assert.equal(accounts(midway).inWork,7)
assert.deepEqual([midway.shop!.energy,worker(midway.shop!,aldwin).energy,worker(midway.shop!,hild).energy],[68,76,76])
const running = portable(two)
advanceMinutes(running,160)
assert.deepEqual(running.shop!.items.map(i=>i.id),[4,3,2,1])
assert(!cancelCopy(running.shop!,5))
advanceMinutes(running,269)
assert.equal(running.shop!.items.length,4)
advanceMinutes(running,1)
assert.deepEqual(running.shop!.items.map(i=>i.id),[5,4,3,2,1])
assert.equal(accounts(running).inWork,0)
const straight = portable(two)
advanceMinutes(straight,430)
assert.deepEqual(straight,running)
assert(!fire(trained,hild))
assert.equal(accounts(trained).inWork,7)
assert.deepEqual([yard.energy,worker(yard,aldwin).energy,worker(yard,hild).energy],[68,76,76])
assert.equal(take(yard,1),null)
advanceMinutes(one,270)
advanceMinutes(trained,110)
const mid = portable(trained)
mid.shop!.serial = 0
restoreSerials(mid)
assert.equal(mid.shop!.serial,4)
assert.equal(accounts(mid).inWork,7)
advanceMinutes(mid,159)
assert.deepEqual(mid.shop!.items,before)
assert.equal(benchJobs(mid.shop!)[0].minutes,1)
advanceMinutes(mid,1)
const y = mid.shop!
const copy = y.items[0]
assert.deepEqual(copy,one.shop!.items[0])
assert.deepEqual(y.stock,one.shop!.stock)
assert.deepEqual(y.items.slice(1),before)
assert.deepEqual(y.sets,yard.sets)
assert.deepEqual([copy.id,copy.masterId,copy.quality,copy.value],[4,2,'Common',85])
assert.equal(copy.history,undefined)
assert.equal(copy.commission,undefined)
assert.equal(copy.origin.commission,undefined)
assert.deepEqual(copy.plan,original.plan)
assert.notDeepEqual(copy.finished,original.finished)
assert.deepEqual(stages.map(k=>copy.results[k].assistant),['mira','aldwin','hild'])
assert(!designate(y,4))
assert.equal(accounts(mid).inWork,0)
assert.equal(mid.silver,cash)
assert.equal(y.stamina,120)
assert.equal(y.xp,yard.xp)
assert(bookCopy(y,3))
assert.equal(accounts(mid).inWork,7)
assert.equal(y.billets!.blackfen,0)
const copying = portable(mid)
assert(rest(copying))
assert.equal(copying.silver,cash-12)
assert.equal(copying.shop!.items[0].source,'blackfen')
assert.deepEqual(copying.shop!.items[0].parts,dagger.parts)
assert.equal(copying.shop!.items[0].id,5)
const snapshot = reload(copying)
assert(!bookCopy(copying.shop!,3))
assert.deepEqual(reload(copying),snapshot)
assert(bookCopy(copying.shop!,2))
const byHand = forge(copying,0,plain)
assert.equal(byHand.id,7)
assert.equal(byHand.quality,'Masterwork')
const fine = copying.shop!.items[1]
assert.deepEqual([fine.id,fine.quality,fine.masterId],[6,'Fine',2])
assert.equal(fine.value,119)
assert.equal(byHand.value,170)
assert.deepEqual(copying.shop!.items.slice(-3),before)
console.log('One or two drawings · 270 minutes per sword. Staff earned 85 then 119 in stock value against 170 by hand.')

// Carry one unattended job past midnight. Debt blocks a new booking.
// A shortfall of just one bar must leave time, XP, serials and money alone.
const late = team()
assert(designate(late.shop,2))
late.shop.shift.minute = 1410
late.silver = 1
assert(bookCopy(late.shop,2))
advanceMinutes(late,30)
assert.equal(accounts(late).debt,11)
const unpaid = portable(late)
advanceMinutes(unpaid,240)
assert.equal(unpaid.shop!.items[0].origin.day,late.shop.day)
assert(!bookCopy(unpaid.shop!,2))
const short = team()
assert(designate(short.shop,2))
short.shop.stock[4] = 3
const untouched = reload(short)
assert(!bookCopy(short.shop,2))
assert.deepEqual(reload(short),untouched)

// The hammer specialist can also grind. Leave her enough stamina for
// the last pass when Aldwin is equally good at the first.
const flexible = team()
const f = flexible.shop
f.shift.specialties.mira.grind = 20
f.shift.specialties.aldwin.hammer = 20
assert(fire(flexible,hild))
assert(designate(f,2))
f.energy = 24
assert(bookCopy(f,2))
assert.equal(f.energy,0)
assert.equal(worker(f,aldwin).energy,44)
assert.equal(f.shift.queue[0].left,270)
assert.equal(worker(f,aldwin).queue[0].left,180)
assert(delegate(f,2,1,aldwin))
advanceMinutes(flexible,210)
assert.equal(worker(f,aldwin).queue.length,0)
assert(!bookCopy(f,2))
const finalPass = portable(flexible)
advanceMinutes(finalPass,60)
assert.equal(finalPass.shop!.items[0].id,4)
assert.equal(finalPass.shop!.items[0].results.grind.assistant,'mira')

// A retained drawing survives losing the original. It never consumes
// the sword or brings back its old customer, test results or earned name.
const solo = team()
const shop2 = solo.shop
shop2.shift.specialties.mira = {hammer:40,quench:40,grind:40}
assert(fire(solo,aldwin) && fire(solo,hild))
assert(designate(shop2,2))
const removed = take(shop2,1)
removed.parts[0] = 6
removed.plan.values[0] = 20
assert(bookCopy(shop2,2))
assert.equal(shop2.energy,20)
assert.equal(accounts(solo).inWork,7)
assert.equal(shop2.shift.queue.length,1)
advanceMinutes(solo,270)
assert.deepEqual(shop2.items[0].parts,plain)
assert.deepEqual(shop2.items[0].plan,original.plan)
assert.equal(shop2.items[0].quality,'Fine')
assert.equal(shop2.items[0].masterId,2)

// Reject an unusable pattern or job at the portable file boundary.
for (const corrupt of [
  c=>c.shop.patterns[0].parts[0] = 99,
  c=>c.shop.patterns[0].plan.values = [],
  c=>c.shop.shift.specialties.mira.hammer = -10,
  c=>c.shop.shift.staff.hild.queue[0].pattern.masterId = 99,
  c=>c.shop.shift.staff.hild.queue[0].left = 0,
  c=>c.shop.shift.staff.hild.queue[0].pattern.results = {},
  c=>c.shop.shift.staff.aldwin.queue[0].copyId++,
  c=>c.shop.shift.staff.aldwin.queue.length = 0,
  c=>c.shop.shift.staff.hild.queue[0].pattern.grades = [],
  c=>c.shop.shift.staff.hild.queue[0].pattern.ends = [],
  c=>c.shop.shift.staff.hild.queue[0].pattern.results.hammer.assistant = 'hild',
]) {
  const broken = reload(trained)
  corrupt(broken)
  assert.throws(()=>portable(broken))
}
console.log('Arrears, short stock, shared specialists, missing original and rejected imports passed.')
