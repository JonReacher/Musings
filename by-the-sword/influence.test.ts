import { takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { assistants, hire } from './assistants'
import { train } from './specialists'
import { beginWork, resolveStage, stages } from './workpiece'
import { guardOf, showDraw } from './contacts'
import { advanceMinutes, rest } from './shift'
import { parseSave, serializeSave } from './save-file'
import { collection } from './set-trade'
import { accounts } from './accounts'
import { forge, reload } from './campaign-fixture'
import { audiences, approach, grievance, pledged, serviceTerms } from './influence'
import { drawing, lateWorld, workshop } from './replay-fixture'
import { customerQuotes, declineRequest, deliverRequest, requestFits, requestFor, sellToCustomer } from './customer-trade'

const buyer = (s,id:string) => s.customers.buyers.find(b=>b.id===id)!
const opening = workshop(22,smithingXP(12))
opening.customers!.toolDays = {1:1}
opening.silver = 12
forge(opening,5,[1,1,1,1])
const quote = customerQuotes(opening,buyer(opening,'edwin'))[0]
function sale(witness?:string) {
  const s = reload(opening)
  const choice = audiences(s,buyer(s,'edwin')).find(a=>a.key===witness)
  assert(sellToCustomer(s,quote,choice))
  return reload(s)
}
const quiet = sale(), mill = sale('osric'), stall = sale('matthias')
assert(!quiet.customers.showings)
assert.deepEqual(mill.customers.showings?.[0].reports.map(r=>r.to),['mara'])
assert.deepEqual(stall.customers.showings?.[0].reports.map(r=>r.to),['wren'])
assert.deepEqual(buyer(mill,'edwin').sale,buyer(quiet,'edwin').sale)
assert.equal(mill.silver,stall.silver)
const job = (s,id:string) => requestFor(s,buyer(s,id))!
const service = (s,id:string) => serviceTerms(s,buyer(s,id),job(s,id))!
const guest = (s,id:string,key:string) => audiences(s,buyer(s,id)).find(a=>a.key===key)!
const file = data => parseSave(serializeSave({name:'At the mill',date:1,data})).data
assert(!service(quiet,'mara') && service(mill,'mara') && !service(stall,'mara'))
assert(!service(stall,'wren'),'Wren still needs a demonstration')
assert.deepEqual(job(mill,'mara'),job(quiet,'mara'))
assert.deepEqual(file(mill),mill)
console.log('Edwin paid 20 for #1. Osric spoke to Mara, Matthias to Wren. No invited guest left no report.')

const full = sale('sponsor')
assert.deepEqual(full.customers.showings[0].witnesses,['osric','matthias','ulf','wulfric'])
assert.deepEqual(full.customers.showings[0].reports.map(r=>[r.via,r.to]),[['osric','mara'],['matthias','wren']])
assert.equal(full.silver,20)
assert.equal(accounts(full).spent,12)
assert.equal(accounts(full).change,8)
assert(!sellToCustomer(full,quote,guest(full,'edwin','sponsor')))
assert.deepEqual(full,file(full))
const table = guest(opening,'edwin','sponsor')
for (const change of [
  s=>s.silver--, s=>s.customers.buyers.find(b=>b.id==='edwin').contacts[3]='nell',
  s=>buyer(s,'osric').contacts.splice(1,1,'agnes'), s=>s.shop.items[0].m=undefined,
]) {
  const s = reload(opening)
  change(s)
  const before = JSON.stringify(s)
  assert(!sellToCustomer(s,quote,table))
  assert.equal(JSON.stringify(s),before)
}
const altered = {...table,fee:0}
assert(!sellToCustomer(opening,quote,altered) && !opening.accounts)

// Aldith knows Wren only in the first draw. A distant connection needs
// a finer edge. The same observer can still report a weaker sale.
for (const [seed,score,heard,invited] of [[22,90,true,true],[22,89,true,false],[23,90,false,false]] as const) {
  const s = workshop(seed,smithingXP(12))
  forge(s,3,[1,1,1,1],[90,90,score])
  assert(sellToCustomer(s,customerQuotes(s,buyer(s,'nell'))[0],guest(s,'nell','collector')))
  assert.equal(s.customers!.showings![0].reports.some(r=>r.to==='wren'),heard)
  assert.equal(!!approach(s,'wren'),invited)
}
console.log('Aldith could speak to Wren in seed 22 at grind 90. Grind 89 or seed 23 opened no service.')

// A demonstration can unlock ordinary trade but cannot invent news.
function ready(s) {
  const a = reload(s)
  const item = forge(a,3,[1,1,1,1])
  assert(showDraw(a,item.id,guardOf(item)))
  return reload(a)
}
assert(!service(ready(quiet),'wren'))
const both = ready(full)
const lady = service(both,'mara'), outlaw = service(both,'wren')
assert.deepEqual([lady.price,lady.minimum,lady.service,outlaw.price,outlaw.minimum,outlaw.service],[148,90,'deal-1',56,90,'deal-1'])
assert.deepEqual([job(both,'mara').price,job(both,'wren').price],[133,41])
const estate = reload(both)
estate.shop.xp = smithingXP(130)
estate.shop.end = 5
estate.shop.shift.rep = 85
for (const slot of estate.shop.parts[0]) slot.push(2,3,4,5)
assert.deepEqual([job(estate,'mara').tier,job(estate,'mara').price,service(estate,'mara').price],[4,365,380])
const solo = reload(both)
assert(declineRequest(solo,lady) && declineRequest(solo,outlaw))
assert(!takeRequest(solo,lady) && !declineRequest(solo,outlaw))
assert.deepEqual(job(solo,'mara'),job(both,'mara'))
assert.deepEqual(job(solo,'wren'),job(both,'wren'))
assert(sellToCustomer(solo,customerQuotes(solo,buyer(solo,'osric'))[0]))
assert(!pledged(solo) && solo.silver>both.silver && !service(file(solo),'wren'))
console.log('One showing cost 12. Mara offered 133 or 148, Wren 41 or 56. Refuse both and earn at the mill.')

// An existing request, its price and all earlier receipts are protected.
const pending = reload(both)
assert(takeRequest(pending,job(pending,'mara')))
assert(!takeRequest(pending,lady) && !service(pending,'mara'))
const sworn = reload(both)
assert(takeRequest(sworn,lady) && !takeRequest(sworn,outlaw))
assert(!service(sworn,'wren') && pledged(sworn)?.id==='mara')
function withHelp(state,terms) {
  const s=reload(state), shop=s.shop
  s.silver=200
  if (!shop.shift.justWoke) assert(rest(s))
  assert(hire(s,assistants[0]))
  assert(beginWork(shop,terms.need.type,drawing(terms),s.signature,1,()=>{}))
  const p=shop.pending[0]
  for (let i=0;i<2;i++) {
    assert(train(shop,assistants[0],p.id,'hammer'))
    advanceMinutes(s,p.challenges.hammer.minutes)
  }
  assert.equal(p.results.hammer.assistant,'mira')
  assert.equal(p.results.hammer.score,70)
  for (const key of ['quench','grind'] as const)
    assert(resolveStage(s,p.id,key,()=>({score:90,reasons:[],disposition:'continue'}),undefined,()=>{}))
  return file(s)
}
const assisted=withHelp(sworn,lady)
const blocked=requestFits(assisted,lady)[0]
assert.match(blocked.reason,/Forge by hand/)
const unchanged=reload(assisted)
assert(!deliverRequest(assisted,{...blocked,reason:''}))
assert.deepEqual(assisted,unchanged)
const released = reload(sworn)
assert(declineRequest(released,lady) && !pledged(released))
assert(!takeRequest(released,lady) && service(released,'wren'))
const toWren = customerQuotes(sworn,buyer(sworn,'wren'))[0]
assert(!guest(sworn,'wren','sponsor') && !sellToCustomer(sworn,toWren,table))
function handover(via?:string) {
  const s = reload(sworn)
  assert(sellToCustomer(s,toWren,via ? guest(s,'wren',via) : undefined))
  assert(!sellToCustomer(s,toWren))
  assert.deepEqual(job(s,'mara'),lady)
  assert.deepEqual(s.trust,{...sworn.trust,wren:sworn.trust.wren+1})
  assert.equal(s.shop.shift.rep,sworn.shop.shift.rep)
  assert.deepEqual(s.customers.recentSales,sworn.customers.recentSales)
  return reload(s)
}
const privateSale = handover(), publicWord = handover('osric')
assert(!grievance(privateSale,'mara') && !grievance(handover('matthias'),'mara'))
assert.deepEqual(buyer(privateSale,'wren').sale,buyer(publicWord,'wren').sale)
assert.equal(privateSale.silver,publicWord.silver)
const failure = grievance(file(publicWord),'mara')!
assert.deepEqual([failure.event.dealId,failure.report.via,failure.report.broken],['deal-2','osric','deal-1'])
const whole = reload(publicWord), split = reload(publicWord)
advanceMinutes(whole,1440)
advanceMinutes(split,300)
const again = file(split)
advanceMinutes(again,1140)
assert.deepEqual(reload(whole),reload(again))
console.log('Only Osric reported Wren’s purchase of #2 to Mara. Private sale, unrelated witness and split time agreed.')

// Keep the contracted price even after the breach. Turning in the original
// promise cannot count as separate work to make amends.
function finish(s,terms,hammer=90) {
  if (!s.shop.shift.justWoke) assert(rest(s))
  const item = forge(s,terms.need.type,drawing(terms),[hammer,90,90])
  const fit = requestFits(s,terms)[0]
  if (terms.service) {
    item.masterId = 1
    assert(!deliverRequest(s,fit))
    delete item.masterId
    for (const stage of stages) {
      item.results[stage].assistant='mira'
      assert(!deliverRequest(s,fit))
      delete item.results[stage].assistant
    }
  }
  const cash = s.silver
  assert(deliverRequest(s,fit) && !deliverRequest(s,fit))
  assert.equal(s.silver,cash+terms.price)
}
finish(publicWord,lady)
assert(grievance(publicWord,'mara') && !pledged(publicWord))
assert.equal(buyer(publicWord,'mara').sale.agreement.terms.service,'deal-1')
assert(rest(publicWord))
function spread(s) {
  const item = forge(s,3,[1,1,1,1])
  const q = customerQuotes(s,buyer(s,'osric'))[0]
  assert(q.id===item.id && sellToCustomer(s,q,guest(s,'osric','sponsor')))
}
const hurt = reload(publicWord)
spread(hurt)
assert(!service(hurt,'mara'))
const next = job(publicWord,'mara')
assert(takeRequest(publicWord,next))
const ordinaryHelp=withHelp(publicWord,next)
assert(deliverRequest(ordinaryHelp,requestFits(ordinaryHelp,next)[0]))
assert(grievance(file(ordinaryHelp),'mara'))
finish(publicWord,next)
assert(!grievance(file(publicWord),'mara'))
assert.equal(failure.report.repairedBy,undefined)
assert.equal(publicWord.customers.showings[1].reports[0].repairedBy,'deal-4')
assert(rest(publicWord))
spread(publicWord)
assert.equal(service(publicWord,'mara').service,'deal-5')
assert.deepEqual(buyer(publicWord,'edwin').sale,buyer(full,'edwin').sale)
assert.deepEqual(buyer(publicWord,'wren').sale,buyer(privateSale,'wren').sale)
assert.equal(collection(publicWord).length,5)
assert.equal(publicWord.silver,12+accounts(publicWord).change)
console.log('Mara paid the agreed 148. Regular work on #4 repaired trust. The next showing reopened service.')

// Reverse the allegiance. A sponsored sale to the household brings
// Matthias, Wren’s contact. Check the request delivery path too.
const reverse = reload(both)
assert(takeRequest(reverse,outlaw))
const ordinary = job(reverse,'mara')
assert(takeRequest(reverse,ordinary))
assert(rest(reverse))
forge(reverse,0,drawing(ordinary))
const fitting = requestFits(reverse,ordinary)[0]
assert(deliverRequest(reverse,fitting,guest(reverse,'mara','sponsor')))
assert.equal(grievance(reverse,'wren')?.report.via,'matthias')
assert.deepEqual(job(reverse,'wren'),outlaw)
assert.deepEqual(file(reverse),reload(reverse))
console.log('Wren held first call. Matthias reported the sponsored household delivery. The agreed 56 stood.')

for (const change of [
  (s,e)=>e.witnesses.push('wren'), (s,e)=>e.reports[0].via='edwin',
  (s,e)=>e.reports[0].score=0, (s,e)=>e.itemId=9,
  (s,e)=>s.customers.showings.push(e), (s,e)=>s.customers.showings[1].reports[0].broken='deal-2',
  (s,e)=>s.customers.showings[1].reports[0].repairedBy='deal-3',
]) {
  const s = reload(publicWord)
  change(s,s.customers.showings[0])
  assert.throws(()=>file(s))
}
assert.deepEqual(file(publicWord),reload(publicWord))
console.log('Portable saves kept the repairs and refused fabricated witnesses, jobs and duplicate reports.')

// A single showing can lead to two pledges in succession.
const successive = reload(both)
assert(takeRequest(successive,outlaw) && declineRequest(successive,outlaw))
assert(takeRequest(successive,lady) && file(successive))

// The regulars have each bought nine times. One witnessed
// repeat can still earn first call without reopening first referrals.
const late = lateWorld()
const stable = reload(late)
const repeated = job(late,'edwin')
assert(takeRequest(late,repeated))
forge(late,repeated.need.type,drawing(repeated),[70,90,90])
assert(deliverRequest(late,requestFits(late,repeated)[0],guest(late,'edwin','sponsor')))
assert.equal(late.dealSerial,136)
assert.equal(service(late,'mara').service,'deal-136')
assert.equal(service(late,'wren').service,'deal-136')
assert.deepEqual(late.customers!.invitations,stable.customers.invitations)
for (const patron of ['mara','wren']) {
  const branch = reload(late)
  const deal = service(branch,patron)
  assert(takeRequest(branch,deal))
  // Keep the sword Fine. A Masterwork is worth more than the agreed fee.
  finish(branch,deal,89)
  assert.equal(file(branch).dealSerial,137)
  assert.equal(buyer(branch,patron).repeats.at(-1).paid,deal.price)
}
console.log('After 135 sales, Edwin’s next handover earned both choices. Each branch paid exactly once.')
