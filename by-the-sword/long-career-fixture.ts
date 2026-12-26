import assert from 'node:assert/strict'
import { supplier, pieceFor } from './contract-fixture'
import { clearUnsigned } from './commission-fixture'
import { occupied } from './commission-slots'
import { contractStock, deliverContract, priceContract, quoteDelivery, sealContract } from './contracts'
import { advanceMinutes } from './shift'
import { portable } from './echo-fixture'
export { portable } from './echo-fixture'
export { packSave, unpackSave } from './save-packing'

// A living archive with real receipts, invoices, owners and letters. The
// test smith gets replenished bins and stamina, not fabricated progress.
// Each new item still passes the real costs, appraisal and handover checks.
export function supplierYears(days=730,seed=22) {
  let c=supplier(seed), offers=0
  const first=c.shop.day
  for (let day=first;day<first+days;day++) {
    const s=c.shop!
    assert.equal(s.day,day)
    assert(occupied(c)<=4)
    const q=c.contracts?.current
    if (q && !q.terms) {
      const method=(['credit','cash','barter'] as const)[++offers%3]
      const offer=priceContract(q,day,{method,size:q.weeks>1?'weekly':'full',minimum:q.maximum})
      assert(offer && sealContract(c,offer))
    }
    clearUnsigned(c)
    if (q?.terms) {
      const minimum=q.terms.minimum
      const match=()=>contractStock(c,q,minimum).filter(o=>!o.reason)
      if (match().length<q.terms.count) {
        for (let j=1;j<s.stock.length;j++) if (s.stock[j]<10) s.stock[j]+=800
        pieceFor(c,q,95)
      }
      const ids=match().slice(0,q.terms.count).map(o=>o.item.id)
      const quote=quoteDelivery(c,ids)
      if (quote) assert(deliverContract(c,quote))
    }
    advanceMinutes(c,1440+420-s.shift!.minute)
    if (day%180===0) c=portable(c)
  }
  return portable(c)
}
