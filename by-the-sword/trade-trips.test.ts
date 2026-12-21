import assert from 'node:assert/strict'
import { apprentice } from './apprenticeship'
import { assistants, fire, hire, worker } from './assistants'
import { names } from './atlas/roads'
import { buyLot, lotOffer, wharf } from './contacts'
import { lots } from './craft'
import { collect, localStock } from './supplies'
import { advanceMinutes, cancelAssignment, init, rest } from './shift'
import { fresh } from './smithy'
import { buyTransport, dispatchTrip, marketOffers, stable, tripActivity, tripQuote } from './trade-trips'

const reload = s => JSON.parse(JSON.stringify(s))
function start() {
  const shop = fresh()
  init(shop)
  return {shop, silver:1000, travel:{destinations:['Wulfhamstead']}, shipments:[]}
}
const [mira,aldwin,hild] = assistants
const order = {'supply-0':2, 'tool-0':2}
const local = start(), s = local.shop, x = s.shift
assert.deepEqual(stable(s),{horses:0,wagons:0,freeHorses:0,freeWagons:0})
assert(!dispatchTrip(local,tripQuote(local,mira,'Acworth',{'supply-0':1})!))
for (const person of assistants) assert(hire(local,person))
x.goods[0] = 120
lots(s)
const blocked = tripQuote(local,mira,'Acworth',order)!
assert.match(blocked.reason,/No horse/)
assert(!dispatchTrip(local,blocked))
assert(buyTransport(local,'wagon'))
assert(!dispatchTrip(local,tripQuote(local,mira,'Acworth',order)!))
assert(buyTransport(local,'horse'))
const q = tripQuote(local,mira,'Acworth',order)!
assert.equal(q.wagon,false)
assert.equal(q.minutes,15)
assert(dispatchTrip(local,q))
assert(!dispatchTrip(local,q))
assert(!fire(local,mira))
assert(!cancelAssignment(local,0,mira))
assert(!dispatchTrip(local,tripQuote(local,aldwin,'Thornburh',order)!))
assert.equal(stable(s).freeWagons,1)
assert.equal(x.goods[0],100)
assert.equal(local.silver,751)
assert.equal(s.stock[0],8)
advanceMinutes(local,15)
assert.equal(local.silver,757)
assert.equal(s.stock[0],12)
for (const p of assistants.slice(1)) assert(buyTransport(local,'horse'))
assert(!buyTransport(local,'horse'))
x.goods[0] += 20
lots(s)
for (const [i,p] of assistants.entries()) {
  const quote = tripQuote(local,p,names[i],order)!
  assert(dispatchTrip(local,quote))
  assert.equal(worker(s,p).queue[0].trade.town,names[i])
}
assert.equal(stable(s).freeHorses,0)
assert.equal(x.goods[0],0)
const longest = Math.max(...assistants.map(p => worker(s,p).queue[0].left))
advanceMinutes(local,longest)
assert.equal(stable(s).freeHorses,6)
assert.equal(s.stock[0],36)
assert.equal(local.silver,569 - Math.floor((435 + longest) / 1440) * 24)
for (const p of assistants) assert.equal(worker(s,p).queue.length,0)
console.log('Starting stable empty, wagon alone refused and all six assistants bought and sold on simultaneous trips')

const market = start(), m = market.shop
for (const p of [mira,aldwin,hild]) {
  hire(market,p)
  buyTransport(market,'horse')
}
assert(!tripQuote(market,mira,'Acworth',{nell:1}))
assert(!tripQuote(market,mira,wharf,{wulfric:1}))
assert(!tripQuote(market,mira,'Wulfhamstead',{nell:2}))
assert(!tripQuote(market,mira,'Wulfhamstead',{'supply-0':-1}))
assert(!tripQuote(market,mira,'Wulfhamstead',{'supply-0':1.5}))
assert(!dispatchTrip(market,tripQuote(market,mira,'Wulfhamstead',{})!))
const mixed = {nell:1,wulfhamstead:2}
const large = () => tripQuote(market,mira,'Wulfhamstead',mixed)!
assert.match(large().reason,/No wagon/)
assert(!dispatchTrip(market,large()))
assert(buyTransport(market,'wagon'))
assert(!dispatchTrip(market,tripQuote(market,mira,'Thornburh',{'supply-2':10,'supply-1':1})!))
assert(!dispatchTrip(market,tripQuote(market,mira,'Acworth',{'supply-2':4,acworth:1})!))
assert.equal(localStock(m).metal,4)
const duplicate = tripQuote(market,aldwin,'Wulfhamstead',{nell:1})!
assert(dispatchTrip(market,large()))
assert(!dispatchTrip(market,duplicate))
assert(!buyLot(market,'nell',lotOffer(market,'nell')!.minute))
assert.equal(market.silver,739)
assert.equal(m.stock[1],0)
assert(!m.billets)
assert.equal(stable(m).freeWagons,0)
assert.match(tripQuote(market,aldwin,'Acworth',{acworth:3})!.reason,/No wagon/)
assert(collect(market,'wood',1,mira))
assert(!cancelAssignment(market,0,mira))
assert.match(tripActivity(m.shift.queue[0]),/Riding/)
advanceMinutes(market,204)
assert.match(tripActivity(m.shift.queue[0]),/Trading/)
const saved = reload(market)
advanceMinutes(saved,218)
assert.match(tripActivity(saved.shop.shift.queue[0]),/Returning/)
assert.equal(stable(saved.shop).freeWagons,0)
assert.equal(saved.shop.stock[1],0)
advanceMinutes(saved,1)
assert.equal(stable(saved.shop).freeWagons,1)
assert.equal(saved.shop.stock[1],2)
assert.equal(saved.shop.billets.wulfhamstead,2)
assert.equal(saved.shop.shift.queue[0].left,30)
rest(saved)
assert(buyLot(saved,'nell',lotOffer(saved,'nell')!.minute))
assert.equal(saved.supplier.by,'nell')
assert(!tripQuote(saved,mira,'Wulfhamstead',{nell:1}))
saved.travel.underway = {target:'Thornburh',progress:.5,paused:true}
const journey = reload(saved.travel)
assert(dispatchTrip(saved,tripQuote(saved,hild,wharf,{wulfric:1})!))
advanceMinutes(saved,381)
assert.equal(saved.shop.stock[4],2)
assert.deepEqual(saved.travel,journey)
assert.deepEqual(saved.shipments,[])
assert.equal(saved.shop.stamina,120)
assert.equal(saved.shop.billets.wulfhamstead,2)
console.log('Shared daily suppliers, real road times, return, billets, onward queue and independent map travel passed')

const sale = start(), shop = sale.shop
hire(sale,mira)
buyTransport(sale,'horse')
shop.apprentice = apprentice()
shop.items = [1,2,3,4].map(id=>({id,name:'Dagger',type:3,m:16,value:19,quality:'Common'}))
shop.equipped = 1
shop.sets = [{id:1,name:'Pair',members:[2,5]}]
shop.items[2].commission = {orderId:'village-1'}
assert.deepEqual(marketOffers(sale,'Acworth').filter(o=>o.itemId).map(o=>o.itemId),[4])
shop.shift.goods = [20,0]
lots(shop)[9].fill(3,0,10)
const offer = tripQuote(sale,mira,'Acworth',{'item-4':1,'tool-0':1})!
assert.equal(offer.income,25)
shop.equipped = 4
assert(!dispatchTrip(sale,offer))
shop.equipped = 1
shop.shift.debt = 1
assert(!dispatchTrip(sale,offer))
shop.shift.debt = 0
shop.energy = 7
assert(!dispatchTrip(sale,offer))
shop.energy = 8
sale.silver = 0
assert(!dispatchTrip(sale,tripQuote(sale,mira,'Acworth',{'item-4':1,acworth:1})!))
assert(!buyTransport(sale,'wagon'))
assert(dispatchTrip(sale,offer))
assert.deepEqual(shop.items.map(item=>item.id),[1,2,3])
assert.deepEqual(lots(shop)[9],Array(10).fill(1))
assert.equal(sale.silver,0)
assert.equal(shop.shift.rep,0)
advanceMinutes(sale,16)
assert.equal(shop.apprentice.sale?.id,4)
assert.equal(shop.shift.rep,1)
assert.equal(sale.silver,25)
advanceMinutes(sale,20)
assert.equal(sale.silver,25)
console.log('Protected stock, exact weapon, graded tool lots, fatigue, arrears, prepaid purchases and one sale passed')

for (const hour of [1424,1425,1426]) {
  const paid = start()
  hire(paid,mira)
  buyTransport(paid,'horse')
  paid.silver = 0
  paid.shop.shift.goods[1] = 4
  paid.shop.shift.minute = hour
  assert(dispatchTrip(paid,tripQuote(paid,mira,'Acworth',{'tool-1':1})!))
  const split = reload(paid)
  for (let i=0;i<60;i++) advanceMinutes(split,1)
  advanceMinutes(paid,60)
  assert.deepEqual(reload(paid),split)
  assert.equal(paid.silver,hour <= 1425 ? 3 : 7)
  assert.equal(paid.shop.shift.debt,hour <= 1425 ? 0 : 4)
}
console.log('Returns before, at and after payroll matched minute-by-minute advancement')

const carriers = start()
const store = carriers.shop
delete carriers.travel
for (const person of [aldwin,hild]) {
  assert(hire(carriers,person))
  assert(buyTransport(carriers,'horse'))
}
assert(collect(carriers,'ore',2,aldwin))
assert(collect(carriers,'dagger',1,hild))
assert(collect(carriers,'ore',1,hild))
assert(!collect(carriers,'ore',1,aldwin))
assert(cancelAssignment(carriers,1,hild))
assert(!cancelAssignment(carriers,1,hild))
assert.equal(localStock(store).metal,1)
advanceMinutes(carriers,60)
assert.equal(store.stock[2],7)
assert.equal(worker(store,hild).xp,6)
assert.equal(worker(store,aldwin).xp,12)
store.items = [1,2,3,4].map(id => ({id,type:3,name:'Dagger',value:19}))
const three = {'item-1':1,'item-2':1,'item-3':1,'supply-dagger':3}
const four = {...three,'item-4':1,'supply-dagger':4}
for (const counts of [four,{...three,'item-4':1},{...three,'supply-dagger':4}])
  assert.match(tripQuote(carriers,hild,'Wulfhamstead',counts)!.reason,/No wagon/)
assert(dispatchTrip(carriers,tripQuote(carriers,hild,'Wulfhamstead',three)!))
assert.equal(store.items.length,1)
advanceMinutes(carriers,423)
assert.equal(store.items.filter(i=>!i.id).length,3)
assert(buyTransport(carriers,'wagon'))
assert(dispatchTrip(carriers,tripQuote(carriers,aldwin,'Wulfhamstead',{'supply-dagger':4})!))
assert.equal(stable(store).freeWagons,0)
assert(dispatchTrip(carriers,tripQuote(carriers,hild,'Acworth',{'supply-2':1})!))
assert.equal(localStock(store).metal,0)
advanceMinutes(carriers,423)
assert.equal(store.items.filter(i=>!i.id).length,7)
assert.equal(store.stock[2],8)
assert.equal(stable(store).freeWagons,1)
console.log('Concurrent pickups, shared allowances, three weapons by horse and four by wagon passed')
