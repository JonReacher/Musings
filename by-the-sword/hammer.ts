import { need } from './craft'
import { forgiveness, type Challenge, type Scorer } from './workpiece'

export const zones = ['Base', 'Middle', 'Tip']
export type Strike = { zone: number; elapsed: number }
export type Trace = { strikes: Strike[]; replace?: number }
export const recoveryMs = 200

export function pattern({ difficulty, timing }: Readonly<Challenge>, type: number) {
  // Measure added complexity
  // relative to each family's first design.
  const extra = difficulty - need(type, 1)
  const tier = extra >= 45 ? 2 : extra >= 15 ? 1 : 0
  const targets = [[2, 2, 2], [2, 3, 1], [3, 2, 3]][tier]
  const mastered = [.15, .11, .08][tier]
  return {
    targets, count: targets.reduce((a, b) => a + b),
    sweep: [1200, 1050, 900][tier],
    tolerance: mastered * (timing?.fraction ?? 1),
    near: 2 * mastered * forgiveness(timing),
  }
}

// One sweep goes from 0 to 1. Return across the same band if the player waits.
export function cue(elapsed: number, sweep: number) {
  return 1 - Math.abs(1 - (elapsed / sweep) % 2)
}

export function inspect(plan: ReturnType<typeof pattern>, trace: Trace) {
  const hits = trace.strikes.slice(0, plan.count)
  if (trace.replace !== undefined) {
    if (!Number.isInteger(trace.replace) || !hits[trace.replace] || hits.length !== plan.count)
      throw Error('Invalid correction')
    if (trace.strikes.length > plan.count) hits[trace.replace] = trace.strikes[plan.count]
    else hits.splice(trace.replace, 1)
  }
  const counts = zones.map(() => 0)
  const timing = hits.map(({zone, elapsed}) => {
    if (!Number.isInteger(zone) || !zones[zone] || !Number.isFinite(elapsed) || elapsed < recoveryMs)
      throw Error('Invalid strike')
    counts[zone]++
    const error = Math.abs(cue(elapsed, plan.sweep) - .5)
    return error <= plan.tolerance + 1e-9 ? 1 : error <= plan.near ? .5 : 0
  })
  return { counts, timing }
}

export const hammer: Scorer<Trace> = (piece, settings, trace) => {
  const plan = pattern(settings, piece.type)
  const { counts, timing } = inspect(plan, trace)
  if (timing.length !== plan.count || trace.strikes.length !== plan.count + Number(trace.replace !== undefined))
    throw Error('Incomplete or excess hammer input')

  // Give credit only to strikes that fit. Even perfect rhythm cannot
  // compensate for an untouched zone.
  const reasons: string[] = []
  let fit = 0
  counts.forEach((n, i) => {
    const target = plan.targets[i]
    if (n !== target) reasons.push(zones[i].toLowerCase() + (n < target ? '-underworked' : '-overworked'))
    fit += Math.min(n, target)
  })
  const rhythm = timing.reduce<number>((sum, n) => sum + n, 0) / plan.count
  if (rhythm < 1) reasons.push('off-beat')
  const score = Math.round(100 * (fit / plan.count) ** 2 * (.4 + .6 * rhythm))
  return {
    score, reasons: reasons.length ? reasons : ['even'],
    disposition: score < 10 ? 'scrap' : 'continue',
    gradeCap: score >= 90 ? 3 : score >= 75 ? 2 : score >= 50 ? 1 : 0,
    valueFactor: .5 + score / 200,
  }
}
