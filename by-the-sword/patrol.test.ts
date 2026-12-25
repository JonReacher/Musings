import { takeLetter, possibleLetters } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { deliver, evaluatePatron, releaseBrief } from './career'
import { sendGift, settleGifts } from './gifts'
import { patrolSale, secondWatch } from './patrol'
import { advanceMinutes, advanceWork, init, rest } from './shift'
import { fresh } from './smithy'
import { calendarMinute, river, reputation } from './transactions'
import { beginWork, resolveStage, stages, timed } from './workpiece'
import { preset } from './forge-specs'
import { replayBout } from './sword-bout'

const reload = s => JSON.parse(JSON.stringify(s))
const stamp = {m:16,initials:''}
function forge(state, parts, intent = 1) {
  const shop = state.shop
  assert(beginWork(shop,0,parts,stamp,1,()=>{},state.active,preset(0,intent)))
  for (const stage of stages) assert(resolveStage(state,shop.serial,stage,timed,undefined,()=>{}))
  return shop.items[0]
}
function handover(intent = 1, parts = [1,6,6,6]) {
  const shop = fresh()
  Object.assign(shop,{xp:smithingXP(15), practice:1, items:[], stock:Array(9).fill(16)})
  init(shop)
  const state:any = {shop,signature:stamp,archive:[],count:2,skill:2,finish:2,silver:10}
  assert(takeLetter(state,2))
  const item = forge(state,parts,intent)
  assert(!state.patrol)
  const paid = deliver(state,false,item)
  assert.equal(paid.patrol!.itemId,item.id)
  assert.equal(paid.patrol!.orderId,paid.archive[0].orderId)
  assert.equal(paid.patrol!.sold,calendarMinute(shop))
  assert.equal(paid.patrol!.due,calendarMinute(shop)+360)
  assert.equal(paid.patrol!.win,replayBout(false,paid.archive[0]).film.win)
  assert.throws(()=>deliver(paid,false,item))
  return reload(paid)
}
const follow = state => possibleLetters(state).filter(j=>j.index === secondWatch)
for (const intent of [1,0]) {
  let state = handover(intent)
  const paid = reload(state)
  assert.equal(state.patrol.win, intent === 1)
  assert.equal(patrolSale(state)?.id,1)
  assert.equal(follow(state).length,0)
  assert(!takeLetter(state,secondWatch))
  advanceWork(state,359)
  state = reload(state)
  assert.equal(state.patrol.standing,undefined)
  assert.equal(follow(state).length,0)
  const before = reputation(state,river)
  advanceWork(state,1)
  state = reload(state)
  assert.equal(state.patrol.standing,intent ? 1 : -1)
  assert.equal(reputation(state,river),before + state.patrol.standing)
  assert.equal(follow(state).length,1)
  assert.equal(state.silver,paid.silver)
  assert.deepEqual(state.trust,paid.trust)
  assert.deepEqual(state.archive,paid.archive)
  assert.equal(follow(state)[0].cause,state.patrol.id)
  const uninterrupted = reload(paid)
  advanceWork(uninterrupted,360)
  assert.deepEqual(reload(uninterrupted),state)
  const sleeping = reload(paid)
  rest(sleeping)
  assert.deepEqual(reload(sleeping.patrol),state.patrol)
  for (let i=0;i<3;i++) {
    advanceMinutes(state,1440)
    state = reload(state)
    assert.equal(follow(state).length,1)
    assert.equal(reputation(state,river),before+state.patrol.standing)
  }
  const historical = reload(paid)
  delete historical.patrol
  rest(historical)
  assert.equal(follow(historical).length,0)
  assert.equal(historical.patrol,undefined)
  const unrelated = reload(paid)
  unrelated.archive[0].orderId = 'other'
  rest(unrelated)
  assert.equal(reputation(unrelated,river),before)
  assert.equal(follow(unrelated).length,0)
}
// At zero standing, a loss before a gift costs nothing. A loss after
// the courier arrives must cost one, even during one uninterrupted rest.
for (const early of [true,false]) {
  const run = handover(0)
  run.shop.shift.rep = 0
  const id = ++run.shop.serial
  run.shop.items.push({id,type:0,parts:[1,1,1,1],...stamp,results:{hammer:{score:80}}})
  if (!early) advanceMinutes(run,330)
  assert(sendGift(run,id,river,()=>{}))
  const split = reload(run)
  advanceMinutes(split,early ? 60 : 30)
  settleGifts(split)
  for (const state of [run,split]) {
    assert(rest(state))
    assert.equal(state.patrol.standing,early ? -1 : 0)
    assert.equal(reputation(state,river),early ? 1 : 2)
  }
  assert.deepEqual(reload(run),reload(split))
}
console.log('A lost patrol counted the earlier gift only. One rest matched stopping at the first report.')

const midnight = handover()
midnight.shop.shift.minute = 1200
midnight.patrol.sold = 1200
midnight.patrol.due = 1560
const split = reload(midnight)
advanceMinutes(split,359)
assert.equal(split.patrol.standing,undefined)
advanceMinutes(split,1)
assert.equal(split.patrol.standing,1)
rest(split)
rest(midnight)
assert.deepEqual(split,midnight)
console.log('A dated win or loss settles once on the due minute by work or sleep, independent of reload and replay')

// A mismatch can still be sold. Use those actual fittings, even if a
// different First Light is now at the front of the archive.
const different = handover(0,[1,1,6,1])
different.archive.unshift({...different.archive[0], id:8, orderId:'letter-7', parts:[1,1,1,1]})
different.shop.shift.rep = 0
rest(different)
assert.equal(different.patrol.standing,0)
assert.equal(follow(different).length,1)
assert.deepEqual(follow(different)[0].matchParts,[1,1,6,1])
assert.match(follow(different)[0].brief,/scout/)
different.shop.shift.rep = 3
advanceMinutes(different,1440)
assert.equal(different.shop.shift.rep,3)
assert.equal(different.patrol.standing,0)

let state = handover()
rest(state)
assert(takeLetter(state,secondWatch))
assert(!takeLetter(state,secondWatch))
state = reload(state)
assert.deepEqual(state.active.draft.parts,patrolSale(state)?.parts)
assert(releaseBrief(state,state.active))
assert.equal(follow(state).length,1)
assert(takeLetter(state,secondWatch))
const letter = state.active
assert.notEqual(letter.orderId,state.patrol.orderId)
assert.equal(letter.finish,2)
const item = forge(state,letter.matchParts)
assert(!evaluatePatron(letter,{...item, parts:[1,1,1,1]},state.shop.day).accepted)
assert(evaluatePatron(letter,item,state.shop.day).accepted)
state = reload(deliver(state,false,item))
assert.equal(state.archive[0].cause,state.patrol.id)
assert.equal(state.patrol.completed,letter.orderId)
assert.equal(patrolSale(state)?.id,1)
assert.equal(follow(state).length,0)
assert.deepEqual(possibleLetters(state).map(j=>j.title),['Tide Line'])
rest(state)
assert(takeLetter(state,3))
state = reload(deliver(state,false,forge(state,[1,1,1,1])))
rest(state)
assert(takeLetter(state,2))
const first = reload(state.patrol)
state = reload(deliver(state,false,forge(state,[1,1,1,1])))
rest(state)
assert.deepEqual(state.patrol,first)
assert.equal(follow(state).length,0)
assert.equal(patrolSale(state)?.id,1)
console.log('Second Watch matched the sale, preserved Tide Line and stayed complete after another First Light')
