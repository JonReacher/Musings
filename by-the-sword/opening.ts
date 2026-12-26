import { smithingXP } from './progression'
import { charcoalBatch, need, toolBatches } from './craft'
import type { Career } from './career'
import type { Shop } from './smithy'

export const openingNailBatches = 3 // Osric and two batches for the rack.
const [nails, shoes] = toolBatches
export const lessonXP = 22

export function finishFirstPay(s: Shop) {
  const a = s.apprentice
  if (a?.morning !== 'pay') return
  delete a.morning
  a.training = 'tools'
}

// Older map sales paid for Osric's batch but left the opening on "pay".
// Restore only the lesson. The sale, recognition and cash are already saved.
export function restoreFirstPay(state: Career) {
  const s = state.shop
  const sold = state.customers?.toolDays?.[0] ?? 0
  if (s?.apprentice?.morning === 'pay' && s.practice > 0 && s.shift?.goods[0] === 0 &&
      Number.isSafeInteger(sold) && sold > 0 && sold <= s.day) finishFirstPay(s)
}

// The three guided stations earn one fixed award. Further tool orders
// bridge the gap between the lessons and a first blade.
export function creditLessons(s: Shop) {
  const a = s.apprentice
  if (!a || a.lessonCredit || !a.hammer || !a.quench || !a.grind ||
      a.first || a.replacement || a.forged || a.firstLightDelivered) return
  if (a.training !== 'nails' && (a.training || s.xp >= smithingXP(need(3,1)))) return
  a.lessonCredit = true
  s.xp += lessonXP
}

// Only personal work meets the assignments. Keep enough for everything
// still ahead, including the ten nails made after the free scrap lessons.
export function openingBudget(s: Shop) {
  const a = s.apprentice
  if (!a?.morning && !a?.training) return {ore:0, wood:0, energy:0}
  const tools = !!a.morning || a.training === 'tools'
  const fuel = tools || a.training === 'sleepFuel' || a.training === 'fuel' || a.training === 'charcoal'
  const batches = 1 + (tools ? Math.max(0,openingNailBatches - s.practice) : 0)
  const shoeBatches = tools && !a.shoes ? 1 : 0
  return {
    ore: batches * nails.ore + shoeBatches * shoes.ore,
    wood: fuel ? charcoalBatch.wood : 0,
    energy: batches * nails.energy + shoeBatches * shoes.energy + (fuel ? charcoalBatch.energy : 0),
  }
}

export function spareStock(s: Shop, material: number) {
  const budget = openingBudget(s)
  return s.stock[material] - (material === 2 ? budget.ore : material === 0 ? budget.wood : 0)
}

export function spareStamina(s: Shop) {
  return s.stamina - openingBudget(s).energy
}

export function allowsToolBatch(s: Shop, i: number, n: number) {
  const a = s.apprentice
  if (a?.morning) return a.morning === 'forge' && i === 0 && n === 1
  if (a?.training === 'nails') return i === 0 && n === 1
  if (!a?.training) return true

  // Earlier apprentices can still spend what they have on assigned work
  // even if they will need a recovery night or more ore for a later job.
  const required = a.training !== 'tools' ? 0 :
    i === 0 ? Math.max(0,openingNailBatches - s.practice) : Number(!a.shoes)
  const extra = n - required
  if (extra <= 0) return true
  const batch = toolBatches[i]
  return spareStock(s,2) >= extra * batch.ore && spareStamina(s) >= extra * batch.energy
}
