import assert from 'node:assert/strict'
import { make, workshop } from './identity-fixture'
import { newCareer } from './new-career'
import { customerQuotes, sellToCustomer } from './customer-trade'
import { acceptOrder, advanceMinutes, deliver } from './shift'
import { produce } from './toolGoods'
import { parseSave, serializeSave } from './save-file'
import type { Career } from './career'

export const portable=(state:Career)=>parseSave(serializeSave({name:'From the road',date:0,data:state})).data

export function bridge() {
  const c=newCareer('independent',5), order=c.shop.shift.orders[0]
  assert(acceptOrder(c.shop,order))
  assert(produce(c.shop,0,3))
  assert(deliver(c,order))
  advanceMinutes(c,1440)
  return portable(c)
}

// No invented event, owner, referral or trade. The same personal slot
// makes a master axe in a different world or a poorly shaped Common one.
export function axe(seed=22,days=6,score=seed%2?95:42) {
  const c=workshop(seed)
  make(c,1,score)
  const buyer=c.customers.buyers.find(b=>b.id==='matthias')!
  assert(sellToCustomer(c,customerQuotes(c,buyer)[0]))
  assert.equal(buyer.sale!.id,1)
  assert(!c.shop.items.length)
  if (days) advanceMinutes(c,days*1440)
  return portable(c)
}
