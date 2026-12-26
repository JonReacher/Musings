import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { fresh, migrate } from './smithy'
import { beginWork, resolveStage, timed } from './workpiece'
import { init, advance, minutesPerSecond } from './shift'
import { calendarMinute, claimItem, reputation, river } from './transactions'
import { fit, known, namedContact, place, sendGift, settleGifts, stock } from './gifts'

const shop = fresh()
Object.assign(shop, { xp: smithingXP(160), stamina: 160, end: 8, practice: 1 })
shop.stock.fill(12)
init(shop)
let state: any = { shop, archive: [], silver: 20, skill: 0, royal: false }
let saved = '',
  writes = 0
function save() {
  saved = JSON.stringify(state)
  writes++
}
function reload() {
  state = JSON.parse(saved)
  init(migrate(state.shop))
}
const market = place('woolford')!,
  estate = place('ashwick')!
assert.equal(stock(state).length, 0)
assert(beginWork(shop, 3, [1, 1, 1, 1], { m: 16, initials: 'RG' }, 4, save))
for (const stage of ['hammer', 'quench', 'grind'] as const)
  assert(resolveStage(state, 1, stage, timed, undefined, save))
const [piece, other, repeat, reserved] = stock(state)
reserved.commission = { orderId: 'letter-1' }
shop.equipped = piece.id
assert(!known(state, estate))
assert.equal(namedContact(state, market), undefined)
assert.equal(namedContact(state, estate), undefined)
assert(!fit({ ...piece, results: { grind: { score: 69 } } }, market).good)
writes = 0
assert(!sendGift(state, piece.id, estate.id, save))
assert(!sendGift(state, reserved.id, market.id, save))
state.silver = 2
assert(!sendGift(state, piece.id, market.id, save))
assert.equal(shop.equipped, piece.id)
assert.equal(writes, 0)
state.silver = 20
const sent = sendGift(state, piece.id, market.id, save)!
assert.equal(sent.item, piece)
assert.equal(namedContact(state, market), undefined)
assert.equal(shop.equipped, null)
assert.equal(state.silver, 17)
assert(!claimItem(shop, piece.id))
assert(!sendGift(state, other.id, market.id, save))
assert.equal(writes, 1)
reload()
assert(!sendGift(state, piece.id, 'bellminster', save))
assert.deepEqual(state.shipments[0].item, JSON.parse(JSON.stringify(piece)))
assert(sendGift(state, other.id, 'bellminster', save))
assert.equal(state.silver, 12)
assert.equal(state.accounts.expenses,-8)
assert.equal(state.accounts.sales,0)
advance(state, (sent.arrival - calendarMinute(state.shop) - 1) / minutesPerSecond)
assert(!settleGifts(state))
// An older save can still be between arrival and reply. Answer it once.
const arrived = JSON.parse(JSON.stringify(state))
arrived.shop.shift.minute++
arrived.shipments[0].status = 'arrived'
assert(settleGifts(arrived))
assert(!settleGifts(arrived))
advance(state, 1 / minutesPerSecond)
assert.deepEqual(state.shipments,arrived.shipments)
save()
reload()
assert(!settleGifts(state))
assert.equal(reputation(state, market.id), 2)
assert.equal(reputation(state, estate.id), 1)
assert(known(state, estate))
assert.equal(namedContact(state, market), market.contact)
assert.equal(namedContact(state, estate), estate.contact)
assert.equal(state.shipments[0].patronId, 'nell')
assert.match(state.shipments[0].reply, /Lady Enid/)
assert.equal(state.shipments[1].status, 'sent')
assert(!sendGift(state, repeat.id, market.id, save))
save()
reload()
assert(!settleGifts(state))
assert(!claimItem(state.shop, piece.id))
assert.equal(state.silver, 12)
advance(state, 1440 / minutesPerSecond)
assert(!settleGifts(state))
assert.match(state.shipments[1].reply, /town stores/)
assert.equal(reputation(state, 'bellminster'), 0)
assert(!known(state, place('highcourt')!))
assert(sendGift(state, repeat.id, market.id, save))
advance(state, market.minutes / minutesPerSecond)
assert(!settleGifts(state))
save()
reload()
assert(!settleGifts(state))
assert.equal(reputation(state, market.id), 3)
assert.equal(reputation(state, estate.id), 1)
assert.equal(reputation(state, river), 0)
assert.equal(state.silver, 9)
assert.equal(state.skill, 0)
assert(!state.royal)
assert.equal(state.archive.length, 0)
console.log(
  'Gift ownership, fees, arrival, replies, introductions, repeat credit and reload passed',
)
