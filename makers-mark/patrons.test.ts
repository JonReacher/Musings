import assert from 'node:assert/strict'
import {
  acceptCommission,
  commission,
  courtProof,
  deliver,
  evaluatePatron,
  offers,
  recordCommissionWork,
} from './career'
import { fresh, level } from './smithy'
import { init, rest } from './shift'
import { beginWork, resolveStage, timed, abandon } from './workpiece'
import { produce } from './toolGoods'
import { reputation } from './transactions'
const shop = fresh()
init(shop)
const state: any = {
  shop,
  silver: 0,
  archive: [],
  signature: null,
  count: 0,
  skill: 0,
  finish: 0,
  royal: false,
}
const save = () => recordCommissionWork(state)
assert(acceptCommission(state))
assert(!acceptCommission(state))
assert.equal(state.silver, 5)
while (level(shop) < 10) assert(produce(shop, 0, 1))
state.signature = { m: 16, initials: '' }
rest(state)
function start() {
  const job = commission(state)
  assert(beginWork(shop, job.type, [1, 1, 1, 1], state.signature, 1, save, job))
}
function finish() {
  start()
  for (const stage of ['hammer', 'quench', 'grind'] as const)
    assert(resolveStage(state, shop.serial, stage, timed, undefined, save))
  return shop.items[0]
}
function submit(item) {
  Object.assign(state, deliver(state, false, item))
  assert.throws(() => deliver(state, false, item))
}
start()
assert(abandon(shop, shop.serial, save))
assert(state.active.replacement)
const knife = finish()
assert.equal(level(shop), 12)
submit(knife)
assert.equal(state.silver, 25 + knife.value)
assert.equal(state.trust.osric, 2)
assert(acceptCommission(state))
const sword = finish()
const rough = { ...sword, results: { ...sword.results, quench: { score: 25 } } }
assert(evaluatePatron(state.active, rough).accepted)
assert(evaluatePatron(state.active, sword, state.active.due + 1).late)
submit(sword)
assert.equal(state.archive[0].referral, true)
assert(acceptCommission(state))
assert(!evaluatePatron(state.active, rough).accepted)
assert.equal(state.trust.mara, 2)
assert.equal(reputation(state, 'river-gate'), 4)
assert(!courtProof(state).ready)
const regional: any = {
  ...state,
  active: null,
  skill: 15,
  count: 10,
  regions: { bellminster: 6 },
  trust: { roan: 4 },
  archive: [],
}
const example = {
  ...sword,
  excellent: true,
  title: 'Winter',
  patronId: 'roan',
  referral: true,
  regionId: 'bellminster',
}
regional.archive = [example, example, example]
assert(!courtProof(regional).ready)
regional.archive = [example, { ...example, title: 'Tide' }, { ...example, title: 'First' }]
assert.equal(commission(regional).patronId, 'edric')
regional.trust.roan = 0
assert(!courtProof(regional).ready)
regional.royal = true
assert(offers(regional).some((j) => j.index === 8))
assert(offers(regional).some((j) => j.index === 2))
console.log('Paid knife, replacement, first sword, individual verdicts and court proof passed')

// Earn a court invitation through each regional route using claimed stock.
// A perfect repeat cannot replace a missing third distinct brief.
for (const index of [4, 5]) {
  const player: any = {
    shop: fresh(),
    silver: 0,
    signature: state.signature,
    finish: 0,
    count: 4,
    skill: 9,
    royal: false,
    archive: [{ patronId: 'iven', referral: true, title: 'Introduction', regionId: 'river-gate' }],
  }
  init(player.shop)
  function handOver(brief: number) {
    assert(acceptCommission(player, brief))
    const item = {
      ...sword,
      type: player.active.type,
      tier: 2,
      material: 5,
      quality: 'Masterwork',
      id: ++player.shop.serial,
    }
    player.shop.items.push(item)
    Object.assign(player, deliver(player, false, item))
  }
  handOver(2)
  for (let n = 0; n < 4; n++) handOver(index)
  assert(!courtProof(player).ready)
  handOver(3)
  assert(courtProof(player).ready)
  assert.match(commission(player).brief, index === 4 ? /Nell/ : /Roan/)
  handOver(8)
  assert(player.royal)
  handOver(8)
  assert.equal(player.archive[0].patronId, 'edric')
}
console.log('Two regional referrals, varied proof and repeat royal sales passed')
