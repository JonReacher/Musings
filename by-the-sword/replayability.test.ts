import assert from 'node:assert/strict'
import { forge, reload } from './campaign-fixture'
import { acceptRequest, customerQuotes, declineRequest, deliverRequest, requestFits, requestFor,
  masterworkOffer, requirements, requestedParts, sellToCustomer } from './customer-trade'
import { introduce, propose } from './referrals'
import { journeyMinutes, routeBetween } from './atlas/roads'
import { advanceMinutes, buyBillet, buySupply, rest } from './shift'
import { collection } from './set-trade'
import { workshop, servedWorld, drawing, fill, lateWorld, sword, scaleSample } from './replay-fixture'
import { latestPurchase, restoreCustomers } from './customers'
import { assistants, hire } from './assistants'
import { buyTransport, dispatchTrip, tripQuote } from './trade-trips'
import { regionalQuote, sellAtMarket } from './regional-markets'
import { calendarMinute, river } from './transactions'
import { declineOffer, offers } from './career'
import { produce, sellGoods } from './toolGoods'
import { value } from './craft'
import { slots } from './smithy'

const buyer = (s,id:string) => s.customers.buyers.find(b=>b.id===id)!
const jobs = s => s.customers.buyers.flatMap(b=>requestFor(s,b) ?? [])
const start = workshop(22,120)
forge(start,3,[1,1,1,1])
assert(sellToCustomer(start,customerQuotes(start,buyer(start,'nell'))[0]))
assert(introduce(start,propose(start,'nell','leof')!))
rest(start)
forge(start,0,[1,1,1,6],[90,90,75])
const trip = journeyMinutes(routeBetween('Acworth','Wulfhamstead').miles)
for (const stock of [true,false]) {
  const s = reload(start)
  const leof = buyer(s,'leof')
  if (stock) assert(sellToCustomer(s,customerQuotes(s,leof)[0]))
  else {
    const job = requestFor(s,leof)!
    assert(acceptRequest(s,job) && deliverRequest(s,requestFits(s,job)[0]))
  }
  assert.equal(leof.sale.paid,stock ? 99 : 138)
  const mill = requestFor(s,buyer(s,'osric'))!
  assert.deepEqual([mill.need.type,requirements(mill),mill.price],[3,'Straight blade · hammer ≥ 75',38])
  assert.equal(s.shop.stamina,40)
  const ready = jobs(s).length
  rest(s)
  const split = reload(s)
  advanceMinutes(s,trip)
  advanceMinutes(split,179)
  const restored = reload(split)
  advanceMinutes(restored,trip-179)
  assert.deepEqual(restored,s)
  const lead = requestFor(s,buyer(s,'saewyn'))
  assert.equal(lead?.price,stock ? 41 : undefined)
  assert.equal(!!lead?.evidence?.contest,stock)
  const next = requestFor(s,leof)!
  assert(next && declineRequest(s,next))
  assert.equal(ready,6)
  assert.equal(jobs(s).length,stock ? 7 : 6)
  console.log('Leof paid',leof.sale.paid,'·',ready,'immediate requests including Osric for 38. After travel and refusal,',jobs(s).length,'open.')
}

// Hold the opening and sales channels fixed. Even after turning down
// Last Crossing and the personal request, reach all regions from home.
const seeds = [0,1,21,22,23,42,1234,0xffffffff]
const home = new Set<number>(), routes = new Set<string>(), leads = new Set<string>()
for (const seed of seeds) {
  const s = workshop(seed,120)
  const mara = buyer(s,'mara')
  assert(declineRequest(s,requestFor(s,mara)!))
  assert(declineOffer(s,offers(s).find(j=>j.index===1)!,1))
  assert(produce(s.shop,0,1) && sellGoods(s,0,1))
  assert.equal(new Set(jobs(s).map(j=>buyer(s,j.patronId).regionId)).size,3)
  assert(!s.travel && !requestFor(s,mara))
  const knife = forge(s,3,[1,1,1,1])
  const local = regionalQuote(s,knife.id,river)!, away = regionalQuote(s,knife.id,'woolford')!
  home.add(local.preferred)
  routes.add(local.paid > away.paid ? 'local' : 'export')
  const nell = buyer(s,'nell')
  assert(sellToCustomer(s,customerQuotes(s,nell)[0]))
  const target = nell.contacts[3]
  if (propose(s,nell.id,target)) leads.add(target)
  assert(jobs(s).length && !s.travel)
}
assert.equal(home.size,2)
assert.equal(routes.size,2)
assert(leads.size > 1)
console.log('Eight openings after refusing Mara · both local shapes and both routes won. Nell could reach',Array.from(leads))

// Follow the first eligible contact each morning. Only ask earlier
// customers when the newest one runs out. Wren keeps her own entrance.
const stops:number[] = []
for (const seed of seeds) {
  const s = workshop(seed)
  const all = s.customers!.buyers
  const chain = [buyer(s,'osric')]
  let firstStop = 0
  for (const b of chain) {
    const {type,slot,part} = b.need
    const parts = slots[type].map(()=>1)
    parts[slot] = part
    const scores = [90,90,90]
    if (b.budget < value(type,1,2)) scores[b.stage==='hammer' ? 2 : 0] = 70
    forge(s,type,parts,scores)
    assert(sellToCustomer(s,customerQuotes(s,b)[0]),b.id)
    rest(s)
    for (const previous of chain.slice().reverse()) {
      const word = previous.contacts.map(id=>propose(s,previous.id,id)).find(Boolean)
      if (!word) continue
      if (previous!==b && !firstStop) firstStop = chain.length
      assert(introduce(s,word))
      chain.push(buyer(s,word.target))
      break
    }
  }
  stops.push(firstStop || chain.length)
  assert.deepEqual(all.filter(b=>!b.sale).map(b=>b.id),['wren'])
  assert(!s.travel && !s.supplier)
  assert.equal(jobs(s).length,14)
}
assert(Math.min(...stops)<14)
console.log('From Osric · newest speaker stalled at',stops,'· returning to earlier buyers reached all 14 public buyers.')

// Measure simulation separately from storage. One more sale to Agnes is
// awaiting its contest. Repeat that same morning from independent copies.
function benchmark(s) {
  s = reload(s)
  fill(s,requestFor(s,buyer(s,'agnes'))!)
  const active:number[] = []
  for (let i=0;i<60;i++) {
    const trial = reload(s)
    const due = trial.customers.contests.filter(c=>!c.result)
    assert(due.length)
    const t = performance.now()
    advanceMinutes(trial,1440)
    active.push(performance.now()-t)
    assert(due.every(c=>c.result))
  }
  const copy = reload(s)
  advanceMinutes(copy,1440)
  const times:number[] = []
  for (let i=0;i<500;i++) {
    const t = performance.now()
    advanceMinutes(copy,1440)
    times.push(performance.now()-t)
  }
  assert.equal(copy.shop.day,s.shop.day+501)
  const p95 = (values:number[])=>+values.sort((a,b)=>a-b)[Math.ceil(values.length*.95)-1].toFixed(4)
  return {contest:p95(active),quiet:p95(times)}
}
const bytes = s=>Buffer.byteLength(JSON.stringify(s))
let duplicate = 0, count = 0, gaps = 0, premiums = 0, swords = 0, drawings = 0
for (const seed of seeds) {
  const s = servedWorld(seed)
  const seen = new Set<string>(), made = new Set<string>()
  const sizes = [bytes(workshop(seed)),bytes(s)]
  for (let round=0;round<8;round++) {
    for (const b of s.customers!.buyers) {
      const j = requestFor(s,b)!
      assert(j,b.id)
      const previous = latestPurchase(b)!
      assert(j.need.type!==previous.type || requestedParts(j).some(f=>previous.parts![f.slot]!==f.part))
      if (j.contrast?.from) {
        const source = [b.sale,...b.repeats!].find(p=>p?.id===j.contrast!.from)!
        assert.equal(source.type,j.need.type)
        assert.notEqual(source.parts![j.contrast.slot],j.contrast.part)
      }
      const key = [b.id,j.need.type,requirements(j),j.price].join('/')
      const pattern = [b.id,j.need.type,...drawing(j)].join('/')
      if (made.has(pattern)) drawings++
      made.add(pattern)
      if (seen.has(key)) duplicate++
      seen.add(key)
      count++
      if (j.need.type === 0) {
        swords++
        const premium = masterworkOffer(s,b)
        if (premium) {
          assert(premium.price > value(0,1,3) && premium.price <= b.budget)
          premiums++
        }
      }
      fill(s,j)
      if (!jobs(s).length) gaps++
    }
    if (round===1 || round===7) sizes.push(bytes(s))
  }
  assert.equal(collection(s).length,135)
  if (seed===22) console.log('15 buyers · UTF-8 bytes at 0/15/45/135 sales',sizes,'day p95',benchmark(s),'ms')
}
console.log({duplicate,drawings,count,gaps,premiums,swords})
assert.equal(count,960)
assert(duplicate < count/5 && premiums > 0)
assert.equal(gaps,0)

// Three branches of the same successful workshop. Spend on metal, stock
// or labour, but keep the choice of fittings and handling at the bench.
const rich = lateWorld()
const agnes = s=>buyer(s,'agnes')
const ordinary = requestFor(rich,agnes(rich))!
const premium = masterworkOffer(rich,agnes(rich))!
assert.deepEqual([ordinary.price,premium.price,premium.masterwork],[139,184,'reach'])
assert.equal(premium.contrast?.from,124)
assert.deepEqual(premium.contrast,{slot:2,part:6,from:124})
for (const alter of [
  s=>agnes(s).budget = 170,
  s=>s.shop.xp = 619,
  s=>agnes(s).repeats.at(-1).results.hammer.score = 89,
  s=>declineRequest(s,ordinary),
  s=>acceptRequest(s,ordinary),
]) {
  const changed = reload(rich)
  alter(changed)
  assert(!masterworkOffer(changed,agnes(changed)))
  assert(!acceptRequest(changed,premium))
}
const legacy = reload(rich)
for (const b of legacy.customers.buyers) delete b.laterNeeds
assert.deepEqual(jobs(legacy),jobs(rich))
assert.deepEqual(masterworkOffer(legacy,agnes(legacy)),premium)
assert(!acceptRequest(legacy,{...premium,masterwork:'double'}))
assert(!acceptRequest(legacy,{...premium,price:premium.price+1}))

// A repeat accepted under the old two-purpose rotation has no extra
// fitting. Neither the next rotation nor the new price can replace it.
const promised = reload(legacy)
const originalTerms = {...ordinary}
delete originalTerms.contrast
agnes(promised).accepted = {terms:originalTerms,day:promised.shop.day}
restoreCustomers(promised)
assert.deepEqual(requestFor(promised,agnes(promised)),originalTerms)
assert(!masterworkOffer(promised,agnes(promised)))
forge(promised,0,drawing(originalTerms),[90,80,80])
assert(deliverRequest(promised,requestFits(promised,originalTerms)[0]))
assert.deepEqual(agnes(promised).repeats.at(-1).agreement.terms,originalTerms)

const local = reload(legacy)
assert(buyBillet(local,'acworth'))
assert(acceptRequest(local,ordinary))
const bars = local.shop.stock[4]
forge(local,0,drawing(ordinary),[90,80,80],undefined,undefined,'acworth')
assert.equal(local.shop.stock[4],bars-2)
assert(deliverRequest(local,requestFits(local,ordinary)[0]))
assert.equal(local.silver,rich.silver-8+139)
assert(!local.shop.helper)

const specialist = reload(legacy)
assert(buySupply(specialist,'charcoal') && acceptRequest(specialist,premium))
const wrong = sword(specialist,premium,0)
assert.equal(wrong.quality,'Masterwork')
const miss = requestFits(specialist,premium)[0]
assert.match(miss.reason,/length ≥ 86/)
assert(!deliverRequest(specialist,miss))
const outlet = regionalQuote(specialist,wrong.id,river)!
assert(sellAtMarket(specialist,outlet))
rest(specialist)
const resumed = reload(specialist)
assert.deepEqual(requestFor(resumed,agnes(resumed)),premium)
const long = sword(resumed,premium,1)
assert.deepEqual(long.parts,wrong.parts)
const fit = requestFits(resumed,premium)[0]
assert(!fit.reason)
for (const alter of [
  item=>item.quality = 'Fine',
  item=>delete item.finished,
  item=>item.finished.values[0] = 85,
  item=>item.parts[2] = 1,
  item=>item.value = 185,
]) {
  const changed = reload(resumed)
  alter(changed.shop.items[0])
  assert(!deliverRequest(changed,fit))
}
assert(deliverRequest(resumed,fit))
assert(!deliverRequest(reload(resumed),fit))
assert.equal(resumed.silver,rich.silver-1+outlet.paid+184)
assert.deepEqual(agnes(resumed).repeats.at(-1).agreement.terms,premium)
assert.deepEqual(collection(resumed).slice(2),collection(legacy))

// A team can restock during personal work. Check the trip, one day's pay,
// contest and the next offer across midnight and a save just before entry.
const team = reload(rich)
for (const p of assistants) assert(hire(team,p))
assert(buyTransport(team,'horse') && buyTransport(team,'wagon'))
const supply = tripQuote(team,assistants[0],'Wulfhamstead',{'supply-1':3})!
assert(supply.wagon && dispatchTrip(team,supply))
assert(acceptRequest(team,premium))
sword(team,premium,1)
assert(deliverRequest(team,requestFits(team,premium)[0]))
const whole = reload(team)
const toContest = team.customers.contests.at(-1).due - calendarMinute(team.shop)
advanceMinutes(whole,toContest)
advanceMinutes(team,toContest-1)
const loaded = reload(team)
advanceMinutes(loaded,1)
assert.deepEqual(loaded,whole)
assert.equal(loaded.shop.stock[1],rich.shop.stock[1]+2)
assert.equal(loaded.silver,rich.silver-180-65-3+184-24)
assert.equal(loaded.customers.contests.at(-1).result.outcome,'win')
assert(requestFor(loaded,agnes(loaded)))
console.log('Same wealthy shop · solo +131 with a billet, specialist sold the short sword for',outlet.paid,
  'and earned 184 for Long reach. Six hires, a wagon trip, wages and the far cut agreed across reload.')

// A smaller purse funds either an ordinary sword and entry or the
// Masterwork alone. Measure both real presets through the station scorers.
const tight = servedWorld(42)
tight.shop.xp = 620
const fast = masterworkOffer(tight,agnes(tight))!
assert.equal(fast.masterwork,'double')
assert.equal(fast.price,172)
const regular = reload(tight)
fill(regular,requestFor(regular,agnes(regular))!)
advanceMinutes(regular,180)
assert.equal(regular.customers.contests.at(-1).result.outcome,'win')
assert(acceptRequest(tight,fast))
sword(tight,fast,1)
assert.match(requestFits(tight,fast)[0].reason,/recovery/)
rest(tight)
sword(tight,fast,0)
assert(deliverRequest(tight,requestFits(tight,fast)[0]))
rest(tight)
advanceMinutes(tight,180)
assert.equal(tight.customers!.contests!.at(-1)!.result!.outcome,'short')
console.log('Seed 42 · Agnes entered after paying 139. A Masterwork for 172 used the whole purse.')

// Changing one optional detail changes what the same buyer asks for.
// Do the real handovers in each branch and keep the old agreements intact.
const second = servedWorld(22)
const leof = buyer(second,'leof')
const watch = requestFor(second,leof)!
const variations = [1,6].map(blade=>{
  const branch = reload(second)
  const parts = drawing(watch)
  assert(!requestedParts(watch).some(f=>f.slot===0))
  parts[0] = blade
  assert(acceptRequest(branch,watch))
  forge(branch,0,parts,[70,90,70])
  assert(deliverRequest(branch,requestFits(branch,watch)[0]))
  rest(branch)
  const next = requestFor(branch,buyer(branch,'leof'))!
  assert.equal(next.need.slot,1)
  assert.deepEqual(latestPurchase(buyer(branch,'leof'))!.agreement!.terms,watch)
  return next.contrast
})
assert.notDeepEqual(variations[0],variations[1])
console.log('Two night-watch swords changed the next fitting', variations)

// Synthetic load is a capacity measurement only. Exercise real agreements,
// receipts, contested swords and day boundaries after every buyer has paid.
for (const seed of seeds) {
  const w = workshop(seed).customers!
  scaleSample(w)
  const byId = new Map(w.buyers.map(b=>[b.id,b]))
  assert.equal(byId.size,100)
  for (const b of w.buyers) {
    assert.equal(new Set(b.contacts).size,4)
    assert(!b.contacts.includes(b.id))
    assert(b.contacts.slice(0,2).every(id=>byId.get(id)!.regionId===b.regionId))
    assert.notEqual(byId.get(b.contacts[3])!.regionId,b.regionId)
    const seen = new Set([b.id])
    for (const id of seen) for (const to of byId.get(id)!.contacts) seen.add(to)
    assert.equal(seen.size,100)
  }
}
const sample = lateWorld(true)
const history = collection(sample)
assert.equal(history.length,300)
assert.equal(new Set(history.map(p=>p.id)).size,300)
assert.equal(new Set(history.map(p=>p.dealId)).size,300)
assert.equal(jobs(sample).length,100)
assert.deepEqual(jobs(reload(sample)),jobs(sample))
console.log('Test population · 100 buyers, 400 directed contacts, 300 sales, 100 open requests,',
  bytes(sample),'bytes, day p95',benchmark(sample),'ms')
