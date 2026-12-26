import { spreadWord } from './apprenticeship'
import { journeyState } from './atlas/roads'
import type { Career, Piece } from './career'
import { post } from './cashbook'
import { hasRoom } from './commission-slots'
import { allowance, warrants, type Proposal } from './contract-offers'
import { ranks, value } from './craft'
import { availableStock } from './customer-trade'
import { admit, draw, hasTrade, knows, learn } from './discovery'
import { rival, yieldBid } from './houses'
import { brokenPromise, publicWork } from './identity'
import { names } from './marks'
import { partName } from './partNames'
import { transferRecord } from './provenance'
import { profiles } from './roster'
import { collection } from './set-trade'
import { grade, slots } from './smithy'
import { committedElsewhere } from './sword-history'
import { awardStanding, claimItem, orderReward, river } from './transactions'

export type Choice = { size:'trial'|'full'|'weekly'; minimum:number; method:'cash'|'credit'|'barter' }
type Terms = Choice & {
  orderId:string; signed:number; count:number; lots:number; firstDue:number
  unit:number; deposit:number; deduction:number; extensionCost:number
}
type Load = {
  day:number; dealId:string; ids:number[]; balance:number; paid?:number; cashInstead?:true
}
export type Contract = Proposal & {
  terms?:Terms; loads:Load[]; extended?:number
}
export type Closed = Contract & {
  terms:Terms; closed:number; outcome:'fulfilled'|'released'|'missed'; debt:number
}
export type Contracts = {current?:Contract; history:Closed[]; next?:number}

export const orderId=(q:Proposal)=>'supply-'+q.day+'-'+q.patronId
export const client=(q:Proposal)=>profiles.get(q.patronId)!
export const replyBy=(q:Proposal)=>q.day+3
const atHome=(state:Career)=>{
  const {underway,current}=journeyState(state.travel)
  return !underway && current==='Acworth'
}

// The single commission draw is the only caller. No slot is reserved for a
// future renewal. An accepted weekly schedule is one continuous promise.
export function receiveContract(state:Career, offer:Proposal) {
  const b=state.customers?.buyers.find(v=>v.id===offer.patronId)
  if (!b || !hasRoom(state) || state.contracts?.current || state.contracts?.history[0]?.debt ||
      offer.day!==state.shop?.day || (state.contracts?.next ?? 0)>offer.day) return
  b.met ??= {day:offer.day,reason:'Supply contract · '+warrants[b.id].title}
  const book=state.contracts ??= {history:[]}
  book.current={...offer,loads:[]}
}

export function priceContract(q:Proposal, day:number, {size,minimum,method}:Choice):Terms|undefined {
  if (!['trial','full','weekly'].includes(size) || !['cash','credit','barter'].includes(method) ||
      minimum!==q.minimum && minimum!==q.maximum || size==='weekly' && q.weeks<2 ||
      day<q.day || day>replyBy(q)) return
  const lots=size==='weekly' ? q.weeks : 1
  const count=size==='trial'?2 : size==='weekly'?q.quantity-1 : q.quantity
  const {type}=warrants[q.patronId]
  const base=value(type,q.tier,minimum)
  const rate=q.rate+(lots>1?6:size==='trial'?-6:0)+(method==='credit'?12:0)
  const unit=Math.max(1,Math.round(base*(1+rate/100))-(q.rival?.discount ?? 0))
  const lot=unit*count
  // Hold a single advance against the final lot. Earlier lots are paid in
  // full. A missed deadline cannot take yesterday's weapons back out of use.
  const deposit=Math.floor(lot/4)
  const deduction=method==='barter' ? Math.min(Math.round(allowance(q)*.75),Math.floor(lot/2)) : 0
  const days=lots>1 ? 7 : count+(type===0?3:2)
  return {orderId:orderId(q),signed:day,size,method,minimum,count,lots,unit,deposit,deduction,
    firstDue:day+days-1,extensionCost:Math.max(2,Math.ceil(lot*.1))}
}

export function sealContract(state:Career, quote:Terms) {
  const q=state.contracts?.current
  if (!q || q.terms || !atHome(state)) return false
  const terms=priceContract(q,state.shop!.day,quote)
  if (!terms || JSON.stringify(terms)!==JSON.stringify(quote)) return false
  if (q.pattern) {
    const {type,slot,part}=q.pattern
    if (!knows(state.shop!,type,slot,part) &&
        !learn(state.shop!,type,slot,part,client(q).name+' · '+warrants[q.patronId].title)) return false
  }
  q.terms=terms
  post(state,'deposits',terms.deposit,client(q).name+' · supply advance')
  return true
}

function lostBid(state:Career,q:Contract) {
  if (q.rival && !rival(state,client(q).town).owned) yieldBid(state,q.rival.name)
}

export function declineContract(state:Career,q:Contract) {
  const book=state.contracts
  if (!book || book.current!==q || q.terms) return false
  lostBid(state,q)
  book.next=state.shop!.day+3
  delete book.current
  return true
}

// The first window opens at signature. An extension moves this closing
// date and all later windows, never a date already met.
export function windowFor(q:Contract,n=q.loads.length) {
  const t=q.terms!
  const end=(i:number)=>t.firstDue+7*i+(q.extended!=null && q.extended<=i?3:0)
  return {opens:n ? end(n-1)+1 : t.signed, due:end(n)}
}

export function extendContract(state:Career,q:Contract) {
  const t=q.terms
  if (state.contracts?.current!==q || !t || q.extended!=null || !atHome(state) ||
      state.shop!.day>windowFor(q).due || state.silver<t.extensionCost) return false
  q.extended=q.loads.length
  post(state,'expenses',-t.extensionCost,client(q).name+' · three extra days')
  return true
}

function finish(state:Career,q:Contract,outcome:Closed['outcome']) {
  const book=state.contracts!, day=state.shop!.day, terms=q.terms!
  const record:Closed={...q,terms,closed:day,outcome,debt:0}
  book.history.unshift(record)
  delete book.current
  book.next=day+(outcome==='fulfilled'?2:7)
  if (outcome==='fulfilled') return
  const {name,regionId,id}=client(q)
  const refund=Math.min(terms.deposit,state.silver)
  record.debt=terms.deposit-refund
  post(state,'deposits',-refund,name+' · returned advance')
  const trust=state.trust ??= {}
  trust[id]=Math.max(0,(trust[id] ?? 0)-1)
  awardStanding(state,regionId,-1)
  brokenPromise(state,name+' · broken supply contract')
  lostBid(state,q)
}

export function releaseContract(state:Career,q:Contract) {
  if (state.contracts?.current!==q || !q.terms || !atHome(state)) return false
  finish(state,q,'released')
  return true
}

export function repayContract(state:Career,quoted:Closed) {
  if (!quoted?.debt || state.contracts?.history[0]!==quoted || !atHome(state) ||
      state.silver<quoted.debt) return false
  post(state,'deposits',-quoted.debt,client(quoted).name+' · balance of advance')
  quoted.debt=0
  return true
}

export function fits(q:Proposal,minimum:number,p:Piece) {
  const {type}=warrants[q.patronId]
  if (p.type!==type || p.m==null || !names[p.m] || p.parts?.length!==slots[type].length ||
      !p.parts.every((v,i)=>partName(type,i,v))) return 'Needs a signed piece'
  if ((p.tier ?? 0)<q.tier || Math.max(...p.parts.map(grade))!==p.tier) return 'Below tier'
  if (ranks.indexOf(p.quality!)<minimum) return 'Below grade'
  if (q.pattern && p.parts[q.pattern.slot]!==q.pattern.part) return 'Different drawing'
  if (q.example && p.parts[q.example.slot]!==q.example.part) return 'Different fitting'
  return ''
}

function soldIds(state:Career) {
  return new Set([
    ...collection(state).map(p=>p.id),
    ...(state.customers?.buyers ?? []).flatMap(b=>b.barter?[b.barter.weapon.id]:[]),
    ...(state.shop?.discovery?.exchanges ?? []).map(e=>e.weapon.id),
  ])
}

export function contractStock(state:Career,q:Proposal,minimum:number) {
  const candidates=availableStock(state,warrants[q.patronId].type)
  if (!candidates.length) return []
  const ids=soldIds(state)
  return candidates
    .filter(p=>!ids.has(p.id) && !committedElsewhere(state,p.id) && !p.firstOwner &&
      !p.history?.some(entry=>'dealId' in entry))
    .map(item=>({item,reason:fits(q,minimum,item)}))
    .sort((a,b)=>Number(!!a.reason)-Number(!!b.reason) || a.item.value-b.item.value || a.item.id-b.item.id)
}

export function paymentOwned(state:Career,q:Proposal) {
  const p=q.payment
  if (p.kind==='charter') return hasTrade(state,client(q).town)
  if (p.kind==='drawing') return knows(state.shop!,p.drawing.type,p.drawing.slot,p.drawing.part)
  return (state.shop!.discovery!.supplies[p.id] ?? 0)>=1_000_000
}

function award(state:Career,q:Proposal) {
  const p=q.payment, s=state.shop!
  const from=client(q).name+' · '+warrants[q.patronId].title
  if (p.kind==='drawing') learn(s,p.drawing.type,p.drawing.slot,p.drawing.part,from)
  else if (p.kind==='charter') admit(state,client(q).town,from)
  else {
    const stock=s.discovery!.supplies
    stock[p.id]=(stock[p.id] ?? 0)+1
  }
}

export function quoteDelivery(state:Career, ids:number[]) {
  const q=state.contracts?.current, t=q?.terms, day=state.shop!.day
  if (!q || !t || !atHome(state) || ids.length!==t.count || new Set(ids).size!==ids.length ||
      day<windowFor(q).opens || day>windowFor(q).due || q.loads.length>=t.lots) return
  const stock=contractStock(state,q,t.minimum)
  const items=ids.map(id=>stock.find(p=>p.item.id===id && !p.reason)?.item)
  if (items.some(item=>!item)) return
  const last=q.loads.length===t.lots-1
  const grant=last && !!t.deduction && !paymentOwned(state,q)
  const balance=t.unit*t.count-(last?t.deposit:0)-(grant?t.deduction:0)
  return {day,orderId:t.orderId,index:q.loads.length,ids:[...ids],last,grant,balance,
    value:items.reduce((n,p)=>n+p.value,0), due:windowFor(q).due, serial:(state.dealSerial ?? 0)+1}
}

type DeliveryQuote=NonNullable<ReturnType<typeof quoteDelivery>>

// Quotes are read-only and keyed by permanent item IDs. Recheck the whole lot
// before claiming the first piece. One deal, one payment, one public promise.
export function deliverContract(state:Career, quote:DeliveryQuote) {
  const now=quoteDelivery(state,quote.ids)
  if (!now || JSON.stringify(quote)!==JSON.stringify(now) || !Number.isSafeInteger(now.serial)) return false
  const q=state.contracts!.current!, t=q.terms!, s=state.shop!
  const {id,regionId,name}=client(q)
  const pieces=now.ids.map(i=>claimItem(s,i)!)
  const dealId='deal-'+(state.dealSerial=now.serial)
  const first=pieces.some(p=>spreadWord(s,p)) && regionId===river ? 1 : 0
  const standing=first+awardStanding(state,regionId,orderReward(pieces)-first)
  const title=warrants[id].title+' · lot '+(now.index+1)
  const gross=now.balance+(now.last?t.deposit:0)
  const records=pieces.map((p,i)=>{
    publicWork(state,p,id,i===0)
    const lead=i===0 && now.last
    return {...transferRecord(p,dealId,now.day,name),title,client:name,patronId:id,regionId,
      orderId:t.orderId,day:now.day,gain:0,standing:i===0?standing:0,
      paid:Math.floor(gross/t.count)+Number(i<gross%t.count),
      ...(lead && {trustGain:1,referral:pieces.every(item=>item.results?.[client(q).stage]?.score>=75)})}
  })
  state.archive.unshift(...records)
  const load:Load={day:now.day,dealId,ids:now.ids,balance:now.balance}
  q.loads.push(load)
  if (t.method!=='credit') {
    post(state,'sales',load.balance,name+' · '+title)
    load.paid=now.day
  }
  if (now.last) {
    if (now.grant) award(state,q)
    else if (t.deduction) load.cashInstead=true
    const trust=state.trust ??= {}
    trust[id]=(trust[id] ?? 0)+1
    finish(state,q,'fulfilled')
  }
  return true
}

// Only delivered invoices survive closure. Even a broken promise cannot
// erase a balance for work already supplied. A rider can run two days late.
export function settlementDay(seed:number,q:Contract,n:number) {
  const load=q.loads[n]
  if (q.terms!.method!=='credit') return load.day
  const delayed=draw(seed,q.day,6500+n)<q.risk/100
  return load.day+3+(delayed?2:0)
}

function outstanding(state:Career) {
  const book=state.contracts
  if (!book) return []
  // Newest first. Settlements take at most five days.
  const recent=book.current?[book.current]:[]
  for (const c of book.history) {
    if (c.closed<state.shop!.day-5) break
    recent.push(c)
  }
  return recent.flatMap(q=>q.loads.flatMap((load,i)=>load.paid==null ?
    [{q,load,due:settlementDay(state.customers!.seed,q,i)}] : []))
}

export function contractAccount(state:Career) {
  const q=state.contracts?.current, past=state.contracts?.history[0]
  const unpaid=outstanding(state)
  const next=unpaid.length?Math.min(...unpaid.map(({load,due})=>
    state.shop!.day<load.day+3?load.day+3:due)):undefined
  return {
    client:q ? client(q).name : past?.debt ? client(past).name : undefined,
    deposit:q?.terms?.deposit ?? 0, due:q?.terms ? windowFor(q).due : undefined,
    receivable:unpaid.reduce((n,p)=>n+p.load.balance,0), paymentDay:next, debt:past?.debt ?? 0,
  }
}

export function advanceContracts(state:Career) {
  const s=state.shop!, q=state.contracts?.current
  for (const {q:invoice,load,due} of outstanding(state)) {
    if (s.day<due) continue
    post(state,'sales',load.balance,client(invoice).name+' · '+load.dealId+' paid')
    load.paid=s.day
  }
  if (!q) return
  if (q.terms) {
    if (s.day>windowFor(q).due) finish(state,q,'missed')
  } else if (s.day>replyBy(q)) declineContract(state,q)
}

export { validContracts } from './contract-save'
