import { declineRequest, requestFor } from './customer-trade'
import { clearUnsigned, visit, takeLetter, takePair } from './commission-fixture'
import assert from 'node:assert/strict'
import { assistants, hire } from './assistants'
import { forge } from './campaign-fixture'
import { post } from './cashbook'
import { sendGift } from './gifts'
import { until } from './seasons-fixture'
import { assemble } from './sets'
import { acceptOrder, rest } from './shift'
import { heron } from './succession-fixture'
import { buyTransport, dispatchTrip, tripQuote } from './trade-trips'

const plain = [1,1,1,1]

// The same workshop, stock and letters for both sides of the deadline.
export function summerEve(late = true) {
  const state = heron()
  const s = state.shop
  // Leave room for the village, pair and both courier contracts.
  const copy = state.customers.buyers.find(b=>b.copyOffer)
  if (copy) assert(declineRequest(state,requestFor(state,copy)!))
  post(state,'sales',300,'Earlier work')
  until(state,15)
  assert(takePair(state,false))
  const a = forge(state,3,plain), b = forge(state,3,plain)
  const pair = assemble(s,[a.id,b.id],'Twin rivers')!
  assert(rest(state))
  const east = forge(state,3,plain), west = forge(state,3,plain)
  assert(rest(state))
  const guild = forge(state,0,plain)
  assert(sendGift(state,guild.id,'bellminster',()=>{}))
  assert(rest(state))
  until(state,19)
  clearUnsigned(state)
  assert(acceptOrder(s,visit(s,0)))
  function letter(index:number) {
    assert(takeLetter(state,index))
    const item = forge(state,0,plain,undefined,state.active)
    item.f = state.active.finish
    assert(rest(state))
    return item
  }
  const watch = letter(2), crossing = letter(1)
  const gift = forge(state,0,plain)
  until(state,21,late ? 1380 : 1379)
  assert(sendGift(state,gift.id,'river-gate',()=>{}))

  for (const person of assistants) assert(hire(state,person) && buyTransport(state,'horse'))
  assert(buyTransport(state,'wagon') && buyTransport(state,'wagon'))
  // Two local letters, the matched order, two stock sales and a pickup.
  const loads = [
    {['deliver-'+watch.id]:1,'supply-2':2},
    {['deliver-'+crossing.id]:1},
    {['pair-'+pair.id]:1,'supply-2':1},
    {['item-'+east.id]:1,'supply-2':1},
    {['item-'+west.id]:1,'supply-2':1},
    {'supply-2':2},
  ]
  const trips = assistants.map((person,i)=>{
    const town = i<2 || i===5 ? 'Acworth' : 'Wulfhamstead'
    const q = tripQuote(state,person,town,loads[i])!
    assert(q && dispatchTrip(state,q),person.name+' · '+q?.reason)
    return q
  })
  return {state,trips}
}
