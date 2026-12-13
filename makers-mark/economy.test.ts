import assert from 'node:assert/strict'
import { fresh } from './smithy'
import { init, advance, delegate, deliver, rest } from './shift'
const state = {
  shop: { ...fresh(), helper: true, assistant: true },
  silver: 10,
}
const s = state.shop,
  x = init(s)
assert.equal(s.assistant, false)
assert(delegate(s, 2, 4))
assert.equal(s.stock[0], 0)
assert(!delegate(s, 2, 1))
advance(state, 3)
assert.equal(s.stock[1], 3)
const resumed = JSON.parse(JSON.stringify(state))
advance(resumed, 7)
assert.equal(resumed.shop.stock[1], 12)
assert.equal(resumed.shop.helperXP, 40)
assert.equal(resumed.shop.shift.queue.length, 0)
assert(delegate(s, 0, 5))
advance(state, 68)
assert.equal(s.day, 2)
assert.equal(state.silver, 6)
assert.equal(x.goods[0], 50)
const order = x.orders[0]
order.due = 4
order.pay = 35
assert(!deliver(state, order))
x.goods[0] += 50
assert(deliver(state, order))
assert(!deliver(state, order))
assert.equal(state.silver, 41)
assert.equal(x.goods[0], 0)
x.orders[0].due = 3
advance(state, 96)
assert.equal(s.day, 3)
assert.equal(x.rep, 1)
assert.equal(x.relations[1], -1)
assert.equal(state.silver, 37)
console.log('Reservations, resume, daily wages, deadlines and delivery passed')

rest(state)
assert.equal(s.day, 3)
assert.equal(x.minute, 420)
rest(state)
assert.equal(s.day, 4)
assert.equal(state.silver, 33)
