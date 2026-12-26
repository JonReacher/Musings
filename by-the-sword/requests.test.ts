import { takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { nextMorning, forge, reload } from './campaign-fixture'
import { newCareer } from './new-career'
import { restoreCustomers } from './customers'
import { drawing, workshop } from './replay-fixture'
import { customerQuotes, sellToCustomer, requestFor, requestFits, declineRequest, deliverRequest, masterworkOffer, fenOffer, requirements } from './customer-trade'
import { parseSave, serializeSave } from './save-file'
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
Object.assign(s.shop,{xp:smithingXP(12),stock:Array(9).fill(32)})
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
assert(!request(passed,'leof') && !takeRequest(passed,leof))
assert.deepEqual(passed.customers.invitations,s.customers.invitations)
assert.equal(customerQuotes(passed,buyer(passed,'leof'))[0].id,blade.id)
const taken = reload(passed)
assert(sellToCustomer(taken,customerQuotes(taken,buyer(taken,'leof'))[0]))
rest(taken)
assert(request(taken,'leof'), 'The refused need was filled from stock. A different job can return tomorrow.')
assert(takeRequest(passed,aldith) && deliverRequest(passed,hall))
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
assert(!takeRequest(visited,leof))
const tight = reload(visited)
buyer(tight,'leof').budget = 85
assert.equal(request(tight,'leof').price,85)
assert(!takeRequest(tight,direct))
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
assert(!takeRequest(referred,aldith) && !declineRequest(referred,aldith))
const promised = reload(s)
assert(takeRequest(promised,aldith))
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
assert(takeRequest(agreed,leof))
assert(!invited(agreed,'leof'))
assert(!takeRequest(agreed,leof) && !sellToCustomer(agreed,loose))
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
assert(!ready.count && !ready.active)
assert.deepEqual(ready.trust,{...s.trust,leof:1})
console.log('Frozen agreement across changing preferences and purse. Rejected stale stock, one payment and intact witnesses.')

// A paid pass can rescue the finish for Aldith. It cannot change Leof's
// judgement of the quench. Use the actual station scorers for this comparison.
const retry = reload(s)
rest(retry)
const shop = retry.shop
shop.xp = smithingXP(45)
assert(takeRequest(retry,aldith))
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
assert(takeRequest(repeat,next))
rest(repeat)
forge(repeat,0,[1,1,1,1])
assert(deliverRequest(repeat,requestFits(repeat,next)[0]))
assert.deepEqual(buyer(repeat,'leof').sale,original)
// An earlier stock customer may have spoken again at midnight.
assert.deepEqual(repeat.customers.invitations.filter(i=>i.target==='leof'),s.customers.invitations)
for (const i of repeat.customers.invitations) assert(i.voices.every(v=>v.source==='nell' && v.itemId===1))
assert.equal(propose(repeat,'leof','ulf')?.dealId,'deal-3')
assert(!propose(repeat,'nell','leof'))
console.log('Split clock agreed. The second purchase opened a distant lead with fresh evidence. The first receipt stayed intact.')

// A binding or banner can already match on the first purchase. The second
// request needs another real fitting even when the family has no pommel.
for (const type of [1,2,4]) {
  const shop = newCareer('independent',22)
  shop.signature = {m:16,initials:'A'}
  Object.assign(shop.shop,{xp:smithingXP(70),stock:Array(9).fill(20)})
  const b = buyer(shop,'osric')
  b.budget = 150
  b.need = {type,slot:0,part:1,line:'First order'}
  b.laterNeeds = [{type,slot:2,part:6,line:'Second order'}]
  forge(shop,type,[1,1,6],[90,90,70])
  assert(sellToCustomer(shop,customerQuotes(shop,b)[0]))
  rest(shop)
  const terms = requestFor(shop,b)!
  assert.deepEqual(terms.contrast,{slot:0,part:6})
  assert(takeRequest(shop,terms))
  forge(shop,type,[6,1,6],[90,90,70])
  assert(deliverRequest(shop,requestFits(shop,terms)[0]))
}

// Hold the person, dagger, fitting and stage constant. Change only skill
// or reputation on either side of each threshold, then collect every fee.
const atelier = newCareer('independent',23)
atelier.signature = {m:16,initials:'A'}
Object.assign(atelier.shop,{xp:smithingXP(100),end:3,stock:Array(9).fill(24)})
const collector = state => request(state,'collector')
const plain = collector(atelier)
assert.deepEqual([plain.need.type,plain.need.slot,plain.need.part,plain.tier,plain.price],[3,3,6,1,41])
atelier.shop.shift.rep = 85
atelier.shop.parts[3][3].push(2,3,4,5)
assert.deepEqual(collector(atelier),plain,'The stepped pommel cannot also set a higher tier')
atelier.shop.parts[3][0].push(2,3,4,5)
for (const [tier,skill,renown,pay] of [[1,10,0,41],[2,50,15,58],[3,70,30,75],[4,80,50,92],[5,100,85,110]]) {
  const branch = reload(atelier)
  branch.shop.xp = smithingXP(skill)
  branch.shop.shift.rep = renown
  const job = collector(branch)
  assert.deepEqual([job.tier,job.price,job.need,job.minimum],[tier,pay,plain.need,75])
  if (tier > 1) {
    branch.shop.xp--
    assert.equal(collector(branch).tier,tier-1)
    branch.shop.xp++
    branch.shop.shift.rep--
    const previous = collector(branch)
    assert.equal(previous.tier,tier-1)
    assert(previous.price < pay)
    branch.regions = {woolford:renown}
    assert.deepEqual(collector(branch),job)
    assert(!takeRequest(branch,previous))
  }
  assert(takeRequest(branch,job))
  const item = forge(branch,3,[tier+5,1,1,6],[80,80,90])
  assert.equal(item.tier,tier)
  assert(deliverRequest(branch,requestFits(branch,job)[0]))
  assert.equal(branch.silver,pay)
  assert.deepEqual(buyer(branch,'collector').sale.agreement.terms,job)
}
console.log('Aldith’s stepped pommel at Tier I–V paid 41, 58, 75, 92 and 110 silver.')

// Reputation cannot buy a design, move a buyer up a station or refill
// their purse. The same buyer can afford a better dagger than sword.
const town = reload(atelier)
for (const type of [0,3]) town.shop.parts[type] = town.shop.parts[type].map(()=>[1,2,3,4,5])
assert.equal(request(town,'earl').tier,1)
assert.equal(request(town,'nell').tier,2)
const tutor = request(town,'radulf')
assert.deepEqual([tutor.budget,tutor.tier,tutor.price],[116,4,92],
  'The sword tutor could cover 110 silver but leaves Tier V to wealthier buyers')
const clientAldith = buyer(town,'collector')
clientAldith.budget = 109
assert.deepEqual([collector(town).tier,collector(town).price],[4,92])
clientAldith.budget = 110
assert.deepEqual([collector(town).tier,collector(town).price],[5,110])
const tierFive = collector(town)
const cheaper = forge(town,3,[4,1,1,6],[80,80,90])
assert(customerQuotes(town,clientAldith).some(q=>q.id===cheaper.id && q.paid>=q.value))
assert(!takeRequest(town,{...tierFive,tier:4}))
assert(!takeRequest(town,{...tierFive,price:111}))
assert(takeRequest(town,tierFive))
town.shop.shift.rep = 0
const portable = parseSave(serializeSave({name:'Aldith',date:1,data:town})).data
assert.deepEqual(collector(portable),tierFive)
const refused = requestFits(portable,tierFive)[0]
assert.match(refused.reason,/Needs Tier V/)
assert(!deliverRequest(portable,{...refused,reason:''}))
assert.equal(portable.silver,0)
rest(portable)
const right = forge(portable,3,[5,1,1,6],[80,80,90])
const promisedFit = requestFits(portable,tierFive)[0]
const changed = reload(portable)
changed.shop.items[0].parts[0] = 4
assert(!deliverRequest(changed,promisedFit))
assert(deliverRequest(portable,promisedFit))
assert(!deliverRequest(reload(portable),promisedFit))
assert.deepEqual([portable.silver,buyer(portable,'collector').sale.id],[110,right.id])
assert.deepEqual(portable.shop!.items.map(i=>i.id),[cheaper.id])
rest(portable)
portable.shop!.shift.rep = 85
assert.deepEqual([collector(portable).need.type,collector(portable).tier,collector(portable).price],[0,1,110])

// Accepting early keeps the original price, including pre-tier saves.
const legacy = reload(atelier)
const old = {...plain}
delete old.tier
buyer(legacy,'collector').accepted = {terms:old,day:1}
forge(legacy,3,[1,1,1,6],[80,80,90])
assert(deliverRequest(legacy,requestFits(legacy,collector(legacy))[0]))
assert.equal(legacy.silver,41)

// The same wealthy buyer can ask for iron on an ordinary sword or
// choose the existing wrought-iron contest and Blackfen alternatives.
const court = newCareer('independent',22)
court.royal = true
court.signature = atelier.signature
Object.assign(court.shop,{xp:smithingXP(70),stock:Array(9).fill(24),blackfen:{day:1}})
court.shop.shift.rep = 85
court.shop.parts[0][1].push(2)
const king = buyer(court,'edric')
court.travel = {destinations:[king.town]}
const first = request(court,'edric')
assert.deepEqual([first.tier,first.price],[2,210])
assert(takeRequest(court,first))
forge(court,0,[1,2,1,6],[80,90,90])
assert(deliverRequest(court,requestFits(court,first)[0]))
rest(court)
const second = request(court,'edric')
assert.deepEqual([second.tier,second.minimum,second.price],[2,90,216])
const masterwork = masterworkOffer(court,king)!
assert.deepEqual([masterwork.tier,masterwork.price],[1,184])
assert.match(requirements(fenOffer(court,masterwork)!),/Tier I · .*Blackfen billet/)
console.log('A lower-tier piece stayed in stock. Stored prices, a repeat sword and Blackfen terms survived progression.')

// In Thornburh the same king can open with a sword or a standard.
// Check both prices at the bench, including the full cost of Tier V.
function establishedSmith(seed:number, id:string) {
  const s = workshop(seed,smithingXP(130))
  s.shop.end = 5
  for (const type of [0,2]) for (const parts of s.shop.parts[type]) parts.push(2,3,4,5)
  s.travel = {destinations:[buyer(s,id).town,'Acworth']}
  s.shop.shift.rep = 85
  return s
}
for (const [seed,type,prices] of [[42,0,[133,210,288,365,442]],[22,2,[105,164,223,282,342]]] as const) {
  const s = establishedSmith(seed,'markus')
  for (const [i,standing] of [0,15,30,50,85].entries()) {
    const branch = reload(s)
    branch.shop.shift.rep = standing
    const terms = request(branch,'markus')
    assert.deepEqual([terms.need.type,terms.tier,terms.price],[type,i+1,prices[i]])
    assert(takeRequest(branch,terms))
    const piece = forge(branch,type,drawing(terms),[85,85,85])
    assert.equal(piece.tier,i+1)
    const fit = requestFits(branch,terms)[0]
    assert(deliverRequest(branch,fit))
    assert(!deliverRequest(branch,fit))
    assert.equal(branch.silver,prices[i])
  }
}
const estate = establishedSmith(22,'meriel')
assert.equal(request(estate,'meriel').tier,5) // polearm
assert.equal(request(estate,'mara').tier,4) // 423 silver
assert.equal(request(establishedSmith(42,'mara'),'mara').tier,5) // 460 silver
assert.equal(request(establishedSmith(42,'hroth'),'hroth').tier,4)
assert(!request(establishedSmith(22,'edric'),'edric'),'Visiting Highcourt alone grants no audience')

// Carry a signed agreement across the old personal draw and two loads.
const previousCourt = establishedSmith(22,'markus')
buyer(previousCourt,'markus').budget = 238
const signed = request(previousCourt,'markus')
assert.equal(signed.tier,3)
assert(takeRequest(previousCourt,signed))
const restored = parseSave(serializeSave({name:'Court',date:1,data:previousCourt})).data
restoreCustomers(restored)
restoreCustomers(restored)
assert.equal(buyer(restored,'markus').budget,598)
assert.deepEqual(request(restored,'markus'),signed)
forge(restored,2,drawing(signed),[85,85,85])
assert(deliverRequest(restored,requestFits(restored,signed)[0]))
assert.equal(restored.silver,223)
rest(restored)
assert.equal(request(restored,'markus').tier,5)
console.log('The crown paid through Tier V on both weapons. A signed Tier III standard kept its price across the budget increase.')
