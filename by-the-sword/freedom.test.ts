import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { marketPrice, regionalQuote, sellAtMarket } from './regional-markets'
import { parseSave, serializeSave } from './save-file'
import { river } from './transactions'
import { newCareer } from './new-career'
import { acceptCommission, declineOffer, deliver, offers } from './career'
import { invite, passSection, sellStock } from './apprenticeship'
import { nextMorning, forge, reload } from './campaign-fixture'
import { fresh, level, ready, refine } from './smithy'
import { advanceWork, buySupply, forage, init, rest } from './shift'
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
assert.deepEqual(offers(state).map(j=>j.patronId), ['osric','nell'])
const mill = offers(state)[0]
assert(declineOffer(state,mill,1))
assert(!declineOffer(state,mill,1))
assert(!acceptCommission(state,0))
assert.equal(state.silver,0)
assert(produce(s,0,1))
advanceWork(state,45)
assert(sellGoods(state,0,1))
assert(!sellGoods(state,0,1))
const pay = state.silver
assert(pay>=2 && buySupply(state,'ore'))
const saved = reload(state)
init(saved.shop)
invite(saved)
assert.equal(saved.silver,pay-1)
assert.deepEqual(saved.shop.stock,s.stock)
assert.equal(localStock(saved.shop).metal,3)
assert.deepEqual(offers(saved).map(j=>j.patronId),['nell'])
console.log('Independent opening, refusal, ordinary pay, paid restock and reload passed')

// With no named work, eight batches plus all three refining steps can
// fund and qualify a smith for a signed dagger before the first restock.
assert(produce(saved.shop,0,6))
advanceWork(saved,6*45)
assert(sellGoods(saved,0,6))
for (let n=0; n<2; n++) assert(buySupply(saved,'ore'))
assert(produce(saved.shop,0,1))
advanceWork(saved,45)
assert(sellGoods(saved,0,1))
for (const recipe of [0,1,2]) {
  assert(refine(saved.shop,recipe))
  advanceWork(saved,30)
}
assert(ready(saved.shop) && level(saved.shop)>=10)
saved.signature = {m:16,initials:''}
rest(saved)
const item = forge(saved,3,[1,1,1,1])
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
assert.equal(rack.shop.shift.rep,1)
assert.equal(rack.count,0)
assert(!rack.incident && !rack.trust && !rack.travel)
assert(buySupply(rack,'ore'))
assert.equal(localStock(rack.shop).metal,0)
assert(!buySupply(rack,'ore'))
assert(produce(rack.shop,0,1))
advanceWork(rack,45)
assert(sellGoods(rack,0,1))
assert(rack.silver>0)
console.log('Signed stock dagger, one public sale and continued local work passed')

// Starting with the same piece, wait for the refusal to expire. Compare
// the recipients, prices, regional standing, recommendations and next work.
const stale = offers(saved).find(j=>j.index===4)!
rest(saved)
assert(!acceptCommission(saved,0))
nextMorning(saved)
assert.equal(saved.shop.day,4)
assert(!declineOffer(saved,stale,2))
function sellTo(index:number) {
  const customer = reload(saved)
  const price = customer.silver
  assert(acceptCommission(customer,index))
  const {deposit,orderId,due} = customer.active
  assert.equal(customer.silver,price+deposit)
  assert(!acceptCommission(customer,index))
  assert(!declineOffer(customer,customer.active,4))
  const loaded = reload(customer)
  assert.equal(loaded.active.due,due)
  assert.equal(loaded.active.orderId,orderId)
  const paid = reload(deliver(loaded,false,loaded.shop.items[0]))
  assert.equal(paid.silver,price+deposit+paid.archive[0].paid)
  assert.equal(paid.shop.items.length,0)
  assert.equal(paid.archive[0].id,item.id)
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
assert.equal(merchant.shop.shift.rep,0)
assert.equal(local.shop.shift.rep,1)
assert(!offers(local).some(j=>j.title==='Tide Line'))
const two = reload(local)
two.shop.shift.rep++
assert(offers(two).some(j=>j.title==='Tide Line'))
assert(!offers(merchant).some(j=>j.title==='Tide Line'))
const lady = offers(local).find(j=>j.index===1)!
assert.match(lady.brief,/Osric sent me/)
assert(declineOffer(local,lady,4))
assert(!acceptCommission(local,1))
assert(acceptCommission(local,2))
assert.equal(local.active.title,'First Light')
assert.deepEqual(offers(reload(local)),offers(local))
assert(acceptCommission(merchant,1))
assert.doesNotMatch(merchant.active.brief,/Osric/)
console.log('Same dagger, different buyers, price, opportunities and standing. Declined Mara and took Iven’s order.')

// Every opening offer can be declined. Even with empty tills and shelves,
// gathering and selling tools remain possible without introductions or travel.
const broke = newCareer()
for (const job of offers(broke)) assert(declineOffer(broke,job,1))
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
for (let i=0;i<4;i++) {
  if (!shoes.shop.stock[2]) {
    assert(buySupply(shoes,'ore'))
    assert(buySupply(shoes,'ore'))
  }
  assert(produce(shoes.shop,1,1))
  advanceWork(shoes,60)
  assert(sellGoods(shoes,1,1))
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
assert.deepEqual(offers(legacy).map(j=>j.index),[0])
assert(!declineOffer(legacy,offers(legacy)[0],1))
console.log('Shoes without nail credit, optional lesson progress, legacy and guided starts passed')

// Stay home and specialise in shoes. Save two ore for a first sword, with
// only the wheel lesson earned. No dagger, nail batch, letter or free reload.
for(let i=0;i<4;i++){
  while(!localStock(lesson.shop).metal) nextMorning(lesson)
  assert(buySupply(lesson,'ore') && buySupply(lesson,'ore'))
  assert(produce(lesson.shop,1,1))
  advanceWork(lesson,60)
  assert(sellGoods(lesson,1,1))
}
for(const good of ['ore','ore','charcoal','charcoal']) assert(buySupply(lesson,good))
for(const recipe of [0,1,1,2,2]){
  assert(refine(lesson.shop,recipe))
  advanceWork(lesson,30)
}
assert(level(lesson.shop)>=12)
assert.deepEqual(offers(lesson).map(j=>j.index),[0,4,1,2])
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
  assert(buySupply(home,'ore',2) && buySupply(home,'charcoal',5))
  for (const recipe of [1,1,2,2]) {
    assert(refine(home.shop,recipe))
    advanceWork(home,30)
  }
  const blade = marketPrice(home,river,0,1,0).preferred
  const piece = forge(home,0,[blade,1,1,1])
  const quote = regionalQuote(home,piece.id,river)!
  assert(quote.paid>7 && sellAtMarket(home,quote))
  earned += quote.paid-7
  home = parseSave(serializeSave({name:'Home',date:1,data:home})).data
  assert(!sellAtMarket(home,quote))
  assert.equal(home.silver,start+earned)
  assert.equal(accounts(home).change,home.silver)
  assert(!home.active && !home.count && !home.travel && !home.succession && !accounts(home).wages)
}
assert.equal(home.shop.seasons.length,2)
assert.equal(new Set(home.customers.marketSales.map(i=>i.dealId)).size,24)
console.log('Day',home.shop.day,'· 24 more local swords netted',earned,'silver without trips, hires or patron work.')
