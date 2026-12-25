import { takeLetter } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { deliver, evaluatePatron, recordCommissionWork } from './career'
import { fresh, grade } from './smithy'
import { init } from './shift'
import { beginWork, resolveStage } from './workpiece'
import { hammer } from './hammer'
import { quench } from './heat'
import { resolveGrind, sweepMs } from './grind'
import { fitPlan, hasMeasurements, measure, preset, ranges, requestFor } from './forge-specs'
import { swordBout } from './sword-bout'
import { forgeResult, jobs, simulate } from './encounters/commissions'

const mace = preset(4, 2)
assert.deepEqual(mace.values, [67, 1.36, 33, .223])
const quick = forgeResult(jobs[0], mace.values, [.14, -.19, .11, -.21, .105])
assert.deepEqual(quick.p, [67, 1.37, 34, .228])
assert.equal(simulate(0, mace.values, quick).reward, 7)

// Use the real scorers, stock reservation, delivery and archive. Only the
// input times and the starting inventory are synthetic.
function forge(index: number, draft = preset(0, requestFor(index)!.intent),
  options: {poor?: boolean, parts?: number[], heat?: number, smith?: number} = {}) {
  const shop = fresh()
  const state: any = {shop, signature:{m:16, initials:''}, silver:0, count:index, skill:1, archive:[], finish:0}
  Object.assign(shop, {practice: 1, xp: smithingXP(options.smith ?? 12), items: []})
  shop.stock[1] = 1; shop.stock[4] = 4
  init(shop)
  const save = () => recordCommissionWork(state)
  assert(takeLetter(state))
  const job = state.active, request = structuredClone(job.request)
  const parts = options.parts ?? [...job.request.parts]
  assert(parts.every((part, i) => shop.parts[0][i].includes(grade(part))))
  draft = structuredClone(draft)
  const original = structuredClone(draft)
  assert(beginWork(shop, 0, parts, state.signature, 1, save, job, draft))
  draft.values[0]++
  parts[0] = 6
  assert.deepEqual(shop.pending[0].plan, original)
  assert.deepEqual(job.request, request)
  assert.equal(shop.stock[1] + shop.stock[4], 0)
  const elapsed = options.poor ? 300 : 600
  const strikes = (options.poor ? [0,0,0,1,1,2] : [0,0,1,1,2,2]).map(zone => ({zone, elapsed}))
  assert(resolveStage(state, 1, 'hammer', hammer, {strikes}, save))
  shop.pending = JSON.parse(JSON.stringify(shop.pending))
  assert.deepEqual(shop.pending[0].plan, original)
  assert(resolveStage(state, 1, 'quench', quench, options.heat ?? (options.poor ? 32 : 60), save))
  const sweep = sweepMs(shop.pending[0].challenges.grind)
  const passes = [1,-1,1].map(dir => ({
    angle: 50 - 5 * dir, turns: [{at:sweep / 4, delta: -5 * dir}], lift:sweep / 2,
  }))
  if (options.poor) for (const pass of passes) {
    pass.turns = []
    pass.lift = sweep * .1
  }
  assert(resolveGrind(state, 1, {passes}, save))
  const item = shop.items[0]
  assert(hasMeasurements(item))
  assert.deepEqual(item.finished, measure(0, item.parts, item.material, original, item.results))
  assert.equal(shop.stamina, 40)
  assert.equal(shop.shift.minute, 690)
  const bout = swordBout(index === 1, item.finished)
  const evaluation = evaluatePatron(job, {...item, f:state.finish})
  if (evaluation.accepted) {
    Object.assign(state, deliver(state, false, item))
    assert.equal(state.silver, job.deposit + evaluation.paid)
    assert.throws(() => deliver(state, false, item))
    assert.equal(shop.items.length, 0)
    assert.equal(state.archive[0].referral, evaluation.referral)
    assert.deepEqual(state.archive[0].request, request)
    assert.deepEqual(state.archive[0].finished, item.finished)
    assert.deepEqual(swordBout(index === 1, JSON.parse(JSON.stringify(state.archive[0])).finished), bout)
  }
  return { item, evaluation, ...bout }
}

const good = forge(1)
const poor = forge(1, preset(0, 0), {poor:true})
const wrong = forge(1, preset(0, 2))
const outmatched = forge(1, {intent:0, values:[79,1.10,11,.100]}, {smith:62})
const patrol = forge(2)
const short = forge(2, preset(0, 0))
for (const [name, example] of Object.entries({good, poor, wrong, outmatched, patrol, short})) {
  const {item, film, evaluation} = example
  assert.deepEqual(film.men[0].p, item.finished.values)
  assert.equal(film.men[0].arm, item.finished.values[0]/100 + .074)
  console.log(name, item.finished.values, 'temper', item.finished.temper, film.recovery + ' ms', film.win ? 'win' : 'loss', evaluation.referral ? 'referral' : 'no referral')
}
for (const type of [0, 4]) {
  const {values} = preset(type, 0)
  const derive = (p) => fitPlan(type, [1,1,1,1], {intent:0, values:p}).values[3]
  assert.equal(derive([...values.slice(0,3), 1]), values[3])
  assert.equal(derive(values.slice(0,3)), values[3])
  for (const [i, delta] of [1, .05, 1].entries()) {
    const change = [...values]
    change[i] += delta
    assert(derive(change) > values[3])
  }
}
assert.deepEqual(good.item.plan, poor.item.plan)
assert.deepEqual(good.item.finished.values, good.item.plan.values)
assert.equal(good.film.tech, 'counter')
assert.match(good.fighter, /I caught Beran/)
assert.match(wrong.fighter, /quicker return/)
assert.match(outmatched.fighter, /feint/)
assert.equal(patrol.fighter, undefined)
assert(good.film.win && good.evaluation.referral)
assert(poor.item.finished.values[0] < good.item.finished.values[0])
assert(poor.item.finished.values[1] > good.item.finished.values[1])
assert(!poor.film.win && !poor.evaluation.referral)
assert.deepEqual(wrong.item.finished.values, wrong.item.plan.values)
assert(!wrong.film.win && !wrong.evaluation.referral && wrong.evaluation.accepted)
assert.equal(wrong.evaluation.standing, good.evaluation.standing)
assert.equal(wrong.evaluation.paid, good.evaluation.paid)
assert.equal(outmatched.item.quality, 'Masterwork')
assert(!outmatched.film.win && outmatched.evaluation.referral)
assert.match(outmatched.evaluation.verdict, /recommend you to Quartermaster Iven/)
assert(swordBout(true, outmatched.item.finished, 0).film.win)
assert(!swordBout(true, good.item.finished, -20).film.win)
assert(patrol.film.win && patrol.evaluation.referral)
assert.equal(patrol.film.tech, 'reach')
assert.doesNotMatch(patrol.evaluation.verdict, /tell the watch|fine work/)
assert.match(patrol.evaluation.praise, /tell the watch.*Guildmaster Roan and Nell the factor/)
assert.doesNotMatch(short.evaluation.verdict, /fine work/)
assert(!short.film.win && !short.evaluation.referral)
const substitute = forge(1, preset(0, 0), {parts:[1,6,1,1]})
assert(substitute.film.win && !substitute.evaluation.referral)
const soft = forge(1, preset(0, 0), {heat:32})
assert.deepEqual(soft.film, good.film)
assert.notEqual(soft.observations[4], good.observations[4])
assert(!hasMeasurements({...good.item, finished: undefined}))
assert(!hasMeasurements({...good.item, finished:{values:[77,1.1,8,NaN], temper:90}}))
for (const type of [0,4]) for (let i = 0; i < 4; i++) {
  const parts = [1,1,1,1]
  assert.deepEqual(fitPlan(type, parts, preset(type, i)), preset(type, i))
  for (const length of [1,100]) for (const mass of [0,2]) for (const balance of [0,40]) for (const inertia of [0,1]) {
    const plan = fitPlan(type, parts, {intent:i, values:[length,mass,balance,inertia]})
    assert.deepEqual(fitPlan(type, parts, plan), plan)
    const bounds = ranges(type, parts, plan.values)
    plan.values.forEach((v,j) => assert(v >= bounds[j][0] && v <= bounds[j][1]))
  }
}
console.log('Aldred calibration, stage precision, customer fit, skill gap and measured replays passed')

// Isolate distribution, material and draw from stage grade and referral.
const control = good.item
function pass(stockLeft: number[], material = 4) {
  return measure(0, control.parts, material, control.plan, {
    ...control.results, grind: {...control.results.grind, stockLeft},
  }).values
}
const base = pass([1,0,0]), tip = pass([0,0,1]), lateTip = pass([0,0,-1])
assert.equal(base[1], tip[1])
assert(tip[2] > base[2] && tip[3] > base[3])
assert(tip[1] > pass([0,0,1], 8)[1])
assert(lateTip[1] < control.finished.values[1] && lateTip[3] < control.finished.values[3])
assert.equal(fitPlan(0, [2,1,1,1], preset(0, 2)).values[1], 1.31)
assert.equal(fitPlan(0, [6,1,1,1], {intent:1, values:[94,1.25,11,.14]}).values[0], 91)
assert.deepEqual(measure(4, [1,1,1], 4, mace, good.item.results).values, mace.values)
console.log('Part limits, tip versus base, metal allowance and perfect mace passed')
