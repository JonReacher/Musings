import type { Career, Piece } from './career'
import { allowance, goodsFor, privateStyle, warrants } from './contract-offers'
import { client, fits, priceContract, replyBy, settlementDay, windowFor, type Closed, type Contract } from './contracts'
import { value } from './craft'
import { knows } from './discovery'
import { houses } from './houses'
import { partName } from './partNames'
import { grade } from './smithy'
import { collection } from './set-trade'
import { committedElsewhere, handedOver } from './sword-history'
import { trades } from './traditions'

const integer=(n:unknown,min:number,max:number)=>Number.isSafeInteger(n) && (n as number)>=min && (n as number)<=max
const positive=(n:unknown)=>integer(n,1,Number.MAX_SAFE_INTEGER)
const deal=(v:string)=>typeof v==='string' && /^deal-[1-9]\d*$/.test(v) && positive(Number(v.slice(5)))

function validOffer(state:Career,q:Contract) {
  if (!q || typeof q.patronId!=='string' || !Object.hasOwn(warrants,q.patronId) ||
      !integer(q.day,1,state.shop!.day) || !integer(q.tier,1,5) ||
      !integer(q.minimum,1,2) || !integer(q.maximum,q.minimum,q.minimum+1) ||
      !integer(q.weeks,1,3) || !integer(q.quantity,3,5) ||
      !integer(q.rate,-10,50) || !integer(q.risk,0,100) || typeof q.repeat!=='boolean' ||
      (q.market!==undefined && (typeof q.market!=='string' || q.market.length>100)) ||
      !Array.isArray(q.loads) || !q.payment) return false
  const {type}=warrants[q.patronId], {town}=client(q), v=q.payment
  if (q.rival!==undefined && (!q.rival || q.rival.name!==houses[town].name ||
      trades[town].type!==type || !integer(q.rival.discount,1,6))) return false
  const e=q.example
  if (e!==undefined && (!e || !positive(e.id) || !integer(e.slot,0,3) || !integer(e.part,1,10) ||
      grade(e.part)>q.tier || !knows(state.shop!,type,e.slot,e.part))) return false
  const p=q.pattern
  if (p!==undefined && (!p || p.type!==type || e || !integer(p.slot,0,3) || !integer(p.part,1,9) ||
      !integer(q.tier,2,4) || grade(p.part)!==q.tier || !partName(p.type,p.slot,p.part) ||
      (q.terms && !knows(state.shop!,p.type,p.slot,p.part)))) return false
  const budget=2*value(type,q.tier,q.minimum)
  if (v.kind==='material') return v.id===goodsFor(town,budget)
  if (v.kind==='charter') return town!=='Acworth' && town!=='Wulfhamstead' && allowance(q)<=budget
  if (v.kind!=='drawing' || !v.drawing || p) return false
  const {slot,part}=v.drawing
  return type===v.drawing.type && integer(slot,0,3) && integer(part,7,10) &&
    grade(part)<=q.tier+1 && !!partName(type,slot,part) &&
    !(part===10 && privateStyle(type,slot)) && allowance(q)<=budget
}

// Reconcile invoices to the same physical, signed weapons stored in Collection.
// Money, prices, delivery windows and late payments must agree across a restore.
export function validContracts(state:Career) {
  const book=state.contracts, s=state.shop!
  const paper=state.archive.filter(p=>typeof p.orderId==='string' && p.orderId.startsWith('supply-'))
  if (book===undefined) return !paper.length
  if (!book || !s.discovery || !s.independent || !state.customers || !Array.isArray(book.history) ||
      (book.next!==undefined && !integer(book.next,1,s.day+7)) ||
      (book.current!==undefined && (!book.current || typeof book.current!=='object' ||
        'closed' in book.current || book.history[0]?.debt))) return false
  const ids=new Map<number,Piece>(), foreign=new Set<string>(), checked=new Set<string>()
  const sales=collection(state)
  for (const p of sales) {
    if (typeof p.orderId!=='string' || !p.orderId.startsWith('supply-')) {
      if (p.dealId) foreign.add(p.dealId)
    } else if (p.id && p.dealId) ids.set(p.id,p)
  }
  if (ids.size!==paper.length) return false
  for (const p of sales) if (p.id && ids.has(p.id) && ids.get(p.id)!==p) return false
  if (state.customers.buyers.some(b=>b.barter && ids.has(b.barter.weapon.id)) ||
      s.discovery.exchanges?.some(e=>ids.has(e.weapon.id))) return false
  for (const item of s.items) if (!item.returnDeal && ids.has(item.id)) return false
  const last=book.current?.day ?? s.day+1
  let before=last
  for (const c of book.history) {
    if (!c?.terms || !integer(c.closed,c.terms.signed,before-1) ||
        !['fulfilled','released','missed'].includes(c.outcome) || !integer(c.debt,0,c.terms.deposit) ||
        (c.debt && (c.outcome==='fulfilled' || c!==book.history[0]))) return false
    before=c.day
  }
  const issued=new Set<string>()
  const contracts: (Contract | Closed)[] = book.current?[book.current,...book.history]:book.history
  for (const q of contracts) {
    if (!validOffer(state,q)) return false
    if (q.pattern) {
      if (issued.has(q.patronId)) return false
      issued.add(q.patronId)
    }
    const t=q.terms
    if (t===undefined) {
      if (q.loads.length || q.extended!==undefined || replyBy(q)<s.day) return false
      continue
    }
    if (!t || !integer(t.signed,q.day,s.day)) return false
    const agreed=priceContract(q,t.signed,t)
    if (!agreed || Object.keys(agreed).some(k=>agreed[k]!==t[k]) ||
        (q.extended!==undefined && !integer(q.extended,0,Math.min(t.lots-1,q.loads.length)))) return false
    const closed='closed' in q?q:undefined
    const count=q.loads.length
    if (count>t.lots || (count===t.lots)!==(closed?.outcome==='fulfilled') ||
        (!closed && windowFor(q).due<s.day) ||
        (closed?.outcome==='fulfilled' && closed.closed!==q.loads.at(-1)?.day) ||
        (closed?.outcome==='missed' && closed.closed!==windowFor(q).due+1) ||
        (closed?.outcome==='released' && closed.closed>windowFor(q).due)) return false
    const who=client(q)
    for (const [n,load] of q.loads.entries()) {
      const {opens,due}=windowFor(q,n)
      if (!load || !integer(load.day,opens,Math.min(due,closed?.closed ?? s.day)) ||
          !deal(load.dealId) || checked.has(load.dealId) || foreign.has(load.dealId) ||
          !Array.isArray(load.ids) || load.ids.length!==t.count) return false
      checked.add(load.dealId)
      const final=n===t.lots-1, paid=settlementDay(state.customers.seed,q,n)
      if (load.cashInstead!==undefined && (!final || !t.deduction || load.cashInstead!==true)) return false
      const gross=t.unit*t.count-(final && !load.cashInstead?t.deduction:0)
      if (load.balance!==gross-(final?t.deposit:0) || load.paid!==(paid<=s.day?paid:undefined)) return false
      for (const [i,id] of load.ids.entries()) {
        const p=ids.get(id)
        if (!positive(id) || !p || p.orderId!==t.orderId || p.dealId!==load.dealId ||
            p.day!==load.day || p.patronId!==who.id || p.client!==who.name || p.regionId!==who.regionId ||
            p.firstOwner!==who.name || !handedOver(p,load.day) || committedElsewhere(state,id) ||
            p.paid!==Math.floor(gross/t.count)+Number(i<gross%t.count) || fits(q,t.minimum,p)) return false
        ids.delete(id)
      }
    }
  }
  return !ids.size
}
