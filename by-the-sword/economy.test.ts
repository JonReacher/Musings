import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { fresh } from './smithy'
import { visit } from './commission-fixture'
import { offers, refreshment, init, advance, delegate, deliver, rest } from './shift'
const state = {
  shop: { ...fresh(), helper: true, assistant: true },
  silver: 10,
}
const s = state.shop,
  x = init(s)
assert.equal(offers(s).length, 0)
s.xp = smithingXP(30)
init(s)
assert(!offers(s).length)
visit(s,0)
assert.equal(offers(s)[0].id, 0)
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
assert.equal(x.rep,1)
x.rep++ // Edwin still needs two.
assert.equal(x.goods[0], 0)
assert.equal(x.orders.length, 0)
advance(state, 96)
visit(s,1)
assert.equal(x.orders[0].id, 1)
x.orders[0].due = 4
advance(state, 96)
assert.equal(s.day, 4)
assert.equal(x.rep, 1)
assert.equal(x.relations[1], -1)
assert.equal(state.silver, 33)
console.log('Reservations, resume, daily wages, deadlines and delivery passed')

rest(state)
assert.equal(s.day, 4)
assert.equal(x.minute, 420)
assert(!rest(state))
assert.equal(s.day, 4)
assert.equal(state.silver, 33)
advance(state, 1)
assert(rest(state))
assert.equal(s.day, 5)
assert.equal(state.silver, 29)

const cafe = { silver: 4, shop: fresh() }
assert(!refreshment(cafe, 0))
cafe.shop.stamina = 90
assert(refreshment(cafe, 0))
assert(!refreshment(cafe, 0))
assert(refreshment(cafe, 1))
assert.equal(cafe.silver, 1)
assert.equal(cafe.shop.stamina, 113)
rest(cafe)
cafe.shop.stamina = 50
assert(refreshment(cafe, 0))
assert(!refreshment(cafe, 1))
assert.equal(cafe.silver, 0)
assert.equal(cafe.shop.stamina, 58)
const novice = { shop: fresh(), silver: 0 }
const early = init(novice.shop)
rest(novice)
assert.equal(early.orders.length, 0)
early.orders.push({ id: 0, due: 5 }, { id: 1 })
assert.equal(offers(novice.shop).length, 1)
novice.shop.xp = smithingXP(30)
init(novice.shop)
assert.equal(offers(novice.shop).length, 1)
early.rep = 2
assert.equal(offers(novice.shop).length, 2)
console.log('Refreshments, visitor gate and legacy orders passed')
import { eligible } from './shift'
import { partName } from './partNames'
import { slots } from './smithy'
import { produce, sellGoods } from './toolGoods'
for (const [id, threshold] of [0, 2, 5, 10].entries()) {
  early.rep = threshold
  assert.equal(eligible(novice.shop, id), id !== 3)
  if (id === 3) {
    early.relations[2] = 1
    novice.shop.xp = smithingXP(50)-1
    assert(!eligible(novice.shop,id))
    novice.shop.xp++
    assert(eligible(novice.shop, id))
  }
  early.rep = threshold - 1
  assert(!eligible(novice.shop, id))
}
for (const [i, row] of slots.entries())
  row.forEach((_, j) => {
    const labels = Array.from({ length: 10 }, (_, k) => partName(i, j, k + 1))
    assert.equal(new Set(labels).size, 10)
    assert(labels.every(Boolean))
  })
assert.equal(partName(3, 0, 6), 'Curved')
const user = { shop: fresh(), silver: 0 }
assert(produce(user.shop, 1, 2))
assert(!produce(user.shop, 1, 1))
assert(produce(user.shop, 0, 1))
assert.deepEqual(user.shop.shift.goods, [10, 8])
assert.equal(user.silver, 0)
assert(sellGoods(user, 0, 1))
assert(!sellGoods(user, 0, 1))
assert.deepEqual(user.shop.shift.goods, [0, 8])
console.log('Renown, labels and tool stock passed')

const apprentice = fresh()
for (const [i, max] of [
  [0, 10],
  [1, 25],
]) {
  for (let day = 0; day < 8; day++) {
    apprentice.stamina = 100
    apprentice.stock[2] = 20
    assert(produce(apprentice, i, 8))
    assert.equal(apprentice.stamina, i ? 12 : 36)
  }
  assert.equal(apprentice.xp, smithingXP(max))
}
apprentice.xp = smithingXP(106)
assert(produce(apprentice, 0, 1))
assert.equal(apprentice.xp, smithingXP(106))

import { assign, assignments, cancelAssignment, advanceWork, forecast } from './shift'
import { beginWork, resolveStage, timed } from './workpiece'
const crew = { shop: { ...fresh(), helper: true, practice: 1, xp: smithingXP(120), end: 5 }, silver: 10 }
const smith = crew.shop
smith.stock.fill(10)
const day = init(smith)
assert(assign(smith, assignments(smith)[0]))
assert(
  assign(
    smith,
    assignments(smith).find((t) => t.item),
  ),
)
assert.equal(smith.items.length, 1)
assert(!cancelAssignment(crew, 0))
assert(cancelAssignment(crew, 1))
assert.equal(smith.items.length, 2)
assert.equal(smith.stock[1], 9)
assert(!cancelAssignment(crew, 1))
assert(
  assign(
    smith,
    assignments(smith).find((t) => t.item),
  ),
)
const save = () => {}
for (let n = 1; n <= 3; n++) {
  assert(beginWork(smith, 3, [1, 1, 1, 1], { m: 16, initials: '' }, 1, save))
  for (const stage of ['hammer', 'quench', 'grind'] as const) {
    assert(resolveStage(crew, n, stage, timed, undefined, save))
    if (n === 1 && stage === 'hammer') {
      assert.equal(day.queue.length, 0)
      assert.equal(smith.stock[3], 12)
      assert.equal(smith.stock[4], 10)
    }
  }
  assert.equal(smith.stamina, 120 - n * 40)
  assert.equal(day.minute, 420 + n * 270)
}
assert.match(forecast(smith, 100), /D2 07:10/)
advanceWork(crew, 100)
assert.equal(smith.day, 2)
assert.equal(day.minute, 430)
assert.equal(crew.silver, 6)
console.log('Staff salvage, reservations, three blades and overnight forecast passed')

const oldQueue = { shop: { ...fresh(), helper: true }, silver: 5 }
const oldShift = init(oldQueue.shop)
delete oldShift.queueUnit
oldShift.queue = [
  { id: 2, left: 1, output: 3 },
  { id: 3, left: 2, output: 2 },
]
assert.equal(init(oldQueue.shop).queue[0].left, 15)
advanceWork(oldQueue, 10)
const migrated = JSON.parse(JSON.stringify(oldQueue))
assert.equal(init(migrated.shop).queue[0].left, 5)
rest(migrated)
assert.equal(migrated.shop.stock[1], 3)
assert.equal(migrated.shop.stock[0], 10)
assert.equal(migrated.silver, 1)
assert.equal(migrated.shop.shift.queue.length, 0)
console.log('Partial legacy queue migrated once, completed during sleep and paid one wage')

import { collect } from './supplies'
import { assistants, employed, hire, fire, payArrears, worker } from './assistants'
import { advanceMinutes } from './shift'

const [mira, aldwin, hild] = assistants
const team = {shop:fresh(), silver:29}
const shop = team.shop, shift = init(shop)
assert(!hire(team,mira))
assert.equal(team.silver,29)
const firstThree = [mira,aldwin,hild]
team.silver = 98
for (const person of firstThree) {
  assert(hire(team,person))
  assert(!hire(team,person))
}
assert.equal(team.silver,8)
assert.equal(employed(shop).length,3)
shop.stock[1] = 1
assert(delegate(shop,2,2,mira))
assert(assign(shop,assignments(shop)[0],aldwin))
assert(collect(team,'wood',1,hild))
assert(!fire(team,aldwin))
assert(!fire(team,mira))
assert(!cancelAssignment(team,1,hild))
assert(cancelAssignment(team,1,mira))
assert.equal(shop.stock[0],6)
assert.equal(shop.energy,90)
assert.equal(worker(shop,aldwin).energy,90)
assert.equal(worker(shop,hild).energy,82)
assert.equal(shop.stock[2],4)
advanceMinutes(team,10)
assert.equal(shift.queue[0].left,20)
const loaded = JSON.parse(JSON.stringify(team))
const smithy = loaded.shop
advanceMinutes(loaded,20)
assert.deepEqual(smithy.stock.slice(0,4),[8,3,4,2])
assert.deepEqual(firstThree.map(p => worker(smithy,p).xp),[10,12,6])
assert(fire(loaded,hild))
assert(!fire(loaded,hild))
assert(!collect(loaded,'wood',1,hild))
rest(loaded)
assert.equal(loaded.silver,0)
assert.deepEqual(firstThree.map(p => worker(smithy,p).debt),[0,2,0])
assert(!fire(loaded,aldwin))
assert(!payArrears(loaded,aldwin))
assert(!delegate(smithy,0,1,aldwin))
assert(delegate(smithy,0,1,mira))
loaded.silver = 34
assert(payArrears(loaded,aldwin))
assert(!payArrears(loaded,aldwin))
assert(collect(loaded,'wood',1,aldwin))
advanceMinutes(loaded,30)
assert(fire(loaded,aldwin))
assert(hire(loaded,aldwin))
assert.equal(loaded.silver,0)
assert.equal(worker(smithy,aldwin).energy,82)
assert.equal(worker(smithy,aldwin).xp,18)
assert.equal(smithy.shift.queue[0].left,15)
const fullShop = {shop:fresh(), silver:210}
init(fullShop.shop)
assert.equal(assistants.length,6)
for (const person of assistants) {
  assert(hire(fullShop,person))
  assert(collect(fullShop,'charcoal',1,person))
}
rest(fullShop)
assert.equal(fullShop.silver,0)
assert.equal(fullShop.shop.stock[1],6)
for (const person of assistants) {
  const w = worker(fullShop.shop,person)
  assert.equal(w.xp,6)
  assert.equal(w.energy,100)
  assert.equal(w.debt,0)
}
console.log('Independent assistant queues, reservations, wages, arrears, firing and rehiring passed')
