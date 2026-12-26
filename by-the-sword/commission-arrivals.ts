import { distinction, restoreIdentity } from './identity'
import { supplyChoices } from './contract-offers'
import { receiveContract } from './contracts'
import { echoReferral } from './echo-witness'
import { prospect } from './relationships'
import { notePayment, type Patronage } from './household'
import { nextNeed } from './customers'
import { draw } from './discovery'
import { daggerWait, invite, learning } from './apprenticeship'
import { acceptedBriefs, eligibleLetters, introductionFor, type Career } from './career'
import { commissionLimit, occupied, hasRoom, received } from './commission-slots'
import { witnessedWin } from './contests'
import { access, requestFor } from './customer-trade'
import { approach } from './influence'
import { secondWatch } from './patrol'
import { introduce, invited, propose, unavailable } from './referrals'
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
  const pending = unsigned.map(b=>({b,copy:b.copyOffer,day:b.enquiry,visit:b.visit}))
  for (const b of unsigned) {
    delete b.copyOffer
    delete b.enquiry
    delete b.visit
  }
  const letters = state.mail.letters.splice(0)
  const pair = state.mail.pair
  delete state.mail.pair
  const supply=state.contracts?.current
  if (supply && !supply.terms) delete state.contracts!.current
  const a = s.apprentice
  if (a?.invitation != null) {
    const invitation = a.invitation
    delete a.invitation
    if (hasRoom(state)) a.invitation = invitation
  }
  for (const {b,copy,day,visit} of pending) if (hasRoom(state)) {
    if (copy) b.copyOffer = copy
    else if (day) {
      b.enquiry = day
      if (visit) b.visit = visit
    }
  }
  for (const o of old) if (!o.due && hasRoom(state)) x.orders.push(o)
  for (const letter of letters) if (hasRoom(state)) state.mail.letters.push(letter)
  if (pair && hasRoom(state)) state.mail.pair = pair
  if (supply && !supply.terms && hasRoom(state)) state.contracts!.current=supply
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
      delete b.visit
      delete b.copyOffer
    }
  }
}

export function clerkAvailable(state:Career) {
  const s=state.shop
  return !!state.mail && !!s?.independent && !learning(s) && s.handForged>=3
}

export function setReturnAfter(state:Career,days:0|7|14) {
  if (!clerkAvailable(state) || ![0,7,14].includes(days)) return false
  if (days) state.mail!.returnAfter=days
  else delete state.mail!.returnAfter
  return true
}

// The desk and the morning post use the same shortlist. Never infer the date
// of a copy request from the original sword's sale or the buyer's first visit.
export function returnDates(state:Career) {
  const dates=new Map<string,number>(), mail=state.mail
  if ((mail?.returnAfter!==7 && mail?.returnAfter!==14) || !clerkAvailable(state)) return dates
  const after=mail.returnAfter
  function add(key:string,day:number) {
    if (Number.isSafeInteger(day) && day>0 && day<=mail!.day) dates.set(key,day+after)
  }
  const signed=acceptedBriefs(state)
  for (const l of mail.letters) {
    if (l.index!==secondWatch && !introductionFor(state,l.index) && !signed.some(j=>j.index===l.index))
      add(String(l.index),l.day)
  }
  if (mail.pair && !state.pairOrder) add('pair',mail.pair)
  for (const b of state.customers?.buyers ?? []) {
    // Returning a visitor's request leaves any introduction on file.
    if (b.accepted || !received(b) || approach(state,b.id)) continue
    if (b.copyOffer) {
      const e=b.copyOffer.copy && b.copyOffer.patronId===b.id && b.copyOffer.evidence
      const r=e && state.customers!.resales?.find(r=>r.dealId===e.dealId && r.itemId===e.itemId &&
        r.fromId===e.source && r.toId===b.id)
      if (r && Number.isSafeInteger(r.minute)) add('personal-'+b.id,1+Math.floor(r.minute/1440))
    } else if (b.enquiry) add('personal-'+b.id,b.enquiry)
  }
  return dates
}

function returnPost(state:Career) {
  const mail=state.mail!, dates=returnDates(state)
  const due=new Set([...dates].filter(([,day])=>day<=mail.day).map(([key])=>key))
  if (!due.size) return
  mail.letters=mail.letters.filter(l=>!due.has(String(l.index)))
  if (due.has('pair')) delete mail.pair
  for (const b of state.customers?.buyers ?? []) if (due.has('personal-'+b.id)) {
    delete b.enquiry
    delete b.visit
    delete b.copyOffer
  }
  mail.returned={day:mail.day,count:due.size}
}

// Only midnight calls this. Spend even a full or quiet day's draw. The
// possible senders below exist only for this decision, never in a save.
export function arrivals(state:Career, expired:Set<number>) {
  const mail = state.mail, s = state.shop!
  if (!mail || mail.day >= s.day) return
  mail.day = s.day
  pruneOffers(state)
  if (mail.returnAfter) returnPost(state)
  if (!hasRoom(state)) return
  const a = s.apprentice
  if (learning(s)) {
    invite(state)
    if (a!.morning || a!.training || a!.invitation != null || a!.edwin==='accepted') return
    // Leave a place for the master's next visit while its lesson is pending.
    if (!state.active && occupied(state)>=commissionLimit-1) return
  }
  const x = s.shift!, world = state.customers, seed = world?.seed ?? 21
  const p=restoreIdentity(state)
  const chance = .36 + Math.min(.06,p.reliability*.003) + Math.min(.04,p.overall*.0004) + Math.min(.16,x.rep*.008) + Math.min(.08,(x.deliveries?.length ?? 0)*.02)
  if (draw(seed,s.day,1) >= chance) return
  const broad=draw(seed,s.day,3)<1/3
  const lead=distinction(s,'renown')
  type Choice={weight:number; type?:number; send:()=>void}
  const choices:Choice[] = []
  const busy = new Set(acceptedBriefs(state).map(j=>j.patronId))
  if (state.contracts?.current) busy.add(state.contracts.current.patronId)
  for (const o of x.orders) busy.add(o.patronId)
  if (state.pairOrder || mail.pair) busy.add('collector')
  for (const b of world?.buyers ?? []) if (received(b)) busy.add(b.id)
  const letters = learning(s) ? [] : eligibleLetters(state)
  for (const j of letters) if (mail.letters.some(l=>l.index===j.index)) busy.add(j.patronId)
  function add(id:string, weight:number, send:()=>void, type?:number) {
    if (!busy.has(id)) choices.push({type,weight:weight+Math.min(3,state.trust?.[id] ?? 0),send})
  }
  for (const o of visitorChoices(s)) {
    if (expired.has(o.id)) continue
    const id = ['osric','edwin','matthias','agnes'][o.id]
    add(id, (o.batches ? 5 : 2) + Math.min(3,Math.max(0,x.relations[o.id])),()=>addVisit(s,o),o.id===2?3:o.id===3?0:undefined)
  }
  // A patron who has seen exceptional high-tier or embellished work can
  // bring more household business. Preserve eligibility and the daily roll.
  const noted=state.archive.some(p=>p.excellent && ((p.tier??1)>=3 || p.treatment))
  for (const job of letters) {
    const referral = introductionFor(state,job.index)
    add(job.patronId,referral || job.cause ? 9 : job.tier>1 ? (noted ? 9 : 6) : 3,
      ()=>mail.letters.push({index:job.index,day:s.day}),job.type)
  }
  if (canOfferPair(state)) add('collector',2,()=>mail.pair=s.day,3)
  if (world && level(s)>=7 && !daggerWait(s,state.travel)) {
    const known = new Map<string,Patronage|undefined>()
    for (const o of x.deliveries ?? []) notePayment(known,o.patronId,o.day,o.pay)
    const sponsors = new Set<string>()
    for (const p of state.archive) if (p.patronId) {
      // Invoiced batches are business accounts, separate from the
      // customer's personal purchases. A credit sale may still be unpaid.
      const invoice=typeof p.orderId==='string' && p.orderId.startsWith('supply-')
      notePayment(known,p.patronId,p.day,invoice ? undefined : p.paid)
      if (p.referral) sponsors.add(p.patronId)
    }
    const introductions = new Map<string,ReturnType<typeof propose>>()
    for (const b of world.buyers) {
      if (!b.sale && !sponsors.has(b.id)) continue
      for (const target of b.contacts) {
        if (busy.has(target) || introductions.has(target)) continue
        const word = propose(state,b.id,target)
        if (word) introductions.set(target,word)
      }
    }
    const personal:Choice[]=[]
    for (const b of world.buyers) {
      if (busy.has(b.id) || unavailable(state,b)) continue
      const word = introductions.get(b.id)
      const regular=known.has(b.id) || b.sale
      const source=word ? 'Recommended by '+world.buyers.find(v=>v.id===word.source)!.name+' · #'+word.itemId :
        echoReferral(state,b) || (regular ? 'Returning customer' : b.met ? 'Met before' : invited(state,b.id) ? 'Introduction' :
        approach(state,b.id) ? 'Witnessed handover' : witnessedWin(state,b) ? 'Cutting contest' :
        state.shipments?.some(g=>g.patronId===b.id && g.status==='answered') ? 'Gift reply' :
        state.travel?.destinations.includes(b.town) ? 'Met at market in '+b.town :
        world.toolDays && (b.town==='Acworth' || b.id==='cenric' || b.id==='ulf') ? 'Tool trade' : '')
      // A distant enquiry grants access to this buyer alone. Preserve
      // story gates, refusals, the supplier and private introductions.
      if (!word && (['wren','wulfric','osric','iven','mara','nell'].includes(b.id) ||
          source==='Tool trade') && access(state,b)) continue
      const {type}=nextNeed(b)
      const offer=prospect(state,b,type,source,broad,known.get(b.id))
      if (!offer || !requestFor(state,{...b,visit:offer.visit},true)) continue
      const {weight,visit}=offer
      // Leave space for first meetings. Merely reading an enquiry
      // shouldn't swamp the next day's pool with the same few names.
      const priority=word ? 9 : regular ? 4 : b.met ? 1 : broad ? 4 : 2
      personal.push({type,weight:weight*priority,send:()=>{
        if (word && !introduce(state,word)) return
        b.enquiry=s.day
        b.visit=visit
        b.met ??= {day:s.day,reason:visit.reason}
      }})
    }
    // Even with 150 regulars, village and named work must still appear.
    const scale=Math.max(1,personal.reduce((n,c)=>n+c.weight,0)/28)
    for (const c of personal) choices.push({...c,weight:c.weight/scale})
  }
  for (const {type,weight,offer} of supplyChoices(state,busy))
    choices.push({type,weight,send:()=>receiveContract(state,offer)})
  // Reserve a third of successful draws for variety when possible.
  // Keep every feasible job if the proposed pool would be empty.
  let pool=choices
  if (broad) {
    const other=choices.filter(c=>c.type!=null && c.type!==lead)
    const types=[...new Set(other.map(c=>c.type))]
    if (types.length) {
      const type=types[Math.floor(draw(seed,s.day,4)*types.length)]
      pool=other.filter(c=>c.type===type)
    }
  } else if (lead!=null) {
    for (const c of choices) if (c.type===lead) c.weight*=1.8
  }
  let ticket = draw(seed,s.day,2)*pool.reduce((sum,o)=>sum+o.weight,0)
  for (const option of pool) if ((ticket-=option.weight)<0) {
    option.send()
    break
  }
}
