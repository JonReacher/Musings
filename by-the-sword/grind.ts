import { spareStamina } from './opening'
import { recordSketch } from './sketchwork'
import { advanceWork, forecast } from './shift'
import { spend, type Shop } from './smithy'
import { appraise, forgiveness, resolveStage, type Challenge, type Scorer } from './workpiece'

export const sections = ['Base', 'Center', 'Tip']
export const step = 5
export const improvementLimit = 12
export type Pass = {
  angle: number
  turns: { at: number; delta: number }[]
  lift: number
}
export type Trace = { passes: Pass[]; rework?: Pass }

export function sweepMs(settings: Readonly<Challenge>) {
  if (settings.timing) return 3200
  return 3600 - 200 * Math.max(0, settings.ceiling - 1)
}
export function wheelBands({timing,wideWheel}: Readonly<Challenge>) {
  const angle = wideWheel ? 10 : 5
  const lift = angle * (timing?.fraction ?? 1)
  return { angle, lift, bronzeAngle:angle + 5, bronzeLift:lift + 6 }
}
export const timing = (ms: number, sweep: number) => Math.min(100, ms * 100 / sweep)
export const drift = (section: number) => section === 1 ? -1 : 1
export const alignment = (angle: number, section: number, position: number) =>
  angle + drift(section) * position * .24
// Include both endpoints despite floating-point timestamp conversions.
export const onTarget = (value: number, half: number) => Math.abs(value - 50) <= half + 1e-9

// Integrate the squared error over each linear stretch between inputs. A
// last-moment adjustment cannot erase time spent out of alignment.
export function inspectPass(pass: Pass, section: number, settings: Readonly<Challenge>) {
  const sweep = sweepMs(settings)
  const {angle:angleHalf,lift:liftHalf,bronzeAngle,bronzeLift} = wheelBands(settings)
  const position = timing(pass.lift, sweep)
  let angle = pass.angle, previous = 0, area = 0, low = 100, high = 0
  if (!Number.isFinite(pass.lift) || pass.lift < 0 ||
      !Number.isInteger(angle / step) || angle < 0 || angle > 100)
    throw Error('Invalid contact')
  function measure(at: number) {
    if (!Number.isFinite(at) || at < previous || at > pass.lift)
      throw Error('Invalid contact time')
    const a = alignment(angle, section, timing(previous, sweep)) - 50
    const b = alignment(angle, section, timing(at, sweep)) - 50
    if (at > previous || pass.lift === 0) {
      low = Math.min(low, a, b)
      high = Math.max(high, a, b)
      area += (at - previous) * (a * a + a * b + b * b) / 3
    }
    previous = at
  }
  for (const turn of pass.turns) {
    if (turn.at >= sweep) throw Error('Turn after sweep')
    measure(turn.at)
    angle += turn.delta
    if (Math.abs(turn.delta) !== step || angle < 0 || angle > 100)
      throw Error('Invalid turn')
  }
  if (previous < sweep && pass.lift > sweep) measure(sweep)
  measure(pass.lift)

  const faults: string[] = []
  if (low < -angleHalf - 1e-9) faults.push('angle-low')
  if (high > angleHalf + 1e-9) faults.push('angle-high')
  if (!onTarget(position, liftHalf)) faults.push(position < 50 ? 'early' : 'late')
  // The whole bevel trace counts, even when the spine recovers before lift.
  const acceptable = low >= -bronzeAngle - 1e-9 && high <= bronzeAngle + 1e-9 &&
    onTarget(position, bronzeLift)
  const error = Math.sqrt(area / (pass.lift || 1))
  const fit = Math.max(0, 1 - Math.max(0, error - 4) / 30)
  const miss = Math.abs(position - 50) / forgiveness(settings.timing)
  const release = Math.max(0, 1 - Math.max(0, miss - angleHalf) / 40)
  const points = (55 * fit + 45 * release) * Math.min(1, position / 20)
  const name = sections[section].toLowerCase()
  return {
    acceptable,
    score: faults.length ? Math.min(99, Math.round(points)) : 100,
    reasons: (faults.length ? faults : ['steady']).map(f => name + '-' + f),
  }
}

function assess(passes: Pass[], settings: Readonly<Challenge>) {
  const parts = passes.map((pass, i) => inspectPass(pass, i, settings))
  const scores = parts.map(p => p.score)
  const spread = Math.max(...scores) - Math.min(...scores)
  const reasons = parts.flatMap(p => p.reasons)
  if (spread >= 20) reasons.push('uneven')
  const mean = scores.reduce((a, b) => a + b) / sections.length
  // Reserve 90+ for three steady, well-timed passes. Scale misses instead of
  // flattening distinct errors against the same upper limit.
  const score = mean === 100 ? 100 : Math.round(.89 * (mean - spread * .15))
  // Keep the sign of each pass for the balance calculation. An early
  // release leaves metal, a late one removes it. Use the final passes only.
  const stockLeft = parts.map(({score, reasons}) => {
    if (score === 100) return 0
    const left = reasons.some(r => r.endsWith('-early')) ||
      (!reasons.some(r => r.endsWith('-late')) && reasons.some(r => r.endsWith('-low')))
    return (left ? 1 : -1) * (100 - score) / 100
  })
  return { score, reasons, stockLeft, weakest: scores.indexOf(Math.min(...scores)) }
}

export const grind: Scorer<Trace> = (_, settings, trace) => {
  if (trace.passes.length !== sections.length) throw Error('Expected three passes')
  const first = assess(trace.passes, settings)
  let { score, reasons, stockLeft } = first
  if (trace.rework) {
    if (first.score >= 90) throw Error('Edge already excellent')
    const passes = [...trace.passes]
    passes[first.weakest] = trace.rework
    const next = assess(passes, settings)
    stockLeft = next.stockLeft
    score = Math.min(next.score, first.score + improvementLimit)
    const section = sections[first.weakest].toLowerCase()
    reasons = [...next.reasons, 'reworked-' + section,
      ...first.reasons.filter(r => r.startsWith(section + '-')).map(r => 'first-' + r)]
    if (score < next.score) reasons.push('limited')
  }
  return {
    score, reasons, stockLeft, disposition: 'continue',
    gradeCap: score >= 90 ? 3 : score >= 75 ? 2 : score >= 50 ? 1 : 0,
    valueFactor: .5 + score / 200,
  }
}

export function reworkOffer(shop: Shop, passes: Pass[]) {
  const group = shop.pending
  const first = assess(passes, group[0].challenges.grind)
  const stamina = group.reduce((n, p) => n + p.challenges.grind.stamina, 0)
  const minutes = group.reduce((n, p) => n + p.challenges.grind.minutes, 0)
  const extra = Math.ceil(stamina / 2)
  return {
    section: first.weakest, stamina: extra, minutes: Math.ceil(minutes / 2),
    eligible: first.score < 90 && shop.stamina >= stamina + extra,
  }
}

export function resolveGrind(state, id: number, trace: Trace, save: () => void) {
  const shop: Shop = state.shop
  if (shop.pending[0]?.id !== id || shop.pending[0].stage !== 'grind') return false
  const group = shop.pending
  const extra = trace.rework && reworkOffer(shop, trace.passes)
  if (extra && !extra.eligible) return false
  // Book the optional pass only on success, inside the single stage save.
  return resolveStage(state, id, 'grind', grind, trace, () => {
    if (extra) {
      spend(shop, extra.stamina, 0, true)
      advanceWork(state, extra.minutes)
    }
    for (const p of group) {
      const item = shop.items.find(i => i.id === p.id)
      if (!item) continue
      item.origin.day = shop.day
      if (!extra && item.results.grind.score < 90) {
        item.edgePasses = structuredClone({
          passes: trace.passes, settings: p.challenges.grind, ceiling: p.challenges.hammer.ceiling,
        })
      }
    }
    save()
  })
}

// Both the original review and a return from Stock use the same saved
// challenge, three passes and cap. Missing traces never grant another retry.
export function stockPass(shop: Shop, item) {
  const record = item?.edgePasses
  if (!record || shop.grounds?.display?.includes(item.id) || !shop.items.includes(item) || !item.results?.grind ||
      item.results.grind.score >= 90 || record.passes?.length !== 3 ||
      !record.settings || !Number.isInteger(record.ceiling)) return
  const { settings, passes, ceiling } = record
  const section = assess(passes,settings).weakest
  const minutes = Math.ceil(settings.minutes / 2)
  const stamina = Math.ceil(settings.stamina / 2)
  const limit = Math.min(ceiling,item.results.hammer.gradeCap ?? 3,item.results.quench.gradeCap ?? 3)
  const best = Math.min(100,item.results.grind.score + improvementLimit)
  const text = 'Rework #'+item.id+' · '+sections[section]+' · '+forecast(shop,minutes)+' · '+stamina+' stamina'
  const warning = limit < 2 ? 'Earlier work or skill caps this below Fine.' :
    best < 75 ? 'Even a perfect pass cannot reach Fine.' : 'A worse pass lowers the score.'
  return { settings, passes, section, minutes, stamina, ceiling, text, warning,
    eligible: spareStamina(shop) >= stamina }
}

export function reworkStock(state, item, pass: Pass) {
  const shop: Shop = state.shop
  const offer = stockPass(shop,item)
  if (!offer?.eligible) return false
  const { settings, passes, section, ceiling, stamina, minutes } = offer
  const before = item.results.grind.score
  const previous = item.quality
  const result = grind(item,settings,{ passes, rework:pass })
  const results = { ...item.results, grind:result }
  const revised = appraise({ ...item, results },ceiling)
  spend(shop,stamina,0,true)
  advanceWork(state,minutes)
  Object.assign(item,revised,{ results })
  delete item.edgePasses
  if (item.sketch) recordSketch(state,item,item.sketch,previous)
  ;(item.history ??= []).push({
    kind:'regrind', day:shop.day, section:sections[section], before, after:result.score,
  })
  return true
}
