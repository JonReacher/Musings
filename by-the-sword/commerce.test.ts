import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { closeLetter, sellStock } from './apprenticeship'
import { assistants, hire } from './assistants'
import { names, type Kingdom } from './atlas/roads'
import { commissionBatch, manage, management, production, sellLocal, selling } from './branches'
import type { Career } from './career'
import { advanceCommerce, bookCargo, buyReserve, cargoOffer, commerceNotice, commercePrepaid,
  delayMessage, emergencyOffer, ironToll, localCarrier, marketHeadline, onTheRoad, postOpen, rescueOffer,
  resolveDelay, roadNews, supplierName, townCondition, validCommerce } from './commerce'
import { regular, seller, until } from './commerce-fixture'
import { buyLot } from './contacts'
import { value } from './craft'
import { admit, buyCharter, hasTrade } from './discovery'
import { founder, lease, ride } from './estate-fixture'
import { branch, district } from './estates'
import { ledger } from './ledger'
import { buyMarket, marketGoods, marketQuote } from './market'
import { absorb, cashBid, marketRoom, toolBid } from './merchant'
import { newCareer } from './new-career'
import { profiles } from './roster'
import { parseSave, serializeSave } from './save-file'
import { embargo } from './seasons'
import { advanceMinutes, buySupply, rest } from './shift'
import { localStock, reserveWeekly, weeklyStock } from './supplies'
import { sellGoods } from './toolGoods'
import { buyTransport, dispatchTrip, marketOffers, tripQuote } from './trade-trips'
import { calendarMinute, river } from './transactions'

const home='Acworth', wool='Wulfhamstead', wharf='Hrafnaburh', ford='Brackenford'
const buyer=(state,id)=>state.customers.buyers.find(b=>b.id===id)
const clone=state=>JSON.parse(JSON.stringify(state))
const file=(data:Career)=>parseSave(serializeSave({name:'Carters',date:1,data})).data
const arrive=(state:Career,town:Kingdom)=>{(state.travel??={destinations:[]}).destinations.push(town)}
const account=(state,town=home)=>state.shop.commerce.carriers[town]

// Both openings, existing careers and a smith without any sales.
const guided=newCareer('guided',3)
until(guided,8)
assert(!postOpen(guided.shop) && !townCondition(guided.shop,home))
assert(!cargoOffer(guided,home) && !commerceNotice(guided))
closeLetter(guided.shop,2)
assert(postOpen(guided.shop))
assert.equal(townCondition(guided.shop,home)!.key,'flood')
const first=seller(3,7)
for (const town of names) assert.equal(townCondition(first.shop,town),undefined)
assert(!cargoOffer(first,home))
assert.deepEqual(file(first),clone(first))
const unknown=newCareer('independent',3)
until(unknown,8)
assert(!localCarrier(unknown,home))
unknown.shop.shift!.goods[0]=10
assert(sellGoods(unknown,0,1))
assert.deepEqual(cargoOffer(unknown,home),cargoOffer(seller(3),home))
assert(!unknown.shop.commerce)
assert(!buyer(unknown,'matthias').met)

// Trade rights, physical arrival and a seller introduction are separate.
const journey=seller(5)
assert.equal(roadNews(journey,home)!.town,wool)
assert(!localCarrier(journey,ford) && !marketOffers(journey,ford).length)
assert(buyCharter(journey,ford))
assert(!localCarrier(journey,ford))
journey.travel={destinations:[],underway:{target:ford,progress:.4,paused:true}}
assert(!localCarrier(journey,ford) && !cargoOffer(journey,home))
delete journey.travel.underway
arrive(journey,wool)
assert(!localCarrier(journey,wool))
assert(buyMarket(journey,{charcoal:2},calendarMinute(journey.shop)))
assert.equal(localCarrier(journey,wool)!.id,'nell')
admit(journey,wharf,'Existing rights')
arrive(journey,wharf)
assert(!localCarrier(journey,wharf))
until(journey,9)
arrive(journey,wool)
assert(buyLot(journey,'nell',calendarMinute(journey.shop)))
arrive(journey,wharf)
assert.equal(localCarrier(journey,wharf)!.id,'wulfric')
assert(!journey.shop.commerce)
console.log('Guided graduation, existing save, village sale, charter, interrupted travel, charcoal and wharf introduction passed')

// Same town and week, different worlds. The premium is on cash bids, and
// the pressure it creates is shared with the rest of the market.
const calm=seller(1), flood=seller(3), joust=seller(6)
const item={type:0,value:100}
assert(!townCondition(calm.shop,home))
assert.match(marketHeadline(townCondition(joust.shop,home)!),/swords \+15%.*day 14/)
assert.equal(cashBid(joust,item).price,cashBid(calm,item).price+15)
assert.equal(cashBid(joust,{...item,type:1}).price,cashBid(calm,{...item,type:1}).price)
assert.equal(toolBid(flood.shop,0,1).sale,toolBid(calm.shop,0,1).sale+1)
// Today's local base for each tool, before the worker makes it. The
// eventual cash bid can still vary with grade and previous sales.
for (const [seed,nails,shoes] of [[1,3,7],[3,4,7],[18,3,8]]) {
  const shop=seller(seed)
  assert(hire(shop,assistants[0]))
  let twice:()=>void
  const controls=(label:string,run:()=>void,_enabled:boolean,id:string)=>{
    if (id==='qty2') twice=run
    return label
  }
  const desk=ledger(shop,controls,()=>{},()=>{},()=>{},()=>{})
  const prices=()=>[...desk.staff().matchAll(/Today’s base · (\d+) silver/g)].map(m=>Number(m[1]))
  assert.deepEqual(prices(),[nails,shoes])
  twice!()
  assert.deepEqual(prices(),[nails*2,shoes*2])
}
const count=marketRoom(flood.shop,river,6).remaining
assert.equal(count,Math.min(5,marketRoom(calm.shop,river,6).remaining+1))
const bid=toolBid(flood.shop,0,count)
assert(sellGoods(flood,0,count))
assert.equal(flood.silver,160+bid.sale)
assert(!sellGoods(flood,0,1))
assert.equal(marketRoom(file(flood).shop!,river,6).remaining,0)
until(flood,9)
assert.equal(marketRoom(flood.shop,river,6).remaining,1)
const downturn=seller(6)
until(downturn,43)
while (townCondition(downturn.shop,home)?.key!=='glut' && downturn.shop.day<400)
  until(downturn,downturn.shop.day+7)
assert.equal(cashBid(downturn,item).price,cashBid(calm,item).price-12)
assert.equal(marketRoom(downturn.shop,river,0).capacity,marketRoom(calm.shop,river,0).capacity-1)
absorb(downturn.shop,river,0,5)
assert.equal(cashBid(downturn,item).price,0)

// A kitchen knife can earn a living at a familiar counter. The allowance
// is fixed silver after the percentage bid. It follows the customer's
// market, even when the actual handover is made by the local shop or rider.
{
  const c=founder(22), s=c.shop!
  const work=(type:number)=>s.items.find(p=>p.type===type && p.id)!
  assert(buyCharter(c,wharf))
  for (const [town,type,extra] of [[home,5,6],[wool,3,3],[wharf,1,2]] as const) {
    const p=work(type), region=district(town)
    assert.equal(cashBid(c,p,region).custom,0)
    lease(c,town)
    const preview=production(c,town,p.id,1,true)!
    for (const quality of ['Common','Fine','Masterwork']) {
      const q=cashBid(c,{...p,quality},region)
      assert.equal(q.custom,extra)
      assert.equal(q.price,Math.round(p.value*q.rate/100)+extra)
      if (quality!=='Masterwork') {
        const fine=quality==='Fine'
        const copy={...p,quality,masterId:p.id,value:value(type,p.tier,fine?2:1)}
        const offer=cashBid(c,copy,region)
        assert.equal(offer.custom,extra)
        assert.equal(fine?preview.better:preview.common,offer.price)
      }
    }
    const full=cashBid(c,p,region,cashBid(c,p,region).remaining)
    assert.equal(full.custom,0)
    assert.equal(full.price,0)
    for (const missing of [{m:undefined},{id:undefined},{quality:'Rough'},{quality:undefined}])
      assert.equal(cashBid(c,{...p,...missing},region).custom,0)
    assert.equal(cashBid(c,work(0),region).custom,0)
    assert(manage(c,management(c,town)!,'shut'))
    assert.equal(cashBid(c,p,region).custom,0)
    assert(manage(c,management(c,town)!,'open'))
    assert.equal(cashBid(file(c),p,region).custom,extra)
  }
  ride(c,home)
  const knife=work(5), dagger=work(3)
  assert.equal(cashBid(c,knife,district('Bastards Haven')).custom,0)
  assert(manage(c,management(c,wool)!,'switch',knife.id))
  assert.equal(cashBid(c,dagger,district(wool)).custom,0)
  assert.equal(cashBid(c,knife,district(wool)).custom,0)
  assert(manage(c,management(c,wool)!,'switch',dagger.id))
  assert(hire(c,assistants[0]) && buyTransport(c,'horse'))
  const ask=cashBid(c,dagger,district(wool))
  const cart=tripQuote(c,assistants[0],wool,{['item-'+dagger.id]:1})!
  assert.equal(ask.custom,3)
  assert.equal(cart.income,ask.price)
  assert(dispatchTrip(c,cart))
  const before=c.silver, direct=cashBid(c,knife)
  assert(sellStock(c,s.items.indexOf(knife)))
  assert.equal(c.silver,before+direct.price)
  const order=production(c,home,knife.id,1,true)!
  assert(commissionBatch(c,order))
  until(c,order.due)
  const copy=branch(c,home)!.stock[0], counter=selling(c,home,copy.id)!
  assert.equal(copy.masterId,knife.id)
  assert.equal(cashBid(c,copy).custom,copy.quality==='Rough'?0:6)
  const purse=c.silver
  assert(sellLocal(c,counter))
  assert(!sellLocal(c,counter))
  assert.equal(c.silver,purse+counter.price)
  assert.equal(file(c).silver,c.silver)
  console.log('Shop custom · 6 knife, 3 dagger and 2 axe · matching outlets, rider, personal and shop sales passed')
}

// A flooded town quotes ore and worn daggers at the same toll in person
// and through staff. The last metal surcharge applies once to the basket.
const local=seller(5)
const mira=assistants[0]
assert(buyCharter(local,ford))
assert.equal(ironToll(local.shop,ford),1)
assert.deepEqual(weeklyStock(local.shop,ford),{week:1,metal:6,fuel:13})
assert(hire(local,mira) && buyTransport(local,'horse'))
const trip=tripQuote(local,mira,ford,{'supply-2':1,'supply-dagger':1})!
assert(!trip.reason && trip.cost===5)
assert(trip.lines.every(l=>l.note!.includes('toll')))
const personal=clone(local)
arrive(personal,ford)
assert.equal(marketQuote(personal,{ore:1,dagger:1})!.price,trip.cost)
assert.equal(marketGoods(personal).find(g=>g.id==='charcoal')!.price,1)
assert(dispatchTrip(local,trip) && !dispatchTrip(local,trip))
assert(!local.shop.commerce?.carriers && !buyer(local,'alys').met)
assert.deepEqual(file(local).shop!.commerce,local.shop.commerce)
arrive(local,ford)
const last=marketQuote(local,{ore:3,dagger:1,charcoal:3})!
assert.equal(last.stock!.metal,4)
assert.equal(last.price,13)
assert(!marketQuote(local,{ore:5})!.allowed)
assert(!reserveWeekly(local.shop,ford,{metal:-1,fuel:0}))
assert(buyMarket(local,{ore:3,dagger:1,charcoal:3},last.minute))
assert(!buyMarket(local,{ore:3,dagger:1,charcoal:3},last.minute))
arrive(local,home)
arrive(local,ford)
assert(!marketQuote(local,{ore:1})!.allowed)
assert(!marketOffers(local,ford).find(l=>l.id==='supply-2')!.limit)
assert.deepEqual(weeklyStock(file(local).shop!,ford),{week:1,metal:0,fuel:10})
until(local,15)
assert(weeklyStock(local.shop,ford)!.metal>0)
console.log('Cash demand, tools, saturation, downturn, flood toll, shared personal and staff stock, reload and weekly restock passed')

// The same recorded order can be carried across different clocks. Cash is
// at risk once, the guards deliver earlier, and waiting costs no more.
const sale=seller(3), preview=cargoOffer(sale,home)!, guard=cargoOffer(sale,home,true)!
assert.equal(preview.risk,38)
assert.equal(guard.due,preview.due-1)
assert.equal(guard.risk,0)
const protectedLoad=clone(sale), poor=clone(sale)
poor.silver=preview.paid-1
assert(!bookCargo(poor,preview) && !poor.shop.commerce)
assert(!bookCargo(sale,{...preview,paid:1}))
assert(!bookCargo(sale,{...preview,rare:true}))
assert(bookCargo(protectedLoad,guard))
assert(bookCargo(sale,preview) && !bookCargo(sale,preview))
assert(!delayMessage(sale.shop,home))
assert.equal(buyer(sale,'matthias').met.day,8)
assert.equal(sale.silver,143)
assert.equal(accounts(sale).book.supplies,-17)
assert.equal(accounts(sale).prepaid,17)
assert(!cargoOffer(sale,home))
assert.deepEqual(onTheRoad(sale.shop),[home])
assert.equal(sale.shop.stock[2],6)
assert(rest(protectedLoad))
assert.equal(account(protectedLoad).report.delivery,'on time')
assert.equal(protectedLoad.shop.stock[2],9)
assert.equal(commercePrepaid(protectedLoad.shop),0)
assert(!cargoOffer(protectedLoad,home))

const whole=file(sale)
until(whole,12)
const pieces=file(sale)
until(pieces,9,1439)
assert(!rescueOffer(pieces,home))
const loaded=file(pieces)
advanceMinutes(loaded,1)
assert.match(commerceNotice(loaded),/delayed/)
assert.match(delayMessage(loaded.shop!,home)!,/upper ford/)
assert.equal(commercePrepaid(loaded.shop!),17)
const broken=file(loaded), help=rescueOffer(broken,home)!
assert.equal(help.cost,6)
assert.equal(help.refund,12)
const slow=file(broken)
until(slow,11,1439)
assert(!resolveDelay(slow,help,'relief'))
advanceMinutes(slow,421)
assert.deepEqual(clone(slow),clone(whole))
assert.equal(account(slow).report.delivery,'late')
assert(!delayMessage(slow.shop!,home))
assert.deepEqual(slow.shop!.stock.slice(1,3),[6,9])
assert.equal(slow.silver,143)
assert.equal(commercePrepaid(slow.shop!),0)
advanceCommerce(slow)
assert.deepEqual(clone(slow),clone(whole))
const lastDay=seller(3,14)
assert(bookCargo(lastDay,cargoOffer(lastDay,home)!))
until(lastDay,16)
assert.notEqual(townCondition(lastDay.shop,home)?.key,'flood')
assert.equal(delayMessage(file(lastDay).shop!,home),delayMessage(loaded.shop!,home))
const relief=file(broken), recalled=file(broken)
arrive(relief,ford)
assert(!rescueOffer(relief,home) && !emergencyOffer(relief))
arrive(relief,home)
assert(resolveDelay(relief,help,'relief') && !resolveDelay(relief,help,'recalled'))
assert.deepEqual(relief.shop!.stock,whole.shop!.stock)
assert.equal(relief.silver,137)
assert.equal(account(relief).bond,1)
assert(resolveDelay(recalled,help,'recalled') && !resolveDelay(recalled,help,'relief'))
until(recalled,12)
assert.equal(recalled.silver,155)
assert.equal(account(recalled).orders,0)
assert.equal(accounts(recalled).book.refunds,12)
assert.deepEqual(recalled.shop!.stock,broken.shop!.stock)
assert(!cargoOffer(recalled,home))
assert(validCommerce(file(recalled)))
const reserve=emergencyOffer(broken)!
assert(buyReserve(broken,reserve.day) && !buyReserve(broken,reserve.day))
assert.deepEqual(broken.shop!.stock.slice(1,3),[3,7])
const bare=seller(2)
assert(!emergencyOffer(bare))
assert(buySupply(bare,'ore',localStock(bare.shop).metal))
assert.equal(emergencyOffer(bare)!.price,9)
bare.silver=8
assert(!buyReserve(bare,bare.shop.day))
until(bare,15)
assert(!emergencyOffer(bare))
console.log('Guard, shared cart, arrears-free wait, recall, relief, reserve, split clock and prepaid ledger passed')

// Regulars earn lower prices, priority and a chance at a separate parcel.
const client=regular(), firstTimer=seller(5,22)
assert(!cargoOffer(firstTimer,home,false,true))
const basic=cargoOffer(client,home)!, sealed=cargoOffer(client,home,true,true)!
assert.equal(cargoOffer(firstTimer,home)!.paid,basic.paid+2)
client.trust={matthias:2}
assert.equal(cargoOffer(client,home)!.paid,basic.paid-2)
assert(!bookCargo(client,sealed))
const rare=cargoOffer(client,home,true,true)!
assert(bookCargo(client,rare))
client.trust.matthias=0
const customer=file(client)
until(customer,23)
assert.equal(customer.shop!.discovery!.supplies.wire,1)
assert.equal(customer.shop!.discovery!.claimed.Acworth,undefined)
assert.equal(account(customer).bond,3)
assert.equal(account(customer).orders,3)
assert.equal(customer.shop!.lots![2].at(-1),rare.grade)
const campaign=embargo(customer.shop!)!
const levy=townCondition(customer.shop!,campaign.town)!
assert.equal(levy.kind,campaign.weapon)
assert.equal(levy.through,42)
assert.equal(levy.key,'levy')
const boundary=seller(5,21)
assert(bookCargo(boundary,cargoOffer(boundary,home)!))
until(boundary,22)
assert(validCommerce(file(boundary)))
until(boundary,26)
assert.equal(account(boundary).orders,1)

const pair=seller(5)
assert(bookCargo(pair,cargoOffer(pair,home,true)!))
assert(buyCharter(pair,ford))
arrive(pair,ford)
const second=cargoOffer(pair,ford,true)!
assert(bookCargo(pair,second))
assert.equal(onTheRoad(pair.shop).length,2)
assert.equal(commercePrepaid(pair.shop),second.paid+account(pair).cargo.paid)
arrive(pair,wool)
assert(buyLot(pair,'nell',calendarMinute(pair.shop)))
assert(localCarrier(pair,wool) && !cargoOffer(pair,wool))
const twin=file(pair)
until(twin,11)
assert.equal(account(twin,ford).report.grade,2)
assert.equal(twin.shop!.lots![2].at(-1),2)
assert.equal(twin.shop!.stock[4],1)
assert.equal(twin.shop!.lots![4].at(-1),2)
assert.equal(commercePrepaid(twin.shop!),0)
assert.equal(onTheRoad(twin.shop!).length,0)
console.log('Trust, rare lot, grade, protected public claims, summer levy, two-cart limit and delivery away from home passed')

// Imported commitments cannot mint refunds, fake a breakdown, borrow an
// unopened market or hold impossible public stocks.
for (const corrupt of [
  s=>account(s).cargo.paid=9999, s=>account(s).cargo.risk=1,
  s=>account(s).cargo.due++, s=>account(s).cargo.delay=true,
  s=>account(s).bond=1, s=>account(s).cargo.rare=true,
  s=>s.shop.commerce.carriers.Missing=account(s), s=>s.shop.commerce.stock={Acworth:{week:1,metal:2,fuel:3}},
  s=>s.shop.commerce.emergency=99, s=>s.shop.commerce.carriers.Acworth=null,
]) {
  const forged=clone(sale)
  corrupt(forged)
  assert(!validCommerce(forged))
  assert.throws(()=>file(forged),/Invalid/)
}
const inflated=clone(local)
inflated.shop.commerce.stock[ford].fuel=50
assert(!validCommerce(inflated))

// A year of weekly decisions in each of twelve worlds. No visit or menu
// consumes a roll. Keep at most one report and one order per supplier.
const stories=new Set<string>(), families=new Set<number>(), suppliers=new Set<string>()
let arrivals=0, lost=0, recalledLoads=0
for (let seed=1;seed<=12;seed++) {
  const world=seller(seed)
  world.silver=10000
  for (const town of names) if (!hasTrade(world,town)) admit(world,town,'Test charter')
  for (const day of [8,15,22,29,36,43,50,57,64,71,78,85]) {
    until(world,day)
    const weather=names.map(t=>townCondition(world.shop,t))
    assert(new Set(weather.map(e=>e?.key)).size>2)
    for (const event of weather) if (event) {
      stories.add(event.key)
      families.add(event.kind)
    }
    for (const town of names) {
      arrive(world,town)
      if (town===wool) assert(buyLot(world,'nell',calendarMinute(world.shop)))
      const local=localCarrier(world,town)
      if (!local) continue
      assert.equal(profiles.get(local.id)!.town,town)
      suppliers.add(supplierName(town))
      const q=cargoOffer(world,town)
      assert.deepEqual(cargoOffer(clone(world),town),q)
      if (q) assert(q.paid>0 && q.risk>0 && q.risk<=60)
      else lost++
    }
    arrive(world,home)
    const order=cargoOffer(world,home)!
    assert(bookCargo(world,order))
    until(world,day+2)
    const rescue=rescueOffer(world,home)
    if (rescue && account(world).bond) {
      const before=account(world).bond
      assert(resolveDelay(world,rescue,'recalled'))
      assert.equal(account(world).bond,before-1)
      recalledLoads++
    } else arrivals++
    until(world,day+6)
    assert.equal(onTheRoad(world.shop).length,0)
    assert(validCommerce(world))
    assert(JSON.stringify(world.shop.commerce).length<400)
  }
  assert(validCommerce(file(world)))
}
assert.equal(families.size,8)
assert.equal(suppliers.size,names.length)
assert.equal(stories.size,15)
assert(arrivals>90 && lost>40 && recalledLoads>5)
console.log('Twelve worlds · 1,728 market weeks · '+arrivals+' deliveries · '+recalledLoads+
  ' recalls · '+lost+' contested carts · '+stories.size+' stories · twelve local suppliers')

// Saturate the ledger for ten game years. Arrive at every stall without
// charging travel time to stress both stock and the two-cart limit.
let network:Career=seller(18), parcels=0, peak=0, returns=0
network.silver=25000
for (const town of names) if (!hasTrade(network,town)) admit(network,town,'Test charter')
for (let week=1;week<=120;week++) {
  const day=7*week+1
  until(network,day)
  if (week<=2) {
    arrive(network,wool)
    assert(buyLot(network,'nell',calendarMinute(network.shop!)))
  }
  for (let i=0;i<names.length;i++) {
    const town=names[(i+5*week)%names.length]
    arrive(network,town)
    if (town!==home) {
      const q=marketQuote(network,{ore:1})!
      assert(q.allowed && buyMarket(network,{ore:1},q.minute))
    }
    const cart=cargoOffer(network,town,false,true) ?? cargoOffer(network,town)
    if (!cart) continue
    assert(bookCargo(network,cart))
    if (cart.rare) parcels++
  }
  arrive(network,home)
  assert.equal(onTheRoad(network.shop!).length,2)
  assert(validCommerce(network))
  if (week%12===0) {
    const paid=commercePrepaid(network.shop!)
    network=file(network)
    assert.equal(commercePrepaid(network.shop!),paid)
  }
  for (let dayAfter=1;dayAfter<=6;dayAfter++) {
    until(network,day+dayAfter)
    for (const town of onTheRoad(network.shop!)) {
      const delay=rescueOffer(network,town)
      if (delay && week%4===2) {
        assert(resolveDelay(network,delay,'recalled'))
        returns++
      }
    }
    assert(validCommerce(network))
    peak=Math.max(peak,Buffer.byteLength(JSON.stringify(network.shop!.commerce)))
  }
  assert.equal(commercePrepaid(network.shop!),0)
}
const ledgers=Object.values(network.shop!.commerce!.carriers!)
assert.equal(ledgers.length,names.length)
assert.equal(ledgers.reduce((n,a)=>n+a.orders,0)+returns,240)
assert(parcels>0 && returns>0 && peak<3000)
console.log('Ten years · 240 bookings · '+parcels+' parcels · '+returns+' recalls · '+peak+' bytes in the busiest ledger')
