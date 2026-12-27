import assert from 'node:assert/strict'
import { visit, scheduleLetter, possibleLetters, takeLetter, clearUnsigned } from './commission-fixture'
import { accounts } from './accounts'
import { marketPrice, regionalQuote, sellAtMarket } from './regional-markets'
import { parseSave, serializeSave } from './save-file'
import { river } from './transactions'
import { newCareer } from './new-career'
import { acceptCommission, declineOffer, deliver, evaluatePatron, offers } from './career'
import { invite, passSection, sellStock } from './apprenticeship'
import { nextMorning, forge, reload } from './campaign-fixture'
import { smithingXP, weeklyLimit } from './progression'
import { canForge, fresh, level, ready, refine } from './smithy'
import { acceptOrder, deliver as deliverTools, offers as localOrders, advanceWork, buySupply, forage, init, rest } from './shift'
import { produce, sellGoods } from './toolGoods'
import { localStock } from './supplies'
import { beginWork, resolveStage } from './workpiece'
import { hammer } from './hammer'
import { quench } from './heat'
import { grind } from './grind'

const state = newCareer()
const s = state.shop!
assert(s.independent && !s.apprentice)
assert.deepEqual([s.xp, s.practice, state.silver, state.signature, state.count, s.items.length], [0,0,0,null,0,0])
assert(!state.trust && !state.active && !state.incident)
assert.deepEqual(offers(state),[])
assert.deepEqual(localOrders(s).map(o=>o.patronId),['osric'])
assert(!acceptCommission(state,0))
assert.equal(state.silver,0)
assert(produce(s,0,1))
advanceWork(state,45)
assert(sellGoods(state,0,1))
assert(!sellGoods(state,0,1))
const pay = state.silver
assert(pay>=2 && buySupply(state,'ore'))
const reloaded = reload(state)
init(reloaded.shop)
invite(reloaded)
assert.equal(reloaded.silver,pay-1)
assert.deepEqual(reloaded.shop.stock,s.stock)
assert.equal(localStock(reloaded.shop).metal,19)
assert.deepEqual(offers(reloaded),[])
console.log('Independent opening, ordinary pay, paid restock and reload passed')

// Controlled orders for the same XP comparison as the previous build.
// Actual arrivals, empty days and stock sales are covered in foundation.
// Before and after each unlock, the letter and the paid recipe agree.
for (const xp of [139,140,199,200]) {
  const smith = newCareer('independent',22)
  smith.shop.xp = xp
  smith.shop.stock[1] = 1
  smith.shop.stock[4] = 2
  smith.signature = {m:16,initials:''}
  for (const [type,index,threshold] of [[5,0,140],[3,4,200]]) {
    assert.equal(canForge(smith.shop,type,[1,1,1,1],smith.signature,1),xp>=threshold)
    assert.equal(possibleLetters(smith).some(o=>o.index===index && o.type===type),xp>=threshold)
    assert(!acceptCommission(smith,index))
    assert.equal(!!takeLetter(reload(smith),index),xp>=threshold)
  }
}

const saved = newCareer('independent',22)
const bench = saved.shop
for (const i of [0,1,0,0,0,0,0]) {
  assert.deepEqual(possibleLetters(saved).map(j=>j.index),level(bench)<7?[]:[0])
  visit(bench,i)
  const order = localOrders(bench).find(o=>o.id===i)
  assert(order && acceptOrder(bench,order))
  const {batches} = order
  if (bench.stamina < (i ? 11 : 24)) assert(rest(saved))
  const missing = batches*(i ? 2 : 1) - bench.stock[2]
  if (missing>0) assert(buySupply(saved,'ore',missing))
  assert(produce(bench,i,batches))
  advanceWork(saved,batches*(i ? 60 : 45))
  const ore = localStock(bench).metal
  assert(deliverTools(saved,order))
  assert(!deliverTools(saved,order))
  assert.equal(localStock(bench).metal,ore+batches*(i ? 2 : 1))
  assert.deepEqual(bench.shift.goods,[0,0])
  if (bench.shift.deliveries.length===5) {
    // Take the knife letter as soon as the paid orders allow it.
    const early = reload(saved)
    scheduleLetter(early,0)
    assert.equal(early.shop.xp,141)
    assert.equal(level(early.shop),7)
    assert.deepEqual(offers(early).map(j=>[j.title,j.type]),[['The working knife',5]])
    assert(!acceptCommission(early,4))
    assert(acceptCommission(early,0))
    assert(rest(early))
    assert(buySupply(early,'ore'))
    for (const recipe of [0,1,2]) {
      assert(refine(early.shop,recipe))
      advanceWork(early,30)
    }
    early.signature = {m:16,initials:''}
    const parts = [1,1,1,1]
    assert(!canForge(early.shop,3,parts,early.signature,1))
    const knife = forge(early,5,parts,undefined,early.active)
    assert.equal(knife.name,'Common Knife')
    const loaded = parseSave(serializeSave({name:'Mill knife',date:1,data:early})).data
    const beforeDelivery = structuredClone(localOrders(loaded.shop))
    const paid = deliver(loaded,false,loaded.shop.items[0])
    assert.equal(paid.archive[0].type,5)
    assert.equal(paid.archive[0].id,knife.id)
    assert.equal(paid.shop.day,2)
    assert.equal(paid.shop.xp,183)
    assert.deepEqual(localOrders(paid.shop),beforeDelivery)
    assert(paid.silver>0 && !paid.shop.items.length)
  }
}
scheduleLetter(saved,0)
scheduleLetter(saved,4)
assert.equal(saved.silver,54)
assert.equal(bench.xp,smithingXP(10))
assert.equal(bench.shift.deliveries.length,7)
assert.deepEqual(offers(saved).map(j=>j.patronId),['osric','nell'])
assert(!acceptCommission(saved,1))
assert(buySupply(saved,'ore'))
for (const recipe of [0,1,2]) {
  assert(refine(saved.shop,recipe))
  advanceWork(saved,30)
}
assert(ready(saved.shop) && level(saved.shop)>=10)
saved.signature = {m:16,initials:''}
const mill = offers(saved)[0]
assert(declineOffer(saved,mill,2))
assert(!declineOffer(saved,mill,2))
const millRun = reload(saved)
const millKnife = forge(millRun,5,[1,1,1,1])
const item = forge(saved,3,[1,1,1,1])
assert(!evaluatePatron(mill,item).accepted)
assert(!evaluatePatron(offers(saved).find(j=>j.index===4),millKnife).accepted)
assert.equal(item.m,16)
assert(!item.commission)
assert.equal(saved.shop.day,2)
assert(!saved.shop.independent.hammer && !saved.shop.independent.quench && !saved.shop.independent.grind)
assert(!acceptCommission(saved,0))
const rack = reload(saved)
const cash = rack.silver
assert(sellStock(rack,0))
assert(!sellStock(rack,0))
assert.equal(rack.silver,cash+Math.round(item.value*.45))
assert.equal(rack.shop.independent.sale.id,item.id)
assert.equal(rack.shop.shift.rep,8)
assert.equal(rack.count,0)
assert(!rack.incident && !rack.trust && !rack.travel)
assert(buySupply(rack,'ore',localStock(rack.shop).metal))
assert.equal(localStock(rack.shop).metal,0)
assert(!buySupply(rack,'ore'))
assert(rest(rack))
assert(produce(rack.shop,0,1))
advanceWork(rack,45)
assert(sellGoods(rack,0,1))
assert(rack.silver>0)
console.log('Signed stock dagger, one public sale and continued local work passed')

// Starting with the same resources, wait for the refusal to expire. Compare
// the recipients, prices, regional standing, recommendations and next work.
const stale = offers(saved).find(j=>j.index===4)!
rest(saved)
assert(!acceptCommission(saved,0))
nextMorning(saved)
nextMorning(saved)
assert.equal(saved.shop.day,5)
assert(!declineOffer(saved,stale,2))
function sellTo(index:number) {
  const customer = reload(index===0?millRun:saved)
  if (index===0) while (customer.shop.day<5) nextMorning(customer)
  scheduleLetter(customer,index)
  const price = customer.silver
  assert(acceptCommission(customer,index))
  const {deposit,orderId,due} = customer.active
  assert.equal(customer.silver,price+deposit)
  assert(!acceptCommission(customer,index))
  assert(!declineOffer(customer,customer.active,5))
  const loaded = reload(customer)
  assert.equal(loaded.active.due,due)
  assert.equal(loaded.active.orderId,orderId)
  const paid = reload(deliver(loaded,false,loaded.shop.items[0]))
  assert.equal(paid.silver,price+deposit+paid.archive[0].paid)
  assert.equal(paid.shop.items.length,0)
  assert.equal(paid.archive[0].id,index===0?millKnife.id:item.id)
  assert.equal(paid.archive[0].type,index===0?5:3)
  assert.equal(paid.archive[0].m,item.m)
  assert(!paid.active && !paid.shop.apprentice && !paid.incident && !paid.shop.independent.sale)
  assert.equal(paid.dealSerial,1)
  assert.throws(()=>deliver(paid,false,item))
  return paid
}
const local = sellTo(0), merchant = sellTo(4)
assert(merchant.silver > local.silver)
assert.deepEqual(local.trust,{osric:2})
assert.deepEqual(merchant.trust,{nell:2})
assert.equal(merchant.regions.woolford,1)
assert.equal(merchant.shop.shift.rep,7)
assert.equal(local.shop.shift.rep,8)
assert(possibleLetters(local).some(j=>j.title==='Tide Line'))
assert(possibleLetters(merchant).some(j=>j.title==='Tide Line'))
clearUnsigned(local)
scheduleLetter(local,1)
const lady = offers(local).find(j=>j.index===1)!
assert.match(lady.brief,/Osric sent me/)
assert(declineOffer(local,lady,5))
assert(!acceptCommission(local,1))
assert(takeLetter(local,2))
assert.equal(local.active.title,'First Light')
assert.deepEqual(offers(reload(local)),offers(local))
assert(takeLetter(merchant,1))
assert.doesNotMatch(merchant.active.brief,/Osric/)
console.log('Knife or dagger, different buyers, price, opportunities and standing. Declined Mara and took Iven’s order.')

// A full weekly allowance blocks only renown. The buyer still pays,
// refers the smith, and supplies the market with the next paid lot.
const capped = newCareer('independent',22)
capped.shop.standingWeek = {week:0,earned:{[river]:weeklyLimit}}
const firstJob = localOrders(capped.shop)[0]
assert(acceptOrder(capped.shop,firstJob))
assert(produce(capped.shop,0,3))
advanceWork(capped,135)
const resumed = parseSave(serializeSave({name:'Tools',date:1,data:capped})).data
assert(deliverTools(resumed,localOrders(resumed.shop)[0]))
assert.equal(resumed.shop.shift.rep,0)
assert.deepEqual(resumed.shop.shift.relations,[1,0,0,0])
assert.deepEqual(localOrders(resumed.shop),[])
assert.equal(resumed.silver,10)
assert(buySupply(resumed,'ore',7))
assert.equal(resumed.silver,3)

// Declining a job on the board removes it for the day. Reloading and
// filling Edwin's order must not immediately bring Osric back.
const refused = reload(resumed)
visit(refused.shop,0)
visit(refused.shop,1)
const village = refused.shop.shift
village.orders.splice(village.orders.findIndex(o=>o.id===0),1)
village.relations[0]--
const later = reload(refused)
init(later.shop)
assert.deepEqual(localOrders(later.shop).map(o=>o.id),[1])
const stableOrder = localOrders(later.shop)[0]
assert(acceptOrder(later.shop,stableOrder))
assert(produce(later.shop,1,1))
advanceWork(later,60)
assert(deliverTools(later,stableOrder))
assert.deepEqual(localOrders(later.shop),[])
assert(rest(later))
assert(localOrders(later.shop).length<=1)

// With empty tills and shelves, gathering and selling tools remain
// possible without introductions or travel.
const broke = newCareer()
assert.deepEqual(offers(broke),[])
broke.shop.stock.fill(0)
broke.shop.market = {week:0,metal:0,fuel:0}
assert(forage(broke))
assert(!forage(broke))
assert.deepEqual(broke.shop.stock.slice(0,3),[0,3,1])
for (const recipe of [1,2]) {
  assert(refine(broke.shop,recipe))
  advanceWork(broke,30)
}
assert(forage(broke)) // No ore left to practise, but metal already tied up in bars.
assert(!forage(broke))
assert(produce(broke.shop,0,1))
advanceWork(broke,45)
assert(sellGoods(broke,0,1))
while(broke.shop.day<8) nextMorning(broke)
assert.equal(localStock(broke.shop).metal,4)
assert(buySupply(broke,'ore'))
assert(!broke.active && !broke.shop.apprentice)
console.log('Empty market, novice recovery with and without refined iron, and paid weekly restock passed')

const shoes = newCareer('independent',22)
for (let i=0;i<8;i++) {
  if (i) nextMorning(shoes)
  if (!shoes.shop.stock[2]) {
    while(localStock(shoes.shop).metal<2) nextMorning(shoes)
    assert(buySupply(shoes,'ore'))
    assert(buySupply(shoes,'ore'))
  }
  assert(produce(shoes.shop,1,1))
  advanceWork(shoes,60)
  if (!sellGoods(shoes,1,1)) { nextMorning(shoes); assert(sellGoods(shoes,1,1)) }
}
assert.equal(shoes.shop.practice,0)
assert(ready(shoes.shop))
const before = shoes.shop.xp
assert(passSection(shoes.shop,'grind',0))
const lesson = reload(shoes)
assert(!passSection(lesson.shop,'grind',0))
assert(!lesson.shop.independent.grind)
assert(passSection(lesson.shop,'grind',1))
assert(passSection(lesson.shop,'grind',2))
assert(!passSection(lesson.shop,'grind',2))
assert(!lesson.shop.independent.hammer)
assert.equal(lesson.shop.xp,before)
const guided = newCareer('guided')
assert.equal(guided.shop.apprentice?.morning,'welcome')
assert(!guided.shop.independent && !ready(guided.shop))
assert.equal(guided.shop.stamina,53)
assert.equal(guided.shop.stock[2],0)
assert.deepEqual(offers(guided),[])
const legacy = {...newCareer(),shop:fresh()}
init(legacy.shop)
assert.deepEqual(offers(legacy),[])
legacy.shop.xp=smithingXP(10)
assert.deepEqual(possibleLetters(legacy).map(j=>j.index),[0])
assert(!declineOffer(legacy,possibleLetters(legacy)[0],1))
console.log('Shoes without nail credit, optional lesson progress, legacy and guided starts passed')

// Stay home and specialise in shoes. Save two ore for a first sword, with
// only the wheel lesson earned. No dagger, nail batch, letter or free reload.
for(let i=0;i<8;i++){
  nextMorning(lesson) // Let local demand for horseshoes recover between sales.
  while(localStock(lesson.shop).metal<2) nextMorning(lesson)
  assert(buySupply(lesson,'ore') && buySupply(lesson,'ore'))
  assert(produce(lesson.shop,1,1))
  advanceWork(lesson,60)
  assert(sellGoods(lesson,1,1))
}
while(localStock(lesson.shop).metal<2) nextMorning(lesson)
for(const good of ['ore','ore','charcoal','charcoal']) assert(buySupply(lesson,good))
for(const recipe of [0,1,1,2,2]){
  assert(refine(lesson.shop,recipe))
  advanceWork(lesson,30)
}
assert(level(lesson.shop)>=12)
assert.deepEqual(possibleLetters(lesson).map(j=>j.index),[0,4,1,2])
assert(!lesson.trust && !lesson.travel && !lesson.shop.practice)
rest(lesson)
lesson.signature = {m:17,initials:''}
assert(beginWork(lesson.shop,0,[1,1,1,1],lesson.signature,1,()=>{}))
const reservation = lesson.shop.pending[0]
assert.deepEqual(reservation.challenges.quench.timing,reservation.challenges.hammer.timing)
assert(reservation.challenges.grind.timing.fraction>reservation.challenges.hammer.timing.fraction)
const strikes = [0,0,1,1,2,2].map(zone=>({zone,elapsed:600}))
assert(resolveStage(lesson,reservation.id,'hammer',hammer,{strikes},()=>{}))
const sword = reload(lesson)
init(sword.shop)
assert.deepEqual(sword.shop.pending,[reload(reservation)])
assert(resolveStage(sword,reservation.id,'quench',quench,60,()=>{}))
const passes = [1,-1,1].map(d=>({lift:1600,angle:50-5*d,turns:[{at:800,delta:-5*d}]}))
assert(resolveStage(sword,reservation.id,'grind',grind,{passes},()=>{}))
assert.deepEqual([sword.shop.items[0].id,sword.shop.items[0].type,sword.shop.items[0].m],[1,0,17])
assert(sellStock(sword,0))
assert(!sword.shop.independent.sale && !sword.shop.shift.rep)
assert(!sword.count && sword.silver>0)
console.log('Local horseshoe business funded a first sword, restored at quench with only the wheel bonus')

// Continue the actual horseshoe opening. Buy everything out of proceeds,
// including in an embargo, and sell one personal sword locally each week.
let home = sword
const start = home.silver
let earned = 0
for (let week=0;week<24;week++) {
  do nextMorning(home)
  while ((home.shop.day-1)%7)
  for (const job of offers(home)) assert(declineOffer(home,job,home.shop.day))
  assert.equal(offers(home).length,0)
  const cost=localStock(home.shop).metal===2 ? 8 : 7
  assert(buySupply(home,'ore',2) && buySupply(home,'charcoal',5))
  for (const recipe of [1,1,2,2]) {
    assert(refine(home.shop,recipe))
    advanceWork(home,30)
  }
  const blade = marketPrice(home,river,0,1,0).preferred
  const piece = forge(home,0,[blade,1,1,1])
  const quote = regionalQuote(home,piece.id,river)!
  assert(quote.paid>7 && sellAtMarket(home,quote))
  earned += quote.paid-cost
  home = parseSave(serializeSave({name:'Home',date:1,data:home})).data
  assert(!sellAtMarket(home,quote))
  assert.equal(home.silver,start+earned)
  assert.equal(accounts(home).change,home.silver)
  assert(!home.active && !home.count && !home.travel && !home.succession && !accounts(home).wages)
}
assert.equal(home.shop.seasons.length,3)
assert.equal(new Set(home.customers.marketSales.map(i=>i.dealId)).size,24)
console.log('Day',home.shop.day,'· 24 more local swords netted',earned,'silver without trips, hires or patron work.')
