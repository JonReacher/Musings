import assert from 'node:assert/strict'
import { training } from './training'
import { fresh, forgeEnergy } from './smithy'
import { init } from './shift'
import { produce, sellGoods } from './toolGoods'

// Exercise old checkpoints without a renderer or an actual player's storage.
function storage() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
    removeItem: (key: string) => data.delete(key),
  }
}
Object.defineProperties(globalThis, {
  localStorage: { value: storage() },
  sessionStorage: { value: storage() },
})
const key = 'makers-practice-v1'
const career = {
  signature: null,
  count: 0,
  silver: 127,
  skill: 0,
  archive: [],
  royal: false,
  finish: 0,
  shop: fresh(),
}
init(career.shop).goods[1] = 4
const original = structuredClone(career)
const lesson = training(career)
function resume(stage: number, shop: ReturnType<typeof fresh>) {
  localStorage.setItem(
    key,
    JSON.stringify({
      stage,
      career: {
        ...original,
        shop,
        silver: stage === 2 ? 0 : 3,
        signature: stage === 2 ? null : { m: 16, initials: '' },
      },
    }),
  )
  lesson.start(true)
}

const batch = fresh()
produce(batch, 0, 1, true)
resume(2, batch)
assert.equal(lesson.task[1], 'sellBatch0')
assert(sellGoods(career, 0, 1))
lesson.save()
assert.equal(lesson.task[1], 'stamp')
assert.equal(career.silver, 3)
assert.equal(sellGoods(career, 0, 1), '')
lesson.leave()
assert.deepEqual(career, original)

for (const stage of [4, 5]) {
  const spent = fresh()
  spent.practice = 1
  spent.stamina = 0
  resume(stage, spent)
  assert.equal(lesson.task[1], 'craft')
  assert(career.shop.stamina >= forgeEnergy)
  assert(career.shop.stock[1] >= 1 && career.shop.stock[4] >= 2)
  lesson.leave()
  assert.deepEqual(career, original)
}
console.log('Practice recovery, single sale and career isolation passed')
