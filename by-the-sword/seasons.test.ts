import { markRate } from './identity'
import { takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { assistants, hire } from './assistants'
import { journeyMinutes, journeyState, names, rebelSeat, roads, routeBetween } from './atlas/roads'
import { fenIron } from './billets'
import { forge, reload } from './campaign-fixture'
import { customerQuotes, deliverRequest, requestFits, requestFor, sellToCustomer } from './customer-trade'
import { sendGift, settleGifts } from './gifts'
import { audiences, pledged, serviceTerms } from './influence'
import { buyMarket, marketQuote } from './market'
import { newCareer } from './new-career'
import { marketPrice, regionalQuote, sellAtMarket } from './regional-markets'
import { drawing, sword, workshop } from './replay-fixture'
import { parseSave, serializeSave } from './save-file'
import { fenRoute } from './season-news'
import { beforeSummer, until } from './seasons-fixture'
import { alliance, banners, embargo, realmName, unite } from './seasons'
import { advanceMinutes, buyBillet, buySupply, localQuote, rest } from './shift'
import { localStock, weeklyStock } from './supplies'
import { buyTransport, dispatchTrip, tripQuote } from './trade-trips'
import { calendarMinute, river } from './transactions'

const file = s=>parseSave(serializeSave({name:'Summer iron',date:1,data:s})).data
const buyer = (s,id)=>s.customers.buyers.find(b=>b.id===id)
const price = (s,region=river,type=0)=>marketPrice(s,region,type,1,100).paid
const spring = beforeSummer()
const terms = buyer(spring,'agnes').accepted.terms
assert.equal(terms.price,202)
assert.equal(terms.source,'blackfen')
const quote = localQuote(spring,fenIron,1)
assert(quote.allowed && quote.price===6)
assert.equal(new Set(Object.values(banners(spring.shop))).size,12)
assert(!alliance(spring.shop))

// Travel, sleep and work all cross the same midnight. Replaying the old
// road log or restoring part way through the clock advance creates no war.
const leg = routeBetween('Acworth',rebelSeat)
assert.equal(leg.miles,241)
const minutes = journeyMinutes(leg.miles)
const summer = reload(spring)
advanceMinutes(summer,minutes)
const split = reload(spring)
advanceMinutes(split,239)
assert(!split.shop.seasons)
const midnight = file(split)
advanceMinutes(midnight,1)
const resumed = file(midnight)
advanceMinutes(resumed,minutes-240)
assert.deepEqual(reload(resumed),reload(summer))
assert.equal(summer.shop.seasons.length,1)
assert.deepEqual(embargo(summer.shop),{day:22,town:'Acworth',crown:'Acworth',rival:'Thornburh',weapon:0})
const slept = reload(spring)
assert(rest(slept))
assert.deepEqual(embargo(slept.shop),embargo(summer.shop))
const closing = reload(spring)
until(closing,21,1439)
assert(buyBillet(closing,'blackfen'))
assert.equal(closing.shop.blackfen.collectedWeek,2)
assert.deepEqual(embargo(closing.shop),embargo(summer.shop))
assert.equal(localQuote(summer,fenIron,1).allowed,false,'A summer embargo should stop the Acworth delivery')
assert(!buyBillet(summer,'blackfen',1,quote.minute))
assert(!buyBillet(summer,'blackfen'))
assert.equal(price(summer),price(spring)+8)
assert.equal(price(summer,'woolford'),price(spring,'woolford'))
assert.equal(price(summer,river,3),price(spring,river,3))
assert.equal(localStock(summer.shop).metal,2)
console.log('241 miles · 723 minutes together or 239 + 1 + 483 with two portable restores. Work and sleep drew the same war.')

// Spend before the levy, travel for the very same iron or defer the job.
// Neither the price nor the handling requirement changes.
const early = reload(spring)
assert(buyBillet(early,'blackfen'))
assert.match(fenRoute(early.shop),/deliveries stop on day 22/)
assert.doesNotMatch(fenRoute(early.shop),/Next lot at Trade on day 22/)
until(early,22)
const away = reload(summer)
away.travel.destinations.push(rebelSeat)
assert.equal(marketQuote(away,{blackfen:1})?.price,14)
const now = calendarMinute(away.shop)
for (const change of [
  s=>delete s.shop.blackfen, s=>s.silver=13, s=>s.travel.destinations.push('Brackenford'),
  s=>s.travel.underway={target:'Acworth',progress:0.2,paused:true}, s=>s.shop.shift.minute++,
]) {
  const bad = reload(away)
  change(bad)
  const before = reload(bad)
  assert(!buyMarket(bad,{blackfen:1},now))
  assert.deepEqual(bad,before)
}
assert(!buyMarket(away,{blackfen:2},now))
assert(buyMarket(away,{blackfen:1},now))
assert(!buyMarket(away,{blackfen:1},now))
const repeat = file(away)
repeat.travel!.destinations.push('Acworth',rebelSeat)
assert(!marketQuote(repeat,{blackfen:1}))
until(repeat,29)
assert(buyMarket(repeat,{blackfen:1,ore:2},calendarMinute(repeat.shop)))
assert.equal(repeat.shop!.billets!.blackfen,2)
advanceMinutes(away,minutes)
away.travel.destinations.push('Acworth')
const waited = reload(summer)
until(waited,43)
assert(!embargo(waited.shop))
assert.equal(price(waited),price(spring))
assert(buyBillet(waited,'blackfen'))
const calm = beforeSummer(420)
assert(buyBillet(calm,'blackfen'))
for (const [smith,cost] of [[calm,6],[early,6],[away,14],[waited,6]] as const) {
  assert.deepEqual(requestFor(smith,buyer(smith,'agnes')),terms)
  const item = sword(smith,terms,0,'blackfen')
  const fit = requestFits(smith,terms)[0]
  assert(deliverRequest(smith,fit),fit.reason)
  if (smith===calm) assert.equal(smith.shop.day,21)
  const paid = file(smith)
  assert(!deliverRequest(paid,fit))
  assert.equal(paid.silver,spring.silver-cost+202)
  assert.equal(paid.shop!.billets!.blackfen,0)
  const sale = buyer(paid,'agnes').repeats.at(-1)
  assert.equal(sale.id,item.id)
  assert.equal(sale.source,'blackfen')
  assert.deepEqual(sale.agreement,buyer(spring,'agnes').accepted)
}
console.log('Agnes paid 202 once in spring, after stocking up, after the 14-silver detour and after waiting for the 6-silver lot.')

// Ordinary trade is still useful. The levy pays out on an actual sale.
// A second world cuts the other town's stock and rewards polearms.
const local = reload(summer)
assert(buySupply(local,'ore',2))
assert(!buySupply(local,'ore'))
const item = forge(local,0,[1,1,1,1])
const sale = regionalQuote(local,item.id,river)!
const cash = local.silver
assert.equal(sale.muster,8)
assert(sellAtMarket(local,sale))
assert.equal(local.silver,cash+sale.paid)
assert(!sellAtMarket(file(local),sale))
// At a 100-silver appraisal each point on the mark adds one silver.
assert.equal(price(local)-Math.max(0,markRate(local.shop,0)),price(summer)-Math.max(0,markRate(summer.shop,0))-3)
const other = workshop(23)
other.silver = 200
const [mira] = assistants
assert(hire(other,mira) && buyTransport(other,'horse'))
const polearm = price(other,'woolford',2)
until(other,21,1260)
const cart = tripQuote(other,mira,'Wulfhamstead',{wulfhamstead:2})!
assert(dispatchTrip(other,cart))
const prepaid = other.silver
until(other,22,420)
assert.equal(other.silver,prepaid-4)
assert.equal(other.shop.billets!.wulfhamstead,2)
assert.equal(price(other,'woolford',2),polearm+8)
assert.equal(weeklyStock(other.shop,'Wulfhamstead')!.metal,1)
assert.equal(localStock(other.shop).metal,4)
assert(!tripQuote(other,mira,'Wulfhamstead',{wulfhamstead:2}))
assert(dispatchTrip(other,tripQuote(other,mira,'Wulfhamstead',{wulfhamstead:1})!))
assert.equal(weeklyStock(other.shop,'Wulfhamstead')!.metal,0)
console.log('Acworth sword premium paid and demand fell after the sale. Seed 23 kept two prepaid billets, one wage, one new metal lot and higher Woolford polearm bids.')

// A gift, a prepaid load and a promised
// job share the same date change. A stop at midnight must not settle twice.
const busy = beforeSummer(420)
const gift = forge(busy,3,[1,1,1,1])
until(busy,21,1350)
assert(hire(busy,mira) && buyTransport(busy,'horse'))
assert(sendGift(busy,gift.id,'woolford',()=>{}))
assert(dispatchTrip(busy,tripQuote(busy,mira,'Wulfhamstead',{wulfhamstead:1})!))
const uninterrupted = reload(busy)
until(uninterrupted,22,600)
assert(!settleGifts(uninterrupted))
until(busy,22,0)
settleGifts(busy)
const continuation = file(busy)
until(continuation,22,600)
settleGifts(continuation)
assert.deepEqual(reload(continuation),reload(uninterrupted))
assert(!settleGifts(continuation))
assert.equal(continuation.shop!.billets!.wulfhamstead,1)
assert.equal(continuation.shipments![0].status,'answered')
assert.equal(continuation.silver,busy.silver)
assert.deepEqual(buyer(continuation,'agnes').accepted.terms,terms)

// The witnesses and promise predate every treaty. Keep regional standing
// distinct even with a shared banner, and never rewrite a paused old road.
const sworn = workshop(22,smithingXP(12))
sworn.customers!.toolDays = {1:1}
forge(sworn,5,[1,1,1,1])
const edwin = buyer(sworn,'edwin'), lady = buyer(sworn,'mara')
const witness = audiences(sworn,edwin).find(a=>a.key==='osric')!
assert(sellToCustomer(sworn,customerQuotes(sworn,edwin)[0],witness))
const promise = serviceTerms(sworn,lady,requestFor(sworn,lady)!)!
assert(takeRequest(sworn,promise))
sworn.regions = {woolford:6,wharf:3,highcourt:2}
sworn.travel = {destinations:[rebelSeat,'Acworth','Thorncastel'],underway:{target:rebelSeat,progress:.4,paused:true}}
const original = reload(sworn)
const routes = names.map(n=>routeBetween(n,rebelSeat))
const network = reload(roads)
until(sworn,43)
const pact = alliance(sworn.shop)!
assert.equal(pact.ally,'Thorncastel')
assert.equal(new Set(Object.values(banners(sworn.shop))).size,12)
assert.equal(localStock(sworn.shop).metal,5)
const autumn = file(sworn)
until(autumn,64)
const winter = file(autumn)
assert(!alliance(winter.shop!))
const flags = banners(winter.shop!)
assert.equal(flags.Thorncastel,flags.Acworth)
assert.equal(new Set(Object.values(flags)).size,11)
assert.equal(localStock(winter.shop!).metal,4)
assert.deepEqual(winter.travel,original.travel)
assert.deepEqual(journeyState(winter.travel),journeyState(original.travel))
assert.deepEqual(winter.regions,original.regions)
assert.equal(winter.shop!.shift!.rep,original.shop.shift.rep)
assert.deepEqual(winter.trust,original.trust)
assert.deepEqual(winter.customers!.showings,original.customers.showings)
// Season changes leave relationships intact. New mail follows its own calendar.
const people = world => world.buyers.map(({enquiry,visit,met,...buyer})=>buyer)
assert.deepEqual(people(winter.customers),people(original.customers))
assert.deepEqual(pledged(winter)?.accepted?.terms,promise)
assert.deepEqual(names.map(n=>routeBetween(n,rebelSeat)),routes)
assert.deepEqual(roads,network)
assert.equal(realmName(rebelSeat),'Bastards Reach')
for (const town of names) {
  const same = reload(flags)
  assert(!unite(same,town,rebelSeat) && !unite(same,rebelSeat,town))
  assert.deepEqual(same,flags)
}
const settled = reload(winter)
delete settled.travel.underway
settled.travel.destinations.push(rebelSeat,'Acworth')
assert(rest(settled))
forge(settled,0,drawing(promise),[89,90,90])
assert(deliverRequest(settled,requestFits(settled,promise)[0]))
assert.equal(settled.silver,winter.silver+148)
console.log('Thorncastel gained an ally on day 43 and shared a flag on day 64. Mara paid 148. Old roads, standing and witnesses survived.')

// Earlier saves have no invented history. Imported crowns must respect
// the same chronology and frontier as the shared clock.
const old = reload(winter)
delete old.shop.seasons
until(old,105)
assert.deepEqual(file(old).shop!.seasons,undefined)
assert.equal(banners(old.shop).Thorncastel,'Thorncastel')
until(old,106)
assert.deepEqual(old.shop.seasons.map(w=>w.day),[106])
for (const change of [
  (s,w)=>w.crown = rebelSeat, (s,w)=>w.ally = rebelSeat, (s,w)=>w.rival='Unknown',
  (s,w)=>w.ally=w.rival, (s,w)=>w.weapon=4, (s,w)=>w.day=23,
  (s,w)=>s.day=63, (s,w)=>s.seasons.push({...w}),
]) {
  const bad = reload(winter)
  change(bad.shop,bad.shop.seasons[0])
  assert.throws(()=>file(bad))
}
const guided = newCareer('guided')
until(guided,64)
assert.equal(guided.shop.seasons,undefined)
assert.equal(localStock(guided.shop).metal,4)
const patterns = new Set()
for (let seed=0;seed<32;seed++) {
  const world = workshop(seed)
  until(world,64)
  const first = world.shop.seasons![0]
  patterns.add([first.town,first.weapon,first.united].join('-'))
  until(world,84*12)
  assert.equal(banners(world.shop)[rebelSeat],rebelSeat)
  assert.equal(world.shop.seasons!.length,12)
  assert.deepEqual(banners(file(world).shop!),banners(world.shop))
}
assert.equal(patterns.size,8)
console.log('32 worlds over 12 years each. Both markets, both weapons and separate or united flags. No annexation by or of Bastards Reach.')
