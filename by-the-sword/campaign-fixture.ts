import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { rebelSeat } from './atlas/roads'
import type { Career } from './career'
import { groups } from './commission-work'
import { lots } from './craft'
import { disputedSale } from './incident'
import { fresh } from './smithy'
import { advanceMinutes, init, rest } from './shift'
import { beginWork, resolveStage, stages, type Scorer } from './workpiece'

// Long simulations can wait out an idle day without asking a just-awake
// smith to sleep twice. Let the normal calendar settle wages and deadlines.
export function nextMorning(state) {
  if (state.shop.shift.justWoke) advanceMinutes(state,1440)
  else assert(rest(state))
}

export function smith() {
  const shop = fresh()
  Object.assign(shop, { items: [], xp: smithingXP(100), end: 4, practice: 1, stock: Array(9).fill(24) })
  for (const family of shop.parts) for (const slot of family) slot.push(2)
  init(shop).rep = 15 // Eligible for the Tier II household letters.
  shop.handForged = 100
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

// Test-only departure boundary. Keep one career and a recovery snapshot.
// No atlas movement, clock advance, new workshop or live withdrawal.
export function depart(state: Career) {
  const decision = state.incident?.decision
  if (!decision || !disputedSale(state) || !state.shop || groups(state.shop).length || state.travel?.underway) return
  const recovery = JSON.stringify(state)
  const career = JSON.parse(recovery)
  const pack = {choice:decision.choice, ore:[] as number[], charcoal:[] as number[]}
  if (decision.choice === 'supplies') {
    const shop = career.shop
    if (shop.stock[2] < decision.ore || shop.stock[1] < decision.charcoal) return
    const grades = lots(shop)
    for (const [index,key] of [[2,'ore'],[1,'charcoal']] as const) {
      pack[key] = grades[index].splice(0,decision[key])
      shop.stock[index] -= decision[key]
    }
  }
  return {destination:rebelSeat, recovery, career, pack}
}
