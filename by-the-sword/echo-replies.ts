import { journeyState, type Kingdom } from './atlas/roads'
import type { Career } from './career'
import { post } from './cashbook'
import { lots } from './craft'
import { admit, draw, hasTrade, knows, learn } from './discovery'
import { openClaim } from './echo-witness'
import { keyOf, sources, type Echo, type Reply } from './echoes'
import { inspectPass, type Pass } from './grind'
import { acclaim } from './identity'
import { spareStamina, spareStock } from './opening'
import { partName } from './partNames'
import { profiles } from './roster'
import { slots, types } from './smithy'
import { advanceWork } from './shift'
import { buybackFor } from './sword-history'
import { trades } from './traditions'
import { calendarMinute } from './transactions'
import type { Challenge } from './workpiece'

export const repairSettings:Challenge={difficulty:1,ceiling:2,stamina:14,minutes:75,wideWheel:true,timing:{version:2,fraction:1}}
export const repairCost=3
export const inquiryFee=2
export const exhibitionCost=24

// An exhibition changes where the signature is known. For a patron who
// already trades everywhere, the host offers instruction in a useful style.
function host(state:Career,e:Echo) {
  const w=state.customers!, s=state.shop!
  const type=sources(state).get(keyOf(e))!.item!.type!
  const origin=w.buyers.find(b=>b.id===e.patron)
  const ties=origin?.contacts.map(id=>profiles.get(id)!.town) ?? []
  const peers=(Object.keys(trades) as Kingdom[]).filter(t=>trades[t].type===type)
  const towns=[...new Set([...ties.reverse(),...peers,e.town])]
  const town=towns.find(t=>!hasTrade(state,t)) ?? towns[0]
  if (!hasTrade(state,town)) return {town,invite:town}
  const candidates=slots[type].flatMap((_,slot)=>[7,8,9].map(part=>({slot,part})))
    .filter(({slot,part})=>!knows(s,type,slot,part) && (part!==10 ||
      !Object.values(trades).some(t=>t.type===type && t.slot===slot)))
  const lesson=candidates[Math.floor(draw(w.seed,e.id!,2370)*candidates.length)]
  return {town,lesson}
}

export function termsFor(state:Career,e:Echo) {
  const s=state.shop, world=state.customers
  if (!s?.shift || !world || !s.discovery || !e.id || !state.echoes?.letters.includes(e) ||
      !openClaim(e) || e.day>s.day || e.day+14<s.day) return
  const item=sources(state).get(keyOf(e))?.item
  if (!item || buybackFor(state,item) || s.items.some(p=>p.id===e.id)) return
  const {current,underway}=journeyState(state.travel)
  if (current!=='Acworth' || underway) return
  return {
    key:keyOf(e), day:e.day, minute:calendarMinute(s), issue:e.issue,
    section:e.variant%3, id:e.id, type:item.type!,
    examined:!!e.examined, price:Math.max(4,Math.ceil((item.paid??18)/5)),
    canRepair:state.silver>=repairCost && spareStamina(s)>=repairSettings.stamina &&
      spareStock(s,1)>=1 && !s.pending.length,
    ...(e.issue==='invitation' && {host:host(state,e)}),
  }
}

type Quote=NonNullable<ReturnType<typeof termsFor>>

// Revalidate the same letter, terms, day and current custody just before
// spending. Reading, previewing and backing out of the wheel are free.
function currentLetter(state:Career,q:Quote) {
  const e=state.echoes?.letters.find(x=>keyOf(x)===q.key && x.day===q.day)
  if (e && JSON.stringify(termsFor(state,e))===JSON.stringify(q)) return e
}

export function examine(state:Career,q:Quote) {
  const e=currentLetter(state,q)
  if (!e || e.examined || e.issue==='invitation' || e.issue==='wear' || state.silver<inquiryFee) return false
  post(state,'expenses',-inquiryFee,'Examine #'+e.id)
  e.examined=state.shop!.day
  return true
}

export function answerEcho(state:Career,q:Quote,choice:Exclude<Reply['choice'],'lapsed'>,pass?:Pass) {
  const e=currentLetter(state,q)
  if (!e) return false
  const s=state.shop!, p=sources(state).get(q.key)!.item!
  const receipt:Reply={day:s.day,choice,trust:0,silver:0,fame:0}
  let credit=0
  const invite=e.issue==='invitation'
  if (choice==='restore' || choice==='repair') {
    if (!q.canRepair || invite || !pass || (choice==='restore')!==(e.issue==='wear')) return false
    const result=inspectPass(pass,q.section,repairSettings)
    receipt.score=result.score
    receipt.restored=result.acceptable
    receipt.silver=-repairCost
    receipt.trust=result.acceptable?2:0
    credit=result.acceptable ? result.score===100 ? 4:2 : 0
    s.stock[1]--
    lots(s)
    s.stamina-=repairSettings.stamina
  } else if (choice==='pay') {
    if (invite || e.issue==='wear' || state.silver<q.price) return false
    receipt.silver=-q.price
    receipt.trust=1
  } else if (choice==='exhibit') {
    if (!invite || !q.host || state.silver<exhibitionCost) return false
    receipt.silver=-exhibitionCost
    credit=5
    const {town,invite:invitation,lesson}=q.host
    const from='Exhibition of #'+q.id+' · '+town
    if (invitation && admit(state,invitation,from)) receipt.invite=invitation
    if (lesson && learn(s,q.type,lesson.slot,lesson.part,from))
      receipt.lesson=partName(q.type,lesson.slot,lesson.part)+' '+types[q.type].toLowerCase()+' '+slots[q.type][lesson.slot].toLowerCase()
  } else if (choice==='lend') {
    if (!invite || !e.patron) return false
    receipt.trust=2
    const b=state.customers!.buyers.find(b=>b.id===e.patron)
    const contact=b && b.contacts.find(id=>id!=='wren' && id!=='wulfric' && !state.customers!.buyers.find(b=>b.id===id)?.sale)
    if (contact) e.word=contact
  } else if (choice==='refuse') {
    if (invite || e.issue==='wear') return false
    if (e.issue==='fault') {
      credit=-3
      receipt.trust=-1
    }
  } else if (choice!=='keep' || !(invite || e.issue==='wear')) return false
  if (receipt.trust) {
    const old=e.patron ? state.trust?.[e.patron] ?? 0 : 0
    receipt.trust=e.patron ? Math.max(-old,receipt.trust) : 0
    if (receipt.trust) (state.trust ??= {})[e.patron!]=old+receipt.trust
  }
  const label=choice==='pay'?'Compensation':choice==='refuse'?'Disputed work':
    choice==='exhibit'?'Exhibition':choice==='restore'?'Restoration':'Repair'
  if (receipt.silver) post(state,'expenses',receipt.silver,label+' · #'+q.id)
  receipt.fame=acclaim(state,p,credit,label)
  e.reply=receipt
  // Commit the reply first. Overnight work must not expire the same case.
  if (receipt.score!=null) advanceWork(state,repairSettings.minutes)
  return true
}
