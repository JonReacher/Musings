import { recordSketch, sameLayout, sketch } from './sketchwork'
import { practice, personalFinish } from './identity'
import { treatment, suits, treatedStats } from './rare-stock'
import { trainer, type Assistant } from './assistants'
import { daggerWait, finishAttempt, nextLesson, recordAttempt } from './apprenticeship'
import { origin } from './provenance'
import { fitPlan, measure, measuredFamily, preset, type Plan, type Request } from './forge-specs'
import { canForge, design, finishedItem, level, spend, type Shop } from './smithy'
import { lots, nominal, shortBlade } from './craft'
import { advanceWork } from './shift'
import type { OrderRef } from './transactions'
import type { JourneyLog } from './atlas/roads'
import type { Signature } from './career'

export const stages = ['hammer', 'quench', 'grind'] as const
export type Stage = (typeof stages)[number]
export type StageResult = {
  assistant?: Assistant['id']
  stockLeft?: number[]
  score: number
  reasons: string[]
  disposition: 'continue' | 'scrap'
  gradeCap?: number
  valueFactor?: number
}
export type Challenge = {
  difficulty: number; ceiling: number; minutes: number; stamina: number
  // Absent on earlier reservations. Never infer a window from current XP on resume.
  // Preserve the original wheel on paid blanks and saved stock rework.
  wideWheel?: true
  timing?: { version: 1 | 2; fraction: number }
}
export type Workpiece = {
  id: number
  type: number
  parts: number[]
  material: number
  source?: string
  treatment?: string
  sketch?:number
  stamp: Signature
  plan?: Plan
  commission?: OrderRef
  stage: Stage
  results: Partial<Record<Stage, StageResult>>
  challenges: Record<Stage, Challenge>
}
export type Scorer<Trace> = (
  piece: Readonly<Workpiece>,
  settings: Readonly<Challenge>,
  trace: Trace,
) => StageResult
// Neutral adapters until B and D replace the timed actions.
export const timed: Scorer<void> = () => ({
  score: 100,
  reasons: ['automatic'],
  disposition: 'continue',
})

export function stageMinutes(tier: number, powered=false) {
  const extra = (tier - 1) * 15
  return {hammer: (powered ? 65 : 95) + extra, quench: 85 + extra, grind: 90 + extra}
}

const windows = [[0, .55], [10, .65], [25, .78], [40, .90], [50, 1]]

// Fraction of the full-credit interval in time, independent of the grade ceiling.
export function proficiency(over: number) {
  if (over <= 0) return windows[0][1]
  for (let i = 1; i < windows.length; i++) {
    const [end, high] = windows[i]
    if (over === end) return high
    if (over < end) {
      const [start, low] = windows[i - 1]
      return low + (high - low) * (over - start) / (end - start)
    }
  }
  return 1
}

// The old opening window is now 88 levels beyond a longer weapon's
// requirement (Smithing 100 on a plain sword). Continue the old curve from there.
function reserveTiming(type: number, over: number): NonNullable<Challenge['timing']> {
  if (shortBlade(type)) return { version: 1, fraction: proficiency(over) }
  const fraction = over < 88 ? proficiency(0) * (.5 + over / 176) : proficiency(over - 88)
  return { version: 2, fraction }
}

// Move a taught stage five levels along its existing curve, never the grade ceiling.
export function lessonTiming(type: number, over: number, learned: boolean) {
  return reserveTiming(type, over + (learned ? 5 : 0))
}

// Scale near misses too. Otherwise a much smaller target still awards the
// same grade for nearly every early attempt. Bronze scrap limits stay fixed.
export function forgiveness(timing: Challenge['timing']) {
  return timing?.version === 2 ? Math.min(1, timing.fraction / .55) : 1
}

export function beginWork(
  s: Shop,
  type: number,
  parts: number[],
  stamp: Signature,
  count: number,
  save: () => void,
  order?: OrderRef & { request?: Request },
  draft?: Plan,
  source?: string,
  travel?: JourneyLog,
  extra?: string,
  drawing?:number,
) {
  if (shortBlade(type) && (daggerWait(s,travel) || nextLesson(s))) return false
  if (!canForge(s, type, parts, stamp, count, source)) return false
  const { d:base, tier, mat, bars, charcoal, energy } = design(type,parts,source)
  const addition=treatment(extra)
  const d=base+(addition?.work ?? 0)
  if (extra && (!suits(type,extra) || level(s)<d || (s.discovery?.supplies[extra]??0)<count)) return false
  // All totals are multiples of ten. Freeze the 40/30/30 split in the save.
  const unit = energy / 10
  const experience = practice(s,type)
  // Freeze the labour saving on the paid blank. Heating, striking and
  // grinding windows remain exactly the same on hand and powered work.
  const powered=(s.grounds?.belt ?? 0)>=count
  const minutes = stageMinutes(tier,powered)
  const smithing = level(s)
  const challenge = (stage: Stage, stamina: number) => ({
    difficulty:d, ceiling:nominal(smithing,d), minutes:minutes[stage], stamina,
    timing:lessonTiming(type, smithing-d+2*experience, !!(s.apprentice ?? s.independent)?.[stage]),
  })
  const commission = order && {
    patronId: order.patronId,
    orderId: order.orderId,
    regionId: order.regionId,
  }
  const plan=measuredFamily(type) && fitPlan(type,parts,draft ?? preset(type,order?.request?.intent ?? (type===4?2:0)))
  if (drawing!=null) {
    const sheet=sketch(s,drawing)
    if (count!==1 || !sheet || sheet.shelved || !sameLayout(sheet,
      {type,parts,...(plan && {plan}),source,treatment:extra})) return false
  }
  // Preserve group resolution for older saves.
  s.pending = Array.from({ length: count }, () => ({
    id: ++s.serial,
    type,
    parts: [...parts],
    material: mat,
    source,
    ...(extra && {treatment:extra}),
    ...(drawing!=null && {sketch:drawing}),
    ...(plan && {plan:structuredClone(plan)}),
    stamp: { ...stamp },
    commission,
    stage: 'hammer',
    results: {},
    challenges: {
      hammer: challenge('hammer',4 * unit - experience),
      quench: challenge('quench',3 * unit),
      grind: { ...challenge('grind',3 * unit), wideWheel:true },
    },
  }))
  if (powered) s.grounds!.belt!-=count
  recordAttempt(s,s.pending[0])
  s.stock[1] -= charcoal * count
  s.stock[mat] -= bars * count
  if (source) s.billets![source] -= count
  if (extra) s.discovery!.supplies[extra] -= count
  lots(s)
  save()
  return true
}
export function remainingEnergy(s: Shop) {
  return s.pending.reduce(
    (sum, p) =>
      sum +
      stages.slice(stages.indexOf(p.stage)).reduce((n, key) => n + p.challenges[key].stamina, 0),
    0,
  )
}
export function abandon(s: Shop, id: number, save: () => void) {
  if (!s.pending.length || s.pending[0].id !== id || trainer(s,id)) return false
  for (const p of s.pending) finishAttempt(s,p,true)
  s.pending = []
  save()
  return true
}
export function appraise(p: Pick<Workpiece,'type'|'parts'|'material'|'plan'|'results'|'treatment'>, ceiling: number) {
  const results = stages.map((key) => p.results[key]!)
  const grade = Math.min(results.every(r => r.score >= 90) ? 3 : 2, ceiling, ...results.map((r) => r.gradeCap ?? 3))
  const factor = Math.min(...results.map((r) => r.valueFactor ?? 1))
  const item=finishedItem(p.type,p.parts,{},grade,factor)
  const addition=treatment(p.treatment)
  if (addition) {
    if (grade>0) item.value+=addition.price
    item.stats=treatedStats(item.stats,p.treatment)
  }
  const finished=p.plan && measure(p.type,p.parts,p.material,p.plan,p.results as Record<Stage,StageResult>)
  if (addition && finished) finished.temper=Math.min(100,finished.temper+addition.temper)
  if (addition?.mass && finished) {
    const values=[...finished.values]
    values[1]+=addition.mass/1000
    values[2]+=addition.balance
    finished.values=fitPlan(p.type,p.parts,{...p.plan!,values}).values
  }
  return {...item,...(finished && {finished}),...(addition && {treatment:p.treatment})}
}

export function finish(p: Workpiece, day: number) {
  return {
    ...appraise(p, p.challenges.hammer.ceiling),
    ...p.stamp,
    id: p.id,
    appearanceVersion: 1,
    f: 0,
    origin: origin(day, p.commission),
    material: p.material,
    source: p.source,
    ...(p.plan && { plan: p.plan }),
    commission: p.commission,
    results: p.results,
  }
}

// At closing, the last stage can be between the bench and Inventory when
// the village unlinks an expired order. Keep the stamp's original history.
export function releaseExpiredVillagePiece(s:Shop,item) {
  const id=item.commission?.orderId
  if (s.shift && /^village-\d+$/.test(id) && !s.shift.orders.some(o=>o.orderId===id && o.due>s.day))
    delete item.commission
}

// Callbacks carry the original ID and stage, never the current selection.
export function resolveStage<T>(
  state,
  id: number,
  stage: Stage,
  score: Scorer<T>,
  trace: T,
  save: () => void,
) {
  const s: Shop = state.shop,
    group = s.pending
  if (
    !group.length ||
    group[0].id !== id || trainer(s,id) ||
    group.some((p) => p.stage !== stage || p.results[stage])
  )
    return false
  const cost = group.reduce((n, p) => n + p.challenges[stage].stamina, 0)
  if (s.stamina < cost) return false
  const results = group.map((p) => score(p, p.challenges[stage], trace))
  for (const r of results) {
    const cap = r.gradeCap ?? 3,
      factor = r.valueFactor ?? 1
    if (
      !Array.isArray(r.reasons) ||
      !r.reasons.every((reason) => typeof reason === 'string') ||
      !Number.isFinite(r.score) ||
      r.score < 0 ||
      r.score > 100 ||
      !Number.isInteger(cap) ||
      cap < 0 ||
      cap > 3 ||
      !Number.isFinite(factor) ||
      factor < 0 ||
      factor > 1 ||
      !['continue', 'scrap'].includes(r.disposition)
    )
      throw Error('Invalid stage result')
  }
  const next = stages[stages.indexOf(stage) + 1]
  s.pending = []
  const finished = []
  let trained = false
  group.forEach((p, i) => {
    const r = (p.results[stage] = results[i])
    const { tier, d } = design(p.type, p.parts)
    // Legacy groups share one trace. A failed grind or a worker's earlier
    // stage must not turn a single pass into a full weapon's training.
    const personal = !next && !trained && r.disposition === 'continue' &&
      stages.every(key => !p.results[key]?.assistant)
    // The lot paid for at the forge raises the difficulty of the whole
    // piece. It must keep teaching until that same design can be mastered.
    const difficulty = d + (treatment(p.treatment)?.work ?? 0)
    spend(s, p.challenges[stage].stamina, personal ? 28 + tier * 7 : 0, true, difficulty + 50)
    if (personal) {
      trained = true
      s.handForged++
      personalFinish(state,p.type)
    }
    if (r.disposition === 'scrap') return
    if (next) {
      p.stage = next
      s.pending.push(p)
    } else finished.push(p)
  })
  advanceWork(state, group.reduce((n, p) => n + p.challenges[stage].minutes, 0))
  for (const p of finished) {
    const item=finish(p,s.day)
    releaseExpiredVillagePiece(s,item)
    if (group.length===1 && p.sketch) recordSketch(state,item,p.sketch)
    s.items.unshift(item)
  }
  for (const p of group) if (!s.pending.includes(p))
    finishAttempt(s,p,p.results[stage]!.disposition === 'scrap')
  save()
  return true
}
