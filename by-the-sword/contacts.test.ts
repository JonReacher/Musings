import { takePair } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { askWren, buyLot, daggers, lotOffer, pairQuote, sellPair, showDraw, wharf } from './contacts'
import { fresh, finishedItem } from './smithy'
import { assemble, dismantle } from './sets'
import { collection } from './set-trade'
import { restoreSerials } from './provenance'
import { advanceMinutes, init, rest } from './shift'
import { claimItem, reputation, river } from './transactions'
import { beginWork, resolveStage, stages, timed } from './workpiece'

const reload = s => JSON.parse(JSON.stringify(s))
const mark = {m:16, initials:''}
function customer() {
  const shop = fresh()
  init(shop)
  const blade = { ...finishedItem(3,[1,6,1,1],mark,1,1), id:1 }
  shop.serial = 3
  shop.items = [blade, {...blade, id:2}, {...blade, id:3, commission:{orderId:'letter-0'}}]
  shop.equipped = 1
  shop.shift!.rep = 3
  return {shop, silver:0, count:0, archive:[], trust:{wren:2}, signature:mark}
}
const visit = customer(), before = reload(visit)
assert.deepEqual(daggers(visit).map(a => a.id), [1,2])
assert(!showDraw(visit, 3, 'Short'))
assert(!showDraw(visit, 1, 'Plain'))
assert.deepEqual(reload(visit), before)
assert(showDraw(visit, 1, 'Short'))
const remembered = reload(visit)
assert(!showDraw(remembered, 2, 'Short'))
assert.equal(remembered.trust.wren, 3)
assert.equal(reputation(remembered, river), 3)
assert.deepEqual(remembered.shop, before.shop)
assert.equal(remembered.demonstration.itemId, 1)
assert.match(remembered.demonstration.reply, /short guard/)
console.log('Wren remembers one private answer about an available dagger after reload')

const quote = pairQuote(remembered)!
assert.equal(quote.paid, 19 + 19 + 10)
for (const invalidate of [
  s => claimItem(s,2),
  s => s.items[0].commission = {orderId:'other'},
  s => s.items[1].parts[1] = 1,
  s => s.items[0].value++,
  s => s.items[1].quality = 'Rough',
  s => s.items[0].id = 2,
]) {
  const changed = reload(remembered)
  invalidate(changed.shop)
  const before = reload(changed)
  assert(!sellPair(changed,quote))
  assert.deepEqual(changed,before)
}
// A new reservation invalidates Wren's quote without breaking Aldith's order.
const shared = reload(remembered)
assert(!takePair(shared,false))
shared.shop.xp = smithingXP(10)
assert(takePair(shared,false))
const order = reload(shared.pairOrder)
const set = assemble(shared.shop,[1,2],'Mill twins')!
const reserved = reload(shared)
assert(!pairQuote(shared))
assert(!sellPair(shared,quote))
assert.deepEqual(reload(shared),reserved)
assert(dismantle(shared.shop,set.id))
assert(sellPair(shared,pairQuote(shared)!))
assert.deepEqual(shared.pairOrder,order)
assert.equal(reputation(shared,river),3)
const soldPair = reload(shared)
soldPair.shop.serial = 0
soldPair.shop.items = []
restoreSerials(soldPair)
assert.equal(soldPair.shop.serial,2)
assert.deepEqual(collection(soldPair).map(item=>[item.id,item.firstOwner,item.history[0].dealId]),
  [[1,'Wren','deal-1'],[2,'Wren','deal-1']])
assert.equal(soldPair.dealSerial,1)
assert(sellPair(remembered,quote))
assert.equal(remembered.shop.equipped,null)
assert.deepEqual(remembered.shop.items.map(a=>a.id),[3])
const sold = reload(remembered)
assert(!sellPair(sold,quote))
assert.equal(sold.silver,48)
assert.deepEqual(sold.pairSale.items.map(a=>a.id),[1,2])
assert(!sold.supplier)
assert(!askWren(sold,'wrong'))
assert(askWren(sold,sold.pairSale.dealId))
assert.equal(sold.supplier.by,'wren')
assert(!askWren(sold,sold.pairSale.dealId))
assert(!lotOffer(sold,'wulfric'))
sold.travel = {destinations:[wharf],underway:{target:'Acworth',paused:true}}
assert(!lotOffer(sold,'wulfric'))
delete sold.travel.underway
const iron = lotOffer(sold,'wulfric')!
assert(!buyLot(sold,'wulfric',iron.minute-1))
assert(buyLot(sold,'wulfric',iron.minute))
const buyer = reload(sold)
assert(!buyLot(buyer,'wulfric',iron.minute))
assert.equal(buyer.silver,42)
assert.equal(buyer.shop.stock[4],2)
assert.equal(buyer.shop.lots[4].length,2)
Object.assign(buyer.shop,{xp:smithingXP(15),practice:1})
buyer.shop.stock[1] = 1
assert(!beginWork(buyer.shop,0,[1,1,1,1],mark,1,assert.fail))
rest(buyer)
assert(!buyLot(buyer,'wulfric',lotOffer(buyer,'wulfric')!.minute))
buyer.travel.destinations.push('Acworth',wharf)
assert(buyLot(buyer,'wulfric',lotOffer(buyer,'wulfric')!.minute))
assert.equal(buyer.shop.stock[4],4)
assert(beginWork(buyer.shop,0,[1,1,1,1],mark,1,()=>{}))
assert.equal(buyer.shop.stock[4],0)
for (const stage of stages) assert(resolveStage(buyer,4,stage,timed,undefined,()=>{}))
assert.equal(buyer.shop.items[0].material,4)
assert.equal(buyer.shop.items[0].id,4)
console.log('Stale and partial pairs rejected, both daggers transferred once, Wren introduced Wulfric and the smith forged a sword with his iron')

const trader = reload({...customer(),silver:4,travel:{destinations:['Wulfhamstead']}})
for (let i=0; i<2; i++) {
  assert(!trader.supplier)
  const charcoal = lotOffer(trader,'nell')!
  assert(buyLot(trader,'nell',charcoal.minute))
  assert(!buyLot(trader,'nell',charcoal.minute))
  assert(rest(trader))
  trader.travel.destinations.push('Acworth','Wulfhamstead')
  advanceMinutes(trader,2*204)
}
assert.equal(trader.supplier.by,'nell')
assert.equal(trader.shop.stock[1],4)
trader.travel.destinations.push(wharf)
const refused = reload(trader)
assert(!buyLot(trader,'wulfric',lotOffer(trader,'wulfric')!.minute))
assert.deepEqual(trader,refused)
trader.silver = 6
assert(buyLot(trader,'wulfric',lotOffer(trader,'wulfric')!.minute))
assert.equal(trader.silver,0)
assert(!trader.shipments)
const original = reload(trader.supplier)
assert(showDraw(trader,1,'Short'))
assert(sellPair(trader,pairQuote(trader)!))
assert(!askWren(trader,trader.pairSale.dealId))
assert.deepEqual(trader.supplier,original)
console.log('Woolford trade on two days earned access independently of Wren, cash refusal preserved stock')
