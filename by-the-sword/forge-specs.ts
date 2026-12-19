import { clean, handling, inertia, limits, presets, roundN } from './encounters/commissions'
import type { Stage, StageResult } from './workpiece'

// Length and balance in cm, mass in kg, inertia about the hand in kg·m².
export type Plan = { intent: number; values: number[] }
export type Request = Plan & { parts: number[] }
export type Finished = { values: number[]; temper: number }
export const measuredFamily = (type: number) => type === 0 || type === 4
export const preset = (type: number, intent: number): Plan =>
  ({ intent, values: [...presets[Number(type === 4)][intent]] })

export function requestFor(index: number): Request | undefined {
  if (index === 1) return { ...preset(0, 0), parts: [1, 1, 1, 1] }
  if (index === 2) return { ...preset(0, 1), parts: [1, 6, 6, 6] }
}

const clamp = (v: number, [lo, hi]: number[]) => Math.max(lo, Math.min(v, hi))
// Use the demo's envelopes. A curved blade gives up some straight reach.
// Large heads and broad blades need more stock. Heavy pommels limit forward balance.
export function ranges(type: number, parts: number[], values: number[]) {
  const mace = type === 4
  const r = limits(mace, values)
  const [head, , , pommel] = parts
  if (mace) {
    if (head > 5) r[1][0] = 1.02
  } else {
    if (head >= 6) r[0][1] -= 3
    if ([3, 4, 8, 9].includes(head)) r[1][0] = 1.12
    if (head === 2) r[1][1] = 1.31
    if (pommel >= 6) r[2][1] -= 2
  }
  // Parallel-axis lower bound. A mace reports balance from the hand already.
  const radius = values[2] / 100 + (mace ? 0 : .074)
  r[3][0] = Math.max(r[3][0], Math.ceil(1000 * values[1] * radius ** 2) / 1000)
  return r
}

export function fitPlan(type: number, parts: number[], plan: Plan): Plan {
  const values = clean(type === 4, plan.values)
  const bounds = ranges(type, parts, values)
  for (let i = 0; i < 3; i++) values[i] = clamp(values[i], bounds[i])
  values[3] = clamp(inertia(type === 4, values), ranges(type, parts, values)[3])
  return { intent: plan.intent, values }
}

export function drawLength(type: number, parts: number[], plan: Plan, hammer: StageResult) {
  const mace = type === 4
  // A missed draw leaves a shorter, thicker blank. Surplus work at the tip
  // stretches it instead. Move the existing metal without adding any mass.
  const direction = hammer.reasons.includes('tip-overworked') ? 1 : -1
  const draw = direction * (1 - hammer.score / 100) * (mace ? 3 : parts[0] >= 6 ? 7 : 9)
  return Math.round(clamp(plan.values[0] + draw, ranges(type, parts, plan.values)[0]))
}

export function temperNote(score: number) {
  return score >= 90 ? 'Sound temper' : score >= 75 ? 'Soft temper' : 'Weak temper'
}

export function measure(type: number, parts: number[], material: number, plan: Plan,
  {hammer, quench, grind}: Record<Stage, StageResult>): Finished {
  const mace = type === 4
  const [length, mass, balance, inertia] = plan.values
  const actual = drawLength(type, parts, plan, hammer)
  const stretch = actual / length
  const hand = mace ? 0 : .074
  let weight = mass
  let moment = mass * (balance / 100 * stretch + hand)
  let rotational = inertia * stretch ** 2

  // Signed stock left at each section relative to a perfect pass. Higher
  // tiers have less scale to remove. Dyes have no mechanical effect.
  const allowance = (mace ? .06 : .05) * (1 - .05 * (material - 4))
  for (const [i, error] of (grind.stockLeft ?? []).entries()) {
    const radius = hand + actual / 100 * (mace ? [.60, .74, .84] : [.16, .48, .83])[i]
    const delta = error * allowance
    weight += delta
    moment += delta * radius
    rotational += delta * radius ** 2
  }
  const values = [actual, roundN(weight, 2), Math.round((moment / weight - hand) * 100), roundN(rotational, 3)]
  // The final pass changes mass at a known radius. Keep that contribution,
  // even if two blades round to the same length, weight and balance.
  const fitted = fitPlan(type, parts, { ...plan, values }).values
  fitted[3] = clamp(values[3], ranges(type, parts, fitted)[3])
  return { values: fitted, temper: quench.score }
}

// Partial saves and older stock must never supply a NaN to the rig.
export function hasMeasurements(item): boolean {
  const valid = (values) => Array.isArray(values) && values.length === 4 &&
    [94, 1.6, 38, 1].every((max, i) => Number.isFinite(values[i]) && values[i] > 0 && values[i] <= max)
  return measuredFamily(item?.type) && valid(item.plan?.values) && valid(item.finished?.values) &&
    Number.isInteger(item.plan.intent) && item.plan.intent >= 0 && item.plan.intent < 4 &&
    Number.isFinite(item.finished.temper) && item.finished.temper >= 0 && item.finished.temper <= 100
}

export function suitability(request: Request | undefined, item) {
  if (!request || item.type !== 0 || !hasMeasurements(item)) return
  const h = handling(false, item.finished.values)
  return {
    parts: request.parts.every((part, i) => part === item.parts?.[i]),
    style: request.intent === 0 ? h.nimble : h.long,
  }
}
