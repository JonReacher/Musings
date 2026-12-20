import assert from 'node:assert/strict'
import { acceptCommission, evaluatePatron, fitReport } from './career'
import { forge, reload, smith } from './campaign-fixture'
import { beginWork, resolveStage, timed } from './workpiece'
import { resolveGrind, reworkStock, stockPass } from './grind'
import { forecast } from './shift'
import { assemble } from './sets'
import { acceptPair, quoteSet, sellSet } from './set-trade'

const parts = [1,1,1,1]
const mara = smith()
mara.count = 1
assert(acceptCommission(mara,1))
const tide = smith()
assert(acceptCommission(tide,3))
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
  assert(beginWork(s,3,parts,state.signature,1,()=>{}))
  assert(resolveStage(state,s.serial,'hammer',weak ? ()=>({score:65,reasons:[],disposition:'continue',gradeCap:1}) : timed,undefined,()=>{}))
  assert(resolveStage(state,s.serial,'quench',timed,undefined,()=>{}))
  s.shift.minute = 1230
}
const state = smith()
state.regions = {woolford:4}
assert(acceptPair(state,true))
const fine = forge(state,3,parts,[80,80,80])
prepare(state)
const s = state.shop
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
const pair = assemble(s,[fine.id,weaker.id],'Oak and Ash')!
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
