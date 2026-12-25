import { clearUnsigned, takeLetter, passLetter, possibleLetters } from './commission-fixture'
import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { assistants, worker } from './assistants'
import { forge, reload } from './campaign-fixture'
import { sendGift, settleGifts } from './gifts'
import { summerEve } from './integration-fixture'
import { workshop } from './replay-fixture'
import { parseSave, serializeSave } from './save-file'
import { until } from './seasons-fixture'
import { advanceMinutes, rest, eligible } from './shift'
import { careerKey, slotsKey } from './storage'
import { preview } from './succession'
import { handOver } from './succession-save'
import { localStock, weeklyStock } from './supplies'
import { stable } from './trade-trips'

const portable = data => parseSave(serializeSave({name:'Last night of spring',date:1,data})).data
const plain = [1,1,1,1]

// The first good gift earns enough standing for Edwin. Saving at the
// courier's arrival must not be a condition of getting tomorrow's visit.
for (const departure of [1350,1380,1381]) {
  const state = workshop(59) // Edwin wins the expanded sender draw when eligible.
  state.silver = 1
  until(state,21)
  clearUnsigned(state)
  const sword = forge(state,0,plain)
  until(state,21,departure)
  assert(sendGift(state,sword.id,'river-gate',()=>{}))
  const split = portable(state)
  advanceMinutes(split,60)
  assert(!settleGifts(split))
  const resumed = portable(split)
  for (const run of [state,resumed]) {
    assert(rest(run))
    assert(!settleGifts(run))
    assert.equal(run.shop!.shift.rep,2)
    assert.equal(run.shipments![0].status,'answered')
    assert.equal(run.shop!.shift.orders.some(o=>o.patronId==='edwin'),departure<=1380,
      'Only gifts delivered by midnight count toward the morning visit')
  }
  assert.deepEqual(reload(state),reload(resumed))
  if (departure>1380) {
    until(resumed,23)
    assert(eligible(resumed.shop,1))
  }
}
console.log('A River Gate gift at 23:30 or midnight brought Edwin. At 00:01 he waited. Sleep and reload agreed.')

// Both careers start with the same six riders, a missed village order,
// two couriers arriving together, a gift and a commissioned pair en route.
for (const late of [false,true]) {
  const {state,trips} = summerEve(late)
  const original = reload(state)
  const store = new Map<string,string>()
  assert(handOver(state,preview(state,1,17)!,{
    getItem:k=>store.get(k) ?? null, setItem:(k,v)=>store.set(k,v),
  }).ok)
  const recovery = JSON.parse(store.get(slotsKey)!)[0].data
  assert.deepEqual(recovery,original)
  const auto = JSON.parse(store.get(careerKey)!)
  assert.deepEqual(auto,reload(state))
  const {shop,silver} = auto
  const proceeds = trips.reduce((sum,q)=>sum+q.income,0)
  assert.deepEqual(stable(shop),{horses:6,wagons:2,freeHorses:0,freeWagons:0})
  assert.equal(localStock(shop).metal,0)
  assert.equal(weeklyStock(shop,'Wulfhamstead')!.metal,0)
  assert.equal(accounts(auto).prepaid,9)
  assert.equal(accounts(auto).debt,146)
  assert.equal(auto.accounts.deposits,6)

  assert(rest(state))
  assert(rest(recovery))
  advanceMinutes(auto,59)
  assert.equal(auto.archive.length,original.archive.length)
  const arrival = portable(auto)
  advanceMinutes(arrival,1)
  assert.equal(arrival.silver,silver-(late?24:0))
  const [mara,iven] = arrival.archive
  assert.deepEqual([mara.id,mara.paid,mara.trustGain],[8,199,2])
  assert.deepEqual([iven.id,iven.paid,iven.trustGain],[7,late?212:217,late?0:2])
  assert.equal(arrival.patrol!.due,21*1440+(late ? 360 : 359))
  assert.equal(accounts(arrival).prepaid,6)
  assert.equal(stable(arrival.shop).freeHorses,1)

  const pair = portable(arrival)
  advanceMinutes(pair,144)
  assert.equal(pair.silver,silver-24+mara.paid!+iven.paid!)
  assert.equal(pair.setSales!.length,1)
  assert.deepEqual(pair.setSales![0].items.map(i=>i.id),[2,3])
  assert.equal(accounts(pair).cargo,trips.slice(2).reduce((sum,q)=>sum+q.income,0))
  assert.equal(accounts(pair).prepaid,4)
  const morning = portable(pair)
  advanceMinutes(morning,215)
  assert.equal(morning.patrol!.standing,undefined)
  assert(rest(morning))
  assert.deepEqual(portable(morning),portable(state))

  for (const run of [morning,recovery]) {
    const s = run.shop
    assert.equal(run.silver,silver+proceeds-24)
    assert.equal(run.accounts.wages,-24)
    assert.equal(run.accounts.opening+accounts(run).change,run.silver)
    assert.equal(s.shift.relations[0],-1)
    assert.deepEqual(s.seasons.map(w=>w.town),['Acworth'])
    assert.equal(localStock(s).metal,2)
    assert.equal(weeklyStock(s,'Wulfhamstead')!.metal,3)
    assert.equal(s.stock[2],original.shop.stock[2]+7)
    assert.deepEqual(stable(s),{horses:6,wagons:2,freeHorses:6,freeWagons:2})
    assert(assistants.every(p=>!worker(s,p).queue.length))
    assert.equal(accounts(run).cargo+accounts(run).prepaid,0)
    assert.equal(accounts(run).debt,146)
    assert.deepEqual(s.items.map(i=>i.id),[1])
    assert.deepEqual(run.customers.recentSales.map(i=>i.id),[4,5])
    assert.equal(run.patrol.standing,1)
    assert(!settleGifts(run))
    const deals = [run.archive[0],run.archive[1],run.setSales[0]]
    assert.equal(new Set(deals.map(d=>d.dealId)).size,3)
    for (const d of deals)
      assert.equal(run.accounts.recent.filter(e=>e.label.endsWith(' · '+d.dealId)).length,1)
    const paid = reload(run)
    advanceMinutes(run,60)
    assert.deepEqual(run.accounts,paid.accounts)
    assert.deepEqual(run.archive,paid.archive)
    assert.deepEqual(run.setSales,paid.setSales)
    assert.deepEqual(run.shipments,paid.shipments)
  }
  assert.equal(recovery.succession,undefined)
  assert.equal(morning.succession!.balance,146)
  console.log(late?'Midnight':'23:59','· Iven paid',iven.paid,'and Mara paid',mara.paid,
    '· both careers kept',morning.silver,'after six wages. Seven ore, three deals and one patrol agreed.')
  if (!late) continue

  // The patrol opens Second Watch. The guild gift opens the royal steward.
  // Take and refuse each letter independently from that same morning.
  const board = possibleLetters(morning)
  assert.deepEqual(board.map(j=>j.index).sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9])
  for (const job of board) {
    const take = portable(morning), pass = portable(morning)
    assert(takeLetter(take,job.index))
    const accepted = portable(take)
    assert(!takeLetter(accepted,job.index))
    assert.equal(accepted.silver,morning.silver+job.deposit)
    assert.deepEqual(accepted.active,reload(take.active))
    assert(passLetter(pass,job,pass.shop!.day))
    const declined = portable(pass)
    assert(!takeLetter(declined,job.index))
    assert.equal(declined.silver,morning.silver)
    assert.equal(possibleLetters(declined).length,board.length-1)
  }
  console.log('All ten patron letters accepted and declined separately after succession.')
}
