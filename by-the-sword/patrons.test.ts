import { takeLetter, sampleLetter, possibleLetters } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { acceptedBriefs, forgeJob, selectJob, releaseBrief, courtProof, deliver, evaluatePatron, introductionFor, recordCommissionWork } from './career'
import { fresh, level } from './smithy'
import { patronTerms, villageTerms } from './job-terms'
import { init, rest, acceptOrder, matching, deliver as sendOrder } from './shift'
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
shop.stock[2] = 24
shop.stock[1] = 3
shop.stock[4] = 8
assert(!takeLetter(state))
while (level(shop) < 10) {
  if (shop.stamina < 8) assert(rest(state))
  assert(produce(shop, 0, 1))
}
const beforeOffer = [...shop.stock]
assert(takeLetter(state))
assert(!takeLetter(state))
assert.equal(state.silver, 5)
assert.deepEqual(shop.stock,beforeOffer)

state.signature = { m: 16, initials: '' }
rest(state)
function start() {
  const job = sampleLetter(state)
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
assert(!state.active.replacement)
assert.deepEqual([shop.stock[1],shop.stock[4]],[2,6])
const knife = finish()
assert.equal(level(shop), 11)
submit(knife)
assert.equal(state.silver, 25 + knife.value)
assert.equal(state.trust.osric, 2)
assert.equal(introductionFor(state,1),'Recommended by Osric')
assert.equal(introductionFor({...state,archive:[{...state.archive[0],referral:false}]},1),'')
assert.equal(introductionFor(state,2),'')
assert(!takeLetter(state)) // Osric's introduction cannot bypass the sword gate.
assert(rest(state))
assert(produce(shop,1,2))
assert.equal(level(shop),12)
assert(takeLetter(state))
const sword = finish()
const rough = { ...sword, results: { ...sword.results, quench: { score: 25 } } }
assert(evaluatePatron(state.active, rough).accepted)
assert(evaluatePatron(state.active, sword, state.active.due + 1).late)
const introduction = 'Lady Mara wrote to me about Last Crossing, the sword you made for her brother. '
const ordinary = sampleLetter({count:2, archive:[]})
for (const unrelated of [
  {patronId:'osric', title:'Last Crossing', referral:true},
  {patronId:'mara', title:'Another sword', referral:true},
  {patronId:'mara', title:'Last Crossing', referral:false, standing:2, trustGain:2},
]) assert.deepEqual(sampleLetter({count:2, archive:[unrelated], trust:{mara:9}}),ordinary)
for (const outcome of ['recommended', 'rough', 'late', 'legacy']) {
  const copy = structuredClone(state)
  if (outcome === 'rough') copy.shop.items[0] = rough
  if (outcome === 'late') copy.shop.day = copy.active.due + 1
  const sold = deliver(copy, false, copy.shop.items[0])
  assert.equal(sold.archive[0].client, 'Lady Mara')
  if (outcome === 'legacy') delete sold.archive[0].referral
  const reloaded = JSON.parse(JSON.stringify(sold))
  const expected = {...ordinary, brief:(outcome === 'recommended' ? introduction : '') + ordinary.brief}
  assert.deepEqual(sampleLetter(reloaded), expected)
  assert(takeLetter(reloaded, 2))
  assert.deepEqual(sampleLetter(JSON.parse(JSON.stringify(reloaded))), {...expected, due:copy.shop.day + 2})
  assert(!takeLetter(reloaded, 2))
  assert.equal(reloaded.silver, sold.silver)
  assert.equal(possibleLetters({...sold, count:4})[0].brief, ordinary.brief)
}
console.log('First Light remembers only a recorded Last Crossing referral, with identical terms after reload')
submit(sword)
assert.equal(state.archive[0].referral, true)
assert(takeLetter(state))
assert(!evaluatePatron(state.active, rough).accepted)
assert.equal(state.trust.mara, 2)
assert.equal(reputation(state, 'river-gate'), 2)
assert(!courtProof(state).ready)
const regional: any = {
  ...state,
  shop:structuredClone(shop),
  active: null,
  skill: 15,
  count: 10,
  regions: { bellminster: 6 },
  trust: { roan: 4 },
  archive: [],
}
regional.shop.xp = smithingXP(77)
regional.shop.end = 3
regional.shop.shift.rep = 15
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
assert.equal(sampleLetter(regional).patronId, 'edric')
regional.trust.roan = 0
assert(!courtProof(regional).ready)
regional.royal = true
assert(possibleLetters(regional).some((j) => j.index === 8))
assert(possibleLetters(regional).some((j) => j.index === 2))
console.log('Paid knife, consumed materials, first sword, individual verdicts and court proof passed')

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
  player.shop.xp = smithingXP(77)
  player.shop.end = 3
  init(player.shop).rep = 15
  function handOver(brief: number) {
    assert(takeLetter(player, brief))
    const item = {
      ...sword,
      commission: undefined,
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
  assert.match(sampleLetter(player).brief, index === 4 ? /Nell/ : /Roan/)
  handOver(8)
  assert(player.royal)
  handOver(8)
  assert.equal(player.archive[0].patronId, 'edric')
}
console.log('Two regional referrals, varied proof and repeat royal sales passed')

// Quotes reflect earned standing and the same introduction saved on the receipt.
const sample = { ...sword, type: 0, tier: 2, material: 5, quality: 'Masterwork' }
const maraBrief = { ...sampleLetter({count:1, archive:[]}), due:4 }
for (const [day, score, expected] of [[4,75,2],[4,74,1],[5,100,1]]) {
  const results = {...sample.results, quench:{score}}
  const r = evaluatePatron(maraBrief,{...sample,results},day)
  assert.equal(r.standing, expected)
  assert.equal(r.strong,expected===2)
  assert.equal(r.verdict.includes('tell my household what fine work you do'),r.strong)
  assert.equal(r.verdict.includes('recommend you to Quartermaster Iven'),r.strong)
}
const rejected = evaluatePatron(maraBrief,{...sample,type:3},1)
assert.equal(rejected.standing,0)
assert.doesNotMatch(rejected.verdict,/fine work|recommend|send/i)
assert.match(state.archive[1].verdict,/send Lady Mara/)
assert.match(state.archive[0].verdict,/recommend you to Quartermaster Iven/)
const patrol = {...ordinary, due:4}
const patrolBlade = {...sample, commission:patrol, parts:patrol.request!.parts, plan:patrol.request,
  finished:{values:patrol.request!.values,temper:82}}
for (const [day, score] of [[4,40],[4,74],[4,75],[5,100]]) {
  const results = {hammer:{score}, quench:{score:100}, grind:{score:82,reasons:['base-late']}}
  const r = evaluatePatron(patrol,{...patrolBlade,results},day)
  assert(r.accepted)
  assert.equal(r.standing,day===4 && score>=75 ? 2 : 1)
  assert.doesNotMatch(r.verdict,/fine work|tell the watch|recommend|lingered/)
  assert.match(r.praise,/tell the watch what fine work you do/)
  if (score<75) assert.equal(r.verdict,'I’ll take it. Next time, keep the shape more even.')
}
console.log('Referral, delivery feedback, separate patrol praise, late delivery and rejection passed')

// Same customer and family, separate paid work and separate receipts.
const multi: any = {shop:fresh(), signature:state.signature, silver:0, archive:[], count:4, skill:4, finish:0}
const s = multi.shop
Object.assign(s, {xp:smithingXP(50), stamina:120, practice:1, items:[], stock:Array(9).fill(8)})
init(s)
const persist = () => recordCommissionWork(multi)
assert(takeLetter(multi, 2))
const sea = multi.active
assert(beginWork(s,0,[1,6,6,6],multi.signature,1,persist,sea))
assert(resolveStage(multi,1,'hammer',timed,undefined,persist))
assert(takeLetter(multi, 3))
const parade = multi.active
assert(!takeLetter(multi, 2))
assert.equal(acceptedBriefs(multi).length,2)
assert.notEqual(parade.orderId,sea.orderId)
assert.equal(s.pending.length,0)
assert.equal(s.held[0][0].id,1)
assert(beginWork(s,0,[1,1,1,1],multi.signature,1,persist,parade))
const paidMaterials = [...s.stock]
selectJob(multi,sea)
assert.equal(forgeJob(multi),sea)
assert.equal(s.pending[0].stage,'quench')
assert(!releaseBrief(multi,parade))
assert(!resolveStage(multi,2,'hammer',timed,undefined,persist))
for (const stage of ['quench','grind'] as const) assert(resolveStage(multi,1,stage,timed,undefined,persist))
selectJob(multi,parade)
assert.throws(()=>deliver(multi,false,s.items[0]), /another commission/)
assert.equal(s.items.length,1)
assert.equal(s.stamina,40)
rest(multi)
for (const stage of ['hammer','quench','grind'] as const) assert(resolveStage(multi,2,stage,timed,undefined,persist))
assert.deepEqual(s.stock,paidMaterials)
Object.assign(multi,deliver(multi,false,s.items[0]))
assert.equal(multi.active,sea)
assert.equal(s.items[0].commission.orderId,sea.orderId)
Object.assign(multi,deliver(multi,false,s.items[0]))
assert.equal(acceptedBriefs(multi).length,0)
assert.deepEqual(multi.archive.map(item=>item.id),[1,2])
assert(takeLetter(multi,3))
assert(releaseBrief(multi,multi.active))
assert(takeLetter(multi,3))
assert.notEqual(multi.active.orderId,parade.orderId)
console.log('Independent briefs, two paid reservations, safe switching and correct receipts passed')

s.shift.rep=10
s.shift.relations[2]=1
const order:any={id:3}
s.shift.orders.push(order)
assert(acceptOrder(s,order))
assert(!acceptOrder(s,order))
selectJob(multi,order)
assert.equal(forgeJob(multi),order)
const guard={...sword, type:0, parts:[1,2,1,1], quality:'Common', value:10}
s.items.push({...guard,id:3,commission:multi.active}, {...guard,id:4,commission:undefined},
  {...guard,id:5,commission:order,value:20})
assert.deepEqual(matching(s,3).map(a=>a.id),[5,4])
assert(sendOrder(multi,order))
assert(!sendOrder(multi,order))
assert.deepEqual(s.items.map(a=>a.id),[3,4])
assert.equal(s.shift.deliveries[0].items[0].id,5)
console.log('Village delivery prioritizes the linked sword and leaves other commissions alone')

// The unaccepted offer moves with the calendar. A saved agreement keeps
// its own date, deposit, balance and finish even when delivered late.
const letters = {...regional, shop:structuredClone(regional.shop), archive:[
  {patronId:'enid'}, {patronId:'steward'}, {patronId:'iven',referral:true},
]}
const open = possibleLetters(letters)
assert.deepEqual(open.map(j=>j.index).sort(),[2,3,4,5,6,7,8])
const examples = [
  sampleLetter({count:0,archive:[]}), sampleLetter({count:1,archive:[]}), ...open,
]
for (const job of examples) {
  const before = structuredClone(job)
  const due = 10 + job.days - 1
  const quote = patronTerms(job,10).join(' ')
  assert(quote.includes('Due day '+due+' if accepted today'))
  assert(quote.includes(job.fee+' silver'))
  assert(quote.includes(job.minimum ? '≥ '+job.minimum : 'no minimum'))
  assert(quote.includes(job.index === 0 ? 'one signed knife' : job.index === 4 ? 'one signed dagger' : 'one signed sword'))
  assert.equal(quote.includes('Masterwork required'),job.index===8)
  assert.equal(quote.includes('deposit on acceptance'),!!job.deposit)
  assert(patronTerms(job,11).join(' ').includes('Due day '+(due+1)))
  const active = {...job,due}
  const onTime = patronTerms(active,due).join(' ')
  const late = patronTerms(active,due+1).join(' ')
  assert(onTime.includes('Due day '+due+' · '))
  assert.equal(onTime.includes('deposit received'),!!job.deposit)
  assert(onTime.includes((job.fee-job.deposit)+' silver plus stock value on delivery'))
  assert.match(onTime,/Optional · \+5 silver for .* on time/)
  assert.doesNotMatch(late,/Optional · \+5|if accepted today/)
  assert.match(late,/No finish bonus or trust/)
  assert.deepEqual(job,before)
}
for (const [id,goods] of ['100 nails','24 horseshoes','3 marked daggers','1 sword with a Swept guard'].entries()) {
  const copy = structuredClone(s)
  copy.shift.orders = [{id}]
  copy.shift.relations[id] = 2
  const order = copy.shift.orders[0]
  const offer = villageTerms(copy,order).lines.join(' ')
  assert(offer.includes(goods))
  assert(offer.includes(id < 2 ? 'Forge → Tools' : 'Common or better'))
  assert(acceptOrder(copy,order))
  assert(offer.includes(order.pay+' silver on delivery'))
  assert(offer.includes('end of day '+(order.due-1)+' if accepted today'))
  copy.shift.relations[id]++
  copy.day++
  assert.equal(villageTerms(copy,order).lines.join(' '),offer.replace(' if accepted today',''))
}
console.log('Patron terms and all four village orders retain their actual dates and prices after acceptance')
