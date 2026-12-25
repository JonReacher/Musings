import { takePair } from './commission-fixture'
import assert from 'node:assert/strict'
import { smith, forge, reload } from './campaign-fixture'
import { assemble } from './sets'
import { collection, quoteSet, sellSet, negotiatingStanding } from './set-trade'

function makeSet(state, sword = false, common = true) {
  const a = forge(state,3,[1,1,1,1], [80,80,common ? 70 : 80])
  const b = forge(state,sword?0:3,[1,1,6,1],[80,80,80])
  a.value = b.value = 40
  const set = assemble(state.shop,[a.id,b.id],'The Swallows')
  assert(set)
  return set.id
}
const state = smith()
state.regions = {woolford:negotiatingStanding-1}
const id = makeSet(state)
const ordinary = quoteSet(state,id,'collector',false)!
const locked = quoteSet(state,id,'collector',true)!
assert.match(locked.reason,/standing/)
assert(!takePair(state,true))
assert(!sellSet(state,locked))
assert.equal(ordinary.price,100)
assert.equal(ordinary.reason,'')
assert.equal(quoteSet(state,id,'iven',false)!.price,80)
state.regions.woolford++
const high = quoteSet(state,id,'collector',true)!
assert.equal(high.price,110)
assert.match(high.reason,/#1 is Common/)
const before = reload(state)
assert(!sellSet(state,high))
assert.deepEqual(reload(state),before)
const normalSale = reload(state)
assert(sellSet(normalSale,ordinary))
assert.equal(normalSale.silver,200)
assert.equal(normalSale.accounts.sales,100)
assert.equal(normalSale.shop.items.length,0)
assert(!sellSet(normalSale,ordinary))
const missing = reload(state)
missing.shop.items.pop()
const intact = reload(missing)
assert(!sellSet(missing,ordinary))
assert.deepEqual(missing,intact)
const stale = reload(state)
stale.shop.items[1].value++
assert(!sellSet(stale,ordinary))
stale.shop.items[1].stats[4] = String(Number(stale.shop.items[0].stats[4]) + .05)
assert.equal(quoteSet(stale,id,'iven',false)!.reason,'')
stale.shop.items[1].stats[4] = '1.42'
assert.match(quoteSet(stale,id,'iven',false)!.reason,/weights/)
stale.shop.sets.push({...stale.shop.sets[0],id:9})
assert(!quoteSet(stale,id,'collector',false))

const master = smith()
const works = [forge(master,3,[1,1,1,1]),forge(master,3,[1,1,6,1])]
const pair = assemble(master.shop,works.map(item=>item.id),'Twin stars')!
assert(sellSet(master,quoteSet(master,pair.id,'collector',false)))
assert.equal(master.regions.woolford,2)
assert.equal(master.setSales[0].standing,2)

const contract = smith()
contract.regions = {woolford:negotiatingStanding}
assert(takePair(contract,true))
assert(!takePair(contract,false))
const agreed = reload(contract.pairOrder)
contract.regions.woolford = 0
const made = makeSet(contract,false,false)
const restored = reload(contract)
assert.deepEqual(restored.pairOrder,agreed)
assert(!quoteSet(restored,made,'collector',false))
const final = quoteSet(restored,made,'collector',true)!
assert.equal(final.orderId,agreed.orderId)
assert.equal(final.price,110)
restored.shop.equipped = 1
assert(sellSet(restored,final))
assert(!restored.pairOrder)
assert.equal(restored.shop.equipped,null)
assert.equal(restored.shop.sets.length,0)
assert.equal(restored.shop.items.length,0)
assert.equal(restored.setSales.length,1)
assert.equal(restored.silver,210)
assert.equal(restored.regions.woolford,1)
const again = reload(restored)
assert(!sellSet(again,final))
assert.equal(again.silver,210)
assert.deepEqual(again.setSales[0].items.map(i=>i.id),[1,2])
assert.equal(collection(again)[0].history[0].dealId,again.setSales[0].dealId)
assert.equal(collection(again)[1].history[0].dealId,again.setSales[0].dealId)
const changed = reload(state)
const issued = quoteSet(changed,id,'collector',false)!
changed.shop.items[0].quality = 'Common'
assert(!sellSet(changed,issued))
assert.equal(changed.shop.items.length,2)
assert.equal(changed.silver,100)
const mixed = smith()
mixed.shop.shift.rep = 0
const mixedId = makeSet(mixed,true)
const unsolicited = quoteSet(mixed,mixedId,'iven',false)!
assert(!unsolicited.orderId)
const sword = mixed.shop.items.find(item=>item.type===0)
const mass = sword.finished.values[1]
assert.notEqual(mass,Number(sword.stats[4]))
assert.equal(unsolicited.items[1].weight,mass)
const changedMass = reload(mixed)
changedMass.shop.items[0].finished.values[1] += .01
assert(!sellSet(changedMass,unsolicited))
const legacy = reload(mixed)
delete legacy.shop.items[0].finished
assert.equal(quoteSet(legacy,mixedId,'iven',false)!.items[1].weight,Number(sword.stats[4]))
assert(sellSet(mixed,unsolicited))
assert.equal(mixed.setSales[0].quote.items[1].weight,mass)
assert.equal(mixed.shop.shift.rep,1)
assert.equal(mixed.silver,180)
console.log('Two buyers, fixed commission, unsolicited set, stale quotes and single settlement passed')
