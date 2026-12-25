import { takeLetter } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { deliver, recordCommissionWork } from './career'
import { setBench } from './commission-work'
import { need } from './craft'
import { grind, inspectPass, resolveGrind, reworkOffer, sweepMs } from './grind'
import { hammer, inspect, pattern } from './hammer'
import { progress, quench } from './heat'
import { init } from './shift'
import { fresh, migrate, types } from './smithy'
import { calendarMinute } from './transactions'
import { beginWork, proficiency, resolveStage, stages } from './workpiece'

const mark = {m:16, initials:''}
const save = () => {}
const levels = [0, 10, 25, 40, 50]
const fractions = [.55, .65, .78, .90, 1]
const close = (a: number, b: number) => assert(Math.abs(a - b) < 1e-8, a + ' != ' + b)
const center = 4400 * Math.log1p(.6 * Math.expm1(3.3)) / 3.3
const swings = (elapsed: number) => [0,0,1,1,2,2].map(zone => ({zone, elapsed}))
function passes(sweep: number, offset = 0) {
  return [1,-1,1].map(dir => ({
    angle: 50 - dir * 5, turns: [{at:sweep / 4, delta:-dir * 5}], lift:sweep / 2 + offset,
  }))
}
function reserve(smithing: number, tier = 1, type = 0) {
  const shop = fresh()
  Object.assign(shop, {xp:smithingXP(smithing), practice:1, end:smithing > 75 ? 8 : 2, items:[]})
  shop.legacyDesigns = true // Check old reservations below the new discovery levels.
  shop.stock.fill(8)
  init(shop)
  const parts = shop.parts[type].map(slot => {
    if (tier > 1) slot.push(tier)
    return tier
  })
  assert(beginWork(shop, type, parts, mark, 1, save))
  return shop
}

// Between the five measured points every additional level buys the same
// increment within that segment. Grade changes must not reset the curve.
for (let i = 1; i < levels.length; i++) {
  const slope = (fractions[i] - fractions[i-1]) / (levels[i] - levels[i-1])
  for (let n = levels[i-1]; n < levels[i]; n++) close(proficiency(n+1) - proficiency(n), slope)
}
assert.equal(proficiency(-1), .55)
assert.equal(proficiency(51), 1)
for (const type of types.keys()) for (const tier of [1,2,3,4,5]) {
  for (const [i, over] of levels.entries()) {
    const required = need(type, tier)
    const piece = reserve(required + over, tier, type).pending[0]
    const fraction = piece.challenges.hammer.timing!.fraction
    close(fraction, [3,5].includes(type) ? fractions[i] : [.275,.30625,.353125,.4,.43125][i])
    for (const stage of stages) {
      const c = piece.challenges[stage]
      assert.deepEqual(c.timing, {version:[3,5].includes(type) ? 1 : 2, fraction})
      assert.equal(c.difficulty, required)
      assert.equal(c.ceiling, [1,1,2,2,3][i])
    }
    const c = piece.challenges, plan = pattern(c.hammer, type)
    const group = tier === 1 ? 0 : tier < 4 ? 1 : 2
    assert.deepEqual(plan.targets, [[2,2,2],[2,3,1],[3,2,3]][group])
    assert.equal(plan.sweep, [1200,1050,900][group])
    assert.equal(sweepMs(c.grind), 3200)
    for (const side of [-1, 1]) {
      const beat = plan.sweep / 2 + side * [360,231,144][group] * fraction / 2
      const strike = (elapsed: number) => inspect(plan, {strikes:[{zone:0, elapsed}]}).timing[0]
      assert.equal(strike(beat), 1)
      assert.equal(strike(beat + side), .5)
      const edge = center + side * 167 * fraction / 2
      const heat = (ms: number) => quench(piece, c.quench, progress(ms))
      assert.equal(heat(edge).score, 100)
      assert.equal(heat(edge + side).score, 92)
      assert.equal(quench(piece, c.quench, 60 + side * 33).score, 60)
      assert.equal(quench(piece, c.quench, 60 + side * 33.01).disposition, 'scrap')
      const lift = (ms: number) => inspectPass(passes(3200, ms)[0], 0, c.grind)
      assert.equal(lift(side * 320 * fraction).score, 100)
      assert.equal(lift(side * (320 * fraction + 1)).score, 99)
    }
  }
}
console.log('150 family, tier and proficiency combinations passed both edges and one-ms misses')

// Replay the baseline with each stage reloaded. The old wheel used the
// ceiling for its sweep so the turn and lift stay at 1/4 and 1/2 respectively.
function run(smithing: number, offset: number, version: 0 | 1 | 2) {
  const legacy = version === 0
  let shop = reserve(smithing)
  if (version !== 2) delete shop.pending[0].challenges.grind.wideWheel
  if (version === 1) for (const key of stages)
    shop.pending[0].challenges[key].timing = {version, fraction:proficiency(smithing-12)}
  if (legacy) for (const key of stages) delete shop.pending[0].challenges[key].timing
  for (const stage of stages) {
    shop = migrate(JSON.parse(JSON.stringify(shop)))
    init(shop)
    assert.equal(shop.pending[0].stage, stage)
    if (stage === 'hammer') assert(resolveStage({shop}, 1, stage, hammer, {strikes:swings(600 + offset)}, save))
    if (stage === 'quench') assert(resolveStage({shop}, 1, stage, quench, progress(3760 + offset), save))
    if (stage === 'grind') {
      const sweep = sweepMs(shop.pending[0].challenges.grind)
      assert.equal(sweep, legacy ? smithing < 37 ? 3600 : smithing < 62 ? 3400 : 3200 : 3200)
      assert(resolveGrind({shop}, 1, {passes:passes(sweep, offset)}, save))
    }
  }
  assert.deepEqual([shop.stock[1], shop.stock[4], shop.stamina, calendarMinute(shop)], [7,4,40,690])
  assert.equal(shop.xp - smithingXP(smithing), smithing === 62 ? 0 : 21)
  assert.equal(shop.items.length, 1)
  const item = shop.items[0]
  if (version === 2 && offset && smithing <= 62) {
    assert.equal(item.quality, smithing < 37 ? 'Rough' : 'Common')
    assert.equal(item.value, smithing < 37 ? 47 : 72)
  } else assert.equal(item.quality, smithing < 37 ? 'Common' : smithing < 62 ? 'Fine' : 'Masterwork')
  return stages.map(stage => item.results[stage].score)
}
for (const over of levels) {
  const smithing = 12 + over
  for (const version of [0, 1, 2] as const) {
    assert.deepEqual(run(smithing, 0, version), [100,100,100])
    for (const offset of [-120,120]) {
      const oldGold = over < 25 || (over < 50 && offset < 0)
      const scores = version === 0 ? [100,oldGold ? 100 : 92,100] :
        version === 1 ? (over < 25 ? [70,92,88] : [100,92,100]) :
        [70, over < 25 || (over === 25 && offset > 0) ? 85 : 92, over >= 40 ? 100 : 88]
      assert.deepEqual(run(smithing, offset, version), scores)
    }
  }
}
for (const [i,over] of levels.entries()) {
  close(reserve(100+over).pending[0].challenges.hammer.timing!.fraction, fractions[i])
}
console.log('Tier I controls, early and late traces, old saves, grades, XP, costs and reload passed')

// Set work aside, gain XP elsewhere and return. A novice miss stays a miss.
const held = reserve(12)
setBench(held, 'another-order')
held.xp = smithingXP(62)
const shop = migrate(JSON.parse(JSON.stringify(held)))
setBench(shop, undefined, 1)
const piece = shop.pending[0], c = piece.challenges
const strikes = swings(600)
strikes[0].elapsed = 720
assert.equal(hammer(piece, c.hammer, {strikes}).score, 95)
strikes.push({zone:0, elapsed:600})
assert(resolveStage({shop}, 1, 'hammer', hammer, {strikes, replace:0}, save))
assert.equal(piece.results.hammer!.score, 100)
assert(resolveStage({shop}, 1, 'quench', quench, progress(center + 50), save))
assert.equal(piece.results.quench!.score, 92)
const steady = passes(3200)
for (const sign of [-1,1]) {
  const trace = {passes: [steady[0], steady[1], passes(3200, sign * 100)[2]]}
  const result = grind(piece, c.grind, trace)
  assert.equal(Math.sign(result.stockLeft![2]), -sign)
  assert.deepEqual(reworkOffer(shop, trace.passes), {section:2, stamina:12, minutes:45, eligible:true})
  if (sign === 1) assert(resolveGrind({shop}, 1, {...trace, rework:steady[2]}, save))
}
assert.deepEqual([shop.stamina, calendarMinute(shop), shop.items[0].quality], [28,735,'Common'])
assert.equal(shop.items[0].results.grind.score, 100)

// Lose Osric's knife, pay for a second attempt and sell a serviceable late attempt.
const state: any = {shop:fresh(), signature:mark, count:0, silver:0, archive:[], finish:0, skill:0}
const s = state.shop
Object.assign(s, {practice:1, xp:smithingXP(10), items:[]})
init(s)
s.stock[1] = 2
s.stock[4] = 4
assert(takeLetter(state))
const persist = () => recordCommissionWork(state)
for (const id of [1,2]) {
  assert(beginWork(s, state.active.type, [1,1,1,1], mark, 1, persist, state.active))
  assert(resolveStage(state, id, 'hammer', hammer, {strikes:swings(720)}, persist))
  assert(resolveStage(state, id, 'quench', quench, id === 1 ? 100 : progress(3880), persist))
  if (id === 1) {
    persist()
    assert(!state.active.replacement)
    assert.deepEqual([s.xp, s.stamina, s.stock[1], s.stock[4], calendarMinute(s)], [smithingXP(10),92,1,2,600])
  }
}
assert(resolveGrind(state, 2, {passes:passes(3200, 120)}, persist))
assert.equal(s.items[0].quality, 'Common')
assert.equal(deliver(state, false, s.items[0]).archive[0].patronId, 'osric')
assert.deepEqual([s.stock[1], s.stock[4], s.xp], [0,0,smithingXP(10)+21])
console.log('Saved windows across job switches, correction, rework, paid retry and late knife sale passed')
