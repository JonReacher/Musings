import assert from 'node:assert/strict'
import { nextMorning, forge, reload } from './campaign-fixture'
import { newCareer } from './new-career'
import { customerQuotes, sellToCustomer, requestFor, requestFits, acceptRequest, declineRequest, deliverRequest } from './customer-trade'
import { introduce, invited, propose } from './referrals'
import { advanceMinutes, rest } from './shift'
import { beginWork, resolveStage } from './workpiece'
import { hammer } from './hammer'
import { quench } from './heat'
import { resolveGrind, reworkStock } from './grind'

const buyer = (s,id:string) => s.customers.buyers.find(b => b.id === id)!
const request = (s,id:string) => requestFor(s,buyer(s,id))!
const s = newCareer('independent',22)
s.signature = {m:16,initials:'A'}
Object.assign(s.shop,{xp:120,stock:Array(9).fill(32)})
forge(s,3,[1,1,1,1])
assert(sellToCustomer(s,customerQuotes(s,buyer(s,'nell'))[0]))
assert(!request(s,'leof'), 'A hint alone cannot open the request')
assert(introduce(s,propose(s,'nell','leof')!))
rest(s)
const blade = forge(s,0,[1,1,1,6],[90,89,75])
const before = reload(s)
const leof = request(s,'leof'), aldith = request(s,'collector')
assert.deepEqual([leof.need.slot,leof.need.part,leof.stage,leof.minimum,leof.price],[3,6,'quench',90,138])
assert.deepEqual([aldith.need.slot,aldith.need.part,aldith.stage,aldith.minimum,aldith.price],[1,1,'grind',75,128])
assert.equal(leof.evidence?.dealId,'deal-1')
const watch = requestFits(s,leof)[0], hall = requestFits(s,aldith)[0]
assert.equal(watch.id,blade.id)
assert.equal(hall.id,blade.id)
assert.match(watch.reason,/quench 89.*90/i)
assert.equal(hall.reason,'')
assert(!deliverRequest(s,hall), 'The comparison is not a contract')
assert.deepEqual(reload(s),before)
console.log('Seed 22 · same sword #2. Leof needs quench 90 for 138. Aldith accepts grind 75 for 128.')

// Refuse just the fixed price. Neither a recommendation nor the ordinary
// stock offer is spent. A different customer can take this very piece.
const passed = reload(s)
assert(declineRequest(passed,leof))
assert(!request(passed,'leof') && !acceptRequest(passed,leof))
assert.deepEqual(passed.customers.invitations,s.customers.invitations)
assert.equal(customerQuotes(passed,buyer(passed,'leof'))[0].id,blade.id)
const taken = reload(passed)
assert(sellToCustomer(taken,customerQuotes(taken,buyer(taken,'leof'))[0]))
rest(taken)
assert(request(taken,'leof'), 'The refused need was filled from stock. A different job can return tomorrow.')
assert(acceptRequest(passed,aldith) && deliverRequest(passed,hall))
assert(!deliverRequest(passed,hall))
assert.equal(passed.silver,s.silver+128)
assert(!passed.shop.items.length)
for (let i=1;i<=3;i++) {
  nextMorning(passed)
  assert.equal(!!request(passed,'leof'),i === 3)
}
assert.deepEqual(request(passed,'leof'),leof)

// Without Nell, the same watchman at the wharf is satisfied with 75.
const visited = reload(s)
delete visited.customers.invitations
visited.travel = {destinations:['Hrafnaburh']}
const direct = request(visited,'leof')
assert.equal(direct.minimum,75)
assert.equal(direct.price,133)
assert(!direct.evidence && !requestFits(visited,direct)[0].reason)
assert(!acceptRequest(visited,leof))
const tight = reload(visited)
buyer(tight,'leof').budget = 85
assert.equal(request(tight,'leof').price,85)
assert(!acceptRequest(tight,direct))
buyer(tight,'leof').budget = 84
assert(!request(tight,'leof'))
console.log('Different knowledge, budget and refusal. Aldith bought the same sword while Leof waited three days.')

// Asking Nell first changes an open request. Taking the old terms first
// instead bars that same ask until release. Neither consumes another deal.
const recommendation = propose(s,'nell','collector')!
assert(recommendation)
const referred = reload(s)
assert(introduce(referred,recommendation))
assert.equal(request(referred,'collector').minimum,90)
assert(!acceptRequest(referred,aldith) && !declineRequest(referred,aldith))
const promised = reload(s)
assert(acceptRequest(promised,aldith))
assert(!introduce(promised,recommendation))
assert.equal(request(promised,'collector').minimum,75)
assert.equal(promised.dealSerial,1)
assert(declineRequest(promised,aldith))
assert(introduce(promised,recommendation) && invited(promised,'collector'))
assert(!request(promised,'collector'))
assert(customerQuotes(promised,buyer(promised,'collector')).length)

// Only the accepted snapshot governs the price, fitting and stage now.
const agreed = reload(s)
const loose = customerQuotes(agreed,buyer(agreed,'leof'))[0]
assert(acceptRequest(agreed,leof))
assert(!invited(agreed,'leof'))
assert(!acceptRequest(agreed,leof) && !sellToCustomer(agreed,loose))
assert(!deliverRequest(agreed,watch))
const client = buyer(agreed,'leof')
client.need.part = 1
client.budget = 85
client.stage = 'hammer'
rest(agreed)
const ready = reload(agreed)
assert.deepEqual(request(ready,'leof'),leof)
assert(!requestFits(ready,leof).some(f => !f.reason))
const good = forge(ready,0,[1,1,1,6],[74,90,80])
const fit = requestFits(ready,leof).find(f => f.id === good.id)!
assert(!fit.reason && fit.id !== blade.id)
for (const change of [
  c => c.shop.items.unshift({...c.shop.items[0]}),
  c => c.shop.equipped = good.id,
  c => c.shop.items[0].commission = {orderId:'letter-2'},
  c => c.shop.sets = [{id:1,members:[good.id,blade.id]}],
  c => c.shop.items[0].parts[3] = 1,
  c => c.shop.items[0].results.quench.score = 89,
  c => delete c.shop.items[0].results,
  c => c.shop.items[0].m = null,
  c => c.shop.items[0].value = 139,
  c => c.shop.items[0].quality = 'Rough',
  c => c.shop.items.shift(),
  c => assert(declineRequest(c,leof)),
]) {
  const stale = reload(ready)
  change(stale)
  const snapshot = reload(stale)
  assert(!deliverRequest(stale,fit))
  assert.deepEqual(stale,snapshot)
}
assert(deliverRequest(ready,fit))
assert(!deliverRequest(reload(ready),fit))
assert.equal(ready.silver,s.silver+138)
assert.deepEqual(buyer(ready,'leof').sale.agreement.terms,leof)
assert.deepEqual(ready.customers.invitations,s.customers.invitations)
assert.deepEqual(ready.shop.items.map(i=>i.id),[blade.id])
assert(!request(ready,'leof'))
assert(!ready.count && !ready.active && !ready.trust)
console.log('Frozen agreement across changing preferences and purse. Rejected stale stock, one payment and intact witnesses.')

// A paid pass can rescue the finish for Aldith. It cannot change Leof's
// judgement of the quench. Use the actual station scorers for this comparison.
const retry = reload(s)
rest(retry)
const shop = retry.shop
shop.xp = 450
assert(acceptRequest(retry,aldith))
assert(beginWork(shop,0,[1,1,1,6],retry.signature,1,()=>{}))
const strikes = [0,0,1,1,2,2].map(zone => ({zone,elapsed:600}))
assert(resolveStage(retry,shop.serial,'hammer',hammer,{strikes},()=>{}))
assert(resolveStage(retry,shop.serial,'quench',quench,52,()=>{}))
const gold = {angle:45,turns:[{at:800,delta:-5}],lift:1600}
const center = {angle:55,turns:[{at:800,delta:5}],lift:1600}
assert(resolveGrind(retry,shop.serial,{passes:[gold,center,{angle:45,turns:[],lift:720}]},()=>{}))
const short = requestFits(retry,aldith)[0]
assert.match(short.reason,/grind 74.*75/)
assert(!deliverRequest(retry,short))
assert(reworkStock(retry,shop.items[0],gold))
assert.match(requestFits(retry,leof)[0].reason,/quench 85.*90/)
const revised = requestFits(retry,aldith)[0]
assert.equal(revised.score,86)
assert(deliverRequest(retry,revised))
assert.equal(buyer(retry,'collector').sale.history[0].kind,'regrind')
console.log('Actual station scoring · one pass took the grind from 74 to 86 for Aldith. Leof still refused quench 85.')

// Return after a sale, including a split shift. A better second piece
// makes a new referral possible without rewriting the first introduction.
const repeat = reload(s)
assert(sellToCustomer(repeat,customerQuotes(repeat,buyer(repeat,'leof'))[0]))
const original = reload(buyer(repeat,'leof').sale)
const split = reload(repeat)
advanceMinutes(repeat,1440)
advanceMinutes(split,120)
const resumed = reload(split)
advanceMinutes(resumed,1320)
const next = request(repeat,'leof')
assert.deepEqual(request(resumed,'leof'),next)
assert.equal(next.minimum,75)
assert.deepEqual(next.contrast,{slot:3,part:1})
assert(!propose(repeat,'leof','ulf'))
assert(acceptRequest(repeat,next))
rest(repeat)
forge(repeat,0,[1,1,1,1])
assert(deliverRequest(repeat,requestFits(repeat,next)[0]))
assert.deepEqual(buyer(repeat,'leof').sale,original)
assert.deepEqual(repeat.customers.invitations,s.customers.invitations)
assert.equal(propose(repeat,'leof','ulf')?.dealId,'deal-3')
assert(!propose(repeat,'nell','leof'))
console.log('Split clock agreed. The second purchase opened a distant lead with fresh evidence. The first receipt stayed intact.')

// A binding or banner can already match on the first purchase. The second
// request needs another real fitting even when the family has no pommel.
for (const type of [1,2,4]) {
  const shop = newCareer('independent',22)
  shop.signature = {m:16,initials:'A'}
  Object.assign(shop.shop,{xp:700,stock:Array(9).fill(20)})
  const b = buyer(shop,'osric')
  b.budget = 150
  b.need = {type,slot:0,part:1,line:'First order'}
  b.laterNeeds = [{type,slot:2,part:6,line:'Second order'}]
  forge(shop,type,[1,1,6],[90,90,70])
  assert(sellToCustomer(shop,customerQuotes(shop,b)[0]))
  rest(shop)
  const terms = requestFor(shop,b)!
  assert.deepEqual(terms.contrast,{slot:0,part:6})
  assert(acceptRequest(shop,terms))
  forge(shop,type,[6,1,6],[90,90,70])
  assert(deliverRequest(shop,requestFits(shop,terms)[0]))
}
