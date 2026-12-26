import assert from 'node:assert/strict'
import { sellStock } from './apprenticeship'
import { forge, smith } from './campaign-fixture'
import { draw, learn, restoreDiscovery } from './discovery'
import { localOffers, sellMaterial, tradeLocal } from './exchange'
import { make, workshop } from './identity-fixture'
import { canStudy, fireStudy, fitHearth, hearthPrice, hearthQuote, learned, methods, specimens, studyQuote, trials, validMetallurgy } from './metallurgy'
import { newCareer } from './new-career'
import { smithingXP } from './progression'
import { workshopLots, type Technique, suits, treatments } from './rare-stock'
import { parseSave, serializeSave } from './save-file'
import { assemble, dismantle } from './sets'
import { advanceMinutes, finishTime } from './shift'
import { design, slots } from './smithy'
import { calendarMinute } from './transactions'
import { abandon, appraise, beginWork, resolveStage, stages, timed } from './workpiece'

const keys=Object.keys(methods) as Technique[]
const reload=c=>parseSave(serializeSave({name:'At the proof hearth',date:1,data:c})).data
const save=()=>{}

// Preserve the guided and independent openings, also support old shops.
for (const route of ['guided','independent'] as const) {
  const c=newCareer(route,3), s=c.shop
  assert(!canStudy(s))
  assert(!hearthQuote(c))
  s.xp=smithingXP(8)
  if (route==='guided') {
    assert(!canStudy(s))
    delete s.apprentice!.morning
    s.apprentice!.firstLightDelivered=true
    s.independent={}
  }
  assert(canStudy(s))
  const before=JSON.stringify(c)
  assert.deepEqual(specimens(c),[])
  assert(!studyQuote(c,'braid','repeat'))
  assert(!hearthQuote(c)!.allowed)
  assert(!fitHearth(c,hearthQuote(c)!))
  assert.equal(JSON.stringify(c),before)
  assert.equal(reload(c).shop!.metallurgy,undefined)
}
{
  const c=smith()
  assert(!canStudy(c.shop))
  restoreDiscovery(c)
  assert(canStudy(c.shop))
  assert.deepEqual(specimens(c),[])
}

// A genuine signed original is needed. Equipment, sets and paid work
// stay put even if their owner tries to use a quote from an earlier page.
{
  const c=workshop(),s=c.shop
  const piece=make(c,0), knife=make(c,3)
  const q=studyQuote(c,'braid','break',piece.id)!
  assert(q.allowed)
  const reject=()=>{
    const before=JSON.stringify(c)
    assert(!fireStudy(c,q))
    assert.equal(JSON.stringify(c),before)
  }
  s.equipped=piece.id
  reject()
  s.equipped=piece
  reject()
  s.equipped=null
  const set=assemble(s,[piece.id,knife.id],'Eider')!
  assert.deepEqual(specimens(c),[])
  reject()
  assert(dismantle(s,set.id))
  for (const change of [
    i=>{i.commission={orderId:'ord'}},i=>{i.returnDeal='returned'},i=>{i.masterId=42},
    i=>{i.results.quench.assistant='helper'},i=>{delete i.m},i=>{delete i.results.grind},
    i=>{i.results.hammer.score=-1},i=>{i.results.grind.disposition='scrap'},
    i=>{i.origin.forge='Another shop'},i=>{delete i.parts},
  ]) {
    s.items[1]=structuredClone(piece)
    change(s.items[1])
    reject()
  }
  s.items[1]=piece
  s.items.push(piece)
  reject()
  s.items.pop()
  for (const visit of [{destinations:['Wulfhamstead']},{underway:{target:'Thornburh'}}]) {
    c.travel=visit
    assert(!hearthQuote(c))
    assert.deepEqual(specimens(c),[])
    reject()
  }
  delete c.travel
  s.assistant=true
  reject()
  s.assistant=false
  for (const change of [
    c=>c.shop.stamina=q.energy-1, c=>c.shop.stock[1]=q.charcoal-1, c=>c.shop.stock[q.bar]=0,
    c=>c.silver=q.silver-1, c=>c.shop.discovery.supplies.braid=1_000_000,
  ]) {
    const copy=structuredClone(c)
    change(copy)
    const invalid=studyQuote(copy,q.key,q.choice,q.id)!
    assert(!invalid.allowed)
    const before=JSON.stringify(copy)
    assert(!fireStudy(copy,invalid))
    assert.equal(JSON.stringify(copy),before)
  }
  assert(!fireStudy(c,{...q,silver:0}))
  assert(!fireStudy(c,{...q,chance:100}))
  advanceMinutes(c,1)
  reject()
}

// Seed three gives the same first reading in every copy. A larger sample,
// or the even heat of a muffle, can change the result. Waiting cannot.
{
  const c=workshop(3),s=c.shop, item=make(c,5)
  const compare=studyQuote(c,'braid','compare',item.id)!
  const breaking=studyQuote(c,'braid','break',item.id)!
  assert.equal(breaking.chance,compare.chance+20)
  assert.equal(breaking.bars,compare.bars-1)
  assert.equal(compare.score,item.results.hammer.score)
  const snapshot=reload(c)
  assert.deepEqual(studyQuote(snapshot,'braid','compare',item.id),compare)
  const exposed=reload(c)
  advanceMinutes(exposed,1440)
  assert(!fireStudy(exposed,studyQuote(exposed,'braid','compare',item.id)!)!.pass)
  const burn=reload(c)
  assert(fireStudy(burn,breaking)!.pass)
  assert.equal(burn.shop!.items.length,0)
  assert(reload(burn).shop!.metallurgy!.notes.braid!.broken)
  const original=structuredClone(item),silver=c.silver,stock=[...s.stock],stamina=s.stamina
  const miss=fireStudy(c,compare)!
  assert(!miss.pass)
  assert.equal(miss.study.misses,1)
  assert(!fireStudy(c,compare))
  assert.deepEqual(item,original)
  assert.equal(s.stock[compare.bar],stock[compare.bar]-compare.bars)
  assert.equal(s.lots![compare.bar].length,s.stock[compare.bar])
  assert.equal(s.stock[1],stock[1]-compare.charcoal)
  assert.equal(c.silver,silver-compare.silver)
  assert.equal(c.accounts!.supplies,-compare.silver)
  assert.equal(s.stamina,stamina-compare.energy)
  assert.equal(calendarMinute(s),compare.minute+compare.minutes)
  assert.deepEqual(learned(s),[])
  assert(!studyQuote(c,'braid','repeat'))
  const retry=reload(c)
  const again=studyQuote(retry,'braid','compare',item.id)!
  assert.equal(again.chance,compare.chance+25)
  assert(fireStudy(retry,again)!.pass)
  assert.equal(retry.shop!.metallurgy!.notes.braid!.misses,1)
  assert(!studyQuote(retry,'braid','break',item.id))
  assert.deepEqual(learned(retry.shop!),['braid'])
  const installation=hearthQuote(snapshot)!
  assert(!fitHearth(snapshot,{...installation,price:1}))
  assert(fitHearth(snapshot,installation))
  assert(!fitHearth(snapshot,installation))
  assert(!hearthQuote(snapshot))
  assert.equal(snapshot.accounts!.investments,-hearthPrice)
  assert.equal(calendarMinute(snapshot.shop!),installation.minute+installation.minutes)
  assert(!fireStudy(snapshot,compare))
  const chamber=studyQuote(snapshot,'braid','compare',item.id)!
  assert.equal(chamber.chance,compare.chance+12)
  assert.equal(chamber.charcoal,compare.charcoal-1)
  assert.equal(chamber.minutes,compare.minutes-15)
  assert(fireStudy(snapshot,chamber)!.pass)
  assert(reload(snapshot).shop!.metallurgy!.hearth)
}

// A real purchase offers a clue. Rare material is only spent on success,
// including if a sacrifice fails and there is no second weapon in stock.
{
  const c=workshop(0),s=c.shop,knife=make(c,5)
  assert(!trials(s,knife).includes('lattice'))
  assert(!Object.hasOwn(treatments,'lattice'))
  assert(tradeLocal(c,localOffers(c).find(q=>q.goods==='wire')!))
  assert(trials(s,knife).includes('lattice'))
  const unluck=studyQuote(c,'braid','break',knife.id)!
  const result=fireStudy(c,unluck)!
  assert(!result.pass && result.study.broken)
  assert.deepEqual(reload(c).shop!.items,[])
  assert(!fireStudy(c,unluck))
  const second=make(c,5)
  assert.equal(studyQuote(c,'braid','compare',second.id)!.misses,1)
}
{
  const c=workshop(7),s=c.shop,knife=make(c,5)
  assert(tradeLocal(c,localOffers(c).find(q=>q.goods==='wire')!))
  const q=studyQuote(c,'lattice','compare',knife.id)!
  assert(!fireStudy(c,q)!.pass)
  assert.equal(s.discovery!.supplies.wire,1)
  assert(fireStudy(c,studyQuote(c,'lattice','compare',knife.id)!)!.pass)
  assert.equal(s.discovery!.supplies.wire,0)
  assert.equal(s.discovery!.supplies.lattice,1)
  assert(!studyQuote(c,'lattice','repeat')!.allowed)
  assert(sellMaterial(c,'lattice'))
  assert(!sellMaterial(c,'lattice'))
  assert.deepEqual(learned(reload(c).shop!),['lattice'])
}

// A teacher only assists their own trade. Stage evidence, family practice,
// Smithing and the standard of the piece have separate effects.
{
  const c=workshop(),s=c.shop,item=forge(c,5,[1,1,1,1],[75,90,25])
  const q=()=>studyQuote(c,'braid','compare',item.id)!
  const first=q()
  assert.equal(first.score,75)
  assert.equal(studyQuote(c,'seam','compare',item.id)!.score,90)
  assert.equal(studyQuote(c,'shell','compare',item.id)!.score,25)
  assert(!trials(s,item).includes('twist'))
  s.lots![4].splice(0,2,2,3)
  assert.equal(q().chance,first.chance+6)
  assert.equal(studyQuote(c,'braid','break',item.id)!.purity,4)
  assert(!fireStudy(c,first))
  const refined=structuredClone(c)
  assert(fireStudy(refined,q()))
  assert.equal(refined.shop.lots![4][0],1)
  s.lots![4].splice(0,2,1,1)
  c.house={dealings:{Thornburh:{help:1}}}
  assert.equal(q().chance,first.chance)
  c.house.dealings!.Acworth={help:1}
  assert.equal(q().chance,first.chance+8)
  assert.equal(q().mentor,'Hemma')
  for(let i=0;i<3;i++)make(c,5)
  assert.equal(q().chance,first.chance+10)
  const last=s.items[0]
  assert(trials(s,last).includes('twist'))
  s.xp=smithingXP(8)
  assert.deepEqual(trials(s,last),['braid'])
  s.xp=smithingXP(10)
  assert.deepEqual(trials(s,last),['braid','seam'])
}

// Every method can be found, repeated without its specimen, reserved on
// compatible work, kept over a save and completed through all three stages.
let uses=0
for (const key of keys) {
  const c=workshop(12),s=c.shop,m=methods[key],lot=workshopLots[key]
  c.silver=5000
  const eligible=[0,1,2,3,4,5].filter(t=>suits(t,key))
  const specimen=make(c,eligible[0])
  assert.equal(specimen.quality,'Masterwork')
  if (m.parcel) {
    assert(!trials(s,specimen).includes(key))
    s.discovery!.supplies[m.parcel]=3
  }
  assert(trials(s,specimen).includes(key))
  assert(!studyQuote(c,key,'repeat'))
  for (let trial=1;trial<=5;trial++) {
    const q=studyQuote(c,key,'compare',specimen.id)!
    assert(q.allowed)
    const end=finishTime(s,q.minutes)
    const result=fireStudy(c,q)!
    assert.equal(finishTime(s,0,true),end.replace(/^D\d+ /,''))
    if (result.pass) break
    assert.equal(result.study.misses,trial)
    s.stamina=120
  }
  const note=s.metallurgy!.notes[key]!
  assert.equal(note.made,1)
  assert.equal(note.score,specimen.results[m.stage].score)
  assert(!trials(s,specimen).includes(key))
  assert(sellStock(c,0))
  assert.deepEqual(specimens(c),[])
  s.stamina=120
  const repeat=studyQuote(c,key,'repeat')!
  const resale=Math.floor(.60*lot.price)
  assert(repeat.silver+(m.parcel?Math.floor(.60*treatments[m.parcel].price):0)>resale)
  assert.equal(repeat.chance,100)
  assert(repeat.allowed,key)
  assert(fireStudy(c,repeat)!.pass)
  assert(!fireStudy(c,repeat))
  assert.equal(note.made,2)
  assert.equal(s.discovery!.supplies[key],2)
  if (m.parcel) assert.equal(s.discovery!.supplies[m.parcel],1)
  assert(validMetallurgy(c))
  // A specialist can train past a plain knife's limit. Even the hardest
  // polearm can reach Masterwork without an imported high-level career.
  if (key==='river') for (const [type,mastery] of [[5,127],[2,190]]) {
    let career=reload(c)
    const parts=slots[type].map((_,i)=>i===0?5:1)
    assert(learn(career.shop!,type,0,5,'Test drawing'))
    const cap=smithingXP(mastery)
    Object.assign(career.shop!,{xp:cap-1,end:8})
    for (const [lot,expected,xp] of [[undefined,'Masterwork',cap-1],[key,'Fine',cap],[key,'Masterwork',cap]] as const) {
      career.shop!.stamina=120
      assert(beginWork(career.shop!,type,parts,career.signature!,1,save,undefined,undefined,undefined,undefined,lot))
      career=reload(career)
      const blank=career.shop!.pending[0]
      for (const stage of stages) assert(resolveStage(career,blank.id,stage,timed,undefined,save))
      assert.equal(career.shop!.xp,xp)
      assert.equal(career.shop!.items[0].quality,expected)
    }
    assert.equal(reload(career).shop!.discovery!.supplies[key],0)
  }
  for (let t=0;t<slots.length;t++) {
    const branch=reload(c), f=branch.shop!
    const parts=slots[t].map(()=>1)
    f.stamina=120
    const begin=(count=1)=>beginWork(f,t,parts,branch.signature!,count,save,undefined,undefined,undefined,undefined,key)
    assert(!begin(3))
    assert.equal(begin(),eligible.includes(t))
    if (!eligible.includes(t)) continue
    uses++
    const p=f.pending[0]
    assert.equal(p.challenges.hammer.difficulty,design(t,parts).d+lot.work)
    assert.equal(reload(branch).shop!.pending[0].treatment,key)
    assert.equal(f.discovery!.supplies[key],1)
    for (const stage of stages) assert(resolveStage(branch,p.id,stage,timed,undefined,save))
    const finished=f.items[0]
    const bare=appraise({...p,treatment:undefined},p.challenges.hammer.ceiling)
    assert.equal(finished.value,bare.value+lot.price)
    assert.equal(appraise(p,0).value,appraise({...p,treatment:undefined},0).value)
    assert.equal(finished.stats[0],Number(bare.stats[0])+lot.temper)
    assert.equal(finished.stats[4],(Number(bare.stats[4])+lot.mass/1000).toFixed(2))
    assert.equal(finished.stats[5],Number(bare.stats[5])+lot.balance)
    if (bare.finished && lot.mass) assert.notDeepEqual(finished.finished.values,bare.finished.values)
    assert.equal(reload(branch).shop!.items[0].treatment,key)
    f.stamina=120
    assert(begin())
    assert(abandon(f,f.serial,save))
    assert.equal(f.discovery!.supplies[key],0)
    assert(!begin())
    const prestige=f.identity!.prestige
    assert(sellStock(branch,0))
    assert(f.identity!.prestige>prestige)
    assert.equal(f.identity!.families[t].example!.treatment,key)
    assert.deepEqual(learned(reload(branch).shop!),[key])
  }
}

// Tampering with a portable notebook cannot grant its contents, revive
// a broken piece or smuggle unearned lots into an otherwise valid shop.
{
  const c=workshop(1),item=make(c,5)
  assert(fireStudy(c,studyQuote(c,'braid','break',item.id)!)!.pass)
  assert(reload(c))
  for (const change of [
    s=>s.metallurgy=null, s=>s.metallurgy.notes=[], s=>s.metallurgy.notes.invalid={},
    s=>s.metallurgy.hearth=s.day+1, s=>s.metallurgy.notes.braid.day=0,
    s=>s.metallurgy.notes.braid.parts[0]=0, s=>s.metallurgy.notes.braid.parts.push(1),
    s=>s.metallurgy.notes.braid.m=77, s=>s.metallurgy.notes.braid.made=0,
    s=>s.metallurgy.notes.braid.misses=8, s=>s.metallurgy.notes.braid.score=110,
    s=>s.metallurgy.notes.braid.id=s.serial+1, s=>s.items.push(item),
    s=>s.discovery.supplies.braid++, s=>s.discovery.supplies.seam=1,
    s=>s.metallurgy.notes.seam=s.metallurgy.notes.braid,
    s=>s.items.push({...item,id:2,treatment:'braid'}),
  ]) {
    const copy=structuredClone(c)
    change(copy.shop)
    assert(!validMetallurgy(copy))
    assert.throws(()=>reload(copy),/Invalid or unsupported/)
  }
}

// Across career seeds a method has its own reproducible stream and a
// bounded retry count, even on the poorest possible eligible specimen.
let maxAttempts=0
for (const key of keys) {
  const m=methods[key],lot=workshopLots[key]
  const minimum=35+3*(m.quality??0)+1-2*lot.work
  let passes=0
  for (let seed=0;seed<2000;seed++) {
    let misses=0
    while(100*draw(seed,misses+1,7400+m.stream)>=minimum+25*misses) misses++
    if (!misses) passes++
    maxAttempts=Math.max(maxAttempts,1+misses)
  }
  assert(Math.abs(passes/20-minimum)<5)
}
assert(maxAttempts<=5)
console.log('Proof hearth · openings, sacrifices, seeded retry, trade, rivalry, equipment, accounts and saves passed')
console.log(keys.length+' methods · '+uses+' finished combinations · worst evidence in 2,000 seeds took at most '+maxAttempts+' attempts')
