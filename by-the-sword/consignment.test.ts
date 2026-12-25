import { admit } from './discovery'
import { takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { sellStock } from './apprenticeship'
import { assistants, hire } from './assistants'
import { names, rebelSeat } from './atlas/roads'
import { forge, reload } from './campaign-fixture'
import { askingPrice, cashOut, collectListing, collectionMinutes, consign, merchantSales, prices, repairs, reprice,
  restoreEdge, settleStalls, stallQuote, stalls, stallStock, type Ask } from './consignment'
import { contestFor } from './contests'
import { audiences, grievance, serviceTerms } from './influence'
import { customerQuotes, requestFor, sellToCustomer } from './customer-trade'
import { nextNeed } from './customers'
import { recordDemand } from './demand'
import { propose } from './referrals'
import { workshop } from './replay-fixture'
import { parseSave, serializeSave } from './save-file'
import { collection } from './set-trade'
import { advanceMinutes, rest } from './shift'
import { recordedSword } from './sword-history'
import { buyTransport, stable } from './trade-trips'
import { calendarMinute, river } from './transactions'

const portable = state=>parseSave(serializeSave({name:'Stall',date:1,data:state})).data
const plain = [1,1,1,1]
function rack(seed=22) {
  const s = workshop(seed,smithingXP(12))
  forge(s,3,plain)
  return s
}
const local = (s,id=1,ask:Ask='Fair')=>consign(s,{id,town:'Acworth',ask})
const s = rack()
const knife = s.shop.items[0]
const quotes = prices.map(ask=>stallQuote(s,knife,'Acworth',ask))
assert.deepEqual(quotes.map(q=>[q.gross,q.fee,q.net]),[[16,2,14],[20,3,17],[22,3,19]])
assert(quotes[0].chance>quotes[1].chance && quotes[1].chance>quotes[2].chance)
assert(quotes[1].chance>stallQuote(s,knife,'Wulfhamstead','Fair').chance)
const decorated = {...knife,parts:[1,6,6,6]}
assert(stallQuote(s,decorated,'Wulfhamstead','Fair').chance>stallQuote(s,decorated,'Acworth','Fair').chance)
assert(stallQuote(s,{...knife,quality:'Fine'},'Acworth','Fair').chance>quotes[1].chance)
assert(askingPrice({...knife,value:10000},'Acworth','Fair').gross===20)
assert(askingPrice(knife,rebelSeat,'Fair').gross>quotes[1].gross)
for (const town of names) {
  const visit = reload(s)
  admit(visit,town,'Established stall')
  visit.travel = {destinations:[town]}
  assert(consign(visit,{id:1,town,ask:'Quick'}))
  assert.equal(stalls(portable(visit))[0].town,town)
}
for (let i=0;i<3;i++) recordDemand(s,river,knife)
assert(stallQuote(s,knife,'Acworth','Fair').chance<quotes[1].chance/2)
advanceMinutes(s,7*1440)
assert.equal(stallQuote(s,knife,'Acworth','Fair').chance,quotes[1].chance)
const levy = workshop(23,smithingXP(70))
const pole = forge(levy,2,[1,1,1])
const peace = stallQuote(levy,pole,'Wulfhamstead','Fair')
advanceMinutes(levy,21*1440)
const war = stallQuote(levy,pole,'Wulfhamstead','Fair')
assert(war.levy && war.chance>peace.chance)
console.log('Twelve merchants, shape, grade, seven-day glut and war demand passed. Daily chances',quotes.map(q=>q.chance))

const full = rack()
forge(full,3,plain)
rest(full)
forge(full,3,plain)
forge(full,3,plain)
const wealth = accounts(full).netWorth
assert(!consign(full,{id:1,ask:'Fair',town:'Thornburh'}))
for (const id of [1,2,3]) assert(local(full,id))
assert(!local(full,1) && !local(full,4))
assert.equal(accounts(full).netWorth,wealth)
assert.equal(full.silver,0)
assert.equal(collection(full).length,0)
assert(sellStock(full,0))
assert.equal(full.silver,9)
const buyout = portable(full)
assert(cashOut(buyout,1) && !cashOut(buyout,1))
assert.equal(buyout.silver,16)
assert.equal(stalls(buyout).length,2)
const held = portable(full)
const ticket = stalls(held)[0].next
assert(reprice(held,1,'Quick') && !reprice(held,1,'Quick'))
assert.deepEqual(stalls(portable(held))[0].next,ticket)
const time = calendarMinute(held.shop)
assert(collectListing(held,1) && !collectListing(held,1))
assert.equal(calendarMinute(held.shop),time+15)
assert.equal(held.silver,9)
assert.deepEqual(held.shop!.items[0],reload(stalls(full)[0].item))
assert(local(held,1))
assert.deepEqual(stalls(held).at(-1)!.next,ticket)
for (const alter of [
  a=>a.customers.stalls[0].next.sale++,
  a=>a.customers.stalls[1].item.id=1,
  a=>a.customers.stalls[0].ask='Free',
  a=>a.shop.items.push(a.customers.stalls[0].item),
  a=>a.customers.stalls.push(a.customers.stalls[0]),
  a=>a.customers.stalls[0].arrives=100000,
]) {
  const invalid = reload(full)
  alter(invalid)
  assert.throws(()=>portable(invalid))
}
for (const alter of [
  a=>a.shop.equipped=1, a=>a.shop.items[0].commission={}, a=>a.shop.items[0].returnDeal='deal-1',
  a=>a.shop.items.push(a.shop.items[0]), a=>a.shop.sets=[{members:[1,2]}],
]) {
  const blocked = rack()
  alter(blocked)
  assert(!local(blocked) && !stallStock(blocked).length)
}
console.log('All three slots reserved, 45% cash left open. Repricing, collecting and relisting preserved the physical item and draw.')

const ride = rack()
ride.shop.shift.minute = 1400
ride.silver = 100
const send = s=>consign(s,{id:1,town:'Wulfhamstead',ask:'Ambitious'},'mira')
assert(!send(ride))
assert(hire(ride,assistants[0]) && !send(ride) && buyTransport(ride,'horse'))
assert(send(ride) && !send(ride))
assert.equal(stable(ride.shop).freeHorses,0)
assert(!collectListing(ride,1) && !cashOut(ride,1))
const split = portable(ride)
advanceMinutes(split,203)
assert.equal(stalls(split)[0].report,undefined)
assert.equal(split.silver,26)
const near = portable(split)
advanceMinutes(near,1)
assert(!stalls(near)[0].arrives)
assert.equal(stalls(near)[0].next.day,3)
const back = portable(near)
advanceMinutes(back,219)
assert.equal(stable(back.shop).freeHorses,1)
advanceMinutes(ride,423)
assert.deepEqual(portable(ride),portable(back))
assert.equal(collectionMinutes(back,stalls(back)[0]),423)
assert(collectListing(back,1))
assert.equal(back.silver,26)
assert.equal(back.shop!.items[0].id,1)
console.log('Rider held a horse, crossed payroll, handed over on day two and returned empty. Retrieval took 423 minutes.')

let repeat = false, repair = false, referral = false, report = false, changed = false, contest = false
const owners = new Set()
for (let seed=0;seed<36;seed++) {
  const career = workshop(seed,smithingXP(12))
  const item = forge(career,0,plain)
  const start = reload(career)
  const direct = start.customers.buyers.find(b=>customerQuotes(start,b).some(q=>q.paid>=item.value))
  if (direct) {
    assert(sellToCustomer(start,customerQuotes(start,direct)[0]))
    assert.equal(start.trust[direct.id],1)
    assert(start.silver>askingPrice(item,'Acworth','Fair').net)
  }
  assert(local(career))
  const rerun = portable(career)
  const alternative = portable(career)
  assert(reprice(alternative,1,'Ambitious'))
  const until = 1440-career.shop.shift.minute
  advanceMinutes(career,until)
  advanceMinutes(alternative,until)
  if (stalls(career).length!==stalls(alternative).length) changed=true
  if (stalls(alternative)[0]?.report?.text.includes('price')) report=true
  advanceMinutes(rerun,until-1)
  const resumed = portable(rerun)
  advanceMinutes(resumed,1)
  assert.deepEqual(portable(career),portable(resumed))
  for (let n=0;stalls(career).length && n<60;n++) advanceMinutes(career,1440)
  const sold = portable(career)
  const receipt = merchantSales(sold)[0]
  const b = sold.customers!.buyers.find(b=>b.id===receipt.patronId)!
  const {gross,net,fee} = askingPrice(item,'Acworth','Fair')
  assert.equal(nextNeed(start.customers.buyers.find(p=>p.id===b.id)).type,0)
  assert(b.budget>=gross && !b.accepted)
  assert.equal(sold.silver,net)
  assert.equal(sold.accounts!.sales,net)
  assert.equal(receipt.merchant.fee,fee)
  assert.equal(receipt.firstOwner,b.name)
  assert.equal(recordedSword(sold,1,receipt.dealId!)?.id,1)
  owners.add(b.id)
  assert(!sold.trust)
  settleStalls(sold)
  advanceMinutes(sold,6*1440)
  assert.equal(sold.silver,net)
  assert.equal(collection(sold).length,1)
  if (requestFor(sold,b)) repeat=true
  if (b.contacts.some(id=>propose(sold,b.id,id))) referral=true
  const event = contestFor(sold,receipt)
  assert(event?.result)
  if (event.result.spent) contest=true
  if (repairs(sold).length) {
    assert(restoreEdge(sold,1))
    assert(!restoreEdge(portable(sold),1))
    assert.equal(sold.silver,net+5)
    repair=true
  }
}
assert(owners.size>1 && repeat && repair && referral && report && changed && contest)
console.log('36 worlds ·',owners.size,'sword owners. Price changed outcomes. Identical reloads, one net transfer, reports, repeat work, repairs, introductions and contests passed.')

// The back alley can put a knife in Wren's hands. Only an actual
// witness can break first call. The agreed price and order must survive.
const underworld = workshop(22,smithingXP(12))
admit(underworld,rebelSeat,'Back alley invitation')
const workKnife = forge(underworld,5,plain)
assert(stallQuote(underworld,workKnife,'Acworth','Fair').chance>0)
underworld.customers.toolDays = {1:1}
const edwin = underworld.customers.buyers.find(b=>b.id==='edwin')!
assert(sellToCustomer(underworld,customerQuotes(underworld,edwin)[0],
  audiences(underworld,edwin).find(a=>a.key==='osric')))
const mara = underworld.customers.buyers.find(b=>b.id==='mara')!
const oath = serviceTerms(underworld,mara,requestFor(underworld,mara))!
assert(takeRequest(underworld,oath))
const piece = forge(underworld,3,plain)
assert(!stallQuote(underworld,piece,'Acworth','Quick').buyers.some(({buyer})=>buyer.id==='wren'))
assert(stallQuote(underworld,piece,rebelSeat,'Quick').buyers.some(({buyer})=>buyer.id==='wren'))
underworld.travel = {destinations:[rebelSeat]}
let exposed = false
for (let day=0;day<30 && !exposed;day++) {
  const route = portable(underworld)
  assert(consign(route,{id:piece.id,town:rebelSeat,ask:'Quick'}))
  advanceMinutes(route,1440)
  if (merchantSales(route)[0]?.patronId==='wren') {
    const report = grievance(portable(route),'mara')!
    assert.equal(report.report.via,'osric')
    assert.equal(report.report.broken,oath.service)
    assert.deepEqual(route.customers!.buyers.find(b=>b.id==='mara')!.accepted!.terms,oath)
    exposed=true
  }
  advanceMinutes(underworld,1440)
}
assert(exposed)
console.log('Bastards Haven sold to Wren. Osric told Mara without changing her accepted price.')

const quiet = rack()
for (const b of quiet.customers.buyers) b.budget=1
assert(local(quiet))
advanceMinutes(quiet,7*1440)
assert.equal(quiet.silver,0)
assert.equal(stalls(quiet)[0].report?.day,quiet.shop.day)
assert.match(stalls(quiet)[0].report!.text,/price/)
assert(cashOut(quiet,1))
assert.equal(quiet.silver,9)
const ordinary = rack()
assert(local(ordinary,1,'Quick'))
const multi = portable(ordinary)
advanceMinutes(ordinary,5*1440)
for (let i=0;i<5;i++) advanceMinutes(multi,1440)
assert.deepEqual(portable(ordinary),portable(multi))
console.log('Zero affordable bids paid nothing. Cash remained available. A five-day skip matched five separate days.')
