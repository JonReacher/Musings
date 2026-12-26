import assert from 'node:assert/strict'
import { forge } from './campaign-fixture'
import type { Career } from './career'
import { clearUnsigned, visit } from './commission-fixture'
import { occupied } from './commission-slots'
import { warrants } from './contract-offers'
import { declineContract, deliverContract, priceContract, quoteDelivery, sealContract, type Contract } from './contracts'
import { knows } from './discovery'
import { history } from './identity-fixture'
import { acceptOrder, advanceMinutes, deliver, orderCount } from './shift'
import { slots } from './smithy'

// Use the same full career and seeded public examples as the identity suite.
// Earn reliable delivery through actual village fulfilments, with a stocked bin.
export function supplier(seed=22) {
  const c=history(undefined,seed)
  for (let i=0;i<4;i++) {
    const order=visit(c.shop,0)
    assert(acceptOrder(c.shop,order))
    c.shop.shift.goods[0]=orderCount(order)
    assert(deliver(c,order))
  }
  assert(c.shop.identity.reliability>=4)
  return c
}

// Ten mornings without answering the post. This draw yields two letters,
// an unsigned pair and one personal enquiry, each at least six days old.
export function fullBook() {
  const c=supplier(29)
  advanceMinutes(c,10*1440)
  assert.equal(occupied(c),4)
  return c
}

// Midnight, never the test, selects a recipient. Pass on unwanted business.
export function awaitOffer(c:Career,test:(o:Contract)=>boolean=()=>true,limit=500) {
  for (let day=0;day<limit;day++) {
    const q=c.contracts?.current
    assert(!q?.terms)
    if (q && test(q)) return q
    if (q) assert(declineContract(c,q))
    clearUnsigned(c)
    advanceMinutes(c,1440)
    assert(occupied(c)<=4)
  }
  throw Error('No matching contract in '+limit+' days')
}

export function pieceFor(c:Career,q:Contract,score=80,wrong=false,source?:string) {
  const {type}=warrants[q.patronId]
  const parts=slots[type].map(()=>1), e=q.example ?? q.pattern
  if (e) parts[e.slot]=wrong?e.part===1?6:1:e.part
  const free=parts.findIndex((_,i)=>e?.slot!==i && c.shop!.parts[type][i].includes(q.tier))
  if (free>=0) parts[free]=knows(c.shop!,type,free,q.tier)?q.tier:q.tier+5
  c.shop!.stamina=120
  return forge(c,type,parts,[score,score,score],undefined,undefined,source)
}

export function proposal(seed=22,namedBillet=false) {
  const c=supplier(seed)
  const q=awaitOffer(c,q=>q.payment.kind==='drawing' && q.maximum>q.minimum && q.weeks>1 && !!q.example)
  pieceFor(c,q,65,true)
  if (namedBillet) c.shop.billets={...c.shop.billets,blackfen:1}
  pieceFor(c,q,80,false,namedBillet?'blackfen':undefined)
  pieceFor(c,q)
  assert.equal(c.contracts!.current,q)
  return c
}

// A real late invoice at delivery, on its expected payment day and on
// settlement. The same numbered pieces stay in Collection throughout.
export function creditReceipts() {
  const c=supplier(8), q=awaitOffer(c)
  const t=priceContract(q,c.shop.day,{method:'credit',size:'trial',minimum:q.minimum})!
  assert(sealContract(c,t))
  const ids=[pieceFor(c,q,95).id,pieceFor(c,q,95).id]
  assert(deliverContract(c,quoteDelivery(c,ids)!))
  const issued=structuredClone(c)
  advanceMinutes(c,3*1440)
  const late=structuredClone(c)
  advanceMinutes(c,2*1440)
  return [issued,late,c]
}
