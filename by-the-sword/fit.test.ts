import { takeLetter, takePair } from './commission-fixture'
import assert from 'node:assert/strict'
import { deliver, evaluatePatron, fitReport } from './career'
import { forge, reload, smith } from './campaign-fixture'
import { beginWork, resolveStage } from './workpiece'
import { hammer } from './hammer'
import { quench } from './heat'
import { resolveGrind, reworkStock, stockPass } from './grind'
import { forecast } from './shift'
import { assemble } from './sets'
import { quoteSet, sellSet } from './set-trade'

const parts = [1,1,1,1]
const mara = smith()
mara.count = 1
assert(takeLetter(mara,1))
const tide = smith()
assert(takeLetter(tide,3))
const sample = forge(mara,0,parts,[80,80,55])
assert.match(fitReport(mara.active,sample,1),/hammer 80 · quench 80 · preferred, no minimum · Meets/)
assert.match(fitReport(tide.active,sample,1),/grind 55 · minimum 60.*need 60/)
const late = evaluatePatron(mara.active,sample,4)
assert(late.accepted && late.late && !late.bonus && !late.strong)
assert.equal(sample.results.grind.score,55)

const good = { angle:45, turns:[{at:800,delta:-5}], lift:1600 }
const center = { angle:55, turns:[{at:800,delta:5}], lift:1600 }
const poor = { angle:45, turns:[], lift:540 }
const passes = [good, center, poor]
function prepare(state, weak = false) {
  const s = state.shop
  assert(beginWork(s,state.active?.type ?? 3,parts,state.signature,1,()=>{},state.active))
  const strikes = (weak ? [0,0,0,1,1,2] : [0,0,1,1,2,2]).map(zone=>({zone,elapsed:600}))
  assert(resolveStage(state,s.serial,'hammer',hammer,{strikes},()=>{}))
  assert(resolveStage(state,s.serial,'quench',quench,60,()=>{}))
}

// Finish on Mara's deadline, then compare immediate handover with a paid retry.
const due = reload(mara)
due.shop.day = due.active.due
due.shop.stamina = 120
due.finish = due.active.finish
prepare(due)
due.shop.shift.minute = 1230
assert(resolveGrind(due,due.shop.serial,{passes},()=>{}))
const tomorrow = reload(due)
assert(reworkStock(tomorrow,tomorrow.shop.items[0],good))
for (const career of [due,tomorrow]) {
  const sword = career.shop.items[0]
  sword.f = career.finish
  const quote = evaluatePatron(career.active,sword,career.shop.day)
  const receipt = deliver(career,false,sword).archive[0]
  assert.equal(quote.late,career===tomorrow)
  assert.equal(quote.bonus,career===due ? 5 : 0)
  assert.equal(receipt.trustGain,career===due ? 2 : 0)
  assert.equal(receipt.quality,career===due ? 'Common' : 'Fine')
}

const state = smith()
state.regions = {woolford:4}
assert(takePair(state,true))
const s = state.shop
prepare(state)
assert(resolveGrind(state,s.serial,{passes:[good,center,good]},()=>{}))
const stronger = s.items[0]
prepare(state)
s.shift.minute = 1230
assert.equal(forecast(s,90),'90 min → 22:00')
assert.equal(forecast(s,135),'135 min → D2 07:45')
const immediate = reload(state)
assert(resolveGrind(immediate,s.serial,{passes,rework:good},()=>{}))
assert.equal(immediate.shop.day,2)
assert.equal(immediate.shop.shift.minute,465)
assert(!stockPass(immediate.shop,immediate.shop.items[0]))
assert(resolveGrind(state,s.serial,{passes},()=>{}))
assert.equal(s.shift.minute,1320)
assert.equal(s.day,1)
const weaker = s.items[0]
assert.equal(weaker.quality,'Common')
const pair = assemble(s,[stronger.id,weaker.id],'Oak and Ash')!
// Compare the same two appraised pieces without the fixed commission.
const openMarket = reload(state)
delete openMarket.pairOrder
const standard = quoteSet(openMarket,pair.id,'collector',false)!
assert.equal(standard.reason,'')
assert.equal(standard.price,Math.round((stronger.value+weaker.value)*1.25))
assert.match(quoteSet(openMarket,pair.id,'collector',true)!.reason,/#2 is Common/)
assert(reworkStock(openMarket,openMarket.shop.items[0],good))
assert(!sellSet(openMarket,standard))
const revised = quoteSet(openMarket,pair.id,'collector',true)!
assert.equal(revised.reason,'')
assert(revised.price > standard.price)
assert(sellSet(openMarket,revised))
assert(!sellSet(openMarket,revised))
const refused = quoteSet(state,pair.id,'collector',true)!
assert.match(refused.reason,/#2 is Common/)
assert(!sellSet(state,refused))
const risk = reload(state)
const damaged = risk.shop.items[0]
assert(!stockPass(risk.shop,risk.shop.items[1])) // no saved pass trace
assert(reworkStock(risk,damaged,{angle:0,turns:[],lift:0}))
assert(damaged.results.grind.score < weaker.results.grind.score)
assert(!reworkStock(risk,damaged,good))
assert.equal(risk.shop.stamina,s.stamina-6)
const saved = reload(state)
const item = saved.shop.items[0]
const offer = stockPass(saved.shop,item)!
assert.equal(offer.section,2)
assert.equal(offer.stamina,6)
assert.equal(offer.minutes,45)
assert.match(offer.text,/D2 07:45/)
saved.shop.stamina = 5
assert(!reworkStock(saved,item,good))
saved.shop.stamina = s.stamina
const original = reload(item)
assert(reworkStock(saved,item,good))
assert.equal(item.id,original.id)
assert.deepEqual(item.origin,original.origin)
assert.deepEqual(item.results.hammer,original.results.hammer)
assert.equal(item.results.grind.score,original.results.grind.score+12)
assert.equal(item.quality,'Fine')
assert.deepEqual(item.results,immediate.shop.items[0].results)
assert.equal(saved.shop.stamina,s.stamina-6)
assert.equal(saved.shop.xp,s.xp)
assert.deepEqual(saved.shop.stock,s.stock)
assert.equal(saved.shop.day,2)
assert.equal(saved.shop.shift.minute,465)
assert(!reworkStock(saved,item,good))
const ready = reload(saved)
assert(!stockPass(ready.shop,ready.shop.items[0]))
const high = quoteSet(ready,pair.id,'collector',true)!
assert.equal(high.reason,'')
assert.equal(high.price,110)
assert(sellSet(ready,high))
assert.equal(ready.silver,210)
assert.equal(ready.setSales[0].items[1].history[0].kind,'regrind')
assert(!sellSet(ready,high))
for (const weak of [true,false]) {
  const capped = smith()
  prepare(capped,weak)
  if (!weak) capped.shop.pending[0].challenges.hammer.ceiling = 1
  assert(resolveGrind(capped,1,{passes},()=>{}))
  const blade = capped.shop.items[0]
  assert(reworkStock(capped,blade,good))
  assert.equal(blade.quality,'Common')
}
console.log('Mara vs Tide Line, 22:00 vs 07:45, one stock retry, grade caps and a 110 silver pair passed')
