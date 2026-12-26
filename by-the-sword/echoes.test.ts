import assert from 'node:assert/strict'
import { sellStock } from './apprenticeship'
import { commissionLimit, occupied } from './commission-slots'
import { admit, hasTrade } from './discovery'
import { axe, bridge, portable } from './echo-fixture'
import { answerEcho, examine, exhibitionCost, inquiryFee, repairCost, repairSettings, termsFor } from './echo-replies'
import { advanceEchoes, trialOfUse, year } from './echoes'
import { finding, newsCount, readStory, stories } from './echo-stories'
import { bequest, underRepair } from './echo-witness'
import { make, workshop } from './identity-fixture'
import { preset } from './forge-specs'
import { buyBack, repay, returnListings, returnOffer } from './returns'
import { collection } from './set-trade'
import { advanceMinutes } from './shift'
import { calendarMinute } from './transactions'
import { currentOwner } from './sword-history'
import { names } from './atlas/roads'
import { newCareer } from './new-career'
import { produce, sellGoods } from './toolGoods'

const perfect=(section:number)=>({angle:section===1?55:45,turns:[],lift:1600})
const event=c=>c.echoes.letters.at(-1)
const terms=c=>termsFor(c,event(c))!

// Early letters need no weapons or reputation, and reading moves no time.
const morning=bridge()
assert.equal(stories(morning)[0].scene,'bridge')
assert.equal(stories(morning)[0].subject,'30 Nails')
assert.equal(stories(morning)[0].owner,'Osric')
assert.deepEqual(newsCount(morning),{unread:1,replies:0})
const saved=structuredClone(morning), row=stories(morning)[0]
assert.deepEqual(morning,saved)
assert(readStory(morning,row))
assert.equal(readStory(morning,row),false)
assert.equal(newsCount(portable(morning)).unread,0)
assert.deepEqual({...morning,echoes:null},{...saved,echoes:null})
for (const i of [0,1]) {
  const c=newCareer('independent',49)
  assert(produce(c.shop,i,1))
  assert(sellGoods(c,i,1))
  advanceMinutes(c,1440)
  assert.equal(stories(portable(c))[0].scene,i?'ford':'bridge')
}
console.log('A humble first morning. Nails at the mill, or horseshoes on the drove road. Reading is free.')

// A handover is immutable. Late and split midnights consume each draw once.
const fault=axe(), split=axe(22,0)
for(let i=0;i<6;i++) {
  advanceMinutes(split,700)
  advanceMinutes(split,740)
  const before=JSON.stringify(split)
  advanceEchoes(split)
  assert.equal(JSON.stringify(split),before)
}
assert.deepEqual(split.echoes,fault.echoes)
assert.equal(event(fault).issue,'fault')
const owner=collection(fault)[0]
assert.equal(owner.id,1)
assert.equal(stories(fault)[0].item,owner)
assert.equal(event(fault).patron,'matthias')
assert.equal(currentOwner(fault,owner),'Matthias')
assert(underRepair(fault,owner))
assert.equal(event(fault).held,false)
assert.equal(terms(fault).price,8)
const silver=fault.silver, stock=fault.shop!.stock[1], minutes=calendarMinute(fault.shop!)
const q=terms(fault), original=structuredClone(owner)
assert(examine(fault,q))
assert(!examine(fault,q))
assert(!examine(fault,terms(fault)))
assert.match(finding(event(fault)),/shaping of the blank/)
assert(!answerEcho(fault,q,'pay'))
assert(!answerEcho(fault,terms(fault),'restore',perfect(q.section)))
assert(!answerEcho(fault,terms(fault),'repair'))
assert.equal(fault.silver,silver-inquiryFee)
const repaired=portable(fault)
assert(answerEcho(repaired,terms(repaired),'repair',perfect(q.section)))
assert(!answerEcho(repaired,terms(fault),'repair',perfect(q.section)))
assert.equal(repaired.silver,silver-inquiryFee-repairCost)
assert.equal(repaired.shop!.stock[1],stock-1)
assert.equal(repaired.shop!.stamina,fault.shop!.stamina-repairSettings.stamina)
assert.equal(calendarMinute(repaired.shop!),minutes+repairSettings.minutes)
assert.equal(event(repaired).reply.score,100)
assert(event(repaired).reply.restored)
assert.equal(repaired.trust!.matthias,fault.trust!.matthias+2)
assert(!underRepair(repaired,owner))
assert.deepEqual(collection(portable(repaired))[0],original)
assert(!repaired.shop!.items.length)
assert(!returnOffer(repaired,owner))

const badly=portable(fault)
assert(answerEcho(badly,terms(badly),'repair',{angle:0,turns:[],lift:20}))
assert.equal(event(badly).reply.restored,false)
assert.equal(badly.silver,repaired.silver)
assert.equal(event(badly).reply.fame,0)
const away=portable(fault)
away.travel={destinations:['Wulfhamstead']}
assert(!terms(away))
assert(!answerEcho(away,terms(fault),'pay'))
for (const mutate of [
  c=>c.shop.stamina=0,c=>c.shop.stock[1]=0,c=>c.shop.pending.push({}),c=>c.silver=1,
]) {
  const short=portable(fault)
  mutate(short)
  assert(!terms(short).canRepair)
  assert(!answerEcho(short,terms(short),'repair',perfect(q.section)))
}
const expired=portable(fault)
advanceMinutes(expired,1440*14)
assert(!terms(expired))
assert.equal(event(portable(expired)).reply.choice,'lapsed')
assert.equal(expired.silver,fault.silver)
const compensation=portable(fault)
assert(answerEcho(compensation,terms(compensation),'pay'))
assert(!answerEcho(compensation,terms(fault),'pay'))
assert.equal(compensation.silver,fault.silver-8)
assert.equal(event(portable(compensation)).reply.trust,1)
for(const [c,cost] of [[portable(fault),-1],[axe(56),0]] as const) {
  assert.equal(event(c).issue,cost?'fault':'accident')
  const old=c.trust!.matthias
  assert(answerEcho(c,terms(c),'refuse'))
  assert.equal(c.trust!.matthias,old+cost)
  assert.equal(event(portable(c)).reply.trust,cost)
}
console.log('Matthias · #1. Examining, paying, declining real or accidental damage, successful and missed wheel passes, expiration and stale replies passed.')

// The same day-five exhibition may take a personal introduction, teach a
// drawing, stand unopened, or go abroad for the first time under this mark.
const show=axe(49,6)
assert.equal(event(show).scene,'show')
assert.equal(terms(show).host?.invite,'Hrafnaburh')
const privateView=portable(show)
assert(answerEcho(privateView,terms(privateView),'lend'))
assert(event(privateView).word)
assert.equal(privateView.silver,show.silver)
assert.equal(event(portable(privateView)).reply.trust,2)
const studied=portable(show)
for (const t of names) admit(studied,t,'A seal of the guild')
const sheets=studied.shop!.discovery!.drawings.length
assert(terms(studied).host?.lesson)
assert(answerEcho(studied,terms(studied),'exhibit'))
assert.equal(portable(studied).shop!.discovery!.drawings.length,sheets+1)
const ticket=terms(show), purse=show.silver
assert(!hasTrade(show,'Hrafnaburh'))
assert(answerEcho(show,ticket,'exhibit'))
assert(!answerEcho(show,ticket,'exhibit'))
assert(hasTrade(portable(show),'Hrafnaburh'))
assert.equal(show.silver,purse-exhibitionCost)

const heir=axe(49,58)
const relic=collection(heir)[0], heirEvent=event(heir)
assert.equal(heirEvent.issue,'wear')
assert.equal(bequest(heir,relic),heirEvent)
assert.equal(currentOwner(heir,relic),'The heir of Matthias')
assert(!returnOffer(heir,relic))
assert(answerEcho(heir,terms(heir),'restore',perfect(terms(heir).section)))
assert.equal(event(heir).reply.restored,true)
const recovered=portable(heir)
const bid=returnOffer(recovered,relic)!
assert.equal(bid.from,heirEvent.heir)
assert.equal(bid.reason,'story')
assert.equal(returnListings(recovered,collection(recovered)).get(1),bid.price)
assert(buyBack(recovered,bid,'credit'))
assert(!buyBack(recovered,bid,'cash'))
const home=portable(recovered)
assert.equal(home.shop!.items.length,1)
const returned=home.shop!.items[0]
assert.deepEqual([returned.m,returned.id,returned.parts,returned.results],[relic.m,relic.id,relic.parts,relic.results])
assert.deepEqual(returned.history.map(h=>h.owner),['Matthias','The heir of Matthias','You'])
assert.equal(currentOwner(home,relic),'You')
assert(repay(home,home.buybacks![0]))
advanceMinutes(home,year*3*1440)
assert.equal(portable(home).echoes!.letters.length,2)
advanceMinutes(heir,(162-59)*1440)
assert.equal(event(heir).scene,'song')
assert.equal(event(heir).name,'Low Water')
assert.equal(stories(heir)[0].owner,'The heir of Matthias')
assert.equal(heir.echoes!.letters.length,3)
assert(!buyBack(heir,bid,'cash'))
assert(answerEcho(heir,terms(heir),'keep'))
assert(returnOffer(heir,relic)!.price>bid.price)
assert(buyBack(heir,returnOffer(heir,relic)!,'cash'))
assert.equal(portable(heir).shop!.items[0].id,1)
console.log('The exhibition, early purchase on credit or two years on the road, inheritance, Low Water and repurchase kept one real #1.')

// Family, material, shape and each stage influence the use of an item.
// A bad expedition need not be an indictment of the smith.
const c=workshop()
const p=make(c,0,75)
const risk=(changes={})=>trialOfUse({...p,...changes},'muster').risk
assert(risk({treatment:'damask'})<risk())
for (const k of ['hammer','grind','quench'])
  assert(risk({results:{...p.results,[k]:{score:35}}})>risk())
const fast={...p,plan:preset(0,0),finished:{...preset(0,0),temper:75}}
const long={...p,plan:preset(0,1),finished:{...preset(0,1),temper:75}}
assert(risk(long)<risk(fast))
assert(trialOfUse(long,'road').risk>trialOfUse(fast,'road').risk)
assert(trialOfUse({...owner,parts:[3,1,1]},'ship').risk<trialOfUse(owner,'ship').risk)
const outcomes=new Set()
for(let seed=0;seed<64;seed++) {
  const c=workshop(seed)
  make(c,1,55)
  assert(sellStock(c,0))
  assert.equal(collection(c).length,1)
  assert.equal(c.customers.marketSales,undefined)
  advanceMinutes(c,1440*7)
  const first=event(c)
  outcomes.add([first.held,first.luck].join('/'))
  assert.equal(occupied(c)<=commissionLimit,true)
  assert.equal(first.fame,0)
  assert.equal(stories(portable(c)).length,1)
}
assert.equal(outcomes.size,4)

// Reject forged provenance, malformed clocks and conflicting live copies.
for (const mutate of [
  c=>event(c).ref='deal-999',c=>event(c).id=0,c=>event(c).scene='unknown',
  c=>event(c).day=c.shop.day+1,c=>event(c).issue='invitation',c=>event(c).reply={},
  c=>c.echoes.letters.push({...event(c)}),c=>c.echoes.pending.push({due:100,cycle:2,id:1,ref:'deal-1'}),
  c=>c.echoes.readNews=['p1'],
]) {
  const bad=portable(fault)
  mutate(bad)
  assert.throws(()=>portable(bad))
}
console.log('All four combinations of owner and weapon outcomes across 64 seeds, with signed cash sales and invalid imports checked.')
