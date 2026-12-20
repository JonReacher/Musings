import assert from 'node:assert/strict'
import { fresh } from './smithy'
import { init } from './shift'
import { beginWork, resolveStage, stages, type Scorer } from './workpiece'

export function smith() {
  const shop = fresh()
  Object.assign(shop, { items: [], xp: 1000, end: 4, practice: 1, stock: Array(9).fill(24) })
  for (const family of shop.parts) for (const slot of family) slot.push(2)
  init(shop)
  const state: any = {
    version: 14, shop, count: 6, silver: 100, finish: 0, skill: 5, royal: true,
    signature: { m: 16, initials: 'A' }, archive: [{ patronId: 'enid', title: 'Old letter' }],
  }
  return state
}

export function forge(state, type: number, parts: number[], scores = [90,90,90], job?,
  edge?: Scorer<void>, source?: string) {
  const s = state.shop
  assert(beginWork(s, type, parts, state.signature, 1, () => {}, job, undefined, source))
  stages.forEach((stage, i) => {
    const score = scores[i]
    const scorer: Scorer<void> = () => ({
      score, reasons: [], disposition: 'continue', gradeCap: score >= 90 ? 3 : score >= 75 ? 2 : 1,
    })
    assert(resolveStage(state, s.serial, stage, stage === 'grind' && edge ? edge : scorer, undefined, () => {}))
  })
  return s.items[0]
}

export const reload = state => JSON.parse(JSON.stringify(state))
