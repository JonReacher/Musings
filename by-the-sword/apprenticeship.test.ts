import assert from 'node:assert/strict'
import { invite, daggerWait, decline, nextLesson, passSection, sellStock, stableWork, toolTask, trainingStep } from './apprenticeship'
import { acceptCommission, commission, deliver, offers, recordCommissionWork, releaseBrief } from './career'
import { acceptPair } from './set-trade'
import { nextMorning, reload } from './campaign-fixture'
import { newCareer } from './new-career'
import { fresh, level, migrate, refine, smelt } from './smithy'
import { advanceMinutes, advanceWork, assign, assignments, delegate, init, rest, restBlock, buySupply } from './shift'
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
function start(legacy = false) {
  const state = newCareer('guided')
  const s = state.shop
  if (legacy) Object.assign(s,fresh())
  init(s)
  assert.equal(commission(state),undefined)
  assert(!acceptCommission(state))
  assert(!acceptPair(state,false))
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
  assert(sellGoods(state,0,1))
  assert(!sellGoods(state,0,1))
  delete s.apprentice.morning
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
  assert(beginWork(s,type,plain,state.signature,1,()=>recordCommissionWork(state),state.active))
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
// still use the flexible workshop and the same day/skill requirements.
const opening = start()
const shop = opening.shop
shop.apprentice.training = 'tools'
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
assert(!passSection(shop.apprentice,'hammer',0))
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
assert(!passSection(shop.apprentice,'hammer',2))
assert(passSection(shop.apprentice,'hammer',0))
shop.apprentice = reload(shop.apprentice)
assert(!passSection(shop.apprentice,'hammer',0))
assert(passSection(shop.apprentice,'hammer',1))
assert(!shop.apprentice.hammer)
assert(passSection(shop.apprentice,'hammer',2))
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
  assert(oldHeat.shop.apprentice.hammer && passSection(oldHeat.shop.apprentice,'quench',0))
}
assert(passSection(shop.apprentice,'quench',0))
assert(!passSection(shop.apprentice,'quench',0))
assert(passSection(shop.apprentice,'grind',0))
shop.apprentice=reload(shop.apprentice)
assert(!passSection(shop.apprentice,'grind',0))
for (const i of [1,2]) assert(passSection(shop.apprentice,'grind',i))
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

// The first supply run teaches one basket even with all four local lots.
const trip=reload(opening)
assert(rest(trip))
const plan=apprenticeTask(trip)!
assert.equal(localStock(trip.shop).metal,4)
assert.match(supplyTrip(trip,plan) ?? '',/1 iron ore.*Nell.*Wulfhamstead/)
const broke=reload(trip)
assert(buySupply(broke,'charcoal',broke.silver))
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
  advanceMinutes(run,204)
  run.travel.destinations.push('Acworth')
  assert.deepEqual([run.shop.shift.minute,run.silver,run.shop.stock[2]],[843,trip.silver-count,count])
  assert.equal(apprenticeTask(reload(run))[2],'ref1')
  assert(refine(run.shop,1))
  assert.equal(apprenticeTask(reload(run))[2],'ref2')
  assert(refine(run.shop,2))
  assert.deepEqual(run.shop.stock.slice(1,5),[1,count-1,0,2])
  assert(!nellOrder(reload(run)))
  assert(daggerWait(run.shop))
}
console.log('Nell counted existing supplies, one paid visit, a spare ore and a sale to cover the shortfall')

// Earlier graduates keep the original path through local depletion.
const guided=reload(opening)
delete guided.shop.apprentice.nellVisit
let traveled=false
for(let i=0;i<40;i++) {
  const task=apprenticeTask(guided)
  if(!task)break
  const s=guided.shop
  if(supplyTrip(guided,task)) {
    assert.equal(s.market.metal,0)
    assert.match(supplyTrip(guided,task)!,/Wulfhamstead/)
    guided.travel={destinations:['Wulfhamstead']}
    assert(buyMarket(guided,{ore:1},calendarMinute(s)))
    traveled=true
  } else switch(task[2]) {
    case 'nails': assert(level(s)<10);tools(guided,0);break
    case 'mark': guided.signature=mark;break
    case 'trade': assert(s.shift.justWoke);advanceMinutes(guided,204);break
    case 'rest': assert(rest(guided));break
    case 'ore': assert(buySupply(guided,'ore'));break
    case 'ref1':case 'ref2': assert(refine(s,Number(task[2].at(-1))));advanceWork(guided,30);break
    case 'dagger': assert(!daggerWait(s));forge(guided,3);break
    default: assert.fail(task[1])
  }
  invite(guided)
  Object.assign(guided,reload(guided))
}
assert(traveled)
assert.equal(guided.shop.day,8)
assert.equal(guided.shop.items[0].type,3)
assert.equal(apprenticeTask(guided),undefined)
console.log('Master guidance reached a day-eight dagger after local depletion, travel and reload')

// Reach the first invitation on lesson stock, paid supplies and actual sales.
assert.deepEqual(shop.stock,[0,3,0,0,0,0,0,0,0])
assert(level(shop)>=5)
opening.signature = mark
assert(sellGoods(opening,0,3))
until(opening,2)
assert(buySupply(opening,'ore'))
tools(opening,0)
until(opening,4)
assert(decline(opening.shop,'shoes'))
for (let i=0;i<3;i++) assert(buySupply(opening,'ore'))
tools(opening,0,3)
assert(!buySupply(opening,'ore'))
assert(level(opening.shop)>=10)
until(opening,8)
for (const id of ['ore','dagger','charcoal','charcoal']) assert(buySupply(opening,id))
for (const step of [1,2]) {
  assert(refine(opening.shop,step))
  advanceWork(opening,30)
}
assert(smelt(opening.shop,0))
advanceWork(opening,45)
forge(opening,3)
assert.match(sellStock(opening,0),/renown/)
until(opening,9)
forge(opening,3)
assert.deepEqual(opening.shop.stock,Array(9).fill(0))
until(opening,12)
assert.equal(commission(opening).index,0)
console.log('Lesson supplies, paid ore and scrap reached a public dagger sale on day eight and Osric on day twelve')

const idle = start()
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
assert(daggerWait(run.shop))
assert(!beginWork(run.shop,3,plain,mark,1,()=>{}))
assert(refine(run.shop,0))
const skilled = reload(run)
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

until(run,8)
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

const first = forge(run,3)
assert.match(sellStock(run,0),/renown/)
assert.equal(run.shop.shift.rep,1)
assert.equal(run.shop.apprentice.sale.id,first.id)
assert.equal(run.shop.apprentice.sale.day,8)
const single = reload(run)
until(single,19)
assert(!commission(single))
until(run,9)
run.signature = {m:17,initials:''}
const second = forge(run,3)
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
handOver(late,forge(late,3))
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
assert.deepEqual([a.sale.day,a.sword.day,a.swordInvitation,a.swordDelivery],[8,17,17,18])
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
handOver(run,forge(run,0))
assert(run.shop.apprentice.firstLightDelivered)
assert(acceptPair(run,false))
assert.equal(commission(run).title,'Tide Line')
console.log('Sold #1 on day 8. Osric day 12, sword invitation and attempt day 17, handover day 18, First Light day 21. Late recovery and all sword outcomes passed.')
