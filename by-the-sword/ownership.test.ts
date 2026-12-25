import { takeLetter, takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { forge, reload, smith } from './campaign-fixture'
import { newCareer } from './new-career'
import { customerWorld } from './customers'
import { deliver } from './career'
import { customerQuotes, sellToCustomer, requestFor, requestFits, declineRequest, deliverRequest } from './customer-trade'
import { introduce, invited, propose } from './referrals'
import { advanceMinutes, rest } from './shift'
import { appearance, restoreSerials } from './provenance'
import { collection } from './set-trade'
import { currentOwner, resaleBids, arrangeResale, resaleFunds } from './ownership'

const buyer = (s,id:string) => s.customers.buyers.find(b => b.id === id)!
const leof = s => buyer(s,'leof')
const iven = s => buyer(s,'iven')
const start = newCareer('independent',22)
start.signature = {m:16,initials:'A'}
Object.assign(start.shop,{xp:smithingXP(12),stock:Array(9).fill(32)})
forge(start,3,[1,1,1,1])
assert(sellToCustomer(start,customerQuotes(start,buyer(start,'nell'))[0]))
assert(introduce(start,propose(start,'nell','leof')!))
rest(start)
const sword = forge(start,0,[1,1,1,6],[90,89,75])
assert(sellToCustomer(start,customerQuotes(start,leof(start))[0]))
const receipt = reload(leof(start).sale)
assert.equal(receipt.id,sword.id)
assert.deepEqual(resaleBids(start,receipt),[])

const kept = reload(start)
advanceMinutes(kept,1440)
const before = reload(kept)
const [bid] = resaleBids(kept,receipt)
assert.equal(bid.toId,'iven')
assert.equal(currentOwner(kept,receipt),'Leof')
assert(!requestFor(kept,iven(kept))?.copy)
assert.deepEqual(kept,before)
const split = reload(start)
advanceMinutes(split,120)
const sold = reload(split)
advanceMinutes(sold,1320)
assert.deepEqual(resaleBids(sold,receipt),[bid])
assert(arrangeResale(sold,bid))
assert.equal(currentOwner(sold,receipt),iven(sold).name)
assert.deepEqual(leof(sold).sale,receipt)
assert.deepEqual(appearance(collection(sold)[0]),appearance(sword))
assert.equal(collection(sold).length,2)
assert.equal(sold.silver,kept.silver)
assert.deepEqual(sold.accounts,kept.accounts)
assert.equal(sold.dealSerial,3)
assert.equal(resaleFunds(sold,iven(sold)),iven(sold).budget-bid.price)
assert.equal(resaleFunds(sold,leof(sold)),leof(sold).budget+bid.price)
assert.deepEqual(sold.customers.invitations,kept.customers.invitations)
assert.deepEqual(sold.shop,kept.shop)
assert.deepEqual(resaleBids(sold,receipt),[])
assert(!arrangeResale(reload(sold),bid))
console.log('Seed 22 · Leof kept #2 or sold it to Iven. One owner and no second smith payment across split time.')

// The bid follows the piece. Only a straight sword with a good hammer score
// interests Iven, and an accepted job cannot be silently replaced.
for (const change of [
  s => leof(s).sale.parts[0] = 6,
  s => leof(s).sale.results.hammer.score = 74,
  s => leof(s).sale.m = null,
  s => leof(s).sale.id = 10,
  s => leof(s).sale.history[0].owner = 'Another owner',
  s => delete leof(s).sale.history,
  s => leof(s).contacts.splice(2,1),
  s => iven(s).budget = 10,
  s => s.shop.equipped = sword.id,
  s => s.shop.shift.deliveries = [{items:[sword]}],
  s => s.shipments = [{item:sword}],
  s => s.shop.pending = [sword],
  s => s.shop.items.push(sword),
  s => s.shop.sets = [{id:1,members:[sword.id,9]}],
  s => s.archive.push(receipt),
  s => assert(takeRequest(s,requestFor(s,iven(s))!)),
  s => assert(takeLetter(s,2)),
  s => assert(declineRequest(s,requestFor(s,iven(s))!)),
  s => rest(s),
]) {
  const stale = reload(kept)
  change(stale)
  const unchanged = structuredClone(stale)
  assert(!arrangeResale(stale,bid))
  assert.deepEqual(stale,unchanged)
}

const copy = requestFor(sold,iven(sold))!
assert.deepEqual(copy.copy?.parts,sword.parts)
assert.equal(copy.evidence?.dealId,'deal-3')
assert.equal(copy.evidence?.itemId,receipt.id)
assert.equal(copy.minimum,90)
assert.deepEqual(requestFor(sold,leof(sold)),requestFor(kept,leof(kept)))
assert(!iven(sold).sale)
const passed = reload(sold)
assert(declineRequest(passed,copy))
assert.deepEqual(requestFor(passed,iven(passed)),requestFor(kept,iven(kept)))
assert(!takeRequest(passed,copy))
assert.equal(currentOwner(passed,receipt),iven(passed).name)
assert(takeRequest(sold,copy))
const resumed = reload(sold)
assert.deepEqual(requestFor(resumed,iven(resumed)),copy)
assert(declineRequest(resumed,copy))
assert(!requestFor(resumed,iven(resumed))?.copy)

// An open introduction is paused, not consumed by dealing with the owner.
const invitedFirst = reload(kept)
assert(introduce(invitedFirst,propose(invitedFirst,'leof','iven')!))
assert(invited(invitedFirst,'iven'))
const prior = requestFor(invitedFirst,iven(invitedFirst))!
const evidence = reload(invitedFirst.customers.invitations)
assert(arrangeResale(invitedFirst,bid))
assert(!invited(invitedFirst,'iven') && !takeRequest(invitedFirst,prior))
assert(declineRequest(invitedFirst,copy))
assert(invited(invitedFirst,'iven'))
assert.deepEqual(requestFor(invitedFirst,iven(invitedFirst)),prior)
assert.deepEqual(invitedFirst.customers.invitations,evidence)

rest(sold)
sold.shop.serial = 0
sold.dealSerial = 0
restoreSerials(sold)
assert.equal(sold.shop.serial,2)
assert.equal(sold.dealSerial,3)
forge(sold,0,[1,1,1,1])
assert.match(requestFits(sold,copy)[0].reason,/Stepped pommel/)
rest(sold)
const twin = forge(sold,0,sword.parts)
assert.equal(twin.id,4)
const duplicate = reload(sold)
duplicate.shop.items[0].id = sword.id
assert.match(requestFits(duplicate,copy)[0].reason,/different sword/)
assert(!deliverRequest(duplicate,requestFits(duplicate,copy)[0]))
const fit = requestFits(sold,copy)[0]
assert(!fit.reason)
assert(deliverRequest(sold,fit))
assert(!deliverRequest(reload(sold),fit))
assert.equal(sold.silver,kept.silver+copy.price)
assert.equal(iven(sold).sale.id,twin.id)
assert.equal(iven(sold).sale.dealId,'deal-4')
assert.deepEqual(iven(sold).sale.agreement.terms,copy)
assert.deepEqual(iven(sold).sale.history.map(h=>h.dealId),['deal-4'])
assert.deepEqual(leof(sold).sale,receipt)
assert.equal(collection(sold).filter(p=>p.id===sword.id).length,1)
rest(sold)
assert(!requestFor(sold,iven(sold))?.copy)
console.log('Decline and release restored ordinary work. A matching sword cost materials and settled once under its own ID.')

// A second transaction must use the remaining purse. Refusing the copy
// frees the bidder to consider new work without refunding the resale.
const two = reload(kept)
rest(two)
const other = requestFor(two,leof(two))!
assert(takeRequest(two,other))
forge(two,0,[1,1,1,1])
assert(deliverRequest(two,requestFits(two,other)[0]))
rest(two)
const later = leof(two).repeats[0]
const secondBid = resaleBids(two,later)[0]
assert.equal(secondBid.toId,'iven')
assert(arrangeResale(two,resaleBids(two,receipt)[0]))
assert(declineRequest(two,requestFor(two,iven(two))!))
assert.equal(resaleFunds(two,iven(two)),40)
assert(!arrangeResale(two,secondBid))
assert.equal(currentOwner(two,later),'Leof')
assert.deepEqual(resaleBids(two,later),[])

// Use actual named commissions, including the one where the paying patron
// never owned the blade. A new mark cannot change the old render record.
for (const index of [6,1]) {
  const s = smith()
  s.shop.independent = {}
  s.customers = customerWorld(22)
  assert(takeLetter(s,index))
  const piece = forge(s,0,[index===6 ? 2 : 1,1,1,1],undefined,s.active)
  Object.assign(s,deliver(s,false,piece))
  const first = reload(s.archive[0])
  if (index === 6) assert.deepEqual(first.honor,{rank:35,name:'Blue Heron'})
  else assert.deepEqual([first.client,first.firstOwner],['Lady Mara','Mara’s brother'])
  rest(s)
  const before = reload(s)
  const offer = resaleBids(s,first).find(b => b.toId === 'agnes')!
  assert.equal(offer.from,first.firstOwner)
  assert.equal(offer.fromId,index === 6 ? 'enid' : 'mara-brother')
  assert(arrangeResale(s,offer))
  s.signature = {m:3,initials:'B'}
  const after = reload(s)
  assert.deepEqual(after.archive,before.archive)
  assert.deepEqual(after.trust,before.trust)
  assert.deepEqual(after.regions,before.regions)
  assert.equal(after.silver,before.silver)
  assert.equal(after.count,before.count)
  assert.equal(currentOwner(after,first),buyer(after,'agnes').name)
  const copy = requestFor(after,buyer(after,'agnes'))!
  assert.equal(copy.copy?.name,first.honor.name)
  assert(takeRequest(after,copy))
  const replica = forge(after,0,first.parts,[90,75,70])
  assert.notEqual(first.id,replica.id)
  assert(deliverRequest(after,requestFits(after,copy)[0]))
  const second = buyer(after,'agnes').sale
  assert.equal(second.honor,undefined)
  assert.equal(second.m,3)
  assert.equal(second.initials,'B')
  assert.deepEqual(second.parts,first.parts)
  assert.deepEqual(after.archive,before.archive)
  assert.deepEqual(appearance(first),appearance(collection(after).find(p=>p.id===piece.id)))
  console.log(first.client,'paid ·',offer.from,'sold',first.honor.name,'to',offer.to,'· copy #'+replica.id,'kept its own mark.')
}

// Hold the workshop, route and scores fixed. Iven's first need can favor
// the straight blade or a flax grip. A fourth tie can bring in another bid.
function fromWharf(seed:number, grip:number) {
  const s = newCareer('independent',seed)
  s.signature = {m:16,initials:'A'}
  s.travel = {destinations:['Hrafnaburh']}
  Object.assign(s.shop,{xp:smithingXP(12),stock:Array(9).fill(12)})
  forge(s,0,[1,1,grip,6])
  assert(sellToCustomer(s,customerQuotes(s,leof(s))[0]))
  rest(s)
  return s
}
let quiet = 0, competing = 0, changed = 0
for (let seed=0; seed<512; seed++) {
  const s = fromWharf(seed,1)
  const bids = resaleBids(s,leof(s).sale)
  assert.deepEqual(resaleBids(reload(s),leof(s).sale),bids)
  const other = fromWharf(seed,6)
  const flax = resaleBids(other,leof(other).sale)
  if (bids.some(b=>b.toId==='iven') !== flax.some(b=>b.toId==='iven')) changed++
  if (!bids.length) {
    quiet++
    assert(requestFor(s,leof(s)))
    continue
  }
  if (bids.length>1) competing++
  for (const bid of bids) {
    const chosen = reload(s)
    assert(arrangeResale(chosen,bid))
    assert.equal(currentOwner(chosen,leof(s).sale),bid.to)
    assert.equal(chosen.silver,s.silver)
    assert(resaleFunds(chosen,buyer(chosen,bid.toId)) >= 0)
    assert(requestFor(chosen,buyer(chosen,bid.toId))?.copy)
    for (const stale of bids) assert(!arrangeResale(chosen,stale))
    assert.equal(chosen.customers.resales.length,1)
  }
}
assert(quiet && competing && changed)
console.log('512 wharf careers · chestnut grip ·',quiet,'without bids ·',competing,'with competing bids · flax changed Iven’s decision in',changed)
