import { fresh, forgeEnergy } from './smithy'
import { init } from './shift'
import type { Career } from './career'

export const stations = ['Refine', 'Smelt', 'Trade', 'Forge', 'Rest']
const key = 'makers-practice-v1',
  seen = 'makers-intro-v1'
const tasks = [
  [
    0,
    'ref0',
    'Make charcoal',
    'Select 2 Hardwood → 3 Charcoal. Watch your stamina and clock while you work.',
  ],
  [
    1,
    'smelt0',
    'Recover metal',
    'Select River watch relic. Smelting uses one charcoal and turns the relic into wrought iron.',
  ],
  [
    3,
    'openTools',
    'Make ten nails',
    'Open Tools and make one batch of 10 nails. It costs 1 iron ore and 8 stamina.',
  ],
  [
    3,
    'stamp',
    'Choose your mark',
    'The sale raised your practice skill to Smithing 5. Choose a symbol, then trace the numbered points.',
  ],
  [
    3,
    'craft',
    'Design your first piece',
    'You have Smithing 100 for this lesson. Open the forge and pick one style for each of the four parts.',
  ],
  [
    5,
    'inspect0',
    'Inspect and deliver',
    'Select Inspect on your new sword. Choose River mist for a bonus, then deliver it to Captain Mara.',
  ],
  [
    2,
    'buy0',
    'Buy supplies',
    'Buy 4 hardwood for 3 silver. Check the balance above to see how much you have left.',
  ],
  [
    4,
    'sleep',
    'Rest until morning',
    'Rest to refill stamina and refresh the free salvage at Trade. In your career you can also save at the cot.',
  ],
] as const
const sale = [
  5,
  'sellBatch0',
  'Sell your ten nails',
  'Select Sell 10 nails to earn 3 silver. In your career you can also keep batches for orders.',
] as const

export function training(career: Career) {
  let active = false,
    backup: Career,
    stage = 0,
    offered = false,
    hasNails = false
  const shop = career.shop
  function swap(next: Career) {
    Reflect.deleteProperty(shop, 'lots')
    Reflect.deleteProperty(shop, 'shift')
    Object.assign(shop, next.shop)
    Object.assign(career, next, { shop })
  }
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(key) || 'null')
      if (
        data?.career?.shop &&
        Number.isInteger(data.stage) &&
        data.stage >= 0 &&
        data.stage <= tasks.length
      )
        return data
    } catch {}
    return null
  }
  function remember() {
    try {
      localStorage.setItem(key, JSON.stringify({ career, stage }))
      sessionStorage.setItem(key, 'playing')
      return true
    } catch {
      return false
    }
  }
  function dismiss() {
    offered = true
    try {
      localStorage.setItem(seen, 'yes')
    } catch {}
  }
  function start(resume = false) {
    if (active) return
    const prior = resume && read()
    backup = structuredClone(career)
    active = true
    stage = prior ? prior.stage : 0
    swap(
      prior
        ? prior.career
        : {
            signature: null,
            skill: 0,
            silver: 0,
            count: 0,
            archive: [],
            finish: 0,
            royal: false,
            shop: fresh(),
          },
    )
    sync()
    dismiss()
    remember()
  }
  function leave() {
    if (!active) return
    if (stage < tasks.length) remember()
    swap(backup)
    active = false
    try {
      sessionStorage.removeItem(key)
      if (stage === tasks.length) localStorage.removeItem(key)
    } catch {}
  }
  function sync() {
    if (!active) return
    if (stage === 0 && shop.stock[1]) stage++
    if (stage === 1 && shop.stock[4] >= 2) stage++
    hasNails = stage === 2 && init(shop).goods[0] >= 10
    if (stage === 2 && shop.practice && career.silver >= 3 && !hasNails) {
      shop.xp = Math.max(shop.xp, 50)
      stage++
    }
    if (stage === 3 && career.signature) stage++
    // Older practice saves may have spent the only metal or sold the commission.
    if (stage === 4 || stage === 5) {
      if (career.count) stage = 6
      else if (shop.items.some((a) => a.id && a.type === 0)) stage = 5
      else {
        stage = 4
        shop.end = Math.max(4, shop.end)
        shop.xp = Math.max(1000, shop.xp)
        shop.stock[1] = Math.max(1, shop.stock[1])
        shop.stock[4] = Math.max(2, shop.stock[4])
        shop.stamina = Math.max(forgeEnergy, shop.stamina)
      }
    }
    if (stage === 6 && shop.stock[0] >= 10) stage++
    if (stage === 7 && shop.day > 1) stage++
  }
  try {
    offered = !!localStorage.getItem(seen)
    if (sessionStorage.getItem(key) && read()) start(true)
  } catch {}
  return {
    get active() {
      return active
    },
    get intro() {
      return !offered
    },
    get resumable() {
      return read()?.stage < tasks.length
    },
    get stage() {
      return stage
    },
    get task() {
      return hasNails ? sale : tasks[stage]
    },
    get total() {
      return tasks.length
    },
    start,
    leave,
    dismiss,
    save() {
      sync()
      return remember()
    },
  }
}
