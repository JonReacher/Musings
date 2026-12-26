import assert from 'node:assert/strict'
import { forge } from './campaign-fixture'
import { smithingXP } from './progression'
import { sellStock } from './apprenticeship'
import { acceptOrder, advanceMinutes } from './shift'
import { parseSave, serializeSave } from './save-file'
import { clearUnsigned, visit } from './commission-fixture'
import { occupied } from './commission-slots'
import { level } from './smithy'
import { localOffers, tradeLocal } from './exchange'
import { history, workshop, make, sell, collectorVisit } from './identity-fixture'
import { beginWork, resolveStage, stages, timed } from './workpiece'
import { practice, distinction, markRate, utilityTrade } from './identity'
import { restoreProgress } from './milestones'
import { restoreCustomers } from './customers'
import { circumstances } from './relationships'
import { cashBid } from './merchant'
import { drawing } from './replay-fixture'
import { hasTrade, knows, learn } from './discovery'
import { acceptRequest, barterRequest, deliverRequest, requestFits, requestFor } from './customer-trade'

const portable = data=>parseSave(serializeSave({name:'Workshop',date:1,data})).data
const low=workshop()
const p=low.shop.identity!
assert.equal(p.overall,0)
sell(low,3,65)
const first=p.overall
for(let i=0;i<8;i++) sell(low,3,65)
const before=p.overall
sell(low,3,65)
assert(first>0 && p.overall-before<first)
assert.equal(p.prestige,0)
assert.equal(low.shop.shift.rep,100)
assert.equal(low.trust,undefined)
for(let i=0;i<20;i++) sell(low,3)
assert(p.overall>100 && p.prestige>0)
assert.deepEqual(portable(low).shop.identity,p)

// Utility goods and ordinary stock cannot become a prestige engine.
const tools=workshop()
utilityTrade(tools,1)
assert.equal(tools.shop.identity.overall,2)
utilityTrade(tools,100)
utilityTrade(tools,100,true)
assert.equal(tools.shop.identity.overall,6)
assert.equal(tools.shop.identity.prestige,0)
assert.equal(tools.shop.identity.reliability,1)
const order=visit(tools.shop,0)
assert(acceptOrder(tools.shop,order))
advanceMinutes(tools,1440*order.due)
assert.equal(tools.shop.identity.overall,2)
assert.equal(tools.shop.identity.reliability,0)
advanceMinutes(tools,1440)
assert.equal(tools.shop.identity.overall,2)

// No publicity on study, reservation or a private finish. One final
// stroke and one public settlement, even after reloading each boundary.
const expert=workshop()
const s=expert.shop
learn(s,0,0,4,'Purchased pattern')
s.discovery.supplies.crucible=1
assert(beginWork(s,0,[4,1,1,1],expert.signature,1,()=>{},undefined,undefined,undefined,undefined,'crucible'))
assert.equal(s.identity.overall,0)
assert.equal(s.identity.families[0].made,0)
for (const stage of stages) assert(resolveStage(expert,s.serial,stage,timed,undefined,()=>{}))
assert.equal(s.identity.overall,0)
const finished=portable(expert)
assert(!resolveStage(finished,s.serial,'grind',timed,undefined,()=>{}))
assert.equal(finished.shop.identity.families[0].made,1)
assert(sellStock(finished,0))
const exceptional=finished.shop.identity
assert(exceptional.overall>9 && exceptional.prestige>2)
assert.equal(exceptional.families[0].example.treatment,'crucible')
assert(!sellStock(portable(finished),0))
const rough=make(finished,0)
rough.quality='Rough'
const previous=exceptional.overall
assert(sellStock(finished,0))
assert.equal(exceptional.overall,previous-2)

// A full workshop can be technically experienced and publicly unknown.
const privateWork=workshop()
for(let n=0;n<7;n++) make(privateWork,0)
assert.equal(distinction(privateWork.shop,'made'),undefined)
make(privateWork,0)
assert.equal(distinction(privateWork.shop,'made'),0)
assert.equal(distinction(privateWork.shop,'renown'),undefined)
assert.equal(markRate(privateWork.shop,0),0)
for(let i=0;i<16;i++) make(privateWork,1)
assert.equal(distinction(privateWork.shop,'made'),1)
for(let i=0;i<8;i++) make(privateWork,0)
assert.equal(distinction(privateWork.shop,'made'),undefined)
assert.equal(practice(privateWork.shop,0),4)
assert.equal(practice(privateWork.shop,1),4)
function reserve(c) {
  c.shop.xp=smithingXP(50)
  c.shop.stamina=120
  assert(beginWork(c.shop,0,[1,1,1,1],c.signature,1,()=>{}))
  const pending=c.shop.pending[0]
  assert.deepEqual(portable(c).shop.pending[0].challenges,pending.challenges)
  return pending.challenges.hammer
}
const practiced=reserve(privateWork), starter=reserve(workshop())
assert.equal(practiced.stamina,starter.stamina-4)
assert(practiced.timing.fraction>starter.timing.fraction)
assert.equal(practiced.ceiling,starter.ceiling)

// Controlled histories, with all prices quoted on the very same two
// pieces. Clear only unsigned offers to sample one fresh day at a time.
const samples=[make(workshop(),0),make(workshop(),1)]
function survey(c) {
  const start=[level(c.shop),c.shop.xp,c.silver,c.shop.day,c.shop.shift.minute,c.shop.shift.rep,c.shop.identity.overall]
  const prices=samples.map(item=>cashBid(c,item).price)
  const renown=c.shop.identity.families.map(f=>f.renown)
  const counts=Array(6).fill(0), people=new Set<string>(), rewards=[]
  let mail=0
  for(let i=0;i<180;i++) {
    advanceMinutes(c,1440)
    assert(occupied(c)<=1)
    mail+=occupied(c)
    for(const b of c.customers.buyers.filter(b=>b.enquiry)) {
      const job=requestFor(c,b)
      assert(job && b.met)
      counts[job.need.type]++
      people.add(b.id)
      if (b.visit.itemId) rewards.push([b.id,b.visit.itemId,b.visit.gift ?? b.visit.lesson.type])
    }
    clearUnsigned(c)
  }
  assert(counts.every(n=>n>0) && people.size>30 && rewards.length>0)
  return {start,prices,renown,counts,people:[...people],rewards,mail}
}
const sword=survey(history(0)), axe=survey(history(1)), mixed=survey(history())
assert.deepEqual(sword,survey(portable(history(0))))
assert.deepEqual(sword.start,axe.start)
assert.deepEqual(sword.start,mixed.start)
assert.equal(sword.mail,axe.mail)
assert.equal(sword.mail,mixed.mail)
assert(sword.counts[0]>axe.counts[0] && axe.counts[1]>sword.counts[1])
assert(sword.prices[0]>axe.prices[0] && axe.prices[1]>sword.prices[1])
assert.notDeepEqual(sword.people.slice().sort(),axe.people.slice().sort())
assert.notDeepEqual(sword.rewards,axe.rewards)
for(const row of [sword,axe,mixed]) console.log(JSON.stringify({...row,people:row.people.length,rewards:row.rewards.length}))

const pivot=history(0)
const firstBid=markRate(pivot.shop,1)
sell(pivot,1,65)
assert(markRate(pivot.shop,1)>firstBid)
sell(pivot,1,65)
assert.equal(markRate(pivot.shop,1),4)
for(let i=0;i<13;i++) sell(pivot,1)
assert.equal(distinction(pivot.shop,'renown'),undefined)
assert.equal(practice(pivot.shop,0),4)

// Even a lifetime of sword work can give way to a new specialty.
const veteran=history(0)
for(let i=0;i<50;i++) sell(veteran,0)
for(let i=0;i<22;i++) sell(veteran,1)
assert.equal(distinction(veteran.shop,'made'),1)
assert.equal(distinction(veteran.shop,'renown'),1)
assert.equal(veteran.shop.identity.families[0].made,74)
assert.equal(veteran.shop.identity.families[0].renown,74*9)
assert.equal(markRate(veteran.shop,0),12)
assert.equal(portable(veteran).shop.identity.hand.length,32)

// The same local craft exchange can carry an extra scouted drawing
// for a proven knife maker. Reload and a second click cannot repeat it.
const cutler=history(5), smith=history(0)
let bought=false
for(let day=0;day<60;day++) {
  const sheet=localOffers(cutler).find(q=>q.key==='invitation')
  assert(!localOffers(smith).some(q=>q.key==='invitation'))
  if(sheet) {
    const before=cutler.shop.identity.overall
    assert.equal(sheet.drawing.type,5)
    assert.equal(sheet.drawing.part,5)
    assert(tradeLocal(cutler,sheet))
    assert(!tradeLocal(portable(cutler),sheet))
    assert.equal(cutler.shop.identity.overall,before)
    bought=true
    break
  }
  advanceMinutes(cutler,1440)
  advanceMinutes(smith,1440)
}
assert(bought)

// A real approach, plus two mutually exclusive, durable transactions.
const {c:trade,b:collector}=collectorVisit('lesson')
const {type,slot,part}=collector.visit.lesson
const offer=requestFor(trade,collector)
const payment=trade.shop.items[0]
assert.notEqual(payment.id,collector.visit.itemId)
assert(!knows(trade.shop,type,slot,part))
assert(barterRequest(trade,offer,payment.id))
assert(knows(trade.shop,type,slot,part))
assert(!trade.shop.items.some(i=>i.id===payment.id))
assert.equal(trade.silver,1000)
assert.equal(occupied(trade),0)
const saved=portable(trade)
assert(!barterRequest(saved,offer,payment.id))
assert(!acceptRequest(saved,offer))
assert(hasTrade(saved,collector.town))
assert.deepEqual(saved.shop.discovery,trade.shop.discovery)

const {c:gift,b:patron}=collectorVisit('gift')
const terms=requestFor(gift,patron)
const material=terms.visit.gift
assert(acceptRequest(gift,terms))
const again=portable(gift)
const customer=again.customers.buyers.find(b=>b.id===patron.id)
advanceMinutes(again,1440*21)
assert.deepEqual(requestFor(again,customer),terms)
assert(!again.shop.discovery.supplies[material])
again.shop.stamina=120
forge(again,terms.need.type,drawing(terms),stages.map(stage=>stage===terms.stage?90:82))
const fit=requestFits(again,terms)[0]
assert(deliverRequest(again,fit),fit.reason)
assert.equal(again.trust[customer.id],1)
assert.equal(again.shop.discovery.supplies[material],1)
assert.equal(again.shop.identity.reliability,1)
assert(again.shop.identity.prestige>gift.shop.identity.prestige)
const after=portable(again)
assert(!deliverRequest(after,fit))
assert.deepEqual(after.shop.identity,again.shop.identity)
assert.equal(after.shop.discovery.supplies[material],1)
assert.equal(after.silver,again.silver)
assert.equal(after.silver,1000+terms.price)
assert(hasTrade(after,customer.town))
// Earlier sales can prompt both an actual introduction and a fresh
// request from the same customer. Keep the original purchase intact.
const repeat=portable(again)
const original=repeat.customers.buyers.find(b=>b.id===customer.id)
const receipt=structuredClone(original.sale)
let another=false, spoke=false
for(let i=0;i<365 && (!another || !spoke);i++) {
  clearUnsigned(repeat)
  advanceMinutes(repeat,1440)
  if (original.enquiry) {
    const next=requestFor(repeat,original)
    assert.equal(next.evidence.itemId,receipt.id)
    assert.notDeepEqual(next.need,terms.need)
    another=true
  }
  if (repeat.customers.invitations?.some(i=>i.voices.some(v=>v.source===original.id && v.itemId===receipt.id)))
    spoke=true
}
assert(another && spoke)
assert.deepEqual(original.sale,receipt)
const purses=new Set()
for(let week=0;week<26;week++){
  advanceMinutes(after,7*1440)
  purses.add(circumstances(after,customer,terms.need.type).funds)
}
assert(purses.size>1)

const old=portable(again)
delete old.shop.identity
for(const b of old.customers.buyers) delete b.traits
const migrated=portable(old)
restoreProgress(migrated)
restoreCustomers(migrated)
assert.equal(migrated.customers.buyers.length,150)
assert.deepEqual(migrated.customers.buyers,portable(again).customers.buyers)
assert.equal(migrated.shop.identity.overall,100)
assert.equal(migrated.shop.identity.families.reduce((n,f)=>n+f.made,0),0)
const snapshot=portable(migrated)
restoreProgress(migrated)
restoreCustomers(migrated)
assert.deepEqual(portable(migrated),snapshot)
for (const corrupt of [
  c=>c.shop.identity.families.pop(), c=>c.shop.identity.prestige=-1,
  c=>c.customers.buyers[0].traits.risk=4, c=>c.shop.items.push(payment),
  c=>c.customers.buyers[0].visit=terms.visit,
]) {
  const invalid=portable(saved)
  corrupt(invalid)
  assert.throws(()=>portable(invalid))
}
console.log('Manufacturing, changing reputation, variety, visits, one-shot collector rewards and legacy migration passed')

// Eight worlds per history. Visit days are identical. A different
// distribution of requests must not crowd out the rest of the trade.
const spread=[]
for(const family of [0,1,2,3,4,5,undefined]) {
  let mail=0, customers=0, breadth=0
  const counts=Array(6).fill(0)
  for(let seed=21;seed<=28;seed++) {
    const c=history(family,seed), seen=new Set(), people=new Set()
    for(let i=0;i<90;i++) {
      advanceMinutes(c,1440)
      mail+=occupied(c)
      for(const b of c.customers.buyers.filter(b=>b.enquiry)) {
        counts[b.need.type]++
        seen.add(b.need.type)
        people.add(b.id)
      }
      clearUnsigned(c)
    }
    breadth+=seen.size
    customers+=people.size
  }
  spread.push({mail,customers,breadth,counts})
}
const general=spread[6]
for(const [type,row] of spread.slice(0,6).entries()) {
  assert.equal(row.mail,general.mail)
  assert(row.counts[type]>general.counts[type])
  assert(row.counts[type]<row.counts.reduce((a,b)=>a+b)*.55)
  assert(row.customers>=general.customers*.85)
  assert(row.breadth>=8*5)
}
console.log('56 paired histories · 90 days each',spread)
