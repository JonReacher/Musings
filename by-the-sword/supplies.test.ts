import assert from 'node:assert/strict'
import { nextMorning, forge, reload, smith } from './campaign-fixture'
import { sellStock } from './apprenticeship'
import { localStock, collect, supplies, supplyOffer, wroughtCost, forageMinutes } from './supplies'
import { buyMarket, marketQuote } from './market'
import { advanceMinutes, assign, assignments, buyBillet, buySupply, cancelAssignment, delegate, forage, rest } from './shift'
import { canForge, forgeCost, refine, smelt } from './smithy'
import { calendarMinute } from './transactions'
import { journeyMinutes, names, routeBetween } from './atlas/roads'
import { newCareer } from './new-career'

for (const route of ['guided','independent'] as const) {
  const opening = newCareer(route,22)
  assert.deepEqual(localStock(opening.shop),{week:0,metal:20,fuel:20})
  opening.silver = 100
  assert(buySupply(opening,'ore',20))
  assert(buySupply(opening,'charcoal',20))
  const spent = reload(opening)
  assert.deepEqual(localStock(spent.shop),{week:0,metal:0,fuel:0})
  spent.shop.day = 8
  assert.deepEqual(localStock(spent.shop),{week:1,metal:4,fuel:10})
}

function empty(silver = 100) {
  const state = smith()
  state.shop.stock.fill(0)
  state.silver = silver
  return state
}
const plain = [1,1,1,1]
const order = empty(5)
const start = calendarMinute(order.shop)
const unspent = JSON.stringify(order)
for (const n of [0,-1,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER,5]) {
  assert(!buySupply(order,'ore',n))
  assert(!buyBillet(order,'acworth',n))
}
assert(!buySupply(order,'charcoal',6))
assert(!buySupply(order,'ore',3,start-1))
assert.equal(JSON.stringify(order),unspent)
assert.equal(supplyOffer(order,supplies[0],3).price,3)
assert(buySupply(order,'ore',3,start))
assert.deepEqual([order.silver,order.shop.stock[2],localStock(order.shop).metal,calendarMinute(order.shop)],[2,3,1,start+15])
assert.deepEqual(order.accounts.recent,[{day:1,label:'Trade · 3 iron ore',amount:-3}])
assert(!buySupply(order,'ore',1,start))
assert(!buySupply(reload(order),'ore',2))
assert(buySupply(order,'dagger'))
assert(!buySupply(order,'ore'))

const shared = empty()
shared.shop.helper = true
assert(supplyOffer(shared,supplies[0],3).allowed)
assert(collect(shared,'dagger',2))
const reserved = JSON.stringify(shared)
assert(!buySupply(shared,'ore',3,start))
assert(!buyBillet(shared,'acworth',3,start))
assert.equal(JSON.stringify(shared),reserved)
assert(buyBillet(shared,'acworth',2,start))
assert.equal(shared.shop.billets.acworth,2)
assert.equal(calendarMinute(shared.shop),start+45)
assert.equal(localStock(shared.shop).metal,0)
assert.equal(shared.silver,80)
assert(buySupply(shared,'wood',3))
assert.equal(shared.shop.stock[0],6)
assert.equal(localStock(shared.shop).fuel,1)
const poor = empty(5)
assert(supplyOffer(poor,supplies[0],3).allowed)
poor.silver = 2
assert(!buySupply(poor,'ore',3,start))
assert.equal(poor.silver,2)
assert.equal(calendarMinute(poor.shop),start)
assert(!poor.accounts)
const closing = empty(5)
closing.shop.day = 7
closing.shop.shift.minute = 1310
const lastOrder = calendarMinute(closing.shop)
assert(buySupply(closing,'ore',4,lastOrder))
const nextWeek = reload(closing)
assert.deepEqual([nextWeek.shop.day,nextWeek.shop.shift.minute,nextWeek.silver,nextWeek.shop.stock[2]],[8,425,1,4])
assert.deepEqual(localStock(nextWeek.shop),{week:1,metal:4,fuel:10})
assert(!buySupply(nextWeek,'ore',1,lastOrder))
assert.equal(nextWeek.accounts.recent.length,1)
console.log('Bulk supplies, one receipt, unchanged stale orders, shared allowances and lot sizes passed')

const cash = empty(0)
const before = reload(cash)
for (const good of supplies) assert(!buySupply(cash,good.id))
assert(!buySupply(cash,'unknown'))
assert(!buyBillet(cash,'acworth'))
assert.deepEqual(reload(cash),before)
assert(forage(cash))
assert.equal(calendarMinute(cash.shop),420+forageMinutes)
assert(!forage(cash))
assert(refine(cash.shop,1))
assert(!forage(cash))
assert(refine(cash.shop,2))
assert(!forage(cash))
assert(!canForge(cash.shop,0,plain,cash.signature,1))
forge(cash,3,plain)
assert.deepEqual(cash.shop.stock,Array(9).fill(0))
assert(sellStock(cash,0))
assert(!forage(cash))
console.log('Foraging supplies exactly one dagger from zero. A sale funds the next purchase.')

// Salvage and burnable wood already in stock reduce what can be gathered.
const partial = empty(2)
assert(buySupply(partial,'dagger'))
assert(forage(partial))
assert.deepEqual(partial.shop.stock.slice(0,3),[0,2,0])
assert(smelt(partial.shop,0))
assert(!forage(partial))
const wooded = empty(2)
assert(buySupply(wooded,'wood'))
assert(forage(wooded))
assert.deepEqual(wooded.shop.stock.slice(0,3),[2,0,1])
assert(!forage(wooded))

for (const id of ['ore','dagger']) {
  const state = empty(wroughtCost)
  const s = state.shop
  assert(buySupply(state,id))
  assert(buySupply(state,'charcoal'))
  if (id==='ore') {
    assert(buySupply(state,'charcoal'))
    assert(refine(s,1) && refine(s,2))
  } else {
    assert(!s.items[0].id)
    const sale = reload(state)
    assert(sellStock(sale,0))
    assert(sale.silver < wroughtCost-1)
    assert(smelt(s,0))
  }
  assert.equal(state.silver,0)
  assert.deepEqual(s.stock,[0,0,0,0,2,0,0,0,0])
}
let local = empty()
for (let i=0;i<4;i++) assert(buySupply(local,'ore'))
for (let i=0;i<10;i++) assert(buySupply(local,'charcoal'))
assert.equal(local.silver,86)
local = reload(local)
for (const good of supplies) assert(!buySupply(local,good.id))
assert(!buyBillet(local,'acworth'))
for (let i=0;i<4;i++) assert(refine(local.shop,1) && refine(local.shop,2))
for (let i=0;i<2;i++) {
  rest(local)
  forge(local,0,plain)
}
assert.deepEqual(local.shop.stock,Array(9).fill(0))
while (local.shop.day < 7) nextMorning(local)
assert(!buySupply(local,'ore'))
nextMorning(local)
assert.deepEqual(localStock(local.shop),{week:1,metal:4,fuel:10})
assert(buySupply(local,'dagger') && buySupply(local,'ore') && buyBillet(local,'acworth') && buySupply(local,'dagger'))
assert(!buySupply(local,'ore'))
assert(buySupply(local,'wood') && buySupply(local,'wood') && buySupply(local,'wood'))
assert(!buySupply(local,'wood'))
assert(buySupply(local,'charcoal') && !buySupply(local,'charcoal'))
console.log('Equal wrought costs, two complete swords, shared local stock and week boundary passed')

let staff = empty()
staff.shop.helper = true
assert(!delegate(staff.shop,3,1))
assert(collect(staff,'dagger',1))
assert(collect(staff,'ore',3))
assert(!collect(staff,'ore',1))
assert(!buySupply(staff,'ore'))
assert(!buyBillet(staff,'acworth'))
assert.equal(staff.silver,95)
assert(!staff.shop.items.length)
assert(!cancelAssignment(staff,0))
assert(cancelAssignment(staff,1))
assert(!cancelAssignment(staff,1))
assert.equal(staff.silver,98)
assert.equal(localStock(staff.shop).metal,3)
advanceMinutes(staff,29)
staff = reload(staff)
assert(!staff.shop.items.length)
advanceMinutes(staff,1)
assert.equal(staff.shop.items.length,1)
assert(buySupply(staff,'charcoal'))
assert(assign(staff.shop,assignments(staff.shop).find(a=>a.item)))
advanceMinutes(staff,45)
assert.equal(staff.shop.stock[4],2)
staff.shop.day=7
staff.shop.shift.minute=1430
assert(collect(staff,'wood',1))
assert(collect(staff,'ore',2))
advanceMinutes(staff,10)
assert(cancelAssignment(staff,1))
assert.equal(staff.silver,91)
assert.equal(localStock(staff.shop).metal,4)
advanceMinutes(staff,20)
assert.equal(staff.shop.stock[0],2)
staff.shop.shift.debt=1
assert(!collect(staff,'wood',1))
console.log('Paid pickups, staff smelting, arrears, waiting refunds and midnight rollover passed')

const trip = empty()
const basket = {ore:2,dagger:2,wood:1,charcoal:1,wulfhamstead:1}
assert(!marketQuote(trip,basket))
assert(!buyBillet(trip,'wulfhamstead'))
trip.travel = {destinations:['Wulfhamstead'],underway:{target:'Acworth'}}
assert(!marketQuote(trip,basket))
delete trip.travel.underway
const minute = calendarMinute(trip.shop)
for (const invalid of [{ore:-1},{ore:1.5},{dagger:Infinity},{fake:1},{},{ore:999}])
  assert(!buyMarket(trip,invalid,minute))
assert(!buyMarket(trip,basket,minute-1))
assert(buyMarket(trip,basket,minute))
assert.equal(trip.silver,79)
assert.deepEqual(trip.shop.stock.slice(0,3),[2,1,2])
assert.equal(trip.shop.items.length,2)
assert.equal(trip.shop.billets.wulfhamstead,1)
assert.equal(localStock(trip.shop).metal,4)
assert(!marketQuote(reload(trip),basket))
rest(trip)
assert(!marketQuote(trip,basket))
trip.travel.destinations.push('Acworth','Wulfhamstead')
assert(marketQuote(trip,basket)?.allowed)
assert(buyMarket(trip,{charcoal:1},calendarMinute(trip.shop)))
assert.equal(trip.supplier?.by,'nell')
assert.equal(journeyMinutes(routeBetween('Acworth','Wulfhamstead').miles),204)
assert.equal(forgeCost(0,1).bars,4)

// A regular town offers basic stock but never Nell’s billet or introduction.
for (const town of names) {
  if (town === 'Wulfhamstead' || town === 'Acworth') continue
  const ordinary = empty()
  ordinary.travel = {destinations:[town]}
  assert(!marketQuote(ordinary,{wulfhamstead:1}))
  assert(buyMarket(ordinary,{ore:1,charcoal:2},calendarMinute(ordinary.shop)),town)
  assert.equal(ordinary.woolfordTrade,undefined)
  assert.deepEqual(ordinary.shop.stock.slice(0,3),[0,2,1])
  assert(!marketQuote(reload(ordinary),{ore:1}))
  ordinary.travel.destinations.push('Acworth')
  assert(!marketQuote(ordinary,{ore:1}))
}
assert(!marketQuote({...empty(),travel:{destinations:['Unknown']}},{ore:1}))
const sharedTrip = empty(6)
sharedTrip.shop.independent = true
sharedTrip.travel = {destinations:['Wulfhamstead']}
const mixed = {ore:2,dagger:1,charcoal:1}
const quoted = marketQuote(sharedTrip,mixed)!
assert(quoted.allowed)
sharedTrip.silver--
assert(!buyMarket(sharedTrip,mixed,quoted.minute))
sharedTrip.silver++
sharedTrip.shop.woolfordStock = {week:0,metal:2,fuel:18}
const reduced = JSON.stringify(sharedTrip)
assert(!buyMarket(sharedTrip,mixed,quoted.minute))
assert.equal(JSON.stringify(sharedTrip),reduced)
assert(buyMarket(sharedTrip,{ore:2,charcoal:3},quoted.minute))
assert.deepEqual(sharedTrip.shop.woolfordStock,{week:0,metal:0,fuel:15})
assert.deepEqual(sharedTrip.accounts.recent,[{day:1,label:'Wulfhamstead · 2 iron ore, 3 charcoal',amount:-6}])
assert.equal(sharedTrip.silver,0)
assert(!marketQuote(reload(sharedTrip),{charcoal:1}))
console.log('Regional market requires a completed visit and validates the entire purchase once')
