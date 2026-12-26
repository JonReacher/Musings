import { rememberMarket } from './echoes'
import { hasTrade } from './discovery'
import { hasRoom } from './commission-slots'
import { journeyState, type JourneyLog } from './atlas/roads'
import { creditLessons, openingNailBatches } from './opening'
import { post } from './cashbook'
import type { Career } from './career'
import { publicWork } from './identity'
import { recordDemand } from './demand'
import { awardStanding, river } from './transactions'
import { groups } from './commission-work'
import { cashBid, absorb } from './merchant'
import { districts } from './roster'
import { lots, shortBlade } from './craft'
import { level, take, type Shop } from './smithy'
import type { Stage, Workpiece } from './workpiece'

type Invitation = 'shoes' | 0 | 1 | 2
export type Lesson = Stage
export { openingNailBatches }
export const nextTool = (s: Shop) => s.apprentice?.training === 'nails' || s.practice < openingNailBatches ? 0 : 1
export type Aside = 'deposit' | 'price' | 'even' | 'point' | 'shutter' | 'broken' | 'shape'
type Edge = { id:number; grind:number }
type PracticeProgress = {
  sectionsDone?: Partial<Record<Lesson, number>>
  hammer?: boolean
  quench?: boolean
  grind?: boolean
  sale?: { type:number; id:number; day:number; m:number; initials:string; renown?:number }
}
export type Independent = PracticeProgress & {
  declinedUntil?: Record<number, number>
}
export type Apprenticeship = PracticeProgress & {
  morning?: 'welcome' | 'nails' | 'forge' | 'pay'
  training?: 'tools' | 'nails' | 'sleepFuel' | 'fuel' | 'charcoal' | 'begin' | Lesson | 'sleepHeat'
  nellVisit?: number // Zero after the last nails, then the paid arrival. Older graduates owe no trip.
  lessonCredit?: boolean
  toolDays: number[]
  shoes?: boolean
  edwin?: 'accepted' | 'delivered' | 'declined'
  invitation?: Invitation
  nextDay: number
  forged?: boolean
  first?: Edge
  second?: Edge
  replacement?: number // Earlier careers with a lost practice dagger have passed the lessons.
  sword?: { id:number; day:number }
  swordInvitation?: number
  swordDelivery?: number
  asides: Aside[]
  accepted?: boolean
  lateKnives: number
  firstLightDelivered?: boolean
}

// Opt in only at New Game. A day-one save from the previous release can
// already have a deposit, a signed piece or a paid reservation.
export function apprentice(): Apprenticeship {
  return {morning:'welcome', toolDays:[], nextDay:4, asides:[], lateKnives:0}
}

export function learning(s: Shop) {
  return !!s?.apprentice && !s.apprentice.firstLightDelivered
}

export function firstWeapon(s: Shop) {
  const a = s.apprentice
  // A stock sword can precede the first short blade. Keep Nell's unpaid
  // lesson available even if that sword has already left the workshop.
  return !!a && !a.morning && !a.first && !a.firstLightDelivered && (!a.forged || a.nellVisit === 0)
}

export function guidedLesson(s: Shop): Lesson | undefined {
  const phase = s.apprentice?.training
  if (phase === 'hammer' || phase === 'quench' || phase === 'grind') return phase
}

// The receipt identifies the paid arrival. The journey log records the
// return, including after a reload. Older graduates have no visit to prove.
export function daggerWait(s: Shop, travel?: JourneyLog) {
  const a = s.apprentice
  if (!a || a.firstLightDelivered || a.first || a.replacement) return ''
  if (a.morning || a.training) return 'Finish the master’s lessons first.'
  if (!a.shoes) return 'Make four horseshoes at Forge → Tools.'
  if (a.nellVisit == null) return ''
  const { completed, current, underway } = journeyState(travel)
  if (!a.nellVisit || completed[a.nellVisit-1] !== 'Wulfhamstead')
    return 'Buy supplies from Nell in Wulfhamstead, then return to Acworth.'
  return underway || current !== 'Acworth' ? 'Travel home to Acworth to use the Forge.' : ''
}

// Keep the first paid blank safe until the apprentice has passed each station.
// Existing careers that already made or lost a dagger can still take new lessons.
export function nextLesson(s: Shop): Lesson | undefined {
  const a = s.apprentice
  if (!a || a.firstLightDelivered || a.first || a.replacement) return
  if (!a.hammer) return 'hammer'
  if (!a.quench) return 'quench'
  if (!a.grind) return 'grind'
}

export function toolDay(s: Shop, i: number) {
  const a = s.apprentice
  if (!a || a.firstLightDelivered) return
  if (i === 1) a.shoes = true
  if (a.training === 'tools' && a.shoes && s.practice >= openingNailBatches) a.training = 'fuel'
  else if (a.training === 'nails' && i === 0) {
    delete a.training
    a.nellVisit = 0
  }
  if (a.toolDays.length < 3 && !a.toolDays.includes(s.day)) a.toolDays.push(s.day)
}

// The first sale accounts for one personal batch. Selling stock and staff
// production never change these counters.
export function toolTask(s: Shop) {
  const nails = Math.max(0, openingNailBatches - s.practice)
  return [nails ? nails + (nails === 1 ? ' batch of nails' : ' batches of nails') : '',
    s.apprentice?.shoes ? '' : '4 horseshoes'].filter(Boolean).join(' and ')
}

// Called only after a successful workshop transaction, before its autosave.
export function trainingStep(s: Shop, action: string) {
  const a = s.apprentice
  if (action !== 'ref0' || a?.training !== 'charcoal') return false
  a.training = 'begin'
  return true
}

export function passSection(s: Shop, stage: Lesson, index: number) {
  const a = s.apprentice ?? s.independent
  if (!a) return false
  const training = s.apprentice?.training
  if (a[stage] || (training && training !== stage) || (a.sectionsDone?.[stage] ?? 0) !== index) return false
  if (stage !== 'quench' && index < 2) {
    a.sectionsDone ??= {}
    a.sectionsDone[stage] = index + 1
  } else {
    delete a.sectionsDone?.[stage]
    if (a.sectionsDone && !Object.keys(a.sectionsDone).length) delete a.sectionsDone
    a[stage] = true
    if (s.apprentice?.training)
      s.apprentice.training = stage === 'hammer' ? 'quench' : stage === 'quench' ? 'grind' : 'nails'
    creditLessons(s)
  }
  return true
}

function stableOffer(a: Apprenticeship) {
  // Keep the earlier route for smiths who worked two days before shoes.
  return !a.edwin && (a.shoes || a.toolDays.length >= 2)
}

export function earliestVisit(a: Apprenticeship, trusted: boolean) {
  if (stableOffer(a) || !a.sale || a.swordDelivery) return a.nextDay
  return Math.max(a.nextDay, trusted ? 17 : Math.max(12,a.sale.day+3))
}

// A waiting letter has no due date. Only acceptance creates a paid order.
// Run inside the save boundary, after any workshop and clock mutations.
export function invite(state: Career) {
  const s = state.shop!, a = s.apprentice
  const trusted = (state.trust?.osric ?? 0) > 0
  if (!a || !hasRoom(state) || a.firstLightDelivered || a.morning || a.training || a.invitation != null || state.active ||
      groups(s).length || s.day < earliestVisit(a,trusted)) return
  const progress = state.count - a.lateKnives
  if (stableOffer(a)) {
    if (s.shift.orders.some(o => o.batches && o.id === 1 && o.due)) return
    s.shift.orders = s.shift.orders.filter(o => !o.batches || o.id !== 1)
    a.invitation = 'shoes'
  }
  else if (a.edwin === 'accepted') return
  else if (!progress && a.second && a.sale)
    a.invitation = 0
  else if (progress === 1 && a.sale && trusted && level(s) >= 12) {
    a.invitation = 1
    a.swordInvitation ??= s.day
  } else if (progress === 2 && level(s) >= 12) a.invitation = 2
}

function quiet(s: Shop) {
  const a = s.apprentice!
  delete a.invitation
  a.nextDay = s.day + 3
}

export function decline(s: Shop, index: Invitation) {
  const a = s.apprentice
  if (!a || a.invitation !== index) return false
  if (index === 'shoes') a.edwin = 'declined'
  quiet(s)
  return true
}

export const stablePay = 9
export function stableWork(state: Career, deliver: boolean) {
  const s = state.shop!, a = s.apprentice
  if (!a) return false
  if (!deliver) {
    if (a.invitation !== 'shoes') return false
    delete a.invitation
    a.edwin = 'accepted'
  } else {
    if (a.edwin !== 'accepted' || s.shift.goods[1] < 4) return false
    s.shift.goods[1] -= 4
    lots(s)
    post(state,'sales',stablePay,'Edwin · horseshoes')
    a.edwin = 'delivered'
    quiet(s)
  }
  return true
}

export function takeLetter(s: Shop, deposit: number, index: number) {
  const a = s.apprentice
  if (!a || a.firstLightDelivered) return
  delete a.invitation
  if (!a.accepted) a.asides.push(index === 0 && deposit > 0 ? 'deposit' : 'price')
  a.accepted = true
}

export function closeLetter(s: Shop, index: number, late = false, released = false) {
  const a = s.apprentice
  if (!a || a.firstLightDelivered) return
  quiet(s)
  // A late knife still pays and stays in Collection. Earn trust on another
  // mill knife before advancing to Mara, without skipping the next letter.
  if (index === 0 && late) a.lateKnives++
  if (index === 1 && !released) a.swordDelivery = s.day
  if (index === 2 && !released) {
    a.firstLightDelivered = true
    s.independent = {}
  }
}

export function recordAttempt(s: Shop, piece: Workpiece) {
  if (s.apprentice && piece.type === 0)
    s.apprentice.sword ??= {id:piece.id, day:s.day}
}

export function finishAttempt(s: Shop, p: Workpiece, lost: boolean) {
  const a = s.apprentice
  if (!a) return
  if (!lost) a.forged = true
  if (!lost && shortBlade(p.type) && !p.commission && !a.second) {
    const edge = { id:p.id, grind:p.results.grind!.score }
    if (!a.first) a.first = edge
    else a.second = edge
  }
  if (p.type !== 0 || p.id !== a.sword?.id) return
  const reasons = p.results.hammer?.reasons ?? []
  a.asides.push(lost ? (p.results.quench?.disposition === 'scrap' ? 'shutter' : 'broken') :
    reasons.includes('tip-overworked') && reasons.includes('base-underworked') ? 'point' :
    reasons.includes('even') ? 'even' : 'shape')
}

// Only public sales carry word to the mill. Keep the actual stamp, even
// after the smith changes their mark or the piece leaves the rack.
export function spreadWord(s: Shop, item) {
  const a = s.apprentice ?? s.independent
  if (!a || a.sale || !item.id || item.m == null || !shortBlade(item.type) || item.commission ||
      !['Common','Fine','Masterwork'].includes(item.quality)) return false
  const renown = awardStanding({shop:s},river,1)
  a.sale = {type:item.type, id:item.id, day:s.day, m:item.m, initials:item.initials ?? '', renown}
  return renown>0
}

export function sellStock(state: Career, index: number) {
  const s = state.shop!
  const {current,underway} = journeyState(state.travel)
  const region = districts.find(d=>d.town===current)?.regionId
  if (underway || !region || !hasTrade(state,current) || !s.items[index] || !cashBid(state,s.items[index],region).remaining) return ''
  const item = take(s,index)
  if (!item) return ''
  return settleCash(state,item,region)
}

export function settleCash(state: Career, item, regionId:string) {
  const s = state.shop!
  const {price:value} = cashBid(state,item,regionId)
  if (!value) return ''
  absorb(s,regionId,item.type)
  post(state,'sales',value,item.name+(item.id ? ' #'+item.id : ''))
  recordDemand(state,regionId,item)
  const news = spreadWord(s,item) ? ' · +1 renown at River Gate' : ''
  rememberMarket(state,item,regionId,value)
  const gain=publicWork(state,item)
  return 'Sold ' + item.name + ' · +' + value + ' silver' + news + (gain?' · Recognition '+(gain>0?'+':'')+gain:'')
}
