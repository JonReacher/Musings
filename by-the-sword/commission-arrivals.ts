import { draw } from './discovery'
import { daggerWait, invite, learning } from './apprenticeship'
import { acceptedBriefs, eligibleLetters, introductionFor, type Career } from './career'
import { commissionLimit, occupied, hasRoom, received } from './commission-slots'
import { witnessedWin } from './contests'
import { requestFor } from './customer-trade'
import { approach } from './influence'
import { introduce, invited, propose } from './referrals'
import { canOfferPair } from './set-trade'
import { addVisit, offers as village, visitorChoices } from './shift'
import { level } from './smithy'

// On old careers keep signed promises, including any over the new limit.
// Discard excess unsigned business, never put it in a waiting list.
export function restoreMail(state:Career) {
  const s = state.shop!, x = s.shift!
  state.mail ??= {day:s.day,letters:[]}
  if (occupied(state)<=commissionLimit) {
    pruneOffers(state)
    return
  }
  const old = village(s)
  x.orders = old.filter(o=>o.due)
  const unsigned = state.customers?.buyers.filter(b=>!b.accepted && received(b)) ?? []
  const pending = unsigned.map(b=>({b,copy:b.copyOffer,day:b.enquiry}))
  for (const b of unsigned) {
    delete b.copyOffer
    delete b.enquiry
  }
  const letters = state.mail.letters.splice(0)
  const pair = state.mail.pair
  delete state.mail.pair
  const a = s.apprentice
  if (a?.invitation != null) {
    const invitation = a.invitation
    delete a.invitation
    if (hasRoom(state)) a.invitation = invitation
  }
  for (const {b,copy,day} of pending) if (hasRoom(state)) {
    if (copy) b.copyOffer = copy
    else if (day) b.enquiry = day
  }
  for (const o of old) if (!o.due && hasRoom(state)) x.orders.push(o)
  for (const letter of letters) if (hasRoom(state)) state.mail.letters.push(letter)
  if (pair && hasRoom(state)) state.mail.pair = pair
  pruneOffers(state)
}

// Eligibility changes can retire unsigned work, but never refill the board.
export function pruneOffers(state:Career) {
  const s = state.shop!, mail = state.mail
  if (!mail) return
  s.shift!.orders = village(s)
  if (mail.letters.length) {
    const eligible = eligibleLetters(state)
    mail.letters = mail.letters.filter(l=>eligible.some(j=>j.index===l.index))
  }
  if (mail.pair && !canOfferPair(state)) delete mail.pair
  for (const b of state.customers?.buyers ?? []) {
    if (!b.accepted && received(b) && !requestFor(state,b)) {
      delete b.enquiry
      delete b.copyOffer
    }
  }
}

// Only midnight calls this. Spend even a full or quiet day's draw. The
// possible senders below exist only for this decision, never in a save.
export function arrivals(state:Career, expired:Set<number>) {
  const mail = state.mail, s = state.shop!
  if (!mail || mail.day >= s.day) return
  mail.day = s.day
  pruneOffers(state)
  if (!hasRoom(state)) return
  const a = s.apprentice
  if (learning(s)) {
    invite(state)
    if (a!.morning || a!.training || a!.invitation != null || a!.edwin==='accepted') return
    // Leave a place for the master's next visit while its lesson is pending.
    if (!state.active && occupied(state)>=commissionLimit-1) return
  }
  const x = s.shift!, world = state.customers, seed = world?.seed ?? 21
  const chance = .36 + Math.min(.16,x.rep*.008) + Math.min(.08,(x.deliveries?.length ?? 0)*.02)
  if (draw(seed,s.day,1) >= chance) return
  const choices:{weight:number; send:()=>void}[] = []
  const busy = new Set(acceptedBriefs(state).map(j=>j.patronId))
  for (const o of x.orders) busy.add(o.patronId)
  if (state.pairOrder || mail.pair) busy.add('collector')
  for (const b of world?.buyers ?? []) if (received(b)) busy.add(b.id)
  const letters = learning(s) ? [] : eligibleLetters(state)
  for (const j of letters) if (mail.letters.some(l=>l.index===j.index)) busy.add(j.patronId)
  function add(id:string, weight:number, send:()=>void) {
    if (!busy.has(id)) choices.push({weight:weight+Math.min(3,state.trust?.[id] ?? 0),send})
  }
  for (const o of visitorChoices(s)) {
    if (expired.has(o.id)) continue
    const id = ['osric','edwin','matthias','agnes'][o.id]
    add(id, (o.batches ? 5 : 2) + Math.min(3,Math.max(0,x.relations[o.id])),()=>addVisit(s,o))
  }
  // A patron who has seen exceptional high-tier or embellished work can
  // bring more household business. Preserve eligibility and the daily roll.
  const noted=state.archive.some(p=>p.excellent && ((p.tier??1)>=3 || p.treatment))
  for (const job of letters) {
    const referral = introductionFor(state,job.index)
    add(job.patronId,referral || job.cause ? 9 : job.tier>1 ? (noted ? 9 : 6) : 3,
      ()=>mail.letters.push({index:job.index,day:s.day}))
  }
  if (canOfferPair(state)) add('collector',2,()=>mail.pair=s.day)
  if (world && level(s)>=7 && !daggerWait(s,state.travel)) {
    const known = new Set<string>((x.deliveries ?? []).map(o=>o.patronId))
    for (const p of state.archive) if (p.patronId) known.add(p.patronId)
    const introductions = new Map<string,ReturnType<typeof propose>>()
    for (const b of world.buyers) {
      if (!b.sale?.agreement && !b.repeats?.some(r=>r.agreement) &&
          !state.archive.some(p=>p.patronId===b.id && p.referral)) continue
      for (const target of b.contacts) {
        if (busy.has(target) || introductions.has(target)) continue
        const word = propose(state,b.id,target)
        if (word) introductions.set(target,word)
      }
    }
    for (const b of world.buyers) {
      if (busy.has(b.id)) continue
      const word = introductions.get(b.id)
      if (!word && !b.sale && !known.has(b.id) && !invited(state,b.id) && !approach(state,b.id) &&
          !witnessedWin(state,b) && !(b.town==='Acworth' && world.toolDays)) continue
      const request = requestFor(state,b,!!word)
      if (!request) continue
      add(b.id,word ? 6 : b.sale ? 4 : 1,()=>{
        if (word && !introduce(state,word)) return
        b.enquiry = s.day
      })
    }
  }
  let ticket = draw(seed,s.day,2)*choices.reduce((sum,o)=>sum+o.weight,0)
  for (const option of choices) if ((ticket-=option.weight)<0) {
    option.send()
    break
  }
}
