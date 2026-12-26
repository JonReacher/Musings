import assert from 'node:assert/strict'
import { career } from './career-fixture.cjs'
import { crossing, evening } from './accounts-fixture'
import { lateWorld } from './replay-fixture'
import { blankCareer, newCareer } from './new-career'
import { rest, restBlock } from './shift'
import { beginWork, resolveStage, timed } from './workpiece'
import { saveVersion } from './career'
import { downloadSave, maxSaveBytes, parseSave, serializeSave } from './save-file'

const name = 'Mill & <oak>'
const date = Date.now()
const guided = { ...newCareer('guided'), version:saveVersion }
const accepted = structuredClone(guided)
accepted.shop.stock[2] = 6
accepted.shop.apprentice!.morning = 'forge'
const collected = structuredClone(guided)
delete collected.shop.apprentice!.morning
collected.shop.apprentice!.lessonCredit = true
collected.shop.apprentice!.nellVisit = 1
collected.travel = {destinations:['Wulfhamstead']}
collected.marketVisit = 1
const collection = {...blankCareer(), archive:[{m:16, f:0, initials:'A'}]}
const midway = crossing()
assert(beginWork(midway.shop,0,[1,1,1,1],midway.signature!,1,()=>{},midway.active))
assert(resolveStage(midway,midway.shop.serial,'hammer',timed,undefined,()=>{}))
for (const data of [collection, career(), guided, accepted, collected, midway, evening(), lateWorld()]) {
  const file = serializeSave({name, date, data})
  assert.deepEqual(parseSave(file), JSON.parse(JSON.stringify({name, date, data})))
}

const rested = newCareer()
assert(rest(rested))
const restored = parseSave(serializeSave({name,date,data:rested}))
assert.match(restBlock(restored.data.shop),/just woke/)

const valid = JSON.parse(serializeSave({name, date, data:guided}))
for (const invalid of [null, {}, guided, {...valid, game:'Other'}, {...valid, format:2}])
  assert.throws(()=>parseSave(JSON.stringify(invalid)))
assert.throws(()=>parseSave('{"game":'))
for (const change of [
  c=>c.version = saveVersion+1,
  c=>delete c.shop,
  c=>c.playMs = -1,
  c=>c.milestones = {designMs:{},renownMs:{},tierOpenedMs:{2:100}},
  c=>c.shop.handForged = -1,
  c=>c.shop.xpCurve = 99,
  c=>c.shop.standingWeek = {week:0,earned:{woolford:15}},
  c=>c.shop.standingWeek = {week:1,earned:{}},
  c=>c.shop.standingWeek = {week:0,earned:null},
  c=>c.shop.day = -1,
  c=>c.shop.stock[0] = 1e10,
  c=>c.shop.parts[0] = {},
  c=>c.shop.pending = [{}],
  c=>c.shop.apprentice.nellVisit = -1,
  c=>c.shop.apprentice.lessonCredit = 'false',
  c=>c.shop.shift.minute = 1e10,
  c=>c.shop.shift.justWoke = 'false',
  c=>c.shop.shift.queue = 'missing',
  c=>c.shop.items = [null],
  c=>c.archive.push({title:'<em>Bad record</em>'}),
  c=>c.shop.shift.message = 'unsafe"attribute',
  c=>c.customers = {buyers:[]},
  c=>c.shop.extra = JSON.parse('{"__proto__":{}}'),
]) {
  const file = structuredClone(valid)
  change(file.data)
  assert.throws(()=>parseSave(JSON.stringify(file)))
}
console.log('Portable saves preserved legacy, guided, cargo and late careers and rejected invalid files.')

// Count encoded bytes, even when the JSON contains non-ASCII text. The
// warning must come before a download URL or link can be created.
{
  let warned = false
  const original = Object.getOwnPropertyDescriptor(globalThis,'window')
  try {
    Object.defineProperty(globalThis,'window',{configurable:true,value:{confirm(message:string) {
      assert.match(message,/10 MiB import limit/)
      warned = true
      return false
    }}})
    assert.equal(downloadSave({name:'é'.repeat(maxSaveBytes/2),date,data:guided}),undefined)
    assert(warned)
  } finally {
    if (original) Object.defineProperty(globalThis,'window',original)
    else Reflect.deleteProperty(globalThis,'window')
  }
}
