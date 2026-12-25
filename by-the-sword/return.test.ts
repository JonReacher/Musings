import { takeRequest, takePair } from './commission-fixture'
import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { roads } from './atlas/roads'
import { forge, reload } from './campaign-fixture'
import { consignments } from './cargo'
import { requestFor } from './customer-trade'
import { stock } from './gifts'
import { arrangeResale, currentOwner, resaleBids, resaleFunds } from './ownership'
import { appearance, restoreSerials } from './provenance'
import { buyer, named, orchard, reported, swallows } from './return-fixture'
import { buyBack, creditTerms, declineReturn, repay, returnListings, returnOffer } from './returns'
import { parseSave, serializeSave } from './save-file'
import { banners } from './seasons'
import { collection, quoteSet, sellSet } from './set-trade'
import { assemble, dismantle } from './sets'
import { advanceMinutes, matching } from './shift'
import { smelt } from './smithy'
import { claimItem } from './transactions'

const start = reload(reported())
const sword = buyer(start,'leof').sale
assert.equal(start.customers.contests[0].result.witness.id,'saewyn')
const offer = returnOffer(start,sword)!
assert.equal(offer.from,'Leof')
assert.equal(returnListings(start,collection(start)).get(sword.id),111)
const pass = reload(start)
assert(declineReturn(pass,offer))
assert.equal(returnOffer(reload(pass),sword),undefined)
assert.equal(currentOwner(pass,sword),'Leof')
assert.deepEqual(resaleBids(pass,sword),resaleBids(start,sword))
assert.equal(pass.silver,start.silver)
assert.equal(returnListings(pass,collection(pass)).size,0)
assert(!buyBack(pass,offer,'cash'))

const paid = reload(start)
assert(buyBack(paid,offer,'cash'))
const back = reload(paid)
assert(!buyBack(back,offer,'cash'))
assert.equal(back.silver,start.silver-offer.price)
assert.equal(returnListings(back,collection(back)).size,0)
assert.equal(currentOwner(back,sword),'You')
assert.equal(currentOwner(back,back.shop.items[0]),'You')
assert.equal(resaleFunds(back,buyer(back,'leof')),buyer(start,'leof').budget+offer.price)
assert.equal(collection(back).filter(i=>i.id===sword.id).length,1)
assert.equal(back.shop.items.filter(i=>i.id===sword.id).length,1)
assert.deepEqual(buyer(back,'leof').sale,sword)
assert.deepEqual(back.customers.contests,start.customers.contests)
assert.deepEqual(resaleBids(back,sword),[])

const file = s=>parseSave(serializeSave({name:'Home',date:1,data:s})).data
assert.deepEqual(file(pass),pass)
assert.deepEqual(file(back),back)
assert.deepEqual(appearance(back.shop.items[0]),appearance(sword))
assert.equal(offer.price,111)
assert.equal(back.accounts.sales,start.accounts.sales)
assert.equal(back.accounts.buybacks,-111)
assert.deepEqual(back.customers,start.customers)
assert.deepEqual(requestFor(back,buyer(back,'saewyn')),requestFor(start,buyer(start,'saewyn')))
assert.equal(accounts(back).netWorth,accounts(start).netWorth+sword.value-offer.price)
console.log('Leof won with #2. Decline kept Iven’s bid. Cash returned #2 for',offer.price,'with the witness and sale intact.')

// Read the current handover, never an old quote, the entrant alone or
// an item number already reserved somewhere else.
for (const change of [
  s=>s.silver=1, s=>s.shop.items.push(sword), s=>s.shop.pending=[sword],
  s=>s.shop.held=[[sword]], s=>s.shop.equipped=2, s=>s.shop.sets=[{id:1,members:[2,3]}],
  s=>s.shipments=[{item:sword}],s=>s.shop.shift.queue=[{trade:{pieces:[sword]}}],
  s=>s.shop.shift.deliveries=[{items:[sword]}],s=>s.archive.push(sword),
  s=>delete buyer(s,'leof').sale.history,s=>buyer(s,'leof').sale.id=0,
  s=>delete s.customers.contests[0].result.witness, s=>delete s.customers.contests[0].result,
  s=>s.customers.contests[0].ownerId='iven',s=>advanceMinutes(s,1),
]) {
  const s = reload(start)
  change(s)
  const before = structuredClone(s)
  assert(!buyBack(s,offer,'cash'))
  assert(!buyBack(s,offer,'credit'))
  assert.deepEqual(s,before)
}
const second = reload(pass)
assert(arrangeResale(second,resaleBids(second,sword)[0]))
assert(!buyBack(second,offer,'cash'))
const fromIven = returnOffer(second,sword)!
assert.equal(fromIven.fromId,'iven')
assert.equal(fromIven.price,117)
const copy = requestFor(second,buyer(second,'iven'))!
assert(takeRequest(second,copy))
const receipt = reload(second.customers)
assert(buyBack(second,fromIven,'credit'))
const loan = reload(second.buybacks[0])
assert.deepEqual(second.shop.items[0].history.map(h=>h.dealId),['deal-2','deal-3','deal-4'])
assert.deepEqual([loan.paid,loan.balance],[59,64])
assert.deepEqual(reload(second.customers),receipt)
assert.equal(resaleFunds(second,buyer(second,'iven')),40+59)
assert.equal(accounts(second).credit,64)
assert.equal(accounts(second).arrears,0)
assert.equal(accounts(second).debt,64)
assert.equal(accounts(second).netWorth,accounts(start).netWorth+sword.value-123)
const short = reload(second)
short.silver = 63
assert(!repay(short,loan))
assert(!repay(second,{...loan,balance:1}))
assert(!repay(second,{...loan,fromId:'leof'}))
assert.equal(accounts(short).credit,64)
const wealth = accounts(second).netWorth
const tonight = file(second)
advanceMinutes(tonight,1440*61)
const split = file(second)
advanceMinutes(split,1440*19)
const winter = file(split)
advanceMinutes(winter,1440*42)
assert.deepEqual(reload(winter),reload(tonight))
assert.deepEqual(winter.buybacks,[loan])
assert.deepEqual(banners(winter.shop),banners(tonight.shop))
const beforeRoads = reload(roads)
assert(repay(winter,loan))
const settled = file(winter)
assert(!repay(settled,loan))
assert.equal(accounts(settled).credit,0)
assert.equal(accounts(settled).netWorth,wealth)
assert.equal(settled.silver,start.silver-123)
assert.equal(settled.accounts.buybacks,-123)
assert.equal(resaleFunds(settled,buyer(settled,'iven')),40+123)
assert.deepEqual(settled.customers,reload(tonight.customers))
assert.deepEqual(settled.shop,reload(tonight.shop))
assert.deepEqual(roads,beforeRoads)
assert.deepEqual(requestFor(settled,buyer(settled,'iven')),copy)
assert.deepEqual(settled.customers.recentSales,start.customers.recentSales)
console.log('Iven paid Leof 105. Buyback cost 59 now and 64 after the union. One debt and the promised matching sword survived split time.')

// Named commissions can come home from a gift recipient or a later buyer.
const gift = orchard(1)
assert.equal(returnOffer(gift,gift.archive[0])!.from,'Mara’s brother')
const enid = orchard()
const direct = returnOffer(enid,enid.archive[0])!
assert.equal(direct.from,'Lady Enid')
const noble = named()
assert(!buyBack(noble,direct,'cash'))
const blue = reload(noble.archive[0])
const bid = returnOffer(noble,blue)!
assert.equal(bid.fromId,'agnes')
assert(buyBack(noble,bid,'cash'))
const home = file(noble)
const original = home.shop.items[0]
assert.deepEqual(original.honor,{name:'Blue Heron',rank:35})
assert.deepEqual(appearance(original),appearance(blue))
assert.deepEqual(home.archive[0],blue)
assert.equal(original.commission,undefined)
assert.deepEqual(original.origin,blue.origin)
assert.deepEqual(original.history.map(h=>h.owner),['Lady Enid',bid.from,'You'])
home.dealSerial = home.shop.serial = 0
restoreSerials(home)
assert.deepEqual([home.shop.serial,home.dealSerial],[1,3])
assert.equal(stock(home).length,0)
assert(!claimItem(home.shop,1))
assert(!smelt(home.shop,0))
const companion = forge(home,3,[1,1,1,1])
assert.equal(companion.id,2)
assert(assemble(home.shop,[1,2],'The Heron and the Reed'))
assert.deepEqual(file(home).shop.items[1].honor,original.honor)
console.log('Blue Heron returned from',bid.from,'for',bid.price,'silver and kept the name, mark, design and first letter.')

// Buy either half, forge a new companion or reunite the originals.
// An unpaid new commission stays open for new work at the bench.
for (const seed of [22,23]) {
  const s = swallows(seed)
  const sale = reload(s.setSales[0])
  const [a,b] = collection(s)
  const half = returnOffer(s,a)!
  const mate = returnOffer(s,b)!
  assert.equal(half.reason,'pair')
  assert.equal(half.price,a.value)
  assert.equal(mate.price,b.value)
  assert(sale.quote.price>a.value+b.value)
  assert(buyBack(s,half,'cash'))
  assert.equal(currentOwner(s,b),sale.client)
  assert.equal(currentOwner(s,a),'You')
  assert.equal(matching(s.shop,2).length,0)
  const fresh = forge(s,3,[6,1,1,1])
  const mixed = assemble(s.shop,[a.id,fresh.id],'One new wing')!
  assert(mixed && !quoteSet(s,mixed.id,'collector',false))
  assert(dismantle(s.shop,mixed.id))
  assert(buyBack(s,returnOffer(s,b)!,'cash'))
  assert(takePair(s,false))
  const restored = file(s)
  const reunited = assemble(restored.shop,[b.id,a.id],'Swallows return')!
  assert(reunited)
  const book = reload(restored.accounts)
  assert(!quoteSet(restored,reunited.id,'collector',false))
  assert(!sellSet(restored,sale.quote))
  assert(!consignments(restored,'Wulfhamstead').length)
  assert.deepEqual(file(restored).setSales,[sale])
  assert.deepEqual(restored.accounts,book)
  assert.equal(restored.accounts.sales,100)
  assert.equal(restored.silver,100-a.value-b.value)
  assert.equal(collection(restored).length,2)
  assert.equal(restored.pairOrder.price,100)
  assert(dismantle(restored.shop,reunited.id))
  assert(assemble(restored.shop,[a.id,b.id],'Swallows again'))
  assert.deepEqual(restored.accounts,book)
  assert.equal(stock(restored).length,1)
  console.log('Seed',seed,'· Aldith paid 100 once. Recovered both at',a.value,b.value,'and reserved the same IDs. Only the new dagger could be sold.')
}

// Two balances to one seller must stay separate, even during a wage shortfall.
const two = swallows()
for (const item of collection(two)) assert(buyBack(two,returnOffer(two,item)!,'credit'))
const loans = file(two)
const [first,last] = loans.buybacks
assert.equal(accounts(loans).credit,30)
assert(repay(loans,last))
assert(!repay(loans,last))
assert.deepEqual(accounts(loans).creditors,[first])
loans.shop.helper = true
advanceMinutes(loans,1440*17)
assert.equal(loans.silver,0)
assert.equal(accounts(loans).arrears,3)
assert.equal(accounts(loans).debt,18)
assert.equal(accounts(file(loans)).credit,15)
assert(!repay(loans,first))

const old = reload(start)
delete old.accounts.buybacks
assert(buyBack(old,offer,'credit'))
assert.equal(old.accounts.buybacks,-creditTerms(offer.price).paid)
for (const change of [
  s=>s.accounts.buybacks++,s=>delete s.buybacks[0].dealId,
  s=>s.buybacks[0].balance++,s=>s.buybacks[0].from='Nell',s=>s.buybacks[0].settled=-1,
  s=>s.buybacks[0].dealId='deal-1',s=>s.buybacks.push(s.buybacks[0]),
  s=>s.shop.items.push(s.shop.items[0]),s=>s.shop.items[0].history.pop(),
  s=>delete s.shop.items[0].returnDeal,s=>delete s.buybacks,s=>delete s.customers.contests,
]) {
  const altered = reload(old)
  change(altered)
  assert.throws(()=>file(altered))
}
