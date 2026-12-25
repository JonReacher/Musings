import { visit, takeLetter, possibleLetters } from './commission-fixture'
import assert from 'node:assert/strict'
import { forge, reload } from './campaign-fixture'
import { deliver as handOver } from './career'
import { consign, merchantSales } from './consignment'
import { customerQuotes, requestFor, requestTier, sellToCustomer } from './customer-trade'
import { recordMilestones, restoreProgress } from './milestones'
import { newCareer } from './new-career'
import { smithingLevel, smithingXP } from './progression'
import { parseSave, serializeSave } from './save-file'
import { advanceMinutes, advanceWork, acceptOrder, deliver, goal, init, refreshment, rest } from './shift'
import { canForge, design, forgeLevel, level, points, refine, slots, smelt, spend } from './smithy'
import { produce } from './toolGoods'
import { awardStanding, changeReputation, earnedThisWeek, reputation, river } from './transactions'
import { beginWork, resolveStage, stages, timed } from './workpiece'

const portable = state=>parseSave(serializeSave({name:'Pace',date:1,data:state})).data
for (let n=1;n<=180;n++) {
  const xp = smithingXP(n)
  assert.equal(xp-smithingXP(n-1), n<=12?20:n<=30?30:n<=70?50:155)
  assert.equal(smithingLevel(xp-1),n-1)
  assert.equal(smithingLevel(xp),n)
}
assert.deepEqual([5,10,20,30,40,50,70,100].map(smithingXP),[100,200,480,780,1280,1780,2780,7430])

function supplied(skill=0) {
  const state = newCareer('independent',23)
  state.signature = {m:16,initials:'A'}
  state.silver = 5000
  state.shop.stock.fill(1200)
  state.shop.xp = smithingXP(skill)
  return state
}

// Even a royal introduction or an early trade contact cannot put a
// locked weapon on the board. Test one XP below and at each family gate.
for (const type of slots.keys()) {
  const state = supplied(), s = state.shop
  s.shift.rep = 100
  state.royal = true
  state.customers.toolDays = {0:1,1:1}
  state.travel = {destinations:[...new Set(state.customers.buyers.map(b=>b.town))]}
  const gate = forgeLevel(s,type,1)
  for (const delta of [-1,0]) {
    s.xp = smithingXP(gate)+delta
    const jobs = possibleLetters(state).map(j=>({type:j.type,tier:j.tier}))
    for (const buyer of state.customers.buyers) {
      const request = requestFor(state,buyer)
      if (request) jobs.push({type:request.need.type,tier:requestTier(request)})
    }
    assert(jobs.every(j=>level(s)>=forgeLevel(s,j.type,j.tier)))
    assert.equal(jobs.some(j=>j.type===type),delta===0)
  }
}

const limit = supplied(75).shop
limit.xp--
assert.match(goal(limit), /More discoveries at Smithing 75/)
spend(limit,1,100,true)
assert.equal(limit.xp,smithingXP(75))
assert(points(limit)>0)
limit.end++
assert.match(goal(limit), /Tier IV designs at Smithing 80/)
spend(limit,1,100,true)
assert(limit.xp>smithingXP(75))

const old = reload(supplied())
delete old.shop.xpCurve
delete old.shop.handForged
old.shop.xp = 625
old.shop.parts[3][0].push(2,3)
old.shop.shift.rep = 27
old.regions = {woolford:112}
old.playMs = 777
old.customers.buyers.find(b=>b.id==='collector').enquiry = 1
restoreProgress(old)
assert.equal(old.shop.xp,smithingXP(62)+25)
assert.equal(old.regions.woolford,100)
assert.equal(old.milestones.tierOpenedMs[2],null)
assert(canForge(old.shop,3,[3,1,1,1],old.signature,1))
const loaded = portable(old)
restoreProgress(loaded)
assert.deepEqual(loaded,JSON.parse(JSON.stringify(old)))
console.log('XP boundaries, Endurance, mastery and one-time migration with unknown historical times passed.')

// Use real job callbacks, costs, closing hours, both daily refreshments
// and the cot. Pay for Endurance immediately. No shopping or travel time.
type Run = ReturnType<typeof supplied>
function fuel(state:Run,n:number) {
  if (state.shop.stamina<n) refreshment(state,0)
  if (state.shop.stamina<n) refreshment(state,1)
  if (state.shop.stamina<n) assert(rest(state))
}
function trained() {
  const state = supplied(), s = state.shop
  for (let i=0;level(s)<30;i++) {
    assert(i<80)
    if (points(s)>0) s.end++
    const l = level(s)
    if (l<25) {
      fuel(state,l<10?8:11)
      assert(produce(s,l<10?0:1,1))
      advanceWork(state,l<10?45:60)
    } else {
      fuel(state,10)
      assert(refine(s,7))
      advanceWork(state,30)
    }
  }
  assert.equal(s.xp,smithingXP(30))
  return state
}

const routine = trained(), bench = routine.shop
for (let i=0;i<110;i++) {
  visit(bench,0)
  for (const order of [...init(bench).orders]) {
    if (order.id>1) continue
    bench.shift.goods[order.id] = 200 // even unlimited staff stock
    assert(acceptOrder(bench,order))
    assert(deliver(routine,order))
    assert(!deliver(routine,order))
  }
  assert(refine(bench,7))
  bench.items.push({tier:5,type:3})
  assert(smelt(bench,0))
  assert(produce(bench,0,1) && produce(bench,1,1))
  advanceWork(routine,180)
  assert(rest(routine))
}
assert.equal(bench.xp,smithingXP(30))
assert(bench.shift.deliveries.length>=100)
assert.equal(bench.shift.rep,10)
assert.deepEqual(bench.parts[3][0],[1])
console.log(bench.shift.deliveries.length,'routine village deliveries, salvage and direct steel stopped at 30 Smithing / 10 renown.')

// A loaded blank, a grind by itself, scrap and a legacy batch with one
// shared input must not multiply player XP or the standing ceiling.
for (const mode of ['scrap','assistant','group']) {
  const run = trained(), s = run.shop
  fuel(run,80)
  assert(beginWork(s,3,[1,1,1,1],run.signature!,mode==='group'?2:1,()=>{}))
  const id = s.pending[0].id
  for (const stage of stages) {
    assert(resolveStage(run,id,stage,(p,c)=>({...timed(p,c,undefined),
      ...(mode==='assistant' && stage==='hammer'?{assistant:'mira'}:{}),
      ...(mode==='scrap' && stage==='grind'?{disposition:'scrap' as const}:{})}),undefined,()=>{}))
  }
  assert(!resolveStage(run,id,'grind',timed,undefined,()=>{}))
  assert.equal(s.handForged,mode==='group'?1:0)
  assert.equal(s.xp,smithingXP(30)+(mode==='group'?23:0))
}

// Supply even the diagrams. Search all 30 designs at each decision. The
// highest legal tier maximizes XP per completion, subject to training caps.
// The cheap strategy minimizes stamina first, even after a family caps out.
const designs = slots.flatMap((row,type)=>[1,2,3,4,5].map(tier=>{
  const parts = row.map((_,i)=>i?1:tier)
  return {type,parts,...design(type,parts)}
}))
const perWeapon = 3*60_000 // synthetic playMs for arithmetic only
for (const mode of ['highest','cheap','osric','both']) {
  const state = trained(), s = state.shop
  for (const family of s.parts) for (const slot of family) slot.push(2,3,4,5)
  const personal = mode==='osric' || mode==='both'
  const gates = []
  let at100 = 0
  while (personal ? s.shift.rep<100 : level(s)<100) {
    assert(s.handForged<250)
    if (points(s)>0) s.end++
    const open = designs.filter(a=>(!personal || a.type===5) && level(s)<a.d+50 &&
      canForge({...s,stamina:120},a.type,a.parts,state.signature,1))
    const best = open.sort((a,b)=>mode==='cheap' ? a.energy-b.energy || b.tier-a.tier :
      b.tier-a.tier || a.energy-b.energy)[0]
    const pick = mode==='osric' || at100 ? designs.find(d=>d.type===5 && d.tier===1)! : best
    fuel(state,pick.energy)
    if (personal) {
      // This ceiling experiment assumes a ready customer for every piece.
      s.shift.orders = []
      state.mail.letters = []
      delete state.mail.pair
      for (const b of state.customers.buyers) delete b.enquiry
      assert(takeLetter(state,0))
    }
    const item = forge(state,pick.type,pick.parts)
    if (personal) Object.assign(state,handOver(state,false,item))
    if (level(s)>=100 && !at100) at100 = s.handForged
    if (mode==='both') {
      state.playMs = s.handForged*perWeapon
      const upgrade = state.customers.buyers.find(b=>{
        const job = requestFor(state,b)
        return job && requestTier(job)===Math.min(5,gates.length+2)
      })
      if (upgrade) upgrade.enquiry = s.day
      recordMilestones(state)
      for (let tier=2;tier<=5;tier++)
        if (state.milestones!.tierOpenedMs[tier]===state.playMs) gates.push([tier,s.handForged,s.day])
    }
  }
  if (mode==='highest') assert.equal(at100,172)
  if (mode==='cheap') assert.equal(at100,228)
  if (personal) assert.equal(s.handForged,190)
  if (mode==='osric') assert.equal(level(s),57)
  if (mode==='both') {
    assert.deepEqual(gates.map(g=>g[1]),[40,71,109,172])
    assert.equal(state.milestones!.smithing100Ms,172*perWeapon)
    assert.equal(state.milestones!.renown100Ms,190*perWeapon)
    const saved = portable(state)
    saved.playMs! += perWeapon
    recordMilestones(saved)
    assert.deepEqual(saved.milestones,state.milestones)
  }
  console.log(mode,{weapons:s.handForged,day:s.day,smithing:level(s),renown:s.shift.rep,gates})
}

// Repeat the rush with only the starter drawings, learning from the
// smith's own work. Fix just the salvage rolls, never the saved buyer book.
const learned = trained()
const roll = Math.random
let seed = 23, firings = 0
const unlocked = []
try {
  Math.random = () => (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32
  const s = learned.shop
  for (const [tier,gate] of [[2,50],[3,70],[4,80],[5,100]]) {
    while (level(s)<gate) {
      if (points(s)>0) s.end++
      const parts = s.parts[3].map(slot=>Math.max(...slot))
      fuel(learned,design(3,parts).energy)
      forge(learned,3,parts)
      assert(s.handForged<250)
    }
    while (!s.parts[3].some(slot=>slot.includes(tier))) {
      fuel(learned,16)
      assert(smelt(s,0))
      advanceWork(learned,45)
      firings++
      assert(s.parts[3].flat().every(k=>k<=tier))
    }
    unlocked.push([tier,s.handForged,s.day])
  }
  assert.equal(s.handForged,172)
} finally { Math.random = roll }
console.log('Self-taught daggers',{firings,unlocked})

// All gain paths use one allowance. Debits do not refill it. Two
// regions can both earn the full allowance before the next week.
const capped = supplied(70)
capped.shop.handForged = 190
assert.equal(awardStanding(capped,river,13),13)
assert.equal(awardStanding(capped,river,2),1)
assert.equal(awardStanding(capped,'woolford',14),14)
changeReputation(capped,river,-1)
assert.equal(awardStanding(capped,river,2),0)
const copy = portable(capped)
advanceMinutes(copy,7*1440-421)
assert.equal(earnedThisWeek(copy.shop!,river),14)
advanceMinutes(copy,1)
assert.equal(earnedThisWeek(copy.shop!,river),0)
assert.equal(awardStanding(copy,'woolford',1),1)
assert.equal(awardStanding(copy,river,1),1)
assert.equal(reputation(copy,river),14)
assert.equal(reputation(copy,'woolford'),15)
copy.shop!.shift.rep = 99
assert.equal(awardStanding(copy,river,2),1)
assert.equal(awardStanding(copy,river,2),0)

for (const [skill,gain] of [[10,0],[35,1],[60,2]]) {
  const direct = supplied(skill)
  const item = forge(direct,3,[1,1,1,6])
  const buyer = direct.customers.buyers.find(b=>b.id==='collector')!
  const quote = customerQuotes(direct,buyer)[0]
  assert(sellToCustomer(direct,quote))
  assert(!sellToCustomer(direct,quote))
  assert.equal(buyer.sale!.standing,gain)
  assert.equal(reputation(direct,'woolford'),gain)
  assert.equal(reputation(direct,river),1)
  assert.equal(direct.trust!.collector,1)

  const stall = supplied(skill)
  forge(stall,3,[1,1,1,1])
  assert(consign(stall,{id:item.id,town:'Acworth',ask:'Quick'}))
  assert.equal(reputation(stall,river),0)
  advanceMinutes(stall,7*1440)
  const receipt = merchantSales(stall)[0]
  assert.equal(receipt.standing,Math.max(1,gain)) // local first dagger never stacks
  assert.equal(receipt.regionId,river)
  assert.equal(stall.trust,undefined)
  const paid = portable(stall)
  advanceMinutes(paid,1440)
  assert.equal(reputation(paid,river),Math.max(1,gain))
  assert.equal(merchantSales(paid).length,1)
}

const locked = supplied(50)
locked.royal = true
locked.shop.shift.rep = 14
assert(!possibleLetters(locked).some(j=>j.tier>1))
locked.shop.shift.rep++
assert(!possibleLetters(locked).some(j=>j.index===8)) // A Tier II Masterwork also needs Smithing 77.
locked.playMs = 123.5
recordMilestones(locked)
assert.equal(locked.milestones!.renownMs[2],123.5)
assert.equal(locked.milestones!.tierOpenedMs[2],undefined)
locked.shop.parts[3][0].push(2)
locked.customers.buyers.find(b=>b.id==='collector')!.enquiry = 1
locked.playMs = 789
recordMilestones(locked)
assert.equal(locked.milestones!.tierOpenedMs[2],789)
locked.shop.shift.rep--
recordMilestones(locked,999)
assert.equal(locked.milestones!.tierOpenedMs[2],789)
console.log('Weekly and lifetime limits, direct vs merchant sales, separate trust and first available quotes passed.')
