import { takeLetter, takeRequest } from './commission-fixture'
import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { assistants, payArrears, worker } from './assistants'
import { forge, reload } from './campaign-fixture'
import { deliver } from './career'
import { benchPrice, post } from './cashbook'
import { deliverRequest, requestFits, requestFor } from './customer-trade'
import { appearance, restoreSerials } from './provenance'
import { buyer, reported } from './return-fixture'
import { buyBack, repay, returnOffer } from './returns'
import { parseSave, serializeSave } from './save-file'
import { advanceMinutes, rest } from './shift'
import { careerKey, slotsKey } from './storage'
import { preview, firstLetter } from './succession'
import { heron, lateShift } from './succession-fixture'
import { handOver } from './succession-save'
import { currentOwner } from './sword-history'
import { stable } from './trade-trips'
import { resolveStage, stages, timed } from './workpiece'

const portable = data=>parseSave(serializeSave({name:'River Gate',date:1,data})).data
const before = reload(heron())
const smith = portable(before)
const saves = new Map([[careerKey,JSON.stringify(before)]])
const writes:string[] = []
const store = {
  getItem: key=>saves.get(key) ?? null,
  setItem(key,value) {
    assert.deepEqual(smith,before)
    if (key===careerKey) assert.deepEqual(portable(JSON.parse(saves.get(slotsKey)!)[0].data),before)
    saves.set(key,value)
    writes.push(key)
  },
}
const offer = preview(smith,1,17)!
assert.equal(offer.deed.balance,146)
assert.deepEqual(smith,before)
assert.deepEqual(writes,[])
assert.equal(handOver(smith,offer,store).ok,true)
assert.deepEqual(writes,[slotsKey,careerKey])
assert.deepEqual(portable(JSON.parse(saves.get(careerKey)!)),smith)
assert.deepEqual(accounts(smith),accounts(before))
assert.match(firstLetter(smith),/Blue Heron/)

const letter = firstLetter(smith)
assert.match(letter,/141 silver.*146/)
assert.equal(currentOwner(smith,before.archive[0]),'Eadric')
assert.equal(smith.succession!.tool,'master-hammer')
assert.deepEqual(smith.signature,{m:17,initials:''})
assert.deepEqual(smith.archive,before.archive)
assert.deepEqual(smith.customers,before.customers)
assert.deepEqual(appearance(smith.shop!.items[0]),appearance(before.shop.items[0]))
assert.deepEqual(smith.shop!.items[0].history.map(e=>e.owner),['Lady Enid','Agnes','You','Eadric'])
assert(!handOver(smith,offer,store).ok)
assert.equal(preview(smith,1,18),undefined)
assert.deepEqual(writes,[slotsKey,careerKey])
const recover = portable(JSON.parse(saves.get(slotsKey)!)[0].data)
assert.deepEqual(recover,before)
assert.equal(currentOwner(recover,before.archive[0]),'You')
console.log('Cancelled preview left no writes. Restored the original smith before committing Blue Heron, the hammer and 146 owed to Agnes.')

function transfer(state,id=1,mark=17) {
  const data = new Map()
  const store = {getItem:k=>data.get(k) ?? null,setItem:(k,v)=>data.set(k,v)}
  assert(handOver(state,preview(state,id,mark)!,store).ok)
  const restored = portable(JSON.parse(data.get(careerKey)))
  assert.deepEqual(restored,reload(state))
  return restored
}
const cash = transfer(heron('cash'))
assert.match(firstLetter(cash),/all 281 silver/)
assert.equal(accounts(cash).debt,0)
assert(repay(recover,recover.buybacks![0]))
assert.match(firstLetter(transfer(recover)),/cleared the last 146/)
assert(repay(smith,smith.buybacks![0]))
assert(!repay(smith,smith.buybacks![0]))
assert.equal(firstLetter(portable(smith)),letter)
assert.equal(accounts(smith).debt,0)
assert.equal(smith.silver,cash.silver-6)
smith.dealSerial = 0
restoreSerials(smith)
assert.equal(smith.dealSerial,4)
const job = requestFor(smith,buyer(smith,'agnes'))!
assert.deepEqual(job,buyer(before,'agnes').copyOffer)
assert(takeRequest(smith,job))
const accepted = portable(smith)
assert(!takeRequest(accepted,job))
const second = forge(accepted,0,job.copy!.parts,[90,80,80])
assert.deepEqual([second.id,second.m,second.initials],[2,17,''])
const fit = requestFits(accepted,job)[0]
assert.deepEqual([job.price,fit.value,fit.reason],[206,196,''])
assert(deliverRequest(accepted,fit))
assert(!deliverRequest(accepted,fit))
const paid = portable(accepted)
assert.equal(paid.silver,smith.silver+206)
assert.equal(buyer(paid,'agnes').sale.dealId,'deal-5')
assert.equal(firstLetter(paid),letter)
assert.deepEqual(paid.archive,before.archive)
assert.deepEqual(paid.shop!.items,smith.shop!.items)
console.log('Cash, cleared credit and outstanding credit left different letters. A new Fine sword with hammer 90 earned 206 once.')

const busy = portable(lateShift())
assert.equal(busy.shop!.shift.minute,1430)
const original = reload(busy)
const heir = transfer(busy)
assert.deepEqual(heir.shop!.pending,original.shop.pending)
assert.deepEqual(heir.shop!.patterns,original.shop.patterns)
assert.deepEqual(heir.shop!.shift,original.shop.shift)
assert.deepEqual(accounts(heir),accounts(original))
assert.deepEqual(stable(heir.shop),{horses:1,wagons:1,freeHorses:0,freeWagons:0})
for (const person of assistants) {
  const a = worker(heir.shop,person)
  assert(a.hired && a.queue.length)
  assert.deepEqual(reload(a),reload(worker(original.shop,person)))
}
const uninterrupted = portable(heir)
// Hold the two routine charcoal quality rolls fixed across the comparison.
const random = Math.random
Math.random = ()=>.5
advanceMinutes(uninterrupted,630)
advanceMinutes(heir,10)
assert.equal(heir.accounts!.wages,-24)
advanceMinutes(heir,40)
const receipt = portable(heir)
assert.equal(receipt.shop!.shift.queue[0].trade.delivery.receipt.amount,148)
assert.equal(receipt.archive[0].m,16)
assert.equal(receipt.archive[0].initials,'A')
assert.equal(receipt.silver,original.silver-24)
advanceMinutes(receipt,580)
Math.random = random
assert.deepEqual(portable(receipt),portable(uninterrupted))
assert.equal(receipt.silver,original.silver-24+148)
assert.equal(receipt.shop!.stock[2],original.shop.stock[2]+1)
assert.equal(receipt.shop!.stock[1],original.shop.stock[1]+9)
assert.deepEqual(stable(receipt.shop),{horses:1,wagons:1,freeHorses:1,freeWagons:1})
assert.deepEqual(receipt.shop!.items.map(i=>[i.id,i.m,i.initials]),[[5,16,'A'],[4,16,'A'],[1,16,'A']])
for (const person of assistants) assert(!worker(receipt.shop,person).queue.length)
for (const stage of stages) assert(resolveStage(receipt,3,stage,timed,undefined,()=>{}))
assert.deepEqual([receipt.shop!.items[0].m,receipt.shop!.items[0].initials],[18,'G'])
assert.deepEqual(receipt.signature,{m:17,initials:''})
console.log('Six workers at 23:50. One payroll, one cargo payment, two copies, a pickup and charcoal agreed after split time. Three distinct marks survived.')

const short = portable(original)
post(short,'expenses',10-short.silver,'Supplies')
advanceMinutes(short,10)
const shortHeir = transfer(short)
assert.deepEqual(accounts(shortHeir).payroll.map(w=>w.debt),[0,0,2,4,4,4])
assert.equal(accounts(shortHeir).debt,160)
advanceMinutes(shortHeir,115)
for (const a of assistants.slice(2)) assert(payArrears(shortHeir,a))
assert.equal(accounts(portable(shortHeir)).debt,146)
assert.equal(shortHeir.accounts!.wages,-24)

// A witnessed win can replace the named presentation sword. Nothing is
// borrowed from Agnes's story, including the route to a matching job.
const quay = reported()
const winning = buyer(quay,'leof').sale
assert(buyBack(quay,returnOffer(quay,winning)!,'credit'))
assert(!preview(quay,winning.id,18))
post(quay,'investments',-benchPrice,'Improved bench')
quay.shop.shift.tools = true
const harbour = transfer(quay,winning.id,18)
assert.equal(harbour.succession!.balance,61)
assert.match(firstLetter(harbour),/change of watch.*Sword #2.*61/)
assert.equal(currentOwner(harbour,winning),'Eadric')
assert.equal(accounts(harbour).debt,61)
assert.deepEqual(harbour.customers!.contests,reload(quay.customers.contests))
assert(takeRequest(harbour,requestFor(harbour,buyer(harbour,'saewyn'))!))

// Choose one of two swords. The same two balances transfer either way,
// and the other heirloom gains no fictitious entry in its history.
const pair = heron()
assert(takeLetter(pair,1))
const present = forge(pair,0,[1,1,1,1],undefined,pair.active)
Object.assign(pair,deliver(pair,false,present))
assert(rest(pair))
assert(buyBack(pair,returnOffer(pair,pair.archive[0])!,'credit'))
const fromAgnes = transfer(reload(pair),1)
const fromCaptain = transfer(reload(pair),2)
assert.deepEqual(fromAgnes.buybacks,fromCaptain.buybacks)
assert.equal(accounts(fromCaptain).debt,accounts(pair).debt)
assert.equal(accounts(fromCaptain).creditors.length,2)
assert.equal(fromAgnes.succession!.balance,146)
assert.equal(fromCaptain.succession!.balance,pair.buybacks[1].balance)
assert.notEqual(firstLetter(fromCaptain),firstLetter(fromAgnes))
assert.deepEqual(fromCaptain.shop!.items[1],reload(pair.shop.items[1]))
assert.deepEqual(fromAgnes.shop!.items[0],reload(pair.shop.items[0]))
assert.deepEqual(fromAgnes.archive,fromCaptain.archive)

// Changed terms, an active journey or a missing original stop confirmation.
assert(!preview(before,1,16))
for (const change of [
  s=>s.shop.shift.tools=false,s=>s.signature=null,s=>s.shop.items.pop(),
  s=>s.shop.shift.minute++,s=>s.shop.shift.queue.push({id:1,left:20}),
  s=>s.travel={destinations:['Wulfhamstead']},
  s=>s.travel={destinations:[],underway:{target:'Wulfhamstead'}},
  s=>repay(s,s.buybacks[0]), s=>s.buybacks[0].from='Leof',
]) {
  const s = reload(before)
  change(s)
  const unchanged = reload(s)
  assert(!handOver(s,offer,store).ok)
  assert.deepEqual(s,unchanged)
}
assert.deepEqual(writes,[slotsKey,careerKey])
for (const change of [
  s=>s.succession.tool='bellows',s=>s.shop.shift.tools=false,s=>s.succession.heir='Agnes',
  s=>s.succession.minute+=1440,s=>s.succession.mark=16,s=>s.succession.balance++,
  s=>s.succession.itemId=2,s=>s.succession.buyback='deal-2',s=>s.succession.dealId='deal-1',
  s=>s.shop.items[0].history.pop(),s=>s.shop.items[0].m=17,s=>delete s.succession,
]) {
  const s = reload(heir)
  change(s)
  assert.throws(()=>portable(s),String(change))
}

// Fail independently before the snapshot, on its readback and on autosave.
// A pre-existing slot with the proposed name must never be overwritten.
const previous = {name:'Before Eadric · Day 3',date:1,data:cash}
for (const failure of ['invalid','full','readback','autosave','none']) {
  const s = reload(before)
  const old = JSON.stringify(s)
  const library = failure==='invalid' ? '{}' : JSON.stringify([previous])
  const disk = new Map([[slotsKey,library],[careerKey,old]])
  const result = handOver(s,offer,{
    getItem(key) {
      if (failure==='readback' && key===slotsKey && disk.get(key)!==library) return library
      return disk.get(key) ?? null
    },
    setItem(key,value) {
      if (failure==='full' || (failure==='autosave' && key===careerKey)) throw Error('Quota')
      disk.set(key,value)
    },
  })
  assert.equal(result.ok,failure==='none')
  if (!result.ok) {
    assert.deepEqual(s,before)
    assert.equal(disk.get(careerKey),old)
  }
  if (['invalid','full'].includes(failure)) assert.equal(disk.get(slotsKey),library)
  else {
    const slots = JSON.parse(disk.get(slotsKey)!)
    assert.deepEqual(slots[0],previous)
    assert.equal(slots[1].name,previous.name+' (2)')
    assert.deepEqual(slots[1].data,before)
    if (failure==='autosave') {
      assert(handOver(s,offer,{getItem:k=>disk.get(k) ?? null,setItem:(k,v)=>disk.set(k,v)}).ok)
      assert.deepEqual(JSON.parse(disk.get(slotsKey)!),slots)
    }
  }
}
// Only a complete generated name can be reused. A player's slot name can
// contain arbitrary text and must never be echoed in a journal notice.
const personal = {...previous,name:previous.name+' <oak>',data:before}
const library = new Map([[slotsKey,JSON.stringify([personal])]])
const branch = handOver(reload(before),offer,{getItem:k=>library.get(k) ?? null,setItem:(k,v)=>library.set(k,v)})
assert(branch.ok && !branch.message.includes('<oak>'))
assert.deepEqual(JSON.parse(library.get(slotsKey)!).map(s=>s.name),[personal.name,previous.name])
console.log('Leof’s debt, wage arrears, stale confirmations, name collisions, failed writes and altered imports passed.')
