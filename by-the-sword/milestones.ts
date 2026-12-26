import { restoreIdentity } from './identity'
import { restoreFirstPay } from './opening'
import { releaseExpiredVillagePiece } from './workpiece'
import { recordSketch, sketch } from './sketchwork'
import type { Career } from './career'
import { requestFor, requestTier } from './customer-trade'
import { designLevels, fullStanding, orderStanding } from './progression'
import { forgeLevel, level, migrate, types } from './smithy'
import { reputation, river } from './transactions'

// Times are visible play in milliseconds. Missing = not reached, null =
// already open when migrating, with no reliable historical timestamp.
type Times = Record<number,number|null>
export type Milestones = {
  designMs:Times
  renownMs:Times
  tierOpenedMs:Times
  smithing100Ms?:number|null
  renown100Ms?:number|null
}

export function restoreProgress(state:Career) {
  const s = state.shop!
  restoreIdentity(state)
  restoreFirstPay(state)
  for (const item of s.items) {
    releaseExpiredVillagePiece(s,item)
    // Earlier Inventory regrinds replaced the pattern name with a plain
    // appraisal. Repair only a documented pass on a surviving original.
    const page=sketch(s,item.sketch)
    if (!page?.last || item.name!==item.quality+' '+types[item.type] || !Array.isArray(item.history)) continue
    const pass=item.history.find(h=>h.kind==='regrind' && h.after===item.results?.grind?.score)
    if (!pass) continue
    const prior=[page.best,page.last].find(v=>v?.id===item.id)
    // A rise to Masterwork requires at least 78 on the first pass. A
    // missing lower grade may have been capped by skill. Never guess it.
    const previous=prior?.quality ?? (item.quality==='Masterwork' && pass.before>=78 ? 'Fine' : item.quality)
    recordSketch(state,item,page.no,previous)
  }
  if (s.xpCurve) {
    migrate(s)
    if (s.shift) recordMilestones(state)
    return s
  }
  migrate(s)
  // Don't reset a veteran's ability to earn standing or invent past work.
  if (s.shift) {
    s.shift.rep = Math.min(fullStanding,s.shift.rep)
    for (const id in state.regions) state.regions[id] = Math.min(fullStanding,state.regions[id])
    s.priorStanding = Math.max(s.shift.rep,...Object.values(state.regions ?? {}))
    recordMilestones(state,null)
  }
  return s
}

// Observe new quotes only. A price already promised, a matching copy or
// the renown threshold alone is not evidence of an available upgrade.
export function recordMilestones(state:Career, time:number|null = state.playMs ?? 0) {
  const s = state.shop!
  const m:Milestones = state.milestones ??= {designMs:{},renownMs:{},tierOpenedMs:{}}
  const skill = level(s), home = reputation(state,river)
  if (skill >= 100 && m.smithing100Ms === undefined) m.smithing100Ms = time
  if (home >= fullStanding && m.renown100Ms === undefined) m.renown100Ms = time
  const best = Math.max(home,...Object.values(state.regions ?? {}))
  const possible = new Set<number>()
  for (let tier=1;tier<orderStanding.length;tier++) {
    if (m.renownMs[tier] === undefined && home >= orderStanding[tier]) m.renownMs[tier] = time
    if (m.designMs[tier] === undefined && s.parts.some((family,type)=>
      skill >= forgeLevel(s,type,tier) && family.some(parts=>parts.includes(tier)))) m.designMs[tier] = time
    if (m.tierOpenedMs[tier] === undefined && m.designMs[tier] !== undefined &&
        skill >= designLevels[tier] && best >= orderStanding[tier]) possible.add(tier)
  }
  if (!possible.size) return
  for (const buyer of state.customers?.buyers ?? []) {
    if (buyer.accepted || buyer.copyOffer || !buyer.enquiry) continue
    const job = requestFor(state,buyer)
    if (!job) continue
    const tier = requestTier(job)
    if (possible.delete(tier)) m.tierOpenedMs[tier] = time
    if (!possible.size) break
  }
}
