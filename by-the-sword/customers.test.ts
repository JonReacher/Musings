import { takeRequest, takeLetter, passLetter, possibleLetters } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { regulars } from './replay-fixture'
import { profiles } from './roster'
import { newCareer } from './new-career'
import { reload, forge, smith } from './campaign-fixture'
import { routeBetween } from './atlas/roads'
import { customerWorld, districts, latestPurchase, restoreCustomers, validNetwork, type Customers } from './customers'
import { access, acquaintance, customerQuotes, deliverRequest, requestFits, requestFor, sellToCustomer, tasteSource } from './customer-trade'
import { propose } from './referrals'
import { deliver } from './career'
import { assemble } from './sets'
import { collection } from './set-trade'
import { buyLot, guardOf, lotOffer, showDraw, wharf } from './contacts'
import { produce, sellGoods } from './toolGoods'
import { advanceMinutes, advanceWork, rest } from './shift'
import { restoreSerials } from './provenance'
import { partName } from './partNames'
import { grade } from './smithy'
import { value } from './craft'

const opening = newCareer('independent', 22)
const world = opening.customers
assert(world, 'An independent career needs a saved customer network')
assert.equal(world.seed, 22)
assert.equal(world.buyers.length, 150)
const ids = new Set(world.buyers.map(b => b.id))
assert.equal(ids.size, 150)
assert(new Set(world.buyers.map(b => b.regionId)).size === 12)
for (const buyer of world.buyers) {
  assert.equal(buyer.contacts.length, 4)
  assert.equal(new Set(buyer.contacts).size, 4)
  for (const id of buyer.contacts) assert(id !== buyer.id && ids.has(id))
  assert(routeBetween('Acworth', buyer.town))
}
assert.deepEqual(reload(opening).customers, world)
assert.deepEqual(newCareer('independent', 22).customers, world)
const elsewhere = newCareer('independent', 23).customers!
assert.notDeepEqual(elsewhere.buyers.map(b => b.contacts), world.buyers.map(b => b.contacts))
assert.notDeepEqual(elsewhere.buyers.map(b => b.need), world.buyers.map(b => b.need))

const get = (w:Customers,id:string) => w.buyers.find(b => b.id === id)!
assert.deepEqual(get(world,'osric').contacts.slice(0,2),['edwin','mara'])
assert(get(world,'mara').contacts.includes('iven'))
for (const id of ['nell','wren']) assert(get(world,id).contacts.includes('wulfric'))
for (const invalid of ['osric','edwin','missing']) {
  const broken = reload(world)
  get(broken,'osric').contacts[3] = invalid
  assert(!validNetwork(broken))
}
const links = new Set<string>()
const plainKnife = make(22)
const bestOffer = {osric:0,nell:0,tied:0}
for (let seed = 0; seed < 512; seed++) {
  const w = customerWorld(seed)
  assert(validNetwork(w))
  // Keep the work identical and vary only the buyers. A permanent best
  // customer for the starter blade would defeat the point of a fresh draw.
  const shop = {...plainKnife, customers:w}
  const bid = (id:string) => customerQuotes(shop,get(w,id))[0].paid
  const difference = bid('osric') - bid('nell')
  bestOffer[difference > 0 ? 'osric' : difference < 0 ? 'nell' : 'tied']++
  links.add(JSON.stringify(w.buyers.map(b => b.contacts[3])))
  const byId = new Map(w.buyers.map(b=>[b.id,b]))
  // A wealthy estate can match the price of a crown's sword but has
  // less left to spare. Serving at court alone grants no such purse.
  for (const id of ['edric','markus','ysabel']) assert(byId.get(id)!.budget >= 500)
  for (const id of ['enid','meriel','mara','steward','adela','hroth']) {
    const funds = byId.get(id)!.budget
    assert(funds >= 365 && funds < 500)
  }
  for (const id of ['earl','aethel','agnes','swithin','torvald']) {
    assert(byId.get(id)!.budget <= Math.round(profiles.get(id)!.purse*1.2))
  }
  for (const b of w.buyers) {
    assert(b.role && b.name && b.faction && b.stage && b.need.line)
    const needs = [b.need,...b.laterNeeds!]
    assert.equal(new Set(needs.map(n=>[n.type,n.slot,n.part].join('/'))).size,3)
    for (const need of needs) {
      const part = partName(need.type,need.slot,need.part)
      assert(part && need.line.trim(),b.name+' asks for '+part)
      assert.equal(grade(need.part),1)
      assert(b.budget >= value(need.type,1,1))
    }
    assert(b.contacts.slice(0,2).every(id => get(w,id).regionId === b.regionId))
    assert.notEqual(get(w,b.contacts[3]).regionId,b.regionId)
    assert(profiles.get(b.id)!.distant.includes(b.contacts[3]))
    if (seed === 22) {
      const seen = new Set([b.id])
      for (const id of seen) for (const next of byId.get(id)!.contacts) seen.add(next)
      assert.equal(seen.size,150)
    }
  }
}
assert.equal(links.size,512)
assert(bestOffer.osric && bestOffer.nell)
console.log('Higher offers for the same straight knife across 512 careers',bestOffer)
console.log('512 worlds, 150 buyers and 600 directed ties per world. All 150 reachable from every buyer in seed 22.')

const available = (state,id:string) => !access(state,get(state.customers,id))
const quiet = reload(opening)
quiet.shop.xp = smithingXP(10)
for (const j of possibleLetters(quiet)) assert(passLetter(quiet,j,1))
assert.deepEqual(possibleLetters(quiet),[])
assert(!available(quiet,'osric') && !available(quiet,'nell'))
assert(available(quiet,'collector'))
assert(!available(quiet,'cenric') && !available(quiet,'ulf'))
function trade(i:number) {
  const day = reload(quiet)
  assert(produce(day.shop,i,1))
  advanceWork(day,i ? 60 : 45)
  assert(!day.customers.toolDays)
  const receipt=sellGoods(day,i,1)
  assert.match(receipt,/^Sold .*silver$/)
  assert.doesNotMatch(receipt,/Customers|Ulf|Cenric/)
  assert(!sellGoods(day,i,1))
  return reload(day)
}
const nails = trade(0), shoes = trade(1)
assert(available(nails,'matthias') && available(nails,'cenric') && !available(nails,'ulf'))
assert(available(shoes,'edwin') && available(shoes,'ulf') && !available(shoes,'cenric'))
assert(!shoes.travel && !nails.supplier && !nails.trust)
for (const district of districts.slice(0,3)) {
  assert(nails.customers.buyers.some(b => b.regionId === district.regionId && available(nails,b.id)))
}
const road = reload(quiet)
road.travel = {destinations:[],underway:{target:wharf,progress:.9,paused:true}}
assert(!available(road,'cenric'))
road.travel = {destinations:[wharf,'Wulfhamstead']}
assert(available(road,'saewyn') && available(road,'wyn') && available(road,'cenric'))
assert(!available(road,'wulfric') && !road.supplier)
assert(!available(road,'wren'))
advanceMinutes(quiet,3*1440)
assert(available(quiet,'osric') && available(quiet,'nell'))
assert(!quiet.customers.toolDays && !quiet.customers.buyers.some(b => acquaintance(quiet,b)))
console.log('Both opening letters refused. Nails reached Cenric, shoes reached Ulf. Travel opened each market without a supplier introduction.')

// Resolve a real Tier I item at all three stations with the same trace scores.
function make(seed:number, blade = 1) {
  const state = newCareer('independent',seed)
  state.signature = {m:16, initials:'A'}
  state.shop.xp = smithingXP(12)
  state.shop.stock[1] = 2
  state.shop.stock[4] = 4
  forge(state,3,[blade,1,1,1],[90,90,90])
  return reload(state)
}
const quote = (state,id:string) => customerQuotes(state,get(state.customers,id))[0]
const straight = make(22), curved = make(22,6), next = make(23)
assert.equal(quote(straight,'osric').paid,33)
assert.equal(quote(straight,'nell').paid,25)
assert.equal(quote(curved,'osric').paid,25)
assert.equal(quote(curved,'nell').paid,33)
assert.equal(quote(next,'osric').paid,32) // Budget binds.
assert.equal(quote(next,'nell').paid,33)
assert.notEqual(get(next.customers,'nell').contacts[3],get(straight.customers,'nell').contacts[3])
assert.deepEqual(quote(reload(straight),'nell'),quote(straight,'nell'))
const sold = reload(straight)
const deal = quote(sold,'nell')
assert(sellToCustomer(sold,deal))
assert.equal(sold.silver,25)
assert.equal(sold.shop.shift.rep,1)
assert(sold.trust.nell===1 && !sold.regions && !sold.active && !sold.count)
assert.equal(collection(sold)[0].history[0].dealId,'deal-1')
assert.deepEqual(collection(sold)[0].parts,straight.shop.items[0].parts)
assert(acquaintance(sold,get(sold.customers,'nell')))
assert(!acquaintance(straight,get(straight.customers,'nell')))
const local = reload(straight)
assert(sellToCustomer(local,quote(local,'osric')))
const watchman = get(sold.customers,'leof')
assert(!tasteSource(local,watchman))
assert.equal(tasteSource(sold,watchman)?.id,'nell')
assert(!available(sold,'leof') && !available(sold,'wulfric') && !sold.supplier)
assert(!tasteSource(sold,get(sold.customers,'cenric'))) // No second hop through Wulfric.
const loaded = reload(sold)
restoreCustomers(loaded)
assert(!sellToCustomer(loaded,deal))
assert(!sellToCustomer(loaded,quote(straight,'osric')))
assert.deepEqual(loaded,sold)
loaded.shop.serial = 0
restoreSerials(loaded)
assert.equal(loaded.shop.serial,1)
forge(loaded,5,[1,1,1,1])
assert(!quote(loaded,'nell'))
assert(takeLetter(loaded,0))
const commissioned = deliver(loaded,false,loaded.shop.items[0])
assert.deepEqual(collection(commissioned).map(p => p.dealId),['deal-2','deal-1'])
assert(acquaintance(commissioned,get(commissioned.customers!,'osric')))
console.log('Seed 22, straight 33/25 vs curved 25/33 for Osric/Nell. Seed 23, straight 32/33. One receipt and payment after reload.')

for (const change of [
  state => state.shop.items.push({...state.shop.items[0]}),
  state => state.shop.equipped = 1,
  state => state.shop.items[0].commission = {orderId:'letter-8'},
  state => state.shop.items[0].quality = 'Rough',
  state => state.shop.items[0].m = null,
  state => state.shop.items[0].value++,
  state => state.shop.items[0].parts[0] = 6,
  state => get(state.customers,'nell').budget = 15,
  state => passLetter(state,possibleLetters(state).find(j => j.index === 4)!,1),
  state => { forge(state,3,[1,1,1,1]); assert(assemble(state.shop,[1,2],'Reserved')) },
]) {
  const stale = reload(straight)
  change(stale)
  const before = JSON.stringify(stale)
  assert(!sellToCustomer(stale,deal))
  assert.equal(JSON.stringify(stale),before)
}
const privateSale = reload(straight)
assert(!quote(privateSale,'wren'))
assert(showDraw(privateSale,1,guardOf(privateSale.shop.items[0])))
assert(sellToCustomer(privateSale,quote(privateSale,'wren')))
assert(!privateSale.shop.independent.sale && !privateSale.shop.shift.rep && !privateSale.supplier)
assert.deepEqual(privateSale.trust,{wren:2})
assert(!privateSale.pairSale)
const guided = newCareer('guided')
for (const other of [guided,smith()]) {
  const before = JSON.stringify(other)
  restoreCustomers(other)
  assert.equal(JSON.stringify(other),before)
}
const previous = reload(straight)
delete previous.customers
const copy = reload(previous)
restoreCustomers(copy)
assert.deepEqual(copy.customers,customerWorld(21))
delete copy.customers
assert.deepEqual(copy,previous)
const partial = reload(sold)
partial.customers.buyers = partial.customers.buyers.slice(0,15)
partial.customers.buyers[0].contacts[3] = 'leof'
restoreCustomers(partial)
assert(validNetwork(partial.customers))
assert.equal(partial.customers.buyers.length,150)
assert.deepEqual(get(partial.customers,'nell').sale,get(sold.customers,'nell').sale)
assert.deepEqual(partial.customers,sold.customers)
const oldApprentice = reload(guided)
delete oldApprentice.customers
restoreCustomers(oldApprentice)
assert(validNetwork(oldApprentice.customers))
console.log('Stale and reserved sales rejected. Restored books use all twelve towns and keep recorded sales.')

// Trade with the early contacts while the other 135 remain in the same career.
let rounds = newCareer('independent',22)
rounds.signature = {m:16,initials:'A'}
Object.assign(rounds.shop,{xp:smithingXP(30), stock:Array(9).fill(180)})
rounds.shop.shift.rep = 2
assert(produce(rounds.shop,1,1))
assert(sellGoods(rounds,1,1))
rounds.travel = {destinations:['Wulfhamstead']}
for (let day=1; day<=2; day++) {
  const lot = lotOffer(rounds,'nell')!
  assert(buyLot(rounds,'nell',lot.minute))
  assert(rest(rounds))
  if (day === 1) {
    rounds.travel.destinations.push('Acworth','Wulfhamstead')
    advanceMinutes(rounds,2*204)
  }
}
rounds.travel.destinations.push(wharf)
assert.equal(rounds.supplier?.by,'nell')
const purse = rounds.silver
let total = 0
for (const {id} of regulars(opening)) {
  const buyer = get(rounds.customers!,id)
  const {type,slot,part} = buyer.need
  const parts = [1,1,1,1].slice(0,type===1 ? 3 : 4)
  parts[slot] = part
  const item = forge(rounds,type,parts,[90,90,70])
  if (id === 'wren') assert(showDraw(rounds,item.id,guardOf(item)))
  const q = quote(rounds,id)
  assert(q && q.fitting && q.paid <= buyer.budget,id)
  assert(sellToCustomer(rounds,q),id)
  total += q.paid
  rest(rounds)
  rounds = reload(rounds)
  restoreCustomers(rounds)
  assert(!sellToCustomer(rounds,q))
}
const receipts = collection(rounds)
assert.equal(receipts.length,15)
for (const key of ['id','dealId','patronId']) assert.equal(new Set(receipts.map(r=>r[key])).size,15)
assert.equal(rounds.silver,purse+total)
assert.deepEqual(rounds.shop.items,[])
assert.equal(rounds.count,0)
assert(possibleLetters(rounds).some(j => j.patronId === 'nell'))
console.log('15 stock sales among 150 buyers in one career, 15 distinct weapons and receipts, commission work still open')

// Keep going in this very world. A second and third round must require
// a change at the anvil even when the last piece had both favorite parts.
const originals = reload(receipts)
for (let pass=1; pass<=2; pass++) {
  for (const {id} of regulars(opening)) {
    const client = get(rounds.customers!,id)
    assert(!client.contacts.some(target => get(rounds.customers!,target).sale && propose(rounds,id,target)))
    const previous = latestPurchase(client)!
    const terms = requestFor(rounds,client)!
    assert(terms && terms.price <= client.budget,id)
    assert.equal(terms.evidence?.dealId,previous.dealId)
    const {type,slot,part} = terms.need
    const parts = Array(type === 1 ? 3 : 4).fill(1)
    parts[slot] = part
    if (terms.contrast) parts[terms.contrast.slot] = terms.contrast.part
    assert(type !== previous.type || [terms.need,terms.contrast].some(f =>
      f && previous.parts![f.slot] !== f.part),id)
    assert(takeRequest(rounds,terms))
    const scores = ['hammer','quench','grind'].map(k => k === terms.stage ? 90 : 70)
    const item = forge(rounds,type,parts,scores)
    const fit = requestFits(rounds,terms)[0]
    assert.equal(fit.id,item.id)
    assert(deliverRequest(rounds,fit),id+' '+fit.reason)
    total += terms.price
    rounds = reload(rounds)
    assert(!requestFor(rounds,get(rounds.customers!,id)) && !deliverRequest(rounds,fit))
    rest(rounds)
  }
}
const history = collection(rounds)
assert.deepEqual(history.slice(-15),originals)
assert.equal(history.length,45)
for (const key of ['id','dealId']) assert.equal(new Set(history.map(r=>r[key])).size,45)
assert.equal(rounds.silver,purse+total)
assert(regulars(rounds).every(b => requestFor(rounds,b)))
rounds.shop.serial = 0
restoreSerials(rounds)
assert.equal(rounds.shop.serial,45)
console.log('The same customers served twice more. 45 distinct pieces and payments, every first receipt intact, 15 more requests available.')
