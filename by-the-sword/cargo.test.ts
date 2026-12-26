import { takeLetter } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { sellStock } from './apprenticeship'
import { assistants, courier, hire, payArrears, worker } from './assistants'
import { journeyMinutes, routeBetween } from './atlas/roads'
import { forge, reload } from './campaign-fixture'
import { deliver, forgeJob, releaseBrief } from './career'
import { letter, merchant, swallows } from './cargo-fixture'
import { post } from './cashbook'
import { sendGift, settleGifts } from './gifts'
import { buyMarket } from './market'
import { restoreSerials } from './provenance'
import { workshop } from './replay-fixture'
import { parseSave, serializeSave } from './save-file'
import { collection, quoteSet, sellSet } from './set-trade'
import { dismantle } from './sets'
import { advanceMinutes, forage, rest } from './shift'
import { canForge, refine } from './smithy'
import { collect, weeklyStock } from './supplies'
import { buyTransport, dispatchTrip, marketOffers, stable, tripQuote } from './trade-trips'
import { calendarMinute } from './transactions'
import { redeemFavor, ventureId } from './venture'

const [mira,aldwin] = assistants
const wool = 'Wulfhamstead', plain = [1,1,1,1]
const file = data => serializeSave({name:'Cargo',date:1,data})
const portable = data => parseSave(file(data)).data
const trip = (state,counts)=>tripQuote(state,mira,wool,counts)!
const send = (state,counts)=>assert(dispatchTrip(state,trip(state,counts)))
const paid = s=>accounts(s).book.opening+accounts(s).change

// Send a particular accepted letter, then switch jobs and keep forging.
// The second worker needs no horse for a local pickup.
const shop = letter()
const blade = shop.shop.items[0]
const order = shop.active!
assert(!trip(shop,{'deliver-1':1}))
const preview = tripQuote(shop,mira,'Acworth',{'deliver-1':1})!
shop.shop.equipped = blade.id
assert(!dispatchTrip(shop,preview))
shop.shop.equipped = null
assert(dispatchTrip(shop,preview))
assert.equal(courier(shop.shop,order.orderId),mira)
assert.equal(forgeJob(shop),undefined)
assert(takeLetter(shop,4))
assert.equal(shop.active!.index,4)
assert(collect(shop,'ore',1,aldwin))
const own = forge(shop,3,plain,undefined,shop.active)
assert.equal(shop.active!.index,4)
assert.equal(own.commission.orderId,shop.active!.orderId)
assert.equal(shop.archive[0].id,blade.id)
assert.equal(shop.archive[0].firstOwner,'Mara’s brother')
assert.equal(shop.archive[0].f,2)
assert.equal(shop.shop.stock[2],601)
assert.equal(shop.silver,paid(shop))
assert.equal(shop.shop.items.length,1)
console.log('Mira delivered Last Crossing while the smith forged Nell’s knife and Aldwin collected ore.')

// A weak edge stays reserved until the refusal returns. Neither another
// worker nor a second qualifying piece can close this letter on the road.
const weak = letter(4)
const rejected = reload(weak.shop.items[0])
assert(rest(weak))
const good = forge(weak,3,plain,undefined,weak.active)
const gift = forge(weak,3,plain)
assert(sendGift(weak,gift.id,'woolford',()=>{}))
const money = weak.silver
const quote = trip(weak,{'deliver-1':1,'supply-2':1})
assert.equal(quote.income,0)
assert.match(quote.delivery!.note!,/Will refuse.*50.*55/)
assert(dispatchTrip(weak,quote))
assert(!releaseBrief(weak,weak.active))
assert.throws(()=>deliver(weak,false,good))
assert(!marketOffers(weak,wool).some(o=>o.consignment))
advanceMinutes(weak,203)
const atStall = portable(weak)
advanceMinutes(atStall,1)
assert.match(atStall.shop!.shift.queue[0].trade.delivery.receipt.note,/Refused/)
assert.equal(atStall.shipments![0].status,'answered')
assert(!settleGifts(atStall))
assert.equal(atStall.shipments!.length,1)
assert.equal(atStall.shop!.items.length,1)
const refused = portable(atStall)
advanceMinutes(refused,219)
assert.deepEqual(refused.shop!.items[0],rejected)
assert.equal(refused.silver,money-1)
assert.equal(refused.archive.length,0)
assert(!settleGifts(refused))
assert(releaseBrief(refused,refused.active))
assert(!refused.shop!.items[0].commission)
console.log('Refused grind 50 returned with the prepaid ore. The separate gift had one reply.')

// One set is two loads. Reserve enough room for both daggers even
// when the player buys more scrap and expects the order to succeed.
for (const matches of [true,false]) {
  const s = swallows(matches)
  const order = reload(s.pairOrder), pair = reload(s.shop.sets![0])
  const before = s.silver
  const contract = quoteSet(s,1,'collector',false)
  const counts = {'pair-1':1,'item-3':1,'supply-dagger':1}
  const light = trip(s,counts)
  assert.deepEqual([light.out,light.back,light.wagon],[3,3,false])
  const out = {...counts,'item-4':1}
  const back = {...counts,'supply-dagger':2}
  for (const goods of [out,back]) assert.match(trip(s,goods).reason,/No wagon/)
  assert(buyTransport(s,'wagon'))
  const heavy = trip(s,{...out,...back})
  assert.deepEqual([heavy.out,heavy.back,heavy.wagon],[4,4,true])
  const loose = heavy.lines.filter(l=>l.itemId).reduce((n,l)=>n+l.total,0)
  assert(dispatchTrip(s,heavy))
  assert(!dismantle(s.shop,1))
  assert(!sellSet(s,contract))
  assert(!sendGift(s,1,'woolford',()=>{}))
  assert.equal(s.shop.items.length,0)
  assert.equal(s.shop.sets!.length,0)
  const forgedLoad = reload(s)
  forgedLoad.shop.shift.queue[0].trade.wagon = false
  assert.throws(()=>portable(forgedLoad))
  const checkpoint = portable(s)
  checkpoint.shop!.serial = 0
  restoreSerials(checkpoint)
  assert.equal(checkpoint.shop!.serial,4)
  advanceMinutes(checkpoint,204)
  assert.equal(stable(checkpoint.shop).freeWagons,0)
  assert.equal(checkpoint.silver,before-25-4)
  assert.equal(collection(checkpoint).length,matches ? 2 : 0)
  const home = portable(checkpoint)
  advanceMinutes(home,219)
  assert.equal(home.silver,before-25-4+loose+(matches?100:0))
  assert.equal(home.silver,paid(home))
  assert.equal(stable(home.shop).freeWagons,1)
  assert.equal(home.shop!.items.filter(i=>!i.id).length,2)
  // Both loose blades pay. Only the first ordinary dagger gets a receipt,
  // even when the separate order for the matched pair is refused.
  const rows = collection(portable(home))
  assert.equal(rows.length,matches ? 3 : 1)
  assert.deepEqual(rows.filter(i=>i.dealId?.startsWith('cash-')).map(i=>[i.id,i.paid,i.regionId,i.day]),
    [[3,heavy.lines.find(l=>l.itemId===3)!.total,'woolford',home.shop!.day]])
  if (matches) {
    assert(!home.pairOrder)
    assert.equal(home.setSales!.length,1)
    assert.deepEqual(rows.filter(i=>i.dealId===home.setSales![0].dealId).map(i=>i.id),[1,2])
    assert.equal(home.regions!.woolford,1)
  } else {
    assert.deepEqual(home.pairOrder,order)
    assert.deepEqual(home.shop!.sets,[pair])
    assert.equal(home.shop!.items.length,4)
  }
}
console.log('Pair and two stock weapons out, space for four back. One set receipt or an intact return.')

// Same morning and available cash. The ordinary route spends one silver
// for certain ore. The wool wagon risks every coin, even across restores.
const fund = {[ventureId]:1}
for (const [seed,result] of [[22,'profit'],[1,'delay'],[3,'loss']] as const) {
  const s = merchant(seed)
  const safe = reload(s)
  send(safe,{'supply-2':1})
  const leg = journeyMinutes(routeBetween('Acworth',wool).miles)
  const duration = 2*leg+15
  advanceMinutes(safe,duration)
  assert.equal(safe.silver,23)
  assert.equal(safe.shop.stock[2],601)
  assert(!safe.shop.financing)
  assert.match(trip(s,{...fund,'supply-2':1}).reason,/on its own/)
  const empty = reload(s)
  empty.silver--
  assert(!dispatchTrip(empty,trip(empty,fund)))
  s.shop.stock.fill(0)
  const start = reload(s)
  send(s,fund)
  assert.equal(s.silver,0)
  assert(!redeemFavor(s.shop))
  assert.equal(accounts(s).netWorth,accounts(start).netWorth)
  assert.equal(accounts(s).risk,24)
  assert.equal(accounts(s).prepaid,0)
  const full = reload(s)
  advanceMinutes(full,duration+(result==='delay'?1440:0))
  advanceMinutes(s,leg-1)
  const saved = portable(s)
  advanceMinutes(saved,duration-leg+1)
  const home = portable(saved)
  if (result==='delay') {
    assert.equal(stable(home.shop).freeHorses,0)
    assert.equal(home.shop!.shift.queue[0].left,1440)
    assert.equal(home.silver,0)
    advanceMinutes(home,1440)
  }
  assert.deepEqual(reload(full),reload(home))
  assert.equal(home.shop!.financing!.status,result)
  assert.equal(home.silver,result==='loss'?0:36)
  assert.equal(home.silver,paid(home))
  assert.equal(stable(home.shop).freeHorses,1)
  assert.equal(home.shop!.shift.debt,result==='delay'?4:0)
  if (result==='delay') assert(payArrears(home,mira))
  assert(!trip(home,fund))
  if (result==='loss') {
    assert(!redeemFavor(home.shop))
    assert(forage(home))
    assert(refine(home.shop!,1) && refine(home.shop!,2))
    const knife = forge(home,3,plain)
    assert(sellStock(home,0))
    assert.equal(home.silver,Math.round(knife.value*.45))
    console.log('Empty purse and stock after loss · foraged, refined and sold a personal dagger for',home.silver)
  } else {
    const allowance = weeklyStock(home.shop!,wool)
    const owed = portable(home)
    assert(redeemFavor(owed.shop))
    assert(!redeemFavor(owed.shop))
    const spent = portable(owed)
    assert(!redeemFavor(spent.shop))
    assert.deepEqual(weeklyStock(spent.shop!,wool),allowance)
    assert.equal(spent.shop!.billets!.wulfhamstead,1)
    spent.shop!.stock[1] = 1
    assert(!canForge(spent.shop!,3,plain,spent.signature,1))
    forge(spent,3,plain,undefined,undefined,undefined,'wulfhamstead')
    assert.equal(spent.shop!.billets!.wulfhamstead,0)
    assert.equal(spent.shop!.items[0].source,'wulfhamstead')
  }
  console.log('Seed',seed,result,'· safe',safe.silver,'silver and ore · financed',home.silver,'after recovery or pay')
}

// Compare the same market purchase with traveling personally. A long
// staff trip leaves enough time to finish a second blade at home.
const bench = workshop(22,smithingXP(12))
bench.silver = 150
assert(takeLetter(bench,4))
const knife = forge(bench,3,plain,undefined,bench.active)
assert(rest(bench))
const team = reload(bench), single = reload(bench)
const solo = deliver(bench,false,knife)
const leg = journeyMinutes(routeBetween('Acworth',wool).miles)
advanceMinutes(solo,leg)
solo.travel = {destinations:[wool]}
assert(buyMarket(solo,{ore:1},calendarMinute(solo.shop)))
advanceMinutes(solo,leg)
solo.travel.destinations.push('Acworth')
assert(hire(team,mira) && hire(team,aldwin) && buyTransport(team,'horse'))
send(team,{['deliver-'+knife.id]:1})
assert(collect(team,'ore',1,aldwin))
const personal = forge(team,0,plain)
assert.equal(team.archive[0].id,knife.id)
assert.equal(team.shop.items[0].id,personal.id)
assert.equal(team.shop.shift.queue[0].left,153)
advanceMinutes(team,153)
assert.equal(calendarMinute(team.shop),calendarMinute(solo.shop))
assert.equal(team.silver+100,solo.silver)
assert.equal(team.archive[0].paid,solo.archive[0].paid)
assert.equal(team.shop.stock[2],solo.shop.stock[2])
assert.equal(team.travel,undefined)
assert.equal(team.silver,paid(team))
// One hire can combine delivery and pickup. The same horse covers both
// legs even if the customer refuses the dagger. Compare after one payroll.
assert(hire(single,mira) && buyTransport(single,'horse'))
send(single,{['deliver-'+knife.id]:1,'supply-2':1})
forge(single,0,plain)
const combined = portable(single)
advanceMinutes(combined,153)
assert.equal(calendarMinute(combined.shop),calendarMinute(solo.shop))
assert.equal(combined.silver+70,solo.silver)
assert.deepEqual(combined.archive,team.archive)
assert.deepEqual(combined.shop!.items,reload(team.shop.items))
assert.deepEqual(combined.shop!.stock,team.shop.stock)
assert.deepEqual(weeklyStock(combined.shop!,wool),weeklyStock(solo.shop,wool))
assert.equal(stable(combined.shop).freeHorses,1)
for (const run of [solo,combined,team]) {
  assert(rest(run))
  assert.equal(run.silver,paid(run))
  assert.equal(run.accounts!.wages,0-accounts(run).wages)
  assert.equal(run.archive.length,1)
}
assert.equal(solo.silver-combined.silver,74)
assert.equal(solo.silver-team.silver,108)
console.log('Same 14:03 return. After wages · solo, one hire, two hires',solo.silver,combined.silver,team.silver)

// Start the patrol from the actual midnight handover. Moving past the
// visit in a single rest must not start its timer at departure or wake.
const watch = letter(2)
const watchShop = watch.shop
const extra = forge(watch,3,plain)
watchShop.shift.minute = 1380
watchShop.shift.rep = 3
watchShop.shift.orders.push({id:0,orderId:'village-1',patronId:'osric',regionId:'river-gate',due:2,pay:35})
assert(sendGift(watch,extra.id,'woolford',()=>{}))
assert(dispatchTrip(watch,tripQuote(watch,mira,'Acworth',{'deliver-1':1})!))
const waking = reload(watch)
assert(rest(waking))
assert.equal(waking.shipments[0].status,'answered')
assert(!settleGifts(waking))
advanceMinutes(watch,59)
const road = portable(watch)
advanceMinutes(road,1)
assert.equal(road.patrol!.sold,1440)
assert.equal(road.patrol!.due,1800)
assert.equal(road.shop!.shift.orders.length,0)
assert.equal(road.shop!.shift.relations[0],-1)
const after = portable(road)
advanceMinutes(after,359)
assert.equal(after.patrol!.standing,undefined)
assert(!settleGifts(after))
assert(rest(after))
assert.deepEqual(reload(after),reload(waking))
console.log('One night · payroll, missed village order, midnight delivery, gift and patrol agreed after two restores.')

// Reject a missing blade, competing claim, invented receipt, second
// stake or invalid favor. No new fields are required on ordinary trips.
const pair = swallows()
send(pair,{'pair-1':1})
const bad = (state,mutate)=>{
  const copy = reload(state)
  mutate(copy,copy.shop.shift.queue[0]?.trade)
  assert.throws(()=>portable(copy))
}
bad(pair,(_,t)=>t.delivery.pieces.pop())
bad(pair,(_,t)=>t.delivery.set.members.reverse())
bad(pair,(s,t)=>s.shop.items.push(t.delivery.pieces[0]))
bad(pair,(s)=>s.shop.shift.stable.horse=0)
bad(pair,(_,t)=>t.handover++)
bad(pair,(_,t)=>delete t.delivery)
advanceMinutes(pair,204)
bad(pair,(_,t)=>t.income++)
bad(pair,(s)=>s.setSales.pop())
bad(pair,(_,t)=>t.delivery.receipt.amount++)
const repeated = merchant()
post(repeated,'sales',500,'Previous work')
assert(hire(repeated,aldwin) && buyTransport(repeated,'horse'))
const other = tripQuote(repeated,aldwin,wool,fund)!
send(repeated,fund)
assert(!dispatchTrip(repeated,other))
bad(repeated,(_,t)=>t.venture.outcome='loss')
bad(repeated,(s)=>delete s.shop.financing)
advanceMinutes(repeated,423)
bad(repeated,(s)=>s.shop.financing.favor.by='mara')
assert(redeemFavor(repeated.shop))
bad(repeated,(s)=>s.shop.financing.favor.spent=0)
for (let week=1;week<=5;week++) {
  advanceMinutes(repeated,7*1440-423)
  send(repeated,fund)
  advanceMinutes(repeated,423)
  if (worker(repeated.shop,mira).queue.length) advanceMinutes(repeated,1440)
  assert(!redeemFavor(portable(repeated).shop))
}
assert.equal(repeated.shop.billets!.wulfhamstead,1)
console.log('Repeated weeks, simultaneous riders, one promise and damaged portable files passed.')
