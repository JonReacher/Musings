import { takeLetter, possibleLetters, takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { towns, type Kingdom } from './atlas/roads'
import { reload, forge } from './campaign-fixture'
import { deliver } from './career'
import { guardOf, showDraw } from './contacts'
import { need as skill, value } from './craft'
import { customerLine } from './customer-dialogue'
import { access, declineRequest, deliverRequest, requestFits, requestFor, requestedParts, requirements } from './customer-trade'
import { customerWorld, validNetwork, type Buyer } from './customers'
import { preset } from './forge-specs'
import { villageTerms } from './job-terms'
import { newCareer } from './new-career'
import { partName } from './partNames'
import { introduce, propose } from './referrals'
import { fill } from './replay-fixture'
import { fullRoster, districts } from './roster'
import { parseSave, serializeSave } from './save-file'
import { advanceMinutes, rest } from './shift'
import { slots, types } from './smithy'
import { beginWork, resolveStage, stages, timed } from './workpiece'

assert.equal(districts.length,12)
assert.equal(fullRoster.length,150)
const base = customerWorld(22)
for (const start of ['independent','guided'] as const) {
  const s = newCareer(start,22)
  assert.deepEqual(s.customers,base)
  assert(validNetwork(s.customers))
  assert.deepEqual(parseSave(serializeSave({name:start,date:1,data:s})).data.customers,base)
}
assert(!validNetwork({...base,buyers:base.buyers.slice(0,15)}))
const fourth = new Set<string>()
for (let seed=0;seed<512;seed++) {
  const world = customerWorld(seed)
  const byId = new Map(world.buyers.map(b => [b.id,b]))
  const openings = world.buyers.map(b => customerLine(seed,b,b.need))
  assert.equal(new Set(openings).size,150,'Duplicate opening in seed '+seed)
  fourth.add(world.buyers.map(b => b.contacts[3]).join('/'))
  for (const start of ['osric','nell','cenric']) {
    const seen = new Set([start])
    for (const id of seen) if (id !== 'wren' && id !== 'beorn')
      for (const other of byId.get(id)!.contacts) seen.add(other)
    assert.equal(seen.size,150)
  }
}
assert.equal(fourth.size,512)

const buyer = (s,id:string):Buyer => s.customers.buyers.find(b=>b.id===id)!
const job = (s,id:string) => requestFor(s,buyer(s,id))
const check = (s,id:string) => access(s,buyer(s,id))
const fresh = newCareer('independent',22)
assert(!job(fresh,'osric'))
assert.match(check(fresh,'earl'),/Smithing 7/)
fresh.shop.xp = smithingXP(7)
assert.equal(job(fresh,'earl')?.need.type,5)
fresh.shop.xp = smithingXP(10)
assert(job(fresh,'osric'))
assert(job(fresh,'earl'))
assert.match(check(fresh,'beorn'),/patrol/)
const outsider = buyer(fresh,'fara')
fresh.shop.xp = smithingXP(70)
assert.match(check(fresh,'fara'),/Bastards Haven/)
fresh.travel = {destinations:Object.keys(towns) as Kingdom[]}
assert.equal(check(fresh,'fara'),'')
fresh.shop.xp = smithingXP(skill(outsider.need.type,1))-1
assert(!job(fresh,'fara'))
fresh.shop.xp = smithingXP(70)
assert.match(check(fresh,'edric'),/royal invitation/)
assert(!job(fresh,'enid') && !job(fresh,'steward') && !job(fresh,'roan'))

// Only fulfilling the same order advances its text. Looking, other work
// and a restored agreement must all leave the words alone.
const board = newCareer('independent',22)
board.shop.xp = smithingXP(10)
const letter = (s,index:number) => possibleLetters(s).find(j => j.index===index)!
const mill = letter(board,0)
const market = letter(board,4)
const briefs = new Set<string>()
for (let i=0;i<4;i++) {
  briefs.add(letter(board,0).brief)
  assert.equal(letter(board,4).brief,market.brief)
  board.archive.push({...mill})
}
assert.equal(briefs.size,4)
assert.equal(letter(board,0).brief,mill.brief)
assert(takeLetter(board,4))
assert.equal(letter(reload(board),4).brief,market.brief)
for (const id of [0,1,2,3]) {
  const village = () => villageTerms(board.shop,{id})
  const first = village()
  const heard = new Set<string>()
  for (let i=0;i<3;i++) {
    heard.add(village().line)
    assert.deepEqual(village().lines,first.lines)
    ;(board.shop.shift.deliveries ??= []).push({id})
  }
  assert.equal(heard.size,3)
  assert.deepEqual(village(),first)
}

const spoken = (type:number,slot:number,part:number) =>
  partName(type,slot,part).toLowerCase().replace(' bands','-band').replace(' flutes','-fluted')
const ordinary = new Map<string,Set<string>>()
const purpose = (b:Buyer,n:Buyer['need']) => [b.id,n.type,n.slot,n.part].join('/')

// Read every fitting, including every starting variant, without editing the buyer.
let readings = 0
for (const b of base.buyers) {
  const before = reload(b)
  for (const n of [b.need,...b.laterNeeds!]) {
    assert(b.budget >= value(n.type,1,1))
    const lines = new Set(Array.from({length:512},(_,seed)=>customerLine(seed,b,n)))
    assert.equal(lines.size,4,b.id)
    assert(lines.has(n.line))
    ordinary.set(purpose(b,n),lines)
    for (const line of lines) {
      assert(!/undefined|\{[^}]*\}|\b(a axe|an sword|an dagger|no mark|half now)\b|[<>"]/.test(line),line)
      if (line !== n.line) assert(line.toLowerCase().includes(spoken(n.type,n.slot,n.part)),line)
      readings++
    }
  }
  assert.deepEqual(b,before)
}
console.log('512 shared networks and',readings,'readings of 450 needs. Original first draws and purses intact.')

// Actual outcomes, including the six hours before the report arrives.
function patrol(intent:number) {
  const s = newCareer('independent',22)
  s.signature = {m:16,initials:'A'}
  Object.assign(s.shop,{xp:smithingXP(15),stock:Array(9).fill(16)})
  assert(takeLetter(s,2))
  assert(beginWork(s.shop,0,[1,6,6,6],s.signature,1,()=>{},s.active,preset(0,intent)))
  for (const stage of stages) assert(resolveStage(s,s.shop.serial,stage,timed,undefined,()=>{}))
  Object.assign(s,deliver(s,false,s.shop.items[0]))
  advanceMinutes(s,359)
  assert(!job(s,'beorn'))
  advanceMinutes(s,1)
  assert.equal(!!job(s,'beorn'),!!intent)
  return s
}
const lost = patrol(0)
assert.match(check(lost,'beorn'),/fell/)
const shop = patrol(1)
rest(shop)
Object.assign(shop.shop,{xp:smithingXP(70),stock:Array(9).fill(10000)})
shop.shop.shift.rep = 2
shop.customers!.toolDays = {0:1,1:1}
shop.supplier = {by:'nell',minute:1860,cause:'woolford-420-1860'}
const dagger = forge(shop,3,[1,1,1,1],[90,90,70])
assert(showDraw(shop,dagger.id,guardOf(dagger)))
rest(shop)
const initial = job(shop,'osric')!
assert(declineRequest(shop,initial))
advanceMinutes(shop,3*1440)
assert.deepEqual(job(shop,'osric'),initial)
assert(takeRequest(shop,initial))
forge(shop,3,[1,1,1,1],[90,90,70])
assert(deliverRequest(shop,requestFits(shop,initial).find(f=>!f.reason)!))
rest(shop)
const target = buyer(shop,'osric').contacts[3]
const introduction = propose(shop,'osric',target)
assert(introduction && introduce(shop,introduction))
assert(job(shop,target))
assert(!job(shop,'edric'))

// Open the remaining addresses for a late-career delivery sweep. The game's
// real Forge, inspection, transfer, calendar and payment checks still apply.
shop.travel = fresh.travel
shop.royal = true
shop.shop.shift.rep = 15
shop.archive.push({patronId:'enid',title:'The Orchard'}, {patronId:'steward',title:'Vigil'})
const portable = s => parseSave(serializeSave({name:'Twelve towns',date:1,data:s})).data
const lines = new Map<string,Set<string>>()
let changed = 0, remembered = 0
for (let round=0;round<15;round++) {
  for (const b of shop.customers!.buyers) {
    if (round===0 && b.id==='osric') continue
    const terms = requestFor(shop,b)!
    assert(terms,b.id+' '+check(shop,b.id))
    const {need,contrast} = terms
    for (const p of requestedParts(terms)) assert(slots[need.type][p.slot] && partName(need.type,p.slot,p.part))
    assert.doesNotMatch(requirements(terms),/undefined/)
    const line = need.line
    assert.equal(requestFor(shop,b)!.need.line,line)
    assert.doesNotMatch(line,/undefined|\ba axe\b|\ba [0-9]+ (flutes|bands)\b/)
    const seen = lines.get(b.id) ?? new Set<string>()
    seen.add(line)
    lines.set(b.id,seen)
    if (contrast) {
      const previous = [b.sale,...(b.repeats ?? [])].find(p => p?.id === (contrast.from ?? b.sale!.id))!
      assert.equal(need.type,previous.type)
      assert.notEqual(contrast.part,previous.parts![contrast.slot])
      if (!ordinary.get(purpose(b,need))!.has(line)) {
        const prior = previous.parts![contrast.slot]
        for (const word of [types[need.type].toLowerCase(),spoken(need.type,contrast.slot,prior),
            spoken(need.type,contrast.slot,contrast.part),spoken(need.type,need.slot,need.part)])
          assert(line.toLowerCase().includes(word),line+' missing '+word)
        remembered++
      }
      changed++
    }
    if (round===4 && b.id==='torvald') {
      const saved = reload(shop)
      assert(takeRequest(saved,terms))
      assert.deepEqual(job(portable(saved),b.id),terms)
    }
    const before = shop.silver
    fill(shop,terms)
    assert.equal(shop.silver,before+terms.price)
  }
}
assert.equal(remembered,450)
assert.equal(lines.size,150)
for (const [id,unique] of lines) assert(unique.size >= 12,id+' '+unique.size)
assert.equal(shop.customers!.buyers.filter(b=>requestFor(shop,b)).length,150)
assert.deepEqual(portable(shop).customers,reload(shop.customers))
console.log('All 150 buyers served 15 times,',changed,'fitting changes,',remembered,'accurate recollections. Both patrol reports, referral, refusal and portable saves passed.')
