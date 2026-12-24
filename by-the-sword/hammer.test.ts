import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { hammer, inspect, pattern, cue, type Trace } from './hammer'
import { fresh } from './smithy'
import { beginWork, resolveStage, timed } from './workpiece'
import { init } from './shift'
import { quench } from './heat'
import { calendarMinute } from './transactions'

const shop = fresh()
Object.assign(shop, { xp: smithingXP(220), end: 8, practice: 1, items: [] })
shop.stock.fill(8)
init(shop)
const save = () => {}
assert(beginWork(shop, 0, [1,1,1,1], { m:16, initials:'' }, 1, save))
const piece = shop.pending[0]
const settings = piece.challenges.hammer
const plan = pattern(settings, piece.type)
const trace = (zones: number[], elapsed = 600): Trace => ({
  strikes: zones.map(zone => ({ zone, elapsed })),
})
const score = (t: Trace) => hammer(piece, settings, t)
const even = [0,0,1,1,2,2]
const mistake = trace([0,0,0,1,1,2])
const corrected = { strikes: [...mistake.strikes, {zone:2,elapsed:600}], replace: 2 }
assert.deepEqual(inspect(plan, mistake).counts, [3,2,1])
assert.deepEqual(score(mistake).reasons, ['base-overworked','tip-underworked'])
assert.equal(score(mistake).disposition, 'continue')
assert.deepEqual(score(corrected), score(trace(even)))
assert.equal(score(corrected).score, 100)
assert.equal(score(trace(even, 420)).score, 100)
assert.equal(score(trace(even, 419)).score, 70)
assert.equal(score(trace(even, 200)).gradeCap, 0)
assert.equal(score(trace(even, 1800)).score, 100)
assert.equal(cue(1200,1200), 1)
assert.equal(score(trace(even.map(() => 0), 200)).disposition, 'scrap')
assert.throws(() => score(trace(even, 10)))
assert.throws(() => score(trace([0])))
assert.throws(() => score({...corrected, strikes: [...corrected.strikes,...mistake.strikes]}))
const hard = pattern({...settings, difficulty:160}, 0)
assert(hard.tolerance < plan.tolerance && hard.count > plan.count)

function finish(input: Trace) {
  const state = { shop: structuredClone(shop), silver: 0 }
  const start = calendarMinute(state.shop)
  assert(resolveStage(state, piece.id, 'hammer', hammer, input, save))
  assert(!resolveStage(state, piece.id, 'hammer', hammer, input, save))
  assert.equal(calendarMinute(state.shop) - start, settings.minutes)
  assert(resolveStage(state, piece.id, 'quench', quench, 60, save))
  assert(resolveStage(state, piece.id, 'grind', timed, undefined, save))
  return state.shop.items[0]
}
const weak = finish(mistake), strong = finish(corrected)
assert.deepEqual(weak.results.hammer, score(mistake))
assert.equal(weak.quality, 'Common')
assert.equal(strong.quality, 'Masterwork')
assert(strong.value > weak.value)
console.log('Hammer trace, correction, timing, cost and finished quality passed')
