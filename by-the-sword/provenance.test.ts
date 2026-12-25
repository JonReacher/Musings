import { takeLetter } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { rest } from './shift'
import { readFileSync } from 'node:fs'
import { deliver, evaluatePatron } from './career'
import { appearance, naming, restoreSerials } from './provenance'
import { swordNames } from './sword-names'
import { forge, reload, smith } from './campaign-fixture'

assert.deepEqual(swordNames, [...readFileSync('docs/SPECIAL_SWORDS.md','utf8')
  .matchAll(/^\| \d+ \| ([^|]+) \|$/gm)].map(m => m[1]))
assert.equal(new Set(swordNames).size, 60)
const parts = [2,1,1,1]
let state = smith()
for (const scores of [[100,89,100],[90,90,90],[100,100,100]]) {
  if (state.shop.stamina < 90) rest(state)
  assert(takeLetter(state, 6))
  const stock = forge(state, 0, parts, scores, state.active)
  const expected = appearance(stock)
  const before = state.silver
  state = reload(state)
  const piece = state.shop.items[0]
  assert.deepEqual(appearance(piece), expected)
  const terms = evaluatePatron(state.active, piece, state.shop.day)
  assert(terms.accepted)
  state = reload(deliver(state, false, piece))
  const receipt = state.archive[0]
  assert.equal(receipt.title, 'The Orchard')
  assert.equal(receipt.id, stock.id)
  assert.equal(receipt.appearanceVersion, 1)
  assert.deepEqual(receipt.origin.commission, stock.commission)
  assert.deepEqual(receipt.results, stock.results)
  assert.equal(receipt.history[0].owner, 'Lady Enid')
  assert.deepEqual(appearance(receipt), expected)
  assert.equal(state.silver, before + terms.paid)
  assert(terms.paid > 0)
  assert.throws(() => deliver(state, false, piece))
}
assert.match(state.archive[2].unnamed, /quench 89/)
assert.equal(state.archive[2].honor, undefined)
assert.equal(state.archive[2].quality, 'Fine')
assert.deepEqual(state.archive[1].honor, { rank:35, name:'Blue Heron' })
assert.equal(state.archive[0].honor.rank,36)
assert.equal(new Set(state.archive.slice(0,3).map(p => p.dealId)).size,3)
assert.deepEqual(state.archive[3], smith().archive[0])
state.shop.serial = 0
restoreSerials(state)
assert.equal(state.shop.serial, 3)
for (const [index, type, general] of [[6,0,1],[2,0,0],[4,3,0]]) {
  const s = smith()
  assert(takeLetter(s, index))
  const item = forge(s,type,parts,undefined,general ? undefined : s.active)
  const sale = deliver(s,false,item).archive[0]
  assert.equal(sale.quality,'Masterwork')
  assert(!sale.honor)
}
const s = smith()
assert(takeLetter(s,6))
const blade = forge(s,0,parts,undefined,s.active)
assert(!naming(s,s.active,{...blade,quality:'Fine'}).honor)
assert(!naming(s,{...s.active,occasion:undefined},blade).honor)
assert(!naming(s,{...s.active,patronId:'mara'},blade).honor)
assert(!naming(s,{...s.active,orderId:'other'},blade).honor)
assert.equal(naming(s,{...s.active,occasion:{firstRank:1}},blade).honor.rank,2)
const fullGroup = { archive: Array.from({length:10},(_,i)=>({honor:{rank:i+31}})) }
assert(!naming(fullGroup,s.active,blade).honor)
const apprentice = smith()
apprentice.shop.xp = smithingXP(76) // one level short of mastery for this Tier II blade
assert(takeLetter(apprentice,6))
const capped = forge(apprentice,0,parts,undefined,apprentice.active)
const unnamed = deliver(apprentice,false,capped).archive[0]
assert.equal(unnamed.quality,'Fine')
assert(!unnamed.honor)
assert.match(unnamed.unnamed,/skill and stage limits/)
blade.results.grind.score = 74
assert.throws(() => deliver(s,false,blade))
assert.equal(s.archive.length,1)
assert.equal(s.shop.items[0],blade)
console.log('Enid, original appearance, old records, naming limits and repeat transfers passed')
