import assert from 'node:assert/strict'
import { closeLetter } from './apprenticeship'
import { forge } from './campaign-fixture'
import { deliver as deliverLetter } from './career'
import { clearUnsigned, takeLetter } from './commission-fixture'
import { occupied } from './commission-slots'
import { acceptRequest, declineRequest, deliverRequest, requestFits, requestFor } from './customer-trade'
import { nextNeed } from './customers'
import { axe, portable } from './echo-fixture'
import { hearsay, householdTurn, notePayment, type Patronage } from './household'
import { houses } from './houses'
import { workshop } from './identity-fixture'
import { ask, buyer, matthias, returnOfEdwin, stable } from './household-fixture'
import { newCareer } from './new-career'
import { smithingXP } from './progression'
import { treatments, workshopLots } from './rare-stock'
import { circumstances, prospect } from './relationships'
import { fill } from './replay-fixture'
import { profiles } from './roster'
import { acceptOrder, advanceMinutes, deliver } from './shift'
import { produce } from './toolGoods'
import { trades } from './traditions'

const clone=c=>JSON.parse(JSON.stringify(c))
const turn=(s,b)=>householdTurn(s,b,b.traits)
const merchant=c=>buyer(c,'matthias')
const farrier=c=>buyer(c,'edwin')

// No new roll, lookup of a stranger or first-week intervention. A customer
// who has not met this smith still receives the ordinary first approach.
const unseen=newCareer('independent',1)
unseen.shop.day=64
const untouched=JSON.stringify(unseen)
for (const b of unseen.customers.buyers) {
  const type=nextNeed(b).type
  assert(!turn(unseen,b) && !hearsay(unseen,b))
  const {funds}=circumstances(unseen,b,type)
  const first=prospect(unseen,b,type,'Introduction',false)!
  assert.equal(first.visit.funds,funds)
  assert(!first.visit.gift && !first.visit.lesson)
}
assert.equal(JSON.stringify(unseen),untouched)
const apprentice=newCareer('guided',1)
const known=farrier(apprentice)
known.met={day:1,reason:'Met at work'}
apprentice.shop.day=31
assert(!turn(apprentice,known) && !hearsay(apprentice,known))
closeLetter(apprentice.shop,2)
assert.deepEqual(turn(apprentice,known),turn(portable(apprentice),known))

// A paid handover can predate the first personal visit. Both directions
// of storage order matter, but an uncollected invoice supplies no date.
const receipts=new Map<string,Patronage|undefined>()
notePayment(receipts,'iven',12,30)
notePayment(receipts,'iven',7,15)
notePayment(receipts,'iven',18,24)
notePayment(receipts,'iven',23,undefined)
notePayment(receipts,'edwin',21,undefined)
notePayment(receipts,'iven',-1,10)
notePayment(receipts,'iven',20,'unrecorded' as any)
assert.deepEqual(receipts.get('iven'),{first:7,last:18})
assert(receipts.has('edwin') && !receipts.get('edwin'))
// Historical loose receipts can include a numerical order identifier.
// They remain readable without a string prefix or a reliable date.
const old=workshop(1)
old.archive.push({patronId:'edwin',day:'winter',paid:6,orderId:1} as any)
const historical=portable(old)
for (let day=1;day<=30;day++) {
  clearUnsigned(historical)
  advanceMinutes(historical,1440)
}
assert.equal(historical.shop.day,31)
const village=newCareer('independent',12), nails=village.shop.shift!.orders[0]
assert(acceptOrder(village.shop,nails) && produce(village.shop,0,nails.batches) && deliver(village,nails))
advanceMinutes(village,21*1440)
village.shop.xp=smithingXP(12)
village.signature={m:16,initials:'A'}
clearUnsigned(village)
assert(!buyer(village,'osric').met)
advanceMinutes(village,1440)
const joiner=buyer(portable(village),'osric')
assert.equal(joiner.met.day,23)
assert.match(joiner.visit.line,/east roof/)
assert.equal(joiner.visit.funds,27)
const forgeState=workshop(1)
assert(takeLetter(forgeState,2))
const sword=forge(forgeState,0,[1,6,6,6],[90,91,92],forgeState.active)
const sent=deliverLetter(forgeState,false,sword)
for (let n=1;n<28;n++) {
  assert(!buyer(sent,'iven').met)
  clearUnsigned(sent)
  advanceMinutes(sent,1440)
}
const patrol=buyer(portable(sent),'iven')
assert.equal(sent.echoes!.letters[0].scene,'muster')
assert.match(patrol.visit.line,/#1 held/)
assert.equal(patrol.visit.premium,4)
assert.equal(patrol.visit.funds,123)
console.log('First personal visits remembered Osric’s village nail order and Iven’s numbered sword at the muster')

// An actual fault from one axe, three choices and the same merchant.
const outstanding=axe()
advanceMinutes(outstanding,1440)
assert(!turn(outstanding,merchant(outstanding)))
const fixed=matthias('repair'), paid=matthias('pay'), disputed=matthias('refuse')
const offers=[fixed,paid,disputed].map(c=>ask(c,merchant(c)))
assert.deepEqual(offers.map(o=>o.visit.funds),[92,88,71])
assert(offers[0].weight>offers[1].weight && offers[1].weight>offers[2].weight)
assert.match(offers[0].visit.line,/#1 right/)
assert.match(offers[1].visit.reason,/debt honoured/)
assert.match(offers[2].visit.reason,/unsettled fault/)
assert.deepEqual(offers.map(o=>o.visit.premium),[3,2,0])
const payments=[fixed,paid,disputed].map((initial,i)=>{
  const customer=clone(initial), b=merchant(customer)
  b.visit=offers[i].visit
  b.enquiry=customer.shop.day
  const job=requestFor(customer,b)!
  const cash=customer.silver
  fill(customer,job)
  assert.equal(customer.silver,cash+job.price)
  assert.equal(b.repeats.at(-1).agreement.terms.visit.premium,offers[i].visit.premium)
  const restored=portable(customer)
  assert(!turn(restored,merchant(restored))?.favour)
  return job.price
})
assert.deepEqual(payments,[44,43,41])
for (const [index,c] of [fixed,paid,disputed].entries()) {
  const b=merchant(c)
  assert.equal(b.sale.id,1)
  const before=JSON.stringify(c)
  assert.deepEqual(ask(c,b),offers[index])
  assert.equal(JSON.stringify(c),before)
  advanceMinutes(c,14*1440)
  clearUnsigned(c)
  const again=portable(c)
  assert.equal(ask(again,merchant(again)).visit.line,offers[index].visit.line)
}
const accident=clone(disputed)
accident.echoes.letters[0].issue='accident'
assert.notEqual(turn(accident,merchant(accident))?.title,'An unsettled fault')
const singer=clone(outstanding)
const song=singer.echoes.letters[0]
Object.assign(song,{scene:'song',name:'Grey Morning',held:true,issue:'invitation'})
assert(!turn(singer,merchant(singer)))
song.read=true
assert.match(turn(singer,merchant(singer))!.line,/Grey Morning.*#1/)
song.owner='The heir of '+song.owner
assert(!turn(singer,merchant(singer)))
console.log('One axe · repair, compensation or refusal · purses of 92, 88 and 71 silver · the next signed dagger pays '+payments.join(', '))

// The real arrival draw after two paid orders. Its family keepsake appears
// only in this agreement. Declining, accepting and reading never award it.
const gift=returnOfEdwin('gift')
const terms=requestFor(gift,farrier(gift))!
assert.equal(terms.visit!.gift,'wire')
assert.equal(terms.visit!.itemId,2)
assert.equal(occupied(gift),1)
const refusal=portable(gift)
assert(declineRequest(refusal,terms))
assert.equal(occupied(refusal),0)
assert(!refusal.shop!.discovery!.supplies.wire && !acceptRequest(refusal,terms))
assert(acceptRequest(gift,terms))
assert.equal(occupied(gift),1)
assert.equal(gift.shop!.discovery!.supplies.wire,undefined)
const promised=portable(gift)
advanceMinutes(promised,84*1440)
const restored=portable(promised)
assert.deepEqual(requestFor(restored,farrier(restored)),terms)
const fit=requestFits(restored,terms)[0]
assert(!fit.reason)
const before=restored.silver
assert(deliverRequest(restored,fit))
assert.equal(restored.silver,before+terms.price)
assert.equal(restored.shop!.discovery!.supplies.wire,1)
const done=portable(restored)
assert(!deliverRequest(done,fit))
assert.equal(done.shop!.discovery!.supplies.wire,1)
assert.equal(farrier(done).repeats.at(-1).agreement.terms.visit.gift,'wire')
console.log('Edwin · day '+gift.shop!.day+' · a year-old agreement still pays '+terms.price+' and one lot of copper wire exactly once')

// Compare an uninterrupted calendar with individual half days and a portable
// restore. The household event and the captured visit remain deterministic.
const year=stable(2), split=portable(year)
advanceMinutes(year,56*1440)
for (let i=0;i<112;i++) advanceMinutes(split,720)
assert.deepEqual(clone(year.customers),split.customers)
const gossip=returnOfEdwin('rumour')
const speaker=farrier(gossip)
assert(speaker.visit.line===hearsay(gossip,speaker))
const unchanged=JSON.stringify(gossip)
for (let i=0;i<10;i++) assert.equal(hearsay(gossip,speaker),speaker.visit.line)
assert.equal(JSON.stringify(gossip),unchanged)
const carried=portable(gossip)
advanceMinutes(carried,16*1440)
assert.deepEqual(requestFor(carried,farrier(carried))?.visit,speaker.visit)
assert.deepEqual(carried.shop!.discovery,gossip.shop!.discovery)
console.log('Day '+gossip.shop!.day+' · '+speaker.visit.line+' No appointment, material or trading right was created.')

// Exercise every livelihood. A period spans two seasons while a rumour
// only travels in a single week. Each names an existing craft or fitting.
const profile=newCareer('independent',2)
const subjects=[...Object.values(treatments),...Object.values(workshopLots)].map(g=>g.name.toLowerCase())
subjects.push(...Object.values(trades).map(t=>t.craft.toLowerCase()))
const roles=new Set<string>(), turns=new Set<string>(), lines=new Set<string>()
let tales=0, count=0, branch=false, lessons=0
for (const b of profile.customers.buyers) {
  b.met={day:1,reason:'Established trade'}
  for (let k=0;k<6;k++) {
    profile.shop.day=22+42*k
    const path=turn(profile,b)
    profile.shop.day+=40
    assert.deepEqual(turn(profile,b),path)
    if (path) {
      roles.add(profiles.get(b.id)!.category)
      turns.add(path.title)
    }
    const local={...profile,house:{branches:[{town:b.town,acquired:true,forge:2}]}}
    if (turn(local,b)?.title==='A local customer') {
      branch=true
      assert.match(turn(local,b)!.line,/your forge/)
      const outlet={...profile,house:{branches:[{town:b.town,acquired:false}]}}
      assert.match(turn(outlet,b)!.line,/your shop/)
      const closed={...profile,house:{branches:[{town:b.town,acquired:true,forge:2,shut:true}]}}
      assert.deepEqual(turn(closed,b),path)
      assert.equal(hearsay(closed,b),hearsay(profile,b))
    }
    for (let season=0;season<2;season++) {
      let active=0
      for (let i=0;i<3;i++) {
        profile.shop.day=22+42*k+21*season+7*i
        const tale=hearsay(profile,b)
        count++
        if (!tale) continue
        const partners={...profile,house:{dealings:{[b.town]:{won:2}}}}
        assert.equal(hearsay(partners,b),tale)
        Object.assign(partners.house.dealings[b.town],{taught:1,help:1})
        const memory=hearsay(partners,b)!
        if (memory!==tale) {
          assert(memory.includes(houses[b.town].smith) && memory.includes(houses[b.town].name))
          lessons++
        }
        assert(subjects.some(s=>tale.toLowerCase().includes(s)))
        profile.shop.day+=6
        assert.equal(hearsay(profile,b),tale)
        active++
        tales++
        lines.add(tale)
      }
      assert(active<=1)
    }
  }
}
assert(branch && lessons>0)
assert.equal(roles.size,8)
assert(turns.size>=24 && lines.size>=30 && tales<count*.2)
assert.equal(occupied(profile),1)
assert.equal(profile.customers.buyers.filter(b=>b.enquiry || b.visit).length,0)
console.log(roles.size+' livelihoods · '+turns.size+' circumstances · '+lines.size+' craft stories · '+tales+' possible weeks out of '+count)
