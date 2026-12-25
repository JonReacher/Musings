import { takeLetter } from './commission-fixture'
import assert from 'node:assert/strict'
import { smith, forge, reload } from './campaign-fixture'
import { assemble, dismantle, members, reserved, setValue } from './sets'
import { claimItem, dispatchGift, transferItem } from './transactions'
import { smelt, take } from './smithy'
import { deliver as village, matching } from './shift'
import { deliver } from './career'
import { stock } from './gifts'

const state = smith()
assert(takeLetter(state,4))
const a = forge(state,3,[1,1,1,1])
const b = forge(state,3,[1,1,6,6])
const other = forge(state,3,[1,6,1,6],undefined,state.active)
const s = state.shop
s.equipped = a.id
assert(!assemble(s,[a.id,a.id],'Twice'))
assert(!assemble(s,[b.id,other.id],'Committed'))
assert(!assemble(s,[a.id,b.id],'<script>'))
const value = a.value+b.value
const pair = assemble(s,[a.id,b.id],'Two Swallows')
assert(pair)
assert.equal(s.equipped,null)
const saved = reload(state)
const shop = saved.shop
shop.stamina = 40 // Enough to smelt a member or forge a third free dagger.
const order = {id:2,patronId:'matthias',regionId:'river-gate',orderId:'village-1',due:4,pay:80}
shop.shift.orders = [order]
const before = JSON.stringify(saved)
assert.equal(shop.items.length,3)
assert.equal(setValue(members(shop,pair.members)),value)
assert.equal(reserved(shop,a.id).name,'Two Swallows')
assert(!assemble(shop,[a.id,b.id],'Already reserved'))
assert.deepEqual(stock(saved),[])
assert.deepEqual(matching(shop,2),[])
assert(!village(saved,order))
for (const id of pair.members) {
  const i = shop.items.findIndex(item=>item.id===id)
  assert(!take(shop,i))
  assert(!claimItem(shop,id))
  assert(!transferItem(shop,id,[]))
  assert(!smelt(shop,i))
  assert(!dispatchGift(saved,id,'nell','woolford',2,10000))
  assert.throws(()=>deliver(saved,false,shop.items[i]))
}
assert.equal(JSON.stringify(saved),before)
// The village requires three free daggers. Only the reservation should block delivery.
const town = reload(saved)
forge(town,3,[1,1,1,1])
const request = town.shop.shift.orders[0]
assert.equal(matching(town.shop,2).length,1)
assert(!village(town,request))
assert(dismantle(town.shop,pair.id))
assert(village(town,request))
assert.deepEqual(town.shop.items.map(item=>item.id),[other.id])
assert(dismantle(shop,pair.id))
assert(!dismantle(shop,pair.id))
assert.equal(stock(saved).length,2)
assert.equal(matching(shop,2).length,2)
assert.equal(saved.silver,state.silver)
assert.equal(shop.items.length,3)
for (const id of pair.members) assert(smelt(reload(shop),shop.items.findIndex(item=>item.id===id)))
assert(claimItem(shop,a.id))
assert(!claimItem(shop,a.id))
console.log('Set identity, values, reservation, blocked transfers and dismantling passed')
