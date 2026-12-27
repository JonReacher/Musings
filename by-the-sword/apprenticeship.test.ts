import { clearUnsigned, visit, possibleLetters, takeRequest, takePair } from './commission-fixture'
import assert from 'node:assert/strict'
import { invite, daggerWait, decline, nextLesson, passSection, sellStock, stableWork, toolTask, trainingStep } from './apprenticeship'
import { acceptCommission, commission, deliver, offers, recordCommissionWork, releaseBrief } from './career'
import { customerQuotes, sellToCustomer, requestFor } from './customer-trade'
import { introduce, propose } from './referrals'
import { parseSave, serializeSave } from './save-file'
import { nextMorning, reload } from './campaign-fixture'
import { newCareer } from './new-career'
import { restoreProgress } from './milestones'
import { canOfferPair, pairAvailable } from './set-trade'
import { smithingXP } from './progression'
import { fresh, level, migrate, refine, smelt } from './smithy'
import { acceptOrder, deliver as deliverTools, offers as toolOffers, advanceMinutes, advanceWork, assign, assignments, delegate, forage, init, rest, restBlock, buySupply } from './shift'
import { produce, sellGoods } from './toolGoods'
import { apprenticeTask, supplyTrip } from './apprentice-ui'
import { buyMarket } from './market'
import { localStock, nellOrder } from './supplies'
import { calendarMinute } from './transactions'
import { beginWork, resolveStage, timed, lessonTiming } from './workpiece'
import { hammer, inspect, pattern } from './hammer'
import { progress, quench, quenchWindow, score } from './heat'
import { grind, inspectPass } from './grind'

const mark = {m:16,initials:''}
const plain = [1,1,1,1]

// Reaching dagger skill makes an independent smith eligible. Only an
// invitation in the post adds Aldith's commission to the board.
{
  const smith = newCareer('independent',22)
  assert(!canOfferPair(smith))
  smith.shop.xp = smithingXP(10)
  assert(canOfferPair(smith) && !pairAvailable(smith))
  assert(pairAvailable({...smith,mail:{...smith.mail,pair:smith.shop.day}}))
}

function start(legacy = false) {
  const state = newCareer('guided',22)
  const s = state.shop
  if (legacy) Object.assign(s,fresh())
  init(s)
  assert.equal(commission(state),undefined)
  assert(!acceptCommission(state))
  assert(!takePair(state,false))
  s.stock[2] += 6
  s.apprentice.morning = 'nails'
  assert(!produce(s,0,1))
  s.apprentice.morning = 'forge'
  assert(!rest(state))
  assert(!produce(s,1,1))
  assert(!produce(s,0,2))
  tools(state,0)
  assert.equal(s.apprentice.morning,'pay')
  assert(!produce(s,0,1))
  assert(!sellGoods(state,0,2))
  assert.equal(s.apprentice.morning,'pay')
  assert(sellGoods(state,0,1))
  assert.equal(s.apprentice.morning,undefined)
  assert.equal(s.apprentice.training,'tools')
  assert.equal(state.customers.toolDays?.[0],s.day)
  assert(!sellGoods(state,0,1))
  assert.equal(state.shop.shift.rep,0)
  assert.equal(state.count,0)
  return reload(state)
}
function tools(state,i,n=1) {
  assert(produce(state.shop,i,n))
  advanceWork(state,n*(i?60:45))
}
function until(state,day) {
  while (state.shop.day < day) {
    nextMorning(state)
    invite(state)
    Object.assign(state,reload(state))
  }
}
function reserve(state,type) {
  const s = state.shop
  assert(beginWork(s,type,plain,state.signature,1,()=>recordCommissionWork(state),state.active,undefined,undefined,state.travel))
  return s.serial
}
function strike(state,id,point=false) {
  const zones = point?[0,1,1,2,2,2]:[0,0,1,1,2,2]
  assert(resolveStage(state,id,'hammer',hammer,{strikes:zones.map(zone=>({zone,elapsed:600}))},()=>{}))
}
function finish(state,id,lost=false) {
  const save = ()=>{recordCommissionWork(state); invite(state)}
  assert(resolveStage(state,id,'quench',quench,lost?0:60,save))
  if (lost) return
  const passes = [1,-1,1].map(d=>({lift:1600,angle:50-5*d,turns:[{at:800,delta:-5*d}]}))
  assert(resolveStage(state,id,'grind',grind,{passes},save))
  return state.shop.items[0]
}
function forge(state,type) {
  const id = reserve(state,type)
  strike(state,id)
  return finish(state,id)
}
function handOver(state,item) {
  Object.assign(state,deliver(state,false,item))
  invite(state)
  Object.assign(state,reload(state))
}

// A fresh sale starts the guided shifts. Existing careers further along
// can still work freely and retain their original lesson progress.
const opening = start()
const shop = opening.shop

// The old map merchant recorded the sale and saved before advancing Osric.
// Restoring that save must produce the same career as a normal sale.
{
  const stale = reload(opening)
  stale.shop.apprentice.morning = 'pay'
  delete stale.shop.apprentice.training
  const noSale = reload(stale)
  delete noSale.customers.toolDays
  restoreProgress(noSale)
  assert.equal(noSale.shop.apprentice.morning,'pay')
  const repaired = parseSave(serializeSave({name:'Market',date:1,data:stale})).data
  const paid = reload(opening)
  restoreProgress(paid)
  restoreProgress(repaired)
  restoreProgress(repaired)
  assert.deepEqual(reload(repaired),paid)
  assert(produce(repaired.shop,0,1))
}
assert.equal(toolTask(shop),'2 batches of nails and 4 horseshoes')
assert(!trainingStep(shop,'rest'))
assert(!trainingStep(shop,'ref0'))
assert.equal(shop.stamina,45)
const reserved = reload(opening)
assert(!refine(shop,0)) // Leave the wood and stamina for the assigned batch.
assert(!produce(shop,0,3))
assert(!produce(shop,1,2))
assert(!rest(opening))
assert.deepEqual(opening,reserved)
const surplus = reload(shop)
surplus.stock[2]++
assert(!produce(surplus,0,3))
surplus.stamina+=8
assert(produce(surplus,0,3))
assert(produce(surplus,1,1))
assert.deepEqual([surplus.stock[2],surplus.stamina],[1,18])
tools(opening,1)
assert(!produce(shop,1,1))
assert.equal(toolTask(shop),'2 batches of nails')
assert(sellGoods(opening,1,1))
tools(opening,0,2)
assert.deepEqual([shop.stamina,shop.apprentice.training],[18,'fuel'])
assert(!passSection(shop,'hammer',0))
assert(!rest(opening))
const oldFuel = reload(opening)
oldFuel.shop.apprentice.training='sleepFuel'
oldFuel.shop.stamina=0
migrate(oldFuel.shop)
assert.equal(oldFuel.shop.apprentice.training,'fuel')
oldFuel.shop.apprentice.training='charcoal'
assert.equal(apprenticeTask(oldFuel)[0],4)
assert(rest(oldFuel))
assert.equal(apprenticeTask(oldFuel)[0],0)
assert(refine(oldFuel.shop,0) && trainingStep(oldFuel.shop,'ref0'))
assert.equal(oldFuel.shop.apprentice.training,'begin')
shop.apprentice.training='charcoal'
assert(!trainingStep(shop,'ref1'))
assert(refine(shop,0))
advanceWork(opening,30)
assert(trainingStep(shop,'ref0'))
assert.equal(shop.apprentice.training,'begin')
shop.apprentice.training='hammer'
assert(!passSection(shop,'hammer',2))
assert(passSection(shop,'hammer',0))
shop.apprentice = reload(shop.apprentice)
assert(!passSection(shop,'hammer',0))
assert(passSection(shop,'hammer',1))
assert(!shop.apprentice.hammer)
assert(passSection(shop,'hammer',2))
assert(shop.apprentice.hammer)
assert.equal(shop.apprentice.training,'quench')
assert(!rest(opening))
for (const energy of [0,110]) {
  const oldHeat=reload(opening)
  oldHeat.shop.apprentice.training='sleepHeat'
  oldHeat.shop.stamina=energy
  migrate(oldHeat.shop)
  assert.equal(oldHeat.shop.apprentice.training,'quench')
  assert.equal(rest(oldHeat),energy===0)
  assert(oldHeat.shop.apprentice.hammer && passSection(oldHeat.shop,'quench',0))
}
assert(passSection(shop,'quench',0))
assert(!passSection(shop,'quench',0))
assert(passSection(shop,'grind',0))
shop.apprentice=reload(shop.apprentice)
assert(!passSection(shop,'grind',0))
const beforeLessons = shop.xp
for (const i of [1,2]) assert(passSection(shop,'grind',i))
assert.equal(shop.xp,beforeLessons+22)
assert(!passSection(shop,'grind',2))
assert.equal(migrate(reload(shop)).xp,beforeLessons+22)
assert.equal(shop.apprentice.training,'nails')
assert(!shop.apprentice.sectionsDone)
assert.match(apprenticeTask(opening)[1],/ten nails/)
assert.deepEqual([shop.day,shop.shift.minute,shop.stamina,shop.stock[2]],[1,645,8,1])
assert(!rest(opening))
assert(!produce(shop,1,1) && !produce(shop,0,2))
const optional=reload(shop)
optional.helper=true
optional.items=fresh().items
optional.stamina=18
assert(!refine(optional,1)) // Enough stamina, but the ore is reserved.
assert(!delegate(optional,0,1) && !assign(optional,assignments(optional)[0]))
optional.stock[2]++
optional.stamina=16
assert(!refine(optional,1) && !smelt(optional,0)) // Now short of stamina.
optional.stamina=18
assert(refine(optional,1))
assert(produce(optional,0,1))
tools(opening,0)
assert(!shop.apprentice.training)
assert.deepEqual([shop.day,shop.shift.minute,shop.stamina,shop.stock[1],shop.stock[2]],[1,690,0,3,0])
const paidNight=reload(opening)
paidNight.shop.helper=true
paidNight.silver=12
assert(rest(paidNight))
assert.deepEqual([paidNight.shop.day,paidNight.shop.shift.minute,paidNight.shop.stamina,paidNight.silver],[2,420,120,8])
const awake=reload(paidNight)
assert.match(restBlock(awake.shop),/just woke/)
init(awake.shop)
advanceMinutes(awake,0)
assert(!rest(awake))
assert.deepEqual(awake,paidNight)
advanceMinutes(awake,204)
assert(rest(awake))
assert.equal(awake.silver,4)
assert(buySupply(awake,'ore'))
assert(!restBlock(awake.shop))
console.log('One shift through the last ore, optional costs, older sleep steps and exactly one payroll per rest passed')
assert.equal(nextLesson(shop),undefined)
assert(daggerWait(shop))
assert.deepEqual(shop.apprentice.toolDays,[1])
console.log('Flexible tool order, sale, saved sections and one award per lesson passed')

function trainLocally(state) {
  const s = state.shop
  assert.equal(level(s),5)
  assert(!beginWork(s,3,plain,mark,1,assert.fail,undefined,undefined,undefined,state.travel))
  visit(s,0)
  assert.equal(apprenticeTask(state)[0],8)
  for (const i of [0,0,0,0,1]) {
    const order = visit(s,i)
    assert(order && acceptOrder(s,order))
    const batches = order.batches - s.shift.goods[i]/(i ? 4 : 10)
    if (batches) {
      assert(buySupply(state,'ore',batches*(i ? 2 : 1)))
      tools(state,i,batches)
    }
    assert(deliverTools(state,order))
    assert(!deliverTools(state,order))
    if (s.shift.deliveries.length===3) {
      const early=reload(state)
      early.signature=mark
      assert(level(early.shop)>=7 && level(early.shop)<10)
      assert.equal(apprenticeTask(early)[2],'knife')
      const knife=forge(early,5)
      assert.equal(early.shop.apprentice.first.id,knife.id)
      assert.match(sellStock(early,0),/renown/)
      assert.equal(early.shop.apprentice.sale.type,5)
    }
  }
  assert.equal(level(s),10)
  assert.equal(s.xp,209)
  assert.deepEqual(s.shift.goods,[0,0])
  assert(state.silver>0)
  assert(rest(state))
}

// With no new work posted, the master quotes against the actual rack. The
// first two Rough lots fund the ore even with only one silver left from Nell.
function quietMorning(afterRefine) {
  const c=reload(afterRefine), s=c.shop
  clearUnsigned(c)
  c.silver=1
  s.lots[9].fill(0)
  const original=reload(c)
  assert.equal(apprenticeTask(c)[2],'sellBatch')
  assert.match(apprenticeTask(c)[1],/Sell 20 nails.*3 silver.*buy 4 ore.*40 nails.*Smithing 7/)
  assert.deepEqual(c,original)
  const shoes=reload(c)
  shoes.shop.shift.goods=[0,4]
  assert.equal(apprenticeTask(shoes)[2],'sellShoes')
  shoes.shop.apprentice.edwin='accepted'
  assert.match(apprenticeTask(shoes)[1],/Deliver Edwin/)
  const depleted=reload(c)
  depleted.shop.market={week:0,metal:0,fuel:6}
  assert.match(supplyTrip(depleted,apprenticeTask(depleted)),/out of metal/)
  assert(sellGoods(c,0,2))
  assert.equal(c.silver,4)
  assert.match(apprenticeTask(c)[1],/Buy 4 iron ore.*4 silver/)
  const part=reload(c)
  assert(buySupply(part,'ore'))
  assert.match(apprenticeTask(part)[1],/10 nails now and 30 more later/)
  assert(buySupply(c,'ore',4))
  c.signature=mark
  for(let i=4;i;i--) {
    assert.match(apprenticeTask(c)[1],new RegExp('Make '+i*10+' nails to reach Smithing 7'))
    tools(c,0)
  }
  assert.equal(apprenticeTask(c)[2],'knife')
  assert.equal(forge(c,5).type,5)
  assert.deepEqual([s.day,s.shift.minute,s.stamina,s.xp],[3,468,28,165])
}

// The first supply run teaches one basket even with all twenty local lots.
const trip=reload(opening)
assert(rest(trip))
const plan=apprenticeTask(trip)!
assert.equal(localStock(trip.shop).metal,20)
assert.match(supplyTrip(trip,plan) ?? '',/1 iron ore.*Nell.*Wulfhamstead/)
const broke=reload(trip)
// Isolate a last-coin purchase. Fine nails and a good shoe sale can
// otherwise leave more silver than the entire weekly fuel allowance.
broke.silver=1
assert(buySupply(broke,'charcoal'))
assert.match(apprenticeTask(broke)[1],/1 more silver.*Inventory.*sell 10 nails/)
assert(sellGoods(broke,0,1))
assert.equal(apprenticeTask(reload(broke))[2],'nell')
const stocked=reload(trip)
assert(buySupply(stocked,'ore'))
assert.equal(apprenticeTask(reload(stocked))[2],'ref1')
stocked.shop.stock[1]=2
assert.deepEqual(nellOrder(stocked),{ore:0,charcoal:1,list:'1 charcoal',price:1})
stocked.travel={destinations:['Wulfhamstead']}
assert(buyMarket(stocked,{charcoal:1},calendarMinute(stocked.shop)))
assert(stocked.woolfordTrade)
assert.equal(stocked.shop.apprentice.nellVisit,1)
assert.equal(stocked.shop.stock[2],1)
assert(!nellOrder(reload(stocked)))
const mixed=reload(trip)
mixed.shop.stock[1]=2
assert.match(apprenticeTask(mixed)[1],/1 iron ore and 1 charcoal/)
mixed.travel={destinations:['Wulfhamstead']}
assert(buyMarket(mixed,{ore:1,charcoal:1},calendarMinute(mixed.shop)))
assert.equal(mixed.shop.apprentice.nellVisit,1)
assert.equal(mixed.accounts.supplies,-2)
assert.equal(mixed.supplierVisit,1)
assert(!mixed.supplier)
for (const count of [1,2]) {
  const run=reload(trip)
  advanceMinutes(run,204)
  run.travel={destinations:['Wulfhamstead']}
  const minute=calendarMinute(run.shop)
  assert(!buyMarket(run,{ore:count},minute-1))
  assert.equal(run.shop.apprentice.nellVisit,0)
  assert(buyMarket(run,{ore:count},minute))
  assert(!buyMarket(reload(run),{ore:count},calendarMinute(run.shop)))
  assert(!run.woolfordTrade && !run.supplierVisit)
  assert.match(daggerWait(run.shop,run.travel),/home to Acworth/)
  advanceMinutes(run,204)
  run.travel.destinations.push('Acworth')
  assert.deepEqual([run.shop.shift.minute,run.silver,run.shop.stock[2]],[843,trip.silver-count,count])
  for (const i of [1,2]) {
    assert.equal(apprenticeTask(reload(run))[2],'ref'+i)
    assert(refine(run.shop,i))
    advanceWork(run,30)
  }
  assert.deepEqual(run.shop.stock.slice(1,5),[1,count-1,0,2])
  assert.deepEqual([run.shop.day,run.shop.shift.minute,run.shop.stamina,run.shop.xp],[2,903,100,100])
  assert(!nellOrder(reload(run)))
  if (count===1) quietMorning(run)
  trainLocally(run)
  assert.equal(apprenticeTask(run)[2],'mark')
  run.signature=mark
  assert.equal(apprenticeTask(reload(run))[2],'dagger')
  assert(!daggerWait(run.shop,run.travel))

  // Compare the very same paid design with one missing prerequisite.
  function blocked(change,reason) {
    const copy=reload(run)
    change(copy)
    const before=reload(copy)
    assert.match(apprenticeTask(copy)[1],reason)
    assert(!beginWork(copy.shop,3,plain,mark,1,assert.fail,undefined,undefined,undefined,copy.travel))
    assert(!beginWork(copy.shop,5,plain,mark,1,assert.fail,undefined,undefined,undefined,copy.travel))
    assert.deepEqual(copy,before)
  }
  blocked(c=>delete c.shop.apprentice.quench,/quench/)
  blocked(c=>c.shop.apprentice.nellVisit=0,/Nell/)
  blocked(c=>c.travel.destinations.pop(),/home to Acworth/)
  blocked(c=>{c.travel.destinations.pop();c.travel.underway={target:'Acworth',paused:true,progress:.9}},/home to Acworth/)
  blocked(c=>c.shop.stamina=39,/40/)
  blocked(c=>c.shop.stock[1]=0,/charcoal/)
  const saved=reload(run)
  delete saved.shop.apprentice.lessonCredit
  saved.shop.xp=78
  assert.equal(migrate(migrate(saved.shop)).xp,100)
  assert.equal(level(saved.shop),5)

  if (count===1) {
    const retry=reload(run)
    const id=reserve(retry,3)
    strike(retry,id)
    finish(retry,id,true)
    Object.assign(retry,reload(retry))
    assert.deepEqual(retry.shop.stock.slice(1,5),[0,0,0,0])
    assert.equal(retry.shop.xp,209)
    assert(!nextLesson(retry.shop) && !nellOrder(retry) && !retry.shop.apprentice.first)
    assert.equal(apprenticeTask(retry)[2],'coal')
    assert(buySupply(retry,'charcoal',3))
    assert.equal(apprenticeTask(retry)[2],'ore')
    assert(buySupply(retry,'ore'))
    for (const i of [1,2]) {
      assert(refine(retry.shop,i))
      advanceWork(retry,30)
    }
    assert.equal(apprenticeTask(retry)[2],'dagger')
    assert.equal(forge(retry,3).id,id+1)
    assert.equal(retry.shop.apprentice.first.id,id+1)
    assert.equal(retry.shop.apprentice.nellVisit,1)
  }

  const dagger=forge(run,3)
  assert.deepEqual([dagger.id,dagger.m,run.shop.shift.minute,run.shop.stamina],[1,mark.m,690,80])
  assert.equal(apprenticeTask(reload(run)),undefined)
  assert.match(sellStock(run,0),/renown/)
  until(run,4)
  assert.deepEqual(run.shop.apprentice.toolDays,[1,2,3])
  assert.equal(run.shop.apprentice.invitation,'shoes')
  assert(decline(run.shop,'shoes'))
  // Fill a second order from local stock after an early sale and refusal.
  assert(buySupply(run,'dagger') && buySupply(run,'charcoal',2))
  assert(smelt(run.shop,0))
  advanceWork(run,45)
  forge(run,3)
  until(run,11)
  assert(!commission(run))
  until(run,12)
  assert.equal(commission(run).index,0)
}
console.log('One paid trip, paid local orders, rested dagger, interrupted return, spoiled blade, retry and day-twelve invitation passed')

// Local ore still goes straight to Refine. Only a new apprentice owes a
// trading lesson. A returning graduate can start with the same local bars.
const local=reload(trip)
assert(buySupply(local,'ore'))
for (const i of [1,2]) {
  assert.equal(apprenticeTask(local)[2],'ref'+i)
  assert(refine(local.shop,i))
  advanceWork(local,30)
}
local.signature=mark
assert.match(apprenticeTask(local)[1],/spare charcoal.*Nell/)
// A sword earns its usual credit but cannot complete Nell's checkout.
{
  const smith = reload(local), s = smith.shop
  s.xp = smithingXP(13)
  s.stock[4] = 6
  s.stock[1] = 2
  assert.equal(forge(smith,0).type,0)
  assert(rest(smith))
  const c = reload(smith)
  restoreProgress(c)
  assert.equal(c.shop.apprentice.nellVisit,0)
  assert.equal(apprenticeTask(c)[2],'nell')
  assert.match(daggerWait(c.shop,c.travel),/Nell/)
  for (const type of [3,5]) assert(!beginWork(c.shop,type,plain,mark,1,assert.fail))
  c.travel = {destinations:['Wulfhamstead']}
  assert(buyMarket(c,{charcoal:1},calendarMinute(c.shop)))
  assert.match(daggerWait(c.shop,c.travel),/home to Acworth/)
  c.travel.destinations.push('Acworth')
  assert.equal(forge(c,5).type,5)
}
const prior=reload(local)
delete prior.shop.apprentice.lessonCredit
migrate(prior.shop)
assert.equal(apprenticeTask(prior)[2],'nell')
assert.equal(prior.shop.xp,122)
const empty=reload(local)
assert(sellGoods(empty,0,3))
empty.silver=0
assert.equal(apprenticeTask(empty)[2],'forage')
assert(forage(empty))
assert.equal(apprenticeTask(empty)[2],'nails')
tools(empty,0)
assert(!sellGoods(empty,0,1))
nextMorning(empty)
assert(sellGoods(empty,0,1))
assert.equal(apprenticeTask(empty)[2],'nell')
const graduate=reload(local)
delete graduate.shop.apprentice.nellVisit
trainLocally(graduate)
assert.equal(apprenticeTask(graduate)[2],'dagger')
assert.equal(forge(graduate,3).type,3)
assert(!graduate.travel)
local.travel={destinations:['Wulfhamstead']}
assert(buyMarket(local,{charcoal:1},calendarMinute(local.shop)))
local.travel.destinations.push('Acworth')
trainLocally(local)
assert.equal(apprenticeTask(local)[2],'dagger')
until(local,4)
assert(stableWork(local,false))
assert(!stableWork(local,true)) // The opening batch was already sold.
assert.equal(apprenticeTask(local)[2],'dagger')
forge(local,3)
console.log('Local supplies, earlier graduate and optional Edwin with no shoes left passed')

const idle = start()
delete idle.shop.apprentice.training // Existing apprentice before the guided shifts.
until(idle,20)
assert.deepEqual(offers(idle),[])
assert(!acceptCommission(idle,0))
assert(daggerWait(idle.shop))
assert.equal(idle.shop.apprentice.invitation,undefined)
tools(idle,0)
invite(idle)
assert.equal(idle.shop.apprentice.invitation,'shoes')
assert(decline(idle.shop,'shoes'))
assert(!decline(idle.shop,'shoes'))
until(idle,25)
assert.deepEqual(offers(idle),[])
assert.equal(idle.shop.shift.rep,0)
assert.equal(idle.count,0)

// The old shop already owns two relics and extra ore and wood.
const run = start(true)
delete run.shop.apprentice.training
run.shop.xp += smithingXP(5) // Established apprentice with prior tool work.
assert(refine(run.shop,0))
assert(smelt(run.shop,0))
assert(smelt(run.shop,0))
until(run,2)
tools(run,0,3)
assert(level(run.shop)>=5)
run.signature = mark
until(run,3)
tools(run,0,2)
until(run,4)
assert(stableWork(run,false))
assert(!stableWork(run,true))
tools(run,1)
const wage = run.silver
assert(stableWork(run,true))
assert.equal(run.silver,wage+9)
assert(!stableWork(reload(run),true))
assert.equal(run.count,0)
assert.equal(run.shop.shift.rep,0)
assert(!daggerWait(run.shop))
assert(!beginWork(run.shop,3,plain,mark,1,()=>{}))
assert(refine(run.shop,0))
assert.equal(level(run.shop),10)
const skilled = reload(run)
skilled.shop.xp = smithingXP(12)-1
tools(skilled,1)
assert(level(skilled.shop)>=12)
const early = forge(skilled,0)
assert.equal(early.type,0)
assert.deepEqual(skilled.shop.apprentice.asides,['even'])
assert.equal(skilled.shop.apprentice.sword.day,4)
skilled.shop.apprentice.asides.shift()
until(skilled,5)
assert(buySupply(skilled,'ore') && buySupply(skilled,'ore'))
for (const i of [0,1,2,1,2]) assert(refine(skilled.shop,i))
until(skilled,24)
assert.deepEqual(offers(skilled),[])
assert(!skilled.shop.apprentice.swordInvitation)
forge(skilled,0)
assert.deepEqual(skilled.shop.apprentice.asides,[])
console.log('Sleep cannot earn a knife or sword. A day-four stock sword gets one private remark.')

assert(!daggerWait(run.shop))
const untrained = reload(run)
for (const stage of ['hammer','quench','grind']) {
  assert.equal(nextLesson(run.shop),stage)
  const previous = reload(run.shop)
  assert(!beginWork(run.shop,3,plain,mark,1,()=>assert.fail('Charged before practice')))
  assert.deepEqual(run.shop,previous)
  run.shop.apprentice[stage] = true
}
assert.equal(nextLesson(reload(run).shop),undefined)
const lost = reload(run)
const metal = [...lost.shop.stock]
for (const attempt of [1,2]) {
  const id = reserve(lost,3)
  strike(lost,id)
  finish(lost,id,true)
  Object.assign(lost,reload(lost))
  assert(!lost.shop.apprentice.replacement)
  assert.equal(lost.shop.stock[4],metal[4]-attempt*2)
  assert.equal(lost.shop.stock[1],metal[1]-attempt)
  assert(!lost.shop.apprentice.first)
}
assert(!lost.shop.apprentice.sale)
assert.equal(lost.count,0)
const rough = reload(run)
const roughId = reserve(rough,3)
assert(resolveStage(rough,roughId,'hammer',()=>({...timed(),gradeCap:0}),undefined,()=>{}))
finish(rough,roughId)
assert(sellStock(rough,0))
assert(!rough.shop.apprentice.sale)
assert.equal(rough.shop.shift.rep,0)

// An existing apprentice with a completed dagger can still start work.
const paid = untrained
paid.shop.apprentice.first = {id:1,grind:75}
paid.shop.serial = 1
reserve(paid,3)
const before = reload(paid.shop.pending[0].challenges)
paid.shop.apprentice.hammer = paid.shop.apprentice.quench = paid.shop.apprentice.grind = true
assert.deepEqual(reload(paid).shop.pending[0].challenges,before)
const trained = reload(run)
reserve(trained,3)
const after = trained.shop.pending[0].challenges
assert.deepEqual(trained.shop.stock,paid.shop.stock)
for (const stage of ['hammer','quench','grind']) {
  assert.deepEqual({...after[stage],timing:null},{...before[stage],timing:null})
  assert(after[stage].timing.fraction>before[stage].timing.fraction)
}
const swing = c=>inspect(pattern(c.hammer,3),{strikes:[{zone:0,elapsed:705}]}).timing[0]
assert.equal(swing(before),.5)
assert.equal(swing(after),1)
assert(quenchWindow(after.quench)>quenchWindow(before.quench))
const edge = Array.from({length:4400},(_,ms)=>progress(ms)).find(p=>score(p,before.quench).reason==='early'&&score(p,after.quench).reason==='ideal')
assert(edge)
assert.equal(score(0,after.quench).factor,0)
assert.equal(score(100,after.quench).factor,0)
const lift = c=>inspectPass({angle:45,turns:[{at:800,delta:-5}],lift:1788},0,c.grind)
assert(lift(before).reasons.includes('base-late'))
assert(!lift(after).reasons.includes('base-late'))
assert.equal(lessonTiming(3,50,true).fraction,1)
assert(lessonTiming(0,0,true).fraction<lessonTiming(3,0,false).fraction)
console.log('Two paid dagger attempts, no renown for rough stock, one step per lesson and frozen reservations passed')

// Branch at the first knife. A customer handover can earn the
// public sale, support a referral and leave an agreement through graduation.
const first = forge(run,5)
const trainee = reload(run)
const person = (s,id) => s.customers.buyers.find(b=>b.id===id)
assert.equal(trainee.customers.buyers.length,150)
const earl = person(trainee,'earl')
assert(sellToCustomer(trainee,customerQuotes(trainee,earl)[0]))
assert.equal(trainee.shop.apprentice.sale.id,first.id)
assert.equal(trainee.count,0)
assert(!trainee.shop.independent && !trainee.shop.apprentice.firstLightDelivered)
const lead = earl.contacts.map(id=>propose(trainee,'earl',id)).find(Boolean)
assert(lead && introduce(trainee,lead))
assert.deepEqual(parseSave(serializeSave({name:'Trainee',date:1,data:trainee})).data.customers,trainee.customers)
assert.match(sellStock(run,0),/renown/)
assert.equal(run.shop.shift.rep,1)
assert.equal(run.shop.apprentice.sale.id,first.id)
assert.equal(run.shop.apprentice.sale.day,4)
const single = reload(run)
until(single,19)
assert(!commission(single))
until(run,9)
run.signature = {m:17,initials:''}
const second = forge(run,5)
assert.equal(run.shop.apprentice.second.id,second.id)
assert.equal(run.shop.apprentice.sale.m,16)
until(run,11)
assert(!commission(run))
const another = reload(run)
assert(sellStock(another,0))
assert.equal(another.shop.shift.rep,1)
assert.equal(another.shop.apprentice.sale.id,first.id)
// A rest crossing day twelve must not surface a customer in the middle
// of a paid stage. Finish the stock piece to open a safe break.
const busy = reload(run)
assert(smelt(busy.shop,0))
const busyId = reserve(busy,3)
until(busy,12)
assert(!commission(busy))
strike(busy,busyId)
assert(!commission(busy))
finish(busy,busyId)
assert.equal(commission(busy).index,0)
until(run,12)
assert.equal(offers(run).length,1)
assert.match(commission(run).brief,/Delta mark/)
assert.equal(commission(run).witnessId,1)
assert(!commission(run).due)
const deferred = reload(run)
until(deferred,16)
assert.deepEqual(commission(deferred),commission(run))
assert(decline(deferred.shop,0))
until(deferred,18)
assert(!commission(deferred))
until(deferred,19)
assert.equal(commission(deferred).index,0)
const purse = run.silver, ore = run.shop.stock[2]
assert(acceptCommission(run))
assert.equal(run.silver,purse+5)
assert.equal(run.shop.stock[2],ore)
assert(!acceptCommission(run))
assert.deepEqual(run.shop.apprentice.asides,['deposit'])
run.shop.apprentice.asides.shift()
const late = reload(run)
until(late,18)
handOver(late,late.shop.items[0])
assert.equal(late.trust.osric,0)
until(late,21)
assert.equal(commission(late).index,0)
assert(acceptCommission(late))
assert.deepEqual(late.shop.apprentice.asides,[])
assert(buySupply(late,'dagger') && smelt(late.shop,0))
handOver(late,forge(late,5))
until(late,24)
assert.equal(commission(late).index,1)
handOver(run,run.shop.items[0])
until(run,16)
assert(!commission(run))
until(run,17)
assert.equal(commission(run).title,'Last Crossing')
assert.match(commission(run).brief,/Osric sent me/)
const beforeMara = [...run.shop.stock]
assert(acceptCommission(run))
assert.deepEqual(run.shop.stock,beforeMara)
function supplySword(state) {
  for (let i=0;i<2;i++) {
    assert(buySupply(state,'dagger') && buySupply(state,'charcoal'))
    assert(smelt(state.shop,0))
  }
  assert(buySupply(state,'charcoal'))
}
supplySword(run)
const failure = reload(run)
const id = reserve(failure,0)
strike(failure,id)
finish(failure,id,true)
assert.deepEqual(failure.shop.apprentice.asides,['shutter'])
assert(!failure.active.replacement)
assert.equal(failure.shop.stock[4],run.shop.stock[4]-4)
supplySword(failure)
failure.shop.apprentice.asides.shift()
until(failure,18)
forge(failure,0)
assert.deepEqual(failure.shop.apprentice.asides,[])
const shape = reload(run)
const uneven = reserve(shape,0)
strike(shape,uneven,true)
finish(shape,uneven)
assert.deepEqual(shape.shop.apprentice.asides,['point'])
const sword = forge(run,0)
assert.deepEqual(run.shop.apprentice.asides,['even'])
until(run,18)
handOver(run,run.shop.items.find(i=>i.id===sword.id))
const a = run.shop.apprentice
assert.deepEqual([a.sale.day,a.sword.day,a.swordInvitation,a.swordDelivery],[4,17,17,18])
until(run,20)
assert(!commission(run))
until(run,21)
assert.equal(commission(run).index,2)
assert(acceptCommission(run))
assert(releaseBrief(run,run.active))
until(run,23)
assert(!commission(run))
for (const i of [0,1,2,1,2]) assert(refine(run.shop,i))
until(run,24)
assert(acceptCommission(run))
const order = requestFor(run,person(run,'earl'))!
assert(takeRequest(run,order))
const savedBook = reload(run.customers)
assert(!canOfferPair(run))
handOver(run,forge(run,0))
assert(run.shop.apprentice.firstLightDelivered && run.shop.independent)
assert(canOfferPair(run) && !pairAvailable(run))
assert.deepEqual(run.customers,savedBook)
assert.deepEqual(requestFor(run,person(run,'earl')),order)
assert.equal(run.customers.buyers.length,150)
assert(takePair(run,false))
assert(possibleLetters(run).some(job=>job.title==='Tide Line'))
assert(possibleLetters(run).some(job=>job.patronId==='nell'))
console.log('Guided sale to Earl, introduction and restored request across First Light passed.')
console.log('Sold #1 on day 4. Osric day 12, sword invitation and attempt day 17, handover day 18, First Light day 21. Late recovery and all sword outcomes passed.')
