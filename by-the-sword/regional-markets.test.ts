import { takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { sellStock } from './apprenticeship'
import { assistants, hire } from './assistants'
import { collection } from './set-trade'
import { restoreSerials } from './provenance'
import { localStock, weeklyStock } from './supplies'
import { buyMarket, marketQuote } from './market'
import { buyTransport, dispatchTrip, tripQuote } from './trade-trips'
import { nextMorning, forge, reload } from './campaign-fixture'
import { newCareer } from './new-career'
import { customerQuotes, deliverRequest, requestFits, requestFor, sellToCustomer } from './customer-trade'
import { advanceMinutes, rest } from './shift'
import { calendarMinute, river } from './transactions'
import { marketPrice, regionalQuote, sellAtMarket } from './regional-markets'

function bench(seed = 22) {
  const state = newCareer('independent',seed)
  state.signature = {m:16,initials:'A'}
  Object.assign(state.shop,{xp:smithingXP(12),stock:Array(9).fill(32)})
  forge(state,3,[1,1,1,1])
  forge(state,3,[6,1,1,1])
  rest(state)
  for (const grip of [1,6,1]) forge(state,3,[1,1,grip,1])
  return state
}
const quote = (s,id=1,region=river) => regionalQuote(s,id,region)!
const buyer = (s,id:string) => s.customers.buyers.find(b => b.id === id)!
const state = bench()
const job = requestFor(state,buyer(state,'osric'))!
assert(takeRequest(state,job))
const saved = reload(state)
const home = quote(saved), away = quote(saved,1,'woolford')
assert(home.paid > away.paid)
for (const id of [3,4,5]) assert(sellAtMarket(saved,quote(saved,id)))
const low = quote(saved), changed = quote(saved,2), ship = quote(saved,1,'woolford')
assert(low.paid < home.paid && low.paid < ship.paid && low.paid < changed.paid)
assert.equal(ship.paid,away.paid)
assert.equal(ship.paid,ship.gross-3)
assert.deepEqual(requestFor(saved,buyer(saved,'osric')),job)
assert(!sellAtMarket(saved,home))
const agreed = reload(saved)
assert(deliverRequest(agreed,requestFits(agreed,job).find(f=>f.id===1)!))
assert.equal(agreed.silver,saved.silver+job.price)
console.log('Seed 22 · straight dagger #1, home, flooded, exported, curved, agreed',
  [home.paid,low.paid,ship.paid,changed.paid,job.price])

assert.deepEqual([home.paid,low.paid,ship.paid,changed.paid,job.price],[15,9,11,14,38])
const exported = reload(saved)
assert(sellAtMarket(exported,ship))
assert.equal(exported.silver,saved.silver+11)
assert.equal(exported.accounts.sales,saved.accounts.sales+11)
assert.equal(exported.shop.shift.rep,1)
assert.deepEqual(exported.shop.items.map(i=>i.id),[2])
assert.deepEqual(exported.customers.recentSales.map(r=>r.regionId),[river,river,river,'woolford'])
const receipt = collection(exported)[0]
assert.deepEqual([receipt.id,receipt.paid,receipt.freight,receipt.gross,receipt.firstOwner],
  [1,11,3,14,'Woolford traders'])
assert.deepEqual(receipt.parts,ship.parts)
assert.equal(new Set(collection(exported).map(p=>p.dealId)).size,4)
const restored = reload(exported)
assert(!sellAtMarket(restored,ship))
assert.deepEqual(restored,exported)
restored.dealSerial = restored.shop.serial = 0
restoreSerials(restored)
assert.equal(restored.shop.serial,5)
assert.equal(restored.dealSerial,4)
assert.deepEqual(requestFor(restored,buyer(restored,'osric')),job)
assert(!restored.shipments && !restored.travel && !restored.regions && !restored.count)
assert.deepEqual(restored.customers.buyers,state.customers!.buyers)
const other = bench(23)
const early = reload(other)
const exportFirst = quote(early,1,'woolford')
assert(quote(early).paid < exportFirst.paid)
assert.equal(early.silver,0)
assert(sellAtMarket(early,exportFirst))
assert.equal(early.silver,exportFirst.paid)
assert.equal(quote(early,3,river).count,0)
assert.equal(quote(early,3,'woolford').count,1)
// Three sales absorb a six-silver premium. Losing just the first sale
// on day nine won't restore it, so the market should point to day ten.
assert(sellStock(other,0))
rest(other)
assert(sellStock(other,0) && sellStock(other,0))
assert.equal(quote(other).recovery,10)
while (other.shop.day < 9) nextMorning(other)
assert.equal(quote(other).bonus,0)
nextMorning(other)
assert.equal(quote(other).bonus,6)
console.log('Seed 23 reversed the first route. Export at zero upfront cost preserved the job, rights, serials and one receipt.')

// Recheck the exact piece and market, including changes with the same total.
for (const alter of [
  s=>s.shop.items.push({...s.shop.items.at(-1)}),
  s=>s.shop.items.at(-1).parts[1] = 6,
  s=>s.shop.items.at(-1).commission = {orderId:'letter-1'},
  s=>s.shop.items.at(-1).quality = 'Rough',
  s=>s.shop.items.at(-1).m = null,
  s=>s.shop.equipped = 1,
  s=>s.shop.sets = [{id:1,members:[1,2]}],
  s=>s.shop.shift.minute++,
  s=>delete s.shop.independent,
]) {
  const bad = reload(state)
  alter(bad)
  const before = reload(bad)
  assert(!sellAtMarket(bad,home))
  assert.deepEqual(bad,before)
}
assert(!regionalQuote(state,1,'unknown'))

const retail = bench()
const bid = (s,id:string) => customerQuotes(s,buyer(s,id)).find(q=>q.id===1)!
const stale = bid(retail,'osric')
const nell = bid(retail,'nell')
assert(sellStock(retail,0))
assert(!sellToCustomer(retail,stale))
assert.equal(bid(retail,'osric').paid,stale.paid-3)
assert.deepEqual(bid(retail,'nell'),nell)
assert(sellToCustomer(retail,nell))
assert.equal(quote(retail,3,'woolford').count,1)
retail.demonstration = {minute:calendarMinute(retail.shop),itemId:3,guard:'Plain',reply:''}
const privateBid = customerQuotes(retail,buyer(retail,'wren'))[0]
assert.equal(privateBid.discount,0)
const ledger = reload(retail.customers!.recentSales)
assert(sellToCustomer(retail,privateBid))
assert.deepEqual(retail.customers!.recentSales,ledger)
console.log('Stale, duplicate and protected stock refused. A quick sale changed Osric’s offer. Nell and Wren remained independent.')

// Sales on two days expire separately. A closed wagon cannot take money,
// alter an agreement, or prevent paid work at home.
const later = reload(state)
assert(sellAtMarket(later,quote(later,3)))
rest(later)
assert(sellAtMarket(later,quote(later,4)))
while (later.shop.day < 7) nextMorning(later)
const blocked = quote(later,1,'woolford')
assert(blocked.closed)
const snapshot = reload(later)
assert(!sellAtMarket(later,blocked))
assert.deepEqual(later,snapshot)
assert(sellAtMarket(snapshot,quote(snapshot)))
assert.equal(snapshot.silver,later.silver+12)
nextMorning(later)
assert(!quote(later,1,'woolford').closed)
assert.equal(quote(later).count,2)
assert.equal(quote(later).recovery,9)
const split = reload(later)
advanceMinutes(later,2880)
advanceMinutes(split,1440)
assert.equal(quote(split).paid,15)
assert.equal(quote(split).recovery,10)
const resumed = reload(split)
advanceMinutes(resumed,1440)
assert.deepEqual(quote(resumed),quote(later))
assert.equal(quote(later).paid,home.paid)
assert.deepEqual(requestFor(resumed,buyer(resumed,'osric')),job)
assert(sellAtMarket(resumed,quote(resumed)))
assert.equal(resumed.customers.recentSales.length,1)
assert.equal(collection(resumed).length,3)
console.log('Day 7 local fallback, day 8 reopening, days 9 and 10 staggered demand recovery and split time passed.')

// The public stalls share a weekly pool across buyers and assistants.
// Keep Nell’s own lot, Acworth purchases and the one-basket gate separate.
const town = 'Wulfhamstead'
const supplies = reload(state)
supplies.travel = {destinations:[town]}
supplies.silver = 200
const [mira] = assistants
assert(hire(supplies,mira) && buyTransport(supplies,'horse'))
const minute = calendarMinute(supplies.shop)
const mixed = {ore:1,dagger:1,wood:1,charcoal:15}
const cart = tripQuote(supplies,mira,town,{wulfhamstead:1,'item-3':1,'item-4':1})!
assert.equal(cart.minutes,423)
assert.deepEqual(weeklyStock(supplies.shop,town),{week:0,metal:3,fuel:18})
assert(!marketQuote(supplies,{...mixed,charcoal:16})?.allowed)
assert(marketQuote(supplies,{...mixed,ore:2})?.allowed)
assert(dispatchTrip(supplies,cart))
assert.deepEqual(weeklyStock(supplies.shop,town),{week:0,metal:2,fuel:18})
assert(!regionalQuote(supplies,3,river))
const held = reload(supplies)
assert(!buyMarket(supplies,{...mixed,ore:2},minute))
assert.deepEqual(supplies,held)
assert(buyMarket(supplies,mixed,minute))
assert(!marketQuote(supplies,{ore:1}))
assert.deepEqual(weeklyStock(supplies.shop,town),{week:0,metal:0,fuel:0})
assert.deepEqual(localStock(supplies.shop),{week:0,metal:20,fuel:20})
const single = reload(supplies)
advanceMinutes(single,408)
advanceMinutes(supplies,407)
assert.equal(quote(supplies,1,'woolford').count,0)
const returned = reload(supplies)
advanceMinutes(returned,1)
assert.deepEqual(reload(single),returned)
assert.equal(quote(returned,1,'woolford').count,2)
assert.equal(quote(returned).count,0)
assert.equal(returned.shop.billets.wulfhamstead,1)
// The return crosses midnight and pays one wage.
assert.equal(returned.silver,held.silver-20+18-4)
rest(returned)
returned.travel.destinations.push('Acworth')
assert(sellStock(returned,returned.shop.items.findIndex(i=>i.id===5)))
assert.equal(quote(returned).count,1)
assert(!sellAtMarket(returned,quote(returned,1,'woolford')),'Freight would cut into stock value')
returned.travel.destinations.push(town)
assert(!marketQuote(returned,{ore:1})?.allowed)
assert(!tripQuote(returned,mira,town,{wulfhamstead:1}))
nextMorning(returned)
assert(!tripQuote(returned,mira,town,{'supply-1':1}))
assert(dispatchTrip(returned,tripQuote(returned,mira,town,{nell:1})!))
while (returned.shop.day < 8) nextMorning(returned)
assert.deepEqual(weeklyStock(returned.shop,town),{week:1,metal:3,fuel:18})
assert.equal(quote(returned,1,'woolford').count,2)
assert(buyMarket(returned,{wulfhamstead:3},calendarMinute(returned.shop)))
assert.equal(weeklyStock(returned.shop,town)!.metal,0)
assert.equal(localStock(returned.shop).metal,4)
assert.equal(weeklyStock(newCareer('guided').shop,town),undefined)
console.log('Woolford stock shared across a journey and prepaid cargo, one return, independent daily lot and weekly refill passed.')

// Both variants of every first part can change the preferred route.
// Keep the stock value fixed to isolate regional taste from workmanship.
const wins = [0,0,0,0,0]
for (let seed=0; seed<32; seed++) {
  const run = newCareer('independent',seed)
  for (let type=0; type<5; type++) {
    for (let tier=1; tier<=5; tier++) {
      const net = (part:number,region:string) => marketPrice(run,region,type,part,100).paid
      const first = net(tier,river) - net(tier,'woolford')
      const second = net(tier+5,river) - net(tier+5,'woolford')
      assert(first*second < 0)
      if (first > 0) wins[type]++
    }
  }
}
assert.deepEqual(wins,[80,80,80,80,80])
console.log('32 seeds × 5 families × 5 tiers · changing the first part reversed the best route in all 800 comparisons.')
