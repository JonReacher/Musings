import { brokenPromise, personalWork } from './identity'
import type { Career, Piece } from './career'
import { post } from './cashbook'
import { value } from './craft'
import type { Buyer, CustomerRequest } from './customers'
import { distantScore, goodScore, openToWork } from './referrals'
import { profiles } from './roster'
import { calendarMinute } from './transactions'

export const patrons = ['mara','wren'] as const
type Patron = typeof patrons[number]
export const rival = (id:string) => id === 'mara' ? 'wren' : 'mara'
export const showingCost = 12

type Route = {to:Patron; via:string}
export type Audience = {key:string; fee:number; witnesses:string[]; routes:Route[]}
type Report = Route & {
  score?:number
  offer?:'open'|'declined'|'accepted'|'passed'
  decidedAt?:number
  // The deal that prompted the promise, followed by the job that made amends.
  broken?:string
  repairedBy?:string
}
export type Showing = {
  buyer:string; itemId:number; dealId:string; minute:number
  witnesses:string[]; fee:number; reports:Report[]
}

export function pledged(state:Career) {
  return state.customers?.buyers.find(b=>b.accepted?.terms.service)
}

// Bring one local acquaintance for free. Matthias hosts a larger table for
// the buyer's whole circle. Wren allows a single confidant, never a crowd.
export function audiences(state:Career, buyer:Buyer):Audience[] {
  const people = state.customers!.buyers
  // Neither a royal invitation nor the patrolman's survival can be
  // presumed by a guest list. Old receipts must keep the same witnesses.
  const guests = buyer.contacts.filter(id => id !== 'beorn' && id !== 'edric')
  const local = buyer.contacts.slice(0,2).filter(id => guests.includes(id))
  function table(key:string, witnesses:string[], fee:number):Audience {
    const routes:Route[] = []
    for (const to of patrons) {
      if (to === buyer.id) continue
      // A first-hand sighting takes precedence over a messenger. Wren
      // never carries a story. Follow exactly one directed edge.
      const messengers = witnesses.filter(id=>
        id !== 'wren' && people.find(b=>b.id===id)?.contacts.includes(to))
      const via = witnesses.includes(to) ? to :
        messengers.find(id=>people.find(b=>b.id===id)!.contacts[3]!==to) ?? messengers[0]
      if (via) routes.push({to,via})
    }
    return {key,fee,witnesses,routes}
  }
  const choices = local.map(id=>table(id,[id],0))
  if (buyer.id !== 'wren') {
    const tableGuests = [...new Set([...guests,'matthias'])].filter(id=>id!==buyer.id)
    choices.push(table('sponsor',tableGuests,showingCost))
  }
  return choices
}

export function validAudience(state:Career, buyer:Buyer, choice:Audience) {
  const current = audiences(state,buyer).find(a=>a.key===choice.key)
  return !!current && state.silver >= current.fee && JSON.stringify(choice) === JSON.stringify(current)
}

function findReport(state:Career, id:string, test:(r:Report)=>boolean) {
  const events = state.customers?.showings
  if (!events || (id!=='mara' && id!=='wren')) return
  for (let i=events.length-1;i>=0;i--) {
    const event = events[i]
    const report = event.reports.find(r=>r.to===id && test(r))
    if (report) return {event,report}
  }
}

export const approach = (state:Career, id:string) => findReport(state,id,r=>r.offer==='open')
export const grievance = (state:Career, id:string) => findReport(state,id,r=>!!r.broken && !r.repairedBy)

// Service is a second price on a normal request. Leave ordinary access,
// previously agreed terms, personal trust and public standing alone.
export function serviceTerms(state:Career, buyer:Buyer, job?:CustomerRequest):CustomerRequest|undefined {
  if (!job || job.copy || job.masterwork || buyer.accepted || !openToWork(state,buyer.id) ||
      pledged(state) || grievance(state,buyer.id) || job.price >= job.budget) return
  const lead = approach(state,buyer.id)
  if (!lead) return
  const {event,report} = lead
  // Mara pays her personal purse for first call at Tier I. The household
  // covers the increase in the weapon's Fine value as the design improves.
  const type = job.need.type
  const increase = value(type,job.tier ?? 1,2) - value(type,1,2)
  const price = Math.min(job.budget,job.budget - profiles.get(buyer.id)!.household + increase)
  if (price <= job.price) return
  return {...job,service:event.dealId,minimum:distantScore,price,
    evidence:{source:report.via,itemId:event.itemId,dealId:event.dealId,score:report.score}}
}

export function answer(state:Career, id:string, dealId:string, decision:'declined'|'accepted'|'passed') {
  const lead = approach(state,id)
  if (!lead || lead.event.dealId !== dealId) return false
  lead.report.offer = decision
  lead.report.decidedAt = calendarMinute(state.shop)
  return true
}

// Called only after claiming a numbered, signed piece. The order still
// exists here, so a delivery can be distinguished from a stock sale.
export function recordShowing(state:Career, buyer:Buyer, piece:Piece, audience?:Audience) {
  const world = state.customers!
  const terms = buyer.accepted?.terms
  const lead = approach(state,buyer.id)
  if (lead) answer(state,buyer.id,lead.event.dealId,'passed')
  const hurt = grievance(state,buyer.id)
  if (hurt && terms && !terms.service && !terms.copy && personalWork(piece) &&
      (piece.results?.[buyer.stage]?.score ?? 0) >= distantScore) hurt.report.repairedBy = piece.dealId
  if (!audience) return

  const {witnesses,fee,routes} = audience
  const promise = pledged(state)
  const reports = routes.map(({to,via}):Report=>{
    const patron = world.buyers.find(b=>b.id===to)!
    const witness = world.buyers.find(b=>b.id===via)!
    const score = piece.results?.[patron.stage]?.score
    const report:Report = {to,via,...(score != null && {score})}
    if (promise?.id===to && buyer.id===rival(to)) {
      if (!grievance(state,to)) report.broken = promise.accepted!.terms.service
    } else if (!approach(state,to) && !grievance(state,to) && promise?.id!==to &&
        score != null && score >= (witness.contacts[3]===to ? distantScore : goodScore)) {
      report.offer = 'open'
    }
    return report
  })
  if (reports.some(r=>r.broken)) brokenPromise(state,'Broken pledge · #'+piece.id)
  post(state,'expenses',-fee,'Showing · #'+piece.id)
  ;(world.showings ??= []).push({buyer:buyer.id,itemId:piece.id!,dealId:piece.dealId!,
    minute:calendarMinute(state.shop),witnesses:[...witnesses],fee,reports})
}

// Portable saves carry observations, never executable invitations. Reject
// invented links and dangling deals before the book can display them.
export function validShowings(state:Career) {
  const world = state.customers
  if (!world) return true
  const promises = world.buyers.filter(b=>b.accepted?.terms?.service)
  if (world.showings === undefined) return !promises.length
  if (!state.shop || !Array.isArray(world.showings) || promises.length>1) return false
  const receipts = new Map(world.buyers.flatMap(b=>[b.sale,...(b.repeats ?? [])]
    .filter(p=>p?.dealId).map(p=>[p!.dealId!,p!] as const)))
  const seen = new Set<string>()
  const accepted = new Set<string>()
  const pending = new Set<string>()
  const now = calendarMinute(state.shop)
  for (const event of world.showings) {
    const b = world.buyers.find(b=>b.id===event?.buyer)
    const p = receipts.get(event?.dealId)
    if (!b || !p || p.id!==event.itemId || p.patronId!==b.id || p.m==null || !p.paid ||
        seen.has(event.dealId) || !Number.isSafeInteger(event.minute) || event.minute>now ||
        Math.floor(event.minute/1440)+1!==p.day || !Array.isArray(event.reports)) return false
    seen.add(event.dealId)
    const table = audiences(state,b).find(a=>a.fee===event.fee &&
      JSON.stringify(a.witnesses)===JSON.stringify(event.witnesses))
    if (!table || table.routes.length!==event.reports.length) return false
    for (const [i,{to,via}] of table.routes.entries()) {
      const r = event.reports[i]
      const stage = world.buyers.find(b=>b.id===to)!.stage
      if (r?.to!==to || r.via!==via || r.score!==p.results?.[stage]?.score) return false
      if (r.offer!==undefined) {
        const witness = world.buyers.find(b=>b.id===via)!
        if (!['open','declined','accepted','passed'].includes(r.offer) || r.broken ||
            (r.score ?? 0)<(witness.contacts[3]===to ? distantScore : goodScore)) return false
        if (r.offer==='open') {
          if (pending.has(to) || r.decidedAt!==undefined) return false
          pending.add(to)
        } else if (!Number.isSafeInteger(r.decidedAt) || r.decidedAt!<event.minute || r.decidedAt!>now) return false
        if (r.offer==='accepted') accepted.add(to+'/'+event.dealId)
      }
      if (r.broken!==undefined && (!accepted.has(to+'/'+r.broken) || b.id!==rival(to))) return false
      if (r.repairedBy!==undefined) {
        // Honour completed repairs in saves from when any non-copy qualified.
        const repair = receipts.get(r.repairedBy)
        const job = repair?.agreement?.terms
        if (!r.broken || !job || job.service || job.copy || repair?.patronId!==to || repair.masterId ||
            (repair.results?.[stage]?.score ?? 0)<distantScore) return false
      }
    }
  }
  return promises.every(b=>accepted.has(b.id+'/'+b.accepted!.terms.service))
}
