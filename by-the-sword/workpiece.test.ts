import { sampleLetter, visit } from './commission-fixture'
import { workshop } from './identity-fixture'
import { restoreProgress } from './milestones'
import { availableStock } from './customer-trade'
import { portable } from './echo-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { fresh, migrate } from './smithy'
import { beginWork, resolveStage, abandon, timed, remainingEnergy } from './workpiece'
import { quench } from './heat'
import { init, advance, advanceMinutes, acceptOrder } from './shift'
import { evaluatePatron, selectJob } from './career'
import { dispatchGift, answerGift, reputation, claimItem, calendarMinute } from './transactions'

const stamp = { m: 16, initials: '' },
  parts = [1, 1, 1, 1]
const shop = fresh()
Object.assign(shop, { xp: smithingXP(160), end: 8, practice: 1, items: [] })
shop.stock.fill(8)
init(shop)
let state = { shop, silver: 10 },
  writes = 0
const save = () => {
  writes++
}
const job = sampleLetter({count:1, archive:[]})
assert(beginWork(shop, 0, parts, stamp, 1, save, job))
assert(!beginWork(shop, 0, parts, stamp, 1, save))
assert.equal(remainingEnergy(shop), 80)
assert(!resolveStage(state, 1, 'grind', timed, undefined, save))
assert(
  resolveStage(
    state,
    1,
    'hammer',
    () => ({ score: 44, reasons: ['uneven'], gradeCap: 1, disposition: 'continue' }),
    undefined,
    save,
  ),
)
assert(!resolveStage(state, 1, 'hammer', timed, undefined, save))
state = structuredClone(state)
const s = migrate(state.shop)
const p = s.pending[0]
assert.deepEqual(quench(p, p.challenges.quench, 60), quench(p, p.challenges.quench, 60))
assert(resolveStage(state, 1, 'quench', quench, 60, save))
assert(!resolveStage(state, 1, 'quench', quench, 0, save))
assert(resolveStage(state, 1, 'grind', timed, undefined, save))
assert(!resolveStage(state, 1, 'grind', timed, undefined, save))
assert.equal(writes, 4)
assert.equal(s.stamina, 40)
assert.equal(calendarMinute(s), 690)
assert.equal(s.items[0].quality, 'Common')
assert.equal(s.items[0].results.hammer.score, 44)
assert.equal(s.items[0].commission.orderId, job.orderId)
assert.equal(evaluatePatron(job, { ...s.items[0], f: 2 }).bonus, 5)
assert(!beginWork(s, 3, parts, stamp, 2, assert.fail))
s.stamina = 80
assert(beginWork(s, 3, parts, stamp, 2, save))
assert(!abandon(s, 1, save))
assert(abandon(s, 2, save))
assert(!abandon(s, 2, save))
assert.equal(s.stock[1], 5)
assert.equal(s.stock[4], 0)
assert.equal(s.items.length, 1)
assert.equal(s.pending.length, 0)
console.log('Stage order, replay, caps, costs and abandonment passed')

// Crossing closing on the final grind used to hide the piece from expiry.
for (const hour of [17,18,20]) {
  const c=workshop(), bench=c.shop, order=visit(bench,2)
  assert(acceptOrder(bench,order))
  selectJob(c,order)
  advanceMinutes(c,(order.due-1-bench.day)*1440+hour*60-bench.shift.minute)
  assert(beginWork(bench,3,parts,c.signature!,1,()=>{},order))
  const id=bench.pending[0].id
  for (const stage of ['hammer','quench','grind'] as const)
    assert(resolveStage(c,id,stage,timed,undefined,()=>{}))
  const copy=portable(c), item=copy.shop!.items[0]
  if (hour===17) {
    restoreProgress(copy)
    assert.equal(item.commission.orderId,order.orderId)
    assert(!availableStock(copy).length)
    continue
  }
  assert(!item.commission)
  assert.equal(availableStock(copy)[0].id,id)
  if (hour===18) {
    assert.equal(item.origin.commission.orderId,order.orderId)
    item.commission=structuredClone(item.origin.commission)
    restoreProgress(copy)
    assert(!item.commission)
    assert.equal(item.origin.commission.orderId,order.orderId)
    assert.equal(availableStock(portable(copy))[0].id,id)
  }
}
console.log('Village deadlines before, during and after the final stage preserve provenance and release expired stock')

s.equipped = 1
assert.equal(dispatchGift(state, 1, 'iven', 'guild', 11, 720), null)
const gift = dispatchGift(state, 1, 'iven', 'guild', 4, 720)!
assert.equal(s.equipped, null)
assert.equal(dispatchGift(state, 1, 'iven', 'guild', 4, 720), null)
assert.equal(claimItem(s, 1), null)
assert.equal(state.silver, 6)
assert.equal(gift.item.results.hammer.score, 44)
assert(!answerGift(state, gift.id, 'Early', 1))
state = structuredClone(state)
advance(state, 2)
assert(answerGift(state, gift.id, 'Received', 1))
assert(!answerGift(state, gift.id, 'Again', 1))
assert.equal(reputation(state, 'guild'), 1)
assert.equal(reputation(state, 'river-gate'), 0)
console.log('Transfer, shipment reload, arrival and one reply passed')

// A single higher-tier fitting raises the entire bill. Exact stock and stamina
// must cover all stages, while a one-unit shortfall leaves the save untouched.
for (const [type,bars] of [4,3,2,2,3].entries()) {
  for (let tier=1; tier<=5; tier++) {
    const bench = fresh()
    Object.assign(bench,{practice:1,xp:smithingXP(180),end:8,items:[]})
    init(bench)
    const plan = bench.parts[type].map(() => 1)
    plan[1] = tier + 5
    bench.parts[type][1].push(tier)
    const total = bars * 20 + (tier-1) * 10
    const material = tier + 3
    bench.stock.fill(0)
    bench.stock[1] = 1
    bench.stock[material] = bars
    bench.stamina = total
    for (const short of ['stamina',1,material] as const) {
      const copy = structuredClone(bench)
      if (short === 'stamina') copy.stamina--
      else copy.stock[short]--
      const before = structuredClone(copy)
      assert(!beginWork(copy,type,plan,stamp,1,assert.fail))
      assert.deepEqual(copy,before)
    }
    assert(beginWork(bench,type,plan,stamp,1,save))
    assert.deepEqual(bench.stock,Array(9).fill(0))
    assert.equal(remainingEnergy(bench),total)
    assert.equal(bench.pending[0].material,material)
    for (const stage of ['hammer','quench','grind'] as const) {
      assert(resolveStage({shop:bench},1,stage,timed,undefined,save))
      assert.equal(remainingEnergy(bench),bench.stamina)
    }
    assert.equal(bench.stamina,0)
    assert.equal(bench.items[0].tier,tier)
  }
}

// A saved sword that has already paid its old hammer cost still owes 12 + 12.
const old = fresh()
Object.assign(old, {practice:1, xp:smithingXP(12), items:[]})
old.stock.fill(4)
init(old)
assert(beginWork(old,0,parts,stamp,1,save))
const saved = old.pending[0]
saved.challenges.hammer.stamina = 16
saved.challenges.quench.stamina = saved.challenges.grind.stamina = 12
old.stamina = 40
assert(resolveStage({shop:old},1,'hammer',timed,undefined,save))
const restored = migrate(JSON.parse(JSON.stringify(old)))
assert.equal(remainingEnergy(restored),24)
for (const stage of ['quench','grind'] as const)
  assert(resolveStage({shop:restored},1,stage,timed,undefined,save))
assert.equal(restored.stamina,0)
assert.deepEqual(restored.stock,old.stock)
console.log('All 25 forge costs, exact budgets, mixed tiers, shortfalls and legacy stamina passed')
