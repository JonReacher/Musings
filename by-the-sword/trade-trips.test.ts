import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { crossing } from './accounts-fixture'
import { apprentice } from './apprenticeship'
import { assistants, fire, hire, worker } from './assistants'
import { names } from './atlas/roads'
import { forge } from './campaign-fixture'
import { access } from './customer-trade'
import { sources } from './echoes'
import { workshop } from './identity-fixture'
import { witnesses } from './proving'
import { repeat, portable } from './proving-fixture'
import { collection } from './set-trade'
import { shape } from './sketch-fixture'
import { inscribe } from './sketches'
import { produce } from './toolGoods'
import { post } from './cashbook'
import { buyLot, lotOffer, wharf } from './contacts'
import { lots } from './craft'
import { sendGift } from './gifts'
import { advanceMinutes, cancelAssignment, init, rest } from './shift'
import { fresh } from './smithy'
import { collect, localStock } from './supplies'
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
assert.equal(local.silver,756)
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
assert.equal(local.silver,564 - Math.floor((435 + longest) / 1440) * 24)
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
assert.equal(offer.income,15)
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
assert.equal(sale.silver,15)
advanceMinutes(sale,20)
assert.equal(sale.silver,15)
console.log('Protected stock, exact weapon, graded tool lots, fatigue, arrears, prepaid purchases and one sale passed')

{
  const c=workshop()
  assert(hire(c,mira) && buyTransport(c,'horse') && buyTransport(c,'wagon'))
  forge(c,3,[1,1,1,1])
  assert(inscribe(c.shop,shape(3),'Two Rivers'))
  const a=repeat(c), b=repeat(c)
  assert(produce(c.shop,1,2))
  const order=tripQuote(c,mira,'Acworth',{['item-'+a.id]:1,['item-'+b.id]:1,'tool-1':1})!
  const before=c.silver
  assert(dispatchTrip(c,order))
  advanceMinutes(c,order.minutes-1)
  assert(!c.cashSales && !c.customers.toolDays)
  const saved=portable(c)
  advanceMinutes(saved,1)
  const after=portable(saved), day=after.shop!.day
  assert.equal(after.silver,before+order.income)
  const receipts=collection(after).filter(p=>p.sketch===1)
  assert.equal(receipts.length,2)
  assert.notEqual(order.lines[0].total,order.lines[1].total)
  for (const line of order.lines.filter(l=>l.itemId)) {
    const p=receipts.find(p=>p.id===line.itemId)!
    assert.deepEqual([p.paid,p.day,p.client],[line.total,day,'Acworth traders'])
    assert(sources(after).has(p.dealId+'/'+p.id))
  }
  assert(witnesses(after).has(1))
  assert.equal(access(after,after.customers!.buyers.find(b=>b.id==='edwin')!),'')
  assert.equal(after.customers!.toolDays![1],day)
  assert.equal(after.shop!.identity!.utility,1)
  assert(sources(after).has('first-lot-1/0'))
  advanceMinutes(after,1440)
  const again=tripQuote(after,mira,'Acworth',{'tool-1':1})!
  assert(dispatchTrip(after,again))
  advanceMinutes(after,again.minutes)
  assert.equal(after.customers!.toolDays![1],day)
  assert.equal(after.cashSales!.length,2)
  console.log('A mixed rider sale retained each discounted weapon bid, the first horseshoe sale and one payment across reload')
}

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


// A River Gate courier takes an hour each way. Midnight belongs to
// the following day, even when the entire trip runs inside one rest.
for (const late of [false,true]) {
  const start = crossing(), job = start.active!
  post(start,'sales',120,'Earlier work')
  assert(hire(start,mira) && hire(start,aldwin) && buyTransport(start,'horse'))
  const sword = forge(start,0,[1,1,1,1],undefined,job)
  sword.f = job.finish
  const s = start.shop
  s.day = job.due
  s.shift.minute = late ? 1380 : 1379
  assert(collect(start,'ore',1,aldwin))
  const ore = s.stock[2]
  const quote = tripQuote(start,mira,'Acworth',{['deliver-'+sword.id]:1})!
  assert(quote && !quote.reason,'Mira can carry the numbered sword to Lady Mara')
  assert.equal(quote.minutes,135)
  assert.equal(quote.income,24+sword.value+(late ? 0 : 5))
  assert(dispatchTrip(start,quote))
  assert(!dispatchTrip(start,quote))
  assert(!sendGift(start,sword.id,'river-gate',()=>{}))
  assert.equal(s.items.length,0)
  assert.equal(accounts(start).cargo,sword.value)
  const before = start.silver
  const whole = reload(start)
  advanceMinutes(whole,135)
  advanceMinutes(start,59)
  assert.equal(s.stock[2],ore+1)
  assert.equal(start.archive.length,0)
  const arrival = reload(start)
  advanceMinutes(arrival,1)
  const [piece] = arrival.archive
  assert.equal(piece.id,sword.id)
  assert.equal(piece.orderId,job.orderId)
  assert.equal(piece.day,job.due+Number(late))
  assert.equal(piece.trustGain,late ? 0 : 2)
  assert.equal(piece.paid,quote.income)
  assert.equal(piece.rider,mira.id)
  assert.equal(arrival.silver,before-(late ? 8 : 0))
  assert.equal(accounts(arrival).cargo,quote.income)
  assert.equal(stable(arrival.shop).freeHorses,0)
  const home = reload(arrival)
  advanceMinutes(home,75)
  assert.deepEqual(reload(home),reload(whole))
  assert.equal(home.silver,before-8+quote.income)
  assert.equal(home.accounts.deposits,6)
  assert.equal(home.accounts.sales,120+quote.income)
  assert.equal(stable(home.shop).freeHorses,1)
  assert.equal(home.count,1)
  assert.equal(accounts(home).cargo,0)
  assert.equal(accounts(home).change,home.silver)
}
console.log('Mara’s numbered sword handed over at 23:59 and 00:00, two wages, one deposit and one return passed')
