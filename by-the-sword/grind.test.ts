import { sampleLetter, takeLetter } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { grind, improvementLimit, inspectPass, resolveGrind, reworkOffer, sweepMs, type Pass, type Trace } from './grind'
import { edgeAppraisal, edgeReply } from './grind-ui'
import { beginWork, resolveStage } from './workpiece'
import { init } from './shift'
import { fresh } from './smithy'
import { calendarMinute } from './transactions'
import { deliver } from './career'
import { quench } from './heat'
import { hammer } from './hammer'

const signature = { m: 16, initials: '' }
function prepare(count = 1, weak = false) {
  const shop = fresh()
  Object.assign(shop, { xp: smithingXP(220), end: 8, practice: 1, items: [] })
  shop.stock.fill(8)
  init(shop)
  const state = { shop, silver: 0, signature, count: 1, archive: [], skill: 0, royal: false, finish: 2 }
  takeLetter(state)
  const save = () => {}
  assert(beginWork(shop, count > 1 ? 3 : 0, [1,1,1,1], signature, count, save, count > 1 ? undefined : sampleLetter(state)))
  const strikes = (weak ? [0,0,0,1,1,2] : [0,0,1,1,2,2]).map(zone => ({ zone, elapsed: 600 }))
  assert(resolveStage(state, 1, 'hammer', hammer, { strikes }, save))
  assert(resolveStage(state, 1, 'quench', quench, 60, save))
  return state
}
const state = prepare(), piece = state.shop.pending[0], settings = piece.challenges.grind
const sweep = sweepMs(settings)
const steady = (dir: number, lift = sweep / 2): Pass => ({
  angle: 50 - dir * 5, turns: [{ at: sweep / 4, delta: -dir * 5 }], lift,
})
const good = steady(1), center = steady(-1)
const rushed: Pass = { angle: 45, turns: [], lift: sweep * .1 }
const low: Pass = { angle: 0, turns: [], lift: sweep / 2 }
const score = (trace: Trace) => grind(piece, settings, trace)
const ideal: Trace = { passes: [good, center, good] }
const tip = (pass: Pass): Trace => ({ passes: [good, center, pass] })
const early = score(tip(rushed)), tilted = score(tip(low))
assert.notEqual(early.score, tilted.score)
assert.match(edgeAppraisal(early), /Tip ended early/)
assert.match(edgeAppraisal(tilted), /Tip angle low/)
assert.match(edgeReply(early), /rushed at the tip/)
assert.match(edgeReply(tilted), /angle wanders at the tip/)
assert.equal(edgeAppraisal(), '')
assert.equal(edgeReply({ ...early, reasons: ['automatic'] }), '')
assert.deepEqual(early.reasons, ['base-steady', 'center-steady', 'tip-early', 'uneven'])
assert.deepEqual(tilted.reasons, ['base-steady', 'center-steady', 'tip-angle-low', 'uneven'])
assert(early.score >= 50 && tilted.score >= 50)
assert.equal(score(ideal).score, 100)
assert.deepEqual(score(ideal), score(structuredClone(ideal)))
for (const ms of [.4 * sweep, .6 * sweep]) assert.equal(score(tip(steady(1, ms))).score, 100)
const tooSoon = score(tip(steady(1, .4 * sweep - 1)))
const tooLate = score(tip(steady(1, .6 * sweep + 1)))
assert(tooSoon.reasons.includes('tip-early'))
assert(tooLate.reasons.includes('tip-late'))
// At lift the angle is back in range, but it crossed the bracket earlier.
const wandering = score(tip({ ...good, angle:50, turns: [{ at: sweep * .47, delta: -5 }] }))
assert(wandering.reasons.includes('tip-angle-high'))
for (const miss of [tooSoon, tooLate, wandering, early, tilted]) {
  assert(miss.score < 90 && miss.gradeCap! < 3 && miss.valueFactor! < 1)
}
const beginner = score({ passes: [good,center,good].map(p => ({ ...p, turns: [] })) })
assert.equal(beginner.score, 100) // Hold 18°, 22°, 18° without steering.
const bronze = inspectPass({angle:50,turns:[],lift:sweep/2},0,settings)
assert(bronze.acceptable && bronze.score < 100)
for (const side of [-1,1]) {
  const pass = (ms:number) => inspectPass(steady(1,sweep/2+side*ms),0,settings)
  assert(pass(512).acceptable && pass(512).score < 100)
  assert(!pass(513).acceptable)
}
assert(!inspectPass({angle:55,turns:[{at:.47*sweep,delta:-5}],lift:sweep/2},0,settings).acceptable)
assert.equal(inspectPass({ ...good, turns:[] },0,{...settings,wideWheel:undefined}).score,99)
assert.equal(inspectPass({ ...low, lift: 0 }, 0, settings).score, 0)
assert.throws(() => score({ passes: [good, good] }))
assert.throws(() => score({ passes: [...ideal.passes, good] }))
assert.throws(() => score(tip({ ...good, lift: NaN })))
assert.throws(() => score(tip({ ...good, turns: [{ at: sweep, delta: 5 }] })))
assert.throws(() => score({ ...ideal, rework: good }))

const repair = { ...tip(rushed), rework: good }
const capped = score(repair)
assert.equal(capped.score, early.score + improvementLimit)
assert(capped.reasons.includes('limited') && capped.reasons.includes('first-tip-early'))
assert(capped.reasons.includes('tip-steady') && capped.score < 90)
assert.deepEqual(capped.stockLeft, [0,0,0])
assert(early.stockLeft![2] > 0)
assert(score(tip(steady(1, .8 * sweep))).stockLeft![2] < 0)
assert.equal(score({ ...tip(low), rework: rushed }).score, early.score)
assert(early.score < tilted.score)
const offer = reworkOffer(state.shop, repair.passes)
assert.deepEqual(offer, { section: 2, stamina: 12, minutes: 45, eligible: true })
const tired = prepare()
tired.shop.stamina = settings.stamina
const before = structuredClone(tired)
assert(!resolveGrind(tired, 1, repair, () => assert.fail()))
assert.deepEqual(tired, before)
assert(resolveGrind(tired, 1, tip(rushed), () => {}))
assert.equal(tired.shop.stamina, 0)

let saves = 0
const stock = [...state.shop.stock]
const save = () => {
  saves++
  assert.equal(calendarMinute(state.shop), 735)
  assert.equal(state.shop.stamina, 28)
  assert.equal(state.shop.pending.length, 0)
  assert.deepEqual(state.shop.items[0].results.grind, capped)
}
assert(!resolveGrind(state, 2, repair, save))
assert(resolveGrind(state, 1, repair, save))
assert(!resolveGrind(state, 1, repair, save))
assert.equal(saves, 1)
assert.deepEqual(state.shop.stock, stock)
const next = deliver(state, false, state.shop.items[0])
assert.deepEqual(next.archive[0].results.grind, capped)
assert.equal(next.archive[0].patronId, 'mara')
const weak = prepare(1, true)
assert(resolveGrind(weak, 1, ideal, () => {}))
assert.equal(weak.shop.items[0].quality, 'Common')
const batch = prepare(2)
assert(resolveGrind(batch, 1, repair, () => {}))
assert.equal(batch.shop.stamina, 28)
assert.equal(calendarMinute(batch.shop), 1050)
assert.deepEqual(batch.shop.items.map(item => item.results.grind), [capped, capped])
console.log('Grind angle, timing, steadiness, rework, costs, caps and delivery passed')
