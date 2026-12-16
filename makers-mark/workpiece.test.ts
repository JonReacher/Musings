import assert from 'node:assert/strict'
import { fresh, migrate } from './smithy'
import { beginWork, resolveStage, abandon, timed, remainingEnergy } from './workpiece'
import { quench } from './heat'
import { init, advance } from './shift'
import { commission, evaluatePatron } from './career'
import { dispatchGift, answerGift, reputation, claimItem, calendarMinute } from './transactions'

const stamp = { m: 16, initials: '' },
  parts = [1, 1, 1, 1]
const shop = fresh()
Object.assign(shop, { xp: 1600, end: 8, practice: 1, items: [] })
shop.stock.fill(8)
init(shop)
let state = { shop, silver: 10 },
  writes = 0
const save = () => {
  writes++
}
const job = commission(0, 0)
assert(beginWork(shop, 0, parts, stamp, 1, save, job))
assert(!beginWork(shop, 0, parts, stamp, 1, save))
assert.equal(remainingEnergy(shop), 40)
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
assert.equal(s.stamina, 80)
assert.equal(calendarMinute(s), 690)
assert.equal(s.items[0].quality, 'Common')
assert.equal(s.items[0].results.hammer.score, 44)
assert.equal(s.items[0].commission.orderId, job.orderId)
assert.deepEqual(evaluatePatron(job, { ...s.items[0], f: 2 }), { accepted: true, bonus: 5 })
assert(beginWork(s, 0, parts, stamp, 2, save))
assert(!abandon(s, 1, save))
assert(abandon(s, 2, save))
assert(!abandon(s, 2, save))
assert.equal(s.stock[1], 5)
assert.equal(s.stock[4], 2)
assert.equal(s.items.length, 1)
assert.equal(s.pending.length, 0)
console.log('Stage order, replay, caps, costs and abandonment passed')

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
