import { welcomeClient } from './discovery'
import { acceptedBriefs, firstBriefReturn, eligibleLetters, served, type Career, type Piece } from './career'
import { need, value } from './craft'
import { nextNeed, type Buyer } from './customers'
import { level, types } from './smithy'
import { profiles } from './roster'
import { patrolSale } from './patrol'
import { calendarMinute } from './transactions'
import type { Stage } from './workpiece'

export const goodScore = 75, distantScore = 90
type Word = {
  source:string; dealId:string; itemId:number; minute:number; stage:Stage; score:number
}
export type Invitation = { target:string; voices:Word[]; declinedAt?:number }

export function invitation(state:Career, target:string) {
  return state.customers?.invitations?.find(i => i.target === target)
}

export function patrolmanHome(state:Career) {
  return state.patrol?.standing != null && state.patrol.win && !!patrolSale(state)
}

// Personal work cannot open a story letter or settle the patrol. Apply
// these checks before a visit, an introduction or a contest can grant access.
export function unavailable(state:Career, buyer:Buyer) {
  if (buyer.accepted || buyer.copyOffer) return ''
  const {id} = buyer
  if (id === 'beorn' && !patrolmanHome(state))
    return state.patrol?.standing != null ? 'The patrolman fell at Blackthorn Wood.' : 'Await the patrol’s report after First Light.'
  if (['roan','enid','steward','edric'].includes(id) && !buyer.sale && !(id==='edric' && state.royal) &&
      !state.archive.some(p => p.patronId === id) && ![...acceptedBriefs(state),...eligibleLetters(state)].some(j => j.patronId === id))
    return id === 'edric' ? 'Earn a royal invitation in Commissions.' : 'Unlock this patron’s letter in Commissions.'
  // Early trade leads let a novice plan ahead for a first dagger.
  if (profiles.get(id)?.earlyAccess) return ''
  const {type} = nextNeed(buyer)
  const required = need(type,1)
  return level(state.shop!) < required ? 'Reach Smithing '+required+' for '+types[type].toLowerCase()+' work.' : ''
}

// Read the original orders and receipts. There is no additional settlement
// to replay when a different counter serves the customer first.
export function openToWork(state:Career, id:string) {
  const s = state.shop!
  return state.contracts?.current?.patronId!==id &&
    !state.customers?.buyers.some(b => b.id === id && (b.accepted || b.copyOffer)) &&
    !acceptedBriefs(state).some(j => j.patronId === id) &&
    !s.shift.orders.some(o => o.due && o.patronId === id) && state.pairOrder?.buyer !== id &&
    (firstBriefReturn(state,id) ?? 0) <= s.day
}

function waiting(state:Career, id:string) {
  return !served(state,id) && openToWork(state,id)
}

export function invited(state:Career, id:string) {
  const letter = invitation(state,id)
  return !!letter && letter.declinedAt == null && waiting(state,id)
}

export function spokenToday(state:Career, source:string) {
  const start = (state.shop!.day-1)*1440
  return state.customers?.invitations?.some(i => i.voices.some(v => v.source === source && v.minute >= start))
}

function evidence(state:Career, speaker:Buyer, target:Buyer, minimum:number) {
  const supports = (p:Piece) => p.patronId === speaker.id && p.dealId && p.id && p.m != null &&
    p.day && p.day <= state.shop!.day && (p.paid ?? 0) > 0 &&
    (p.results?.[speaker.stage]?.score ?? 0) >= goodScore &&
    (p.results?.[target.stage]?.score ?? 0) >= minimum
  const repeat = speaker.repeats?.findLast(supports)
  if (repeat) return repeat
  if (speaker.sale && supports(speaker.sale)) return speaker.sale
  // Fit and lateness are already recorded at handover. Iven waits for the patrol.
  return state.archive.find(p => p.referral === true && supports(p) && (p.title !== 'First Light' ||
    (state.patrol?.standing != null && state.patrol.win && patrolSale(state) === p)))
}

export function propose(state:Career, from:string, to:string) {
  const s = state.shop, world = state.customers
  if (!s || !world || from === to || from === 'wren' || (to === 'wren' && !state.demonstration)) return
  const speaker = world.buyers.find(b => b.id === from), target = world.buyers.find(b => b.id === to)
  if (!speaker || !target || !speaker.contacts.includes(to) || !waiting(state,to) || unavailable(state,target) ||
      target.budget < value(target.need.type,1,1) || spokenToday(state,from)) return
  const letter = invitation(state,to)
  if (letter?.declinedAt != null || letter?.voices.some(v => v.source === from)) return
  const piece = evidence(state,speaker,target,speaker.contacts[3] === to ? distantScore : goodScore)
  if (!piece) return
  return {source:from,target:to,dealId:piece.dealId!,itemId:piece.id!,minute:calendarMinute(s),
    stage:target.stage,score:piece.results![target.stage]!.score}
}

export function introduce(state:Career, proposal:Word & {target:string}) {
  const current = propose(state,proposal.source,proposal.target)
  if (!current || JSON.stringify(current) !== JSON.stringify(proposal)) return false
  const {target,...word} = current
  welcomeClient(state,target)
  const prior = invitation(state,target)
  if (prior) prior.voices.push(word)
  else (state.customers!.invitations ??= []).push({target,voices:[word]})
  return true
}

export function declineInvitation(state:Career, letter:Invitation) {
  if (invitation(state,letter.target) !== letter || !invited(state,letter.target)) return false
  letter.declinedAt = calendarMinute(state.shop)
  return true
}
