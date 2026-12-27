import assert from 'node:assert/strict'
import { newCareer } from './new-career'
import { forge, reload } from './campaign-fixture'
import { invite, sellStock } from './apprenticeship'
import { acceptCommission, declineOffer, deliver, eligibleLetters, offers } from './career'
import { arrivals, pruneOffers, restoreMail } from './commission-arrivals'
import { commissionLimit, occupied, received } from './commission-slots'
import { acceptRequest, declineRequest, requestFor } from './customer-trade'
import { acceptPair, pairAvailable, quoteSet } from './set-trade'
import { addVisit, acceptOrder, advanceMinutes, advanceWork, buySupply, declineOrder, deliver as deliverTools,
  init, offers as village, rest } from './shift'
import { patronTerms } from './job-terms'
import { supplyOffer, supplies } from './supplies'
import { smithingXP } from './progression'
import { level, refine } from './smithy'
import { produce, promisedTools, sellGoods, toolQuote } from './toolGoods'
import { cashBid, marketRoom, toolBid, toolKind } from './merchant'
import { regionalQuote, sellAtMarket } from './regional-markets'
import { cashOut, consign, stallQuote } from './consignment'
import { parseSave, serializeSave } from './save-file'
import { river } from './transactions'
import { assistants, hire } from './assistants'
import { buyTransport, dispatchTrip, tripQuote } from './trade-trips'
import { assemble } from './sets'
import { beginWork } from './workpiece'

const portable = data=>parseSave(serializeSave({name:'River Gate',date:1,data})).data
const plain = [1,1,1,1]
function established(seed=22) {
  const s = newCareer('independent',seed)
  s.signature = {m:16,initials:'A'}
  s.silver = 600
  Object.assign(s.shop,{xp:smithingXP(70),stock:Array(9).fill(80)})
  s.shop.shift.rep = 15
  pruneOffers(s)
  return s
}
function check(state) {
  const count = village(state.shop).length + offers(state).length +
    Number(pairAvailable(state) || !!state.pairOrder) + state.customers.buyers.filter(received).length
  assert.equal(occupied(state),count)
  assert(count<=commissionLimit)
  for (const b of state.customers.buyers.filter(received)) assert(requestFor(state,b))
}

// Declining and inspecting cannot spend a second ticket. A full month
// with four offers leaves no unseen business to appear on release.
const first = newCareer('independent',5)
assert(declineOrder(first.shop,first.shop.shift.orders[0]))
for (let n=0;n<20;n++) {
  init(first.shop)
  arrivals(first,new Set())
  invite(first)
  assert.equal(occupied(first),0)
}
const one = established(), split = portable(one)
advanceMinutes(one,1440*50)
for (let day=0;day<50;day++) {
  const before=occupied(split)
  advanceMinutes(split,1440)
  check(split)
  assert(occupied(split)<=before+1)
  if (day===17) restoreMail(split)
}
assert.deepEqual(portable(one),portable(split))
assert.equal(occupied(one),4)
const letter = offers(one)[0]
assert(letter && declineOffer(one,letter,one.shop.day))
assert(!declineOffer(one,letter,one.shop.day))
assert(!acceptCommission(one,letter.index))
arrivals(one,new Set())
restoreMail(one)
assert.equal(occupied(one),3)
assert.equal(occupied(portable(one)),3)

// Four distinct routes, including a finished article, still use one
// place each. A hypothetical fifth quote cannot be accepted.
const mix = established()
addVisit(mix.shop,{id:0})
mix.mail.letters.push({index:1,day:1})
mix.mail.pair=1
const buyer = mix.customers.buyers.find(b=>b.id==='agnes')!
buyer.enquiry=1
const personal = requestFor(mix,buyer)!
assert(acceptRequest(mix,personal))
assert(acceptOrder(mix.shop,mix.shop.shift.orders[0]))
assert(acceptPair(mix,false))
assert(acceptCommission(mix,1))
check(mix)
assert(!acceptCommission(mix,2))
assert(!acceptRequest(mix,requestFor(mix,mix.customers.buyers.find(b=>b.id==='collector')!)!))
const busy = portable(mix)
assert(beginWork(busy.shop,0,plain,busy.signature,1,()=>{},busy.active))
advanceMinutes(busy,1440)
assert.equal(occupied(busy),4)
assert.equal(occupied(portable(busy)),4)
const piece = forge(mix,0,plain,undefined,mix.active)
assert.equal(occupied(mix),4)
const handed = deliver(mix,false,piece)
assert.equal(occupied(handed),3)
assert(declineRequest(handed,personal))
assert.equal(occupied(handed),2)
const old = portable(handed)
delete old.mail
const contract = reload(old.pairOrder)
restoreMail(old)
assert.deepEqual(old.pairOrder,contract)
assert.equal(occupied(old),2)
assert.throws(()=>portable({...old,mail:{day:1,letters:[{index:99,day:1}]}}))
console.log('Mixed board, production, handover, refusals, 50 split days, portable reload and migration passed.')

// A pre-expansion career can already owe five people work. Preserve all
// signed jobs, discard the unsigned surplus and never queue replacements.
const legacy = established()
delete legacy.mail
const promises = legacy.customers.buyers.filter(b=>requestFor(legacy,b)).slice(0,5)
assert.equal(promises.length,5)
for (const b of promises) b.accepted = {day:1,terms:requestFor(legacy,b)!}
addVisit(legacy.shop,{id:0})
const migrated = portable(legacy)
restoreMail(migrated)
assert.equal(occupied(migrated),5)
assert(!migrated.shop.shift.orders.length)
advanceMinutes(migrated,1440*7)
assert.equal(occupied(migrated),5)
for (const b of promises.slice(0,2)) assert(declineRequest(migrated,b.accepted!.terms))
restoreMail(migrated)
assert.equal(occupied(migrated),3)
assert.equal(migrated.customers.buyers.filter(received).length,3)

// A successful job can bring someone with real evidence. A plain cash
// buyer cannot write a referral on someone else's behalf.
const paths = new Set<string>()
let leads = 0, empty = 0, late = 0
for (let seed=0;seed<48;seed++) {
  const s = established(seed)
  s.mail.letters.push({index:0,day:1})
  assert(acceptCommission(s,0))
  const knife = forge(s,5,plain,undefined,s.active)
  Object.assign(s,deliver(s,false,knife))
  assert.equal(occupied(s),0)
  for (let n=0;n<12;n++) {
    advanceMinutes(s,1440)
    check(s)
    if (n===0 && !occupied(s)) empty++
    if (n===11 && occupied(s)) late++
  }
  paths.add(offers(s).map(j=>j.index).join(','))
  for (const b of s.customers.buyers.filter(received)) {
    const e = requestFor(s,b)?.evidence
    if (e?.source==='osric') {
      assert.equal(e.itemId,knife.id)
      leads++
    }
  }
}
assert(paths.size>4 && empty>0 && empty<48 && late===48 && leads>0)
console.log('48 careers ·',empty,'quiet first days,',paths.size,'letter combinations and',leads,'evidence-backed referrals.')

// A qualified patron supplies a missing diagram only after agreement.
const drawing = established()
drawing.royal = true
drawing.shop.end = 3
drawing.shop.xp = smithingXP(77)-1
assert(!eligibleLetters(drawing).some(j=>j.index===8))
drawing.shop.xp++
drawing.mail.letters.push({index:8,day:1})
assert.equal(offers(drawing)[0].diagrams[0].tier,2)
assert.deepEqual(drawing.shop.parts[0][1],[1])
assert.match(patronTerms(offers(drawing)[0],1).join(' '),/Smithing 77.*Blueprint on acceptance/)
assert(acceptCommission(drawing,8))
assert.deepEqual(portable(drawing).shop.parts[0][1],[1,2])
assert(!acceptCommission(drawing,8))

// Make the first knife from stock with the starting six ore, one
// paid order and ordinary purchases. No forced return orders or XP grants.
const smith = newCareer('independent',42)
const bench = smith.shop, order = bench.shift.orders[0]
assert(!promisedTools(bench,0))
assert(acceptOrder(bench,order) && produce(bench,0,1))
advanceWork(smith,45)
assert.equal(promisedTools(bench,0)!.spare,-20)
assert(produce(bench,0,2))
advanceWork(smith,90)
assert.equal(promisedTools(bench,0)!.spare,0)
assert.match(toolQuote(bench,0,1).order,/Deliver in Commissions for 10 silver/)
assert(deliverTools(smith,order))
assert(!promisedTools(bench,0))
assert.equal(occupied(smith),0)
assert(produce(bench,0,3))
advanceWork(smith,135)
assert(sellGoods(smith,0,3))
assert.equal(supplyOffer(smith,supplies[0],6).price,6)
assert.equal(supplyOffer(smith,supplies[0],7).price,7)
const splitBuy = portable(smith)
assert.equal(supplyOffer(smith,supplies[0],23).price,24)
assert(buySupply(splitBuy,'ore',6) && buySupply(splitBuy,'ore',1))
assert(buySupply(smith,'ore',7))
assert.equal(smith.silver,splitBuy.silver)
assert(produce(bench,0,6))
advanceWork(smith,270)
assert(rest(smith))
for (const i of [0,1,2]) {
  assert(refine(bench,i))
  advanceWork(smith,30)
}
assert.equal(level(bench),7)
smith.signature={m:16,initials:'A'}
assert(forge(smith,5,plain))
assert.equal(bench.shift.goods[0],60)
assert(sellStock(smith,0))
console.log('One order and speculative stock funded a signed knife on day',bench.day,'with 60 nails still on hand.')

// Identical lots sell for the same total together or separately.
// The last one breaks even. A refused sale keeps both goods and silver.
const stock = newCareer('independent',17)
stock.shop.shift.goods = [100,8]
const capacity = marketRoom(stock.shop,river,toolKind(0)).remaining
const beforeQuote = reload(stock)
assert.equal(toolBid(stock.shop,0,1).sale,3)
assert.deepEqual(reload(stock),beforeQuote)
const bundled = portable(stock)
assert(sellGoods(bundled,0,capacity))
const bids:number[]=[]
for (let i=0;i<capacity;i++) {
  bids.push(toolQuote(stock.shop,0,1).sale)
  assert(sellGoods(stock,0,1))
}
assert.equal(stock.silver,bundled.silver)
assert(bids[0]>bids.at(-1)! && bids.at(-1)===1)
const sold = reload(stock)
assert(!sellGoods(stock,0,1))
assert.deepEqual(reload(stock),sold)
assert(sellGoods(stock,1,1))
stock.travel={destinations:['Wulfhamstead']}
assert(sellGoods(stock,0,1))
stock.travel.destinations.push('Acworth','Wulfhamstead','Acworth')
assert(!sellGoods(stock,0,1))
advanceMinutes(stock,1440)
assert.equal(toolBid(stock.shop,0,1).remaining,1)
assert(!sellGoods(stock,0,2) && sellGoods(stock,0,1))
assert.throws(()=>portable({...stock,shop:{...stock.shop,pressure:{bad:{sold:1,day:1}}}}))

// Cash, the factor, the stall, sets and staff compete for the same
// remaining places. The final sale is reserved before the rider returns.
const market = established()
const s = market.shop
const cap = marketRoom(s,river,3).remaining
for (let i=0;i<cap+5;i++) {
  s.stamina=120
  forge(market,3,plain)
}
assert(consign(market,{id:1,town:'Acworth',ask:'Fair'}))
const set = assemble(s,[2,3],'Pair')!
const item = s.items.find(i=>i.id===4)
const high = cashBid(market,item).price
assert(cashBid(market,{...item,source:'blackfen'}).price>high)
assert(cashBid(market,{...item,value:item.value*2}).price>high)
const initial = regionalQuote(market,4,river)!
assert(sellStock(market,0))
assert(!sellAtMarket(market,initial))
assert(cashBid(market,item).price<high)
while (marketRoom(s,river,3).remaining>1) assert(sellStock(market,0))
const [a,b] = assistants
for (const person of [a,b]) assert(hire(market,person) && buyTransport(market,'horse'))
const load = id=>({['item-'+id]:1})
assert(!tripQuote(market,a,'Acworth',{...load(5),...load(6)}))
const second = tripQuote(market,b,'Acworth',load(5))!
assert(dispatchTrip(market,tripQuote(market,a,'Acworth',load(6))!))
assert(!dispatchTrip(market,second))
assert(!sellStock(market,0))
assert(!sellAtMarket(market,regionalQuote(market,4,river)!))
assert(!cashOut(market,1))
assert.equal(stallQuote(market,item,'Acworth','Fair').chance,0)
assert.match(quoteSet(market,set.id,'iven',false)!.reason,/full/)
assert.equal(marketRoom(portable(market).shop,river,3).remaining,0)
const beforeExport = s.day
assert(sellAtMarket(market,regionalQuote(market,4,'woolford')!))
assert.equal(marketRoom(s,river,3).remaining,s.day-beforeExport)
console.log('Graded lots, refused stock, recovery, export and shared demand across merchant routes passed.')
