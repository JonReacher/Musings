import assert from 'node:assert/strict'
import { accounts } from './accounts'
import { assistants, dailyWage, employed, fire, hire, onNotice, payArrears, stageTerms, teamWages, wage, worker } from './assistants'
import { forge } from './campaign-fixture'
import { hasTrade } from './discovery'
import { district, establish, premises } from './estates'
import { advanceStaff, answerBid, experience, instruct, laceSpare, lesson, promote, promotion, proposal, spareQuote, staffNotice, validStaff, withdrawBid } from './guild-staff'
import { millOwner, notice, senior, sought } from './guild-staff-fixture'
import { rival } from './houses'
import { workshop } from './identity-fixture'
import { beltFee, beltLife, staffSpare, takeSpare } from './mill-belt'
import { newCareer } from './new-career'
import { parseSave, serializeSave } from './save-file'
import { advanceMinutes, assign, assignments, delegate, rest } from './shift'
import { team } from './specialist-fixture'
import { bookCopy, copyQuote, designate, specialty } from './specialists'
import { collect } from './supplies'
import { tripQuote } from './trade-trips'
import { calendarMinute } from './transactions'
import { stages } from './workpiece'
import { newBelt } from './works'

const [mira,aldwin,hild]=assistants
function reload(c) {return parseSave(serializeSave({name:'At the guild',date:1,data:c})).data}
function unchanged(c,act:()=>unknown) {
  const before=JSON.stringify(c)
  assert(!act())
  assert.equal(JSON.stringify(c),before)
}

for (const route of ['guided','independent'] as const) {
  const c=newCareer(route,2),s=c.shop
  assert(!promotion(c,mira))
  assert(!proposal(c,mira))
  assert.equal(staffNotice(s),'')
  c.silver=600
  assert(hire(c,mira))
  assert.equal(dailyWage(s,mira),4)
  if (route==='guided') assert(!promotion(c,mira))
  else assert(promotion(c,mira)!.reason)
  assert(!lesson(c,mira,hild,'hammer'))
  assert(!s.guildStaff)
  assert(!reload(c).shop!.guildStaff)
}
{
  const c=team(),s=c.shop,w=worker(s,hild)
  const initial=JSON.stringify(c)
  assert.equal(experience(s,hild).standing,2)
  assert.equal(stageTerms(s,hild,'grind').fine,40)
  const q=promotion(c,hild)!
  assert.equal(q.reason,'')
  assert.equal(JSON.stringify(c),initial)
  unchanged(c,()=>promote(c,hild,{...q,fee:0}))
  c.silver=q.fee-1
  unchanged(c,()=>promote(c,hild,q))
  c.silver=1000
  c.travel={destinations:['Thornburh']}
  unchanged(c,()=>promote(c,hild,q))
  c.travel={underway:{target:'Wulfhamstead'}}
  unchanged(c,()=>promote(c,hild,q))
  delete c.travel
  assert(delegate(s,2,1,hild))
  unchanged(c,()=>promote(c,hild,q))
  advanceMinutes(c,180)
  unchanged(c,()=>promote(c,hild,q))
  const correct=promotion(c,hild)!
  const before=accounts(c)
  assert(promote(c,hild,correct))
  unchanged(c,()=>promote(c,hild,correct))
  assert.equal(dailyWage(s,hild),6)
  assert.equal(stageTerms(s,hild,'grind').fine,30)
  assert.equal(stageTerms(s,hild,'hammer').fine,40)
  assert.equal(accounts(c).book.hiring,before.book.hiring-correct.fee)
  assert.equal(accounts(c).wages,teamWages(s))
  assert.equal(accounts(c).wages,14)
  assert.match(promotion(c,hild)!.reason,/Reach 40 XP/)
  assert(fire(c,hild))
  assert.equal(accounts(c).wages,8)
  assert(hire(c,hild))
  assert.equal(accounts(c).wages,14)
  assert.equal(specialty(s,hild,'grind'),20)
  assert.equal(w.hired,true)
  const student=worker(s,mira)
  assert(!lesson(c,hild,hild,'grind'))
  assert(!lesson(c,hild,mira,'quench'))
  const job=lesson(c,hild,mira,'grind')!
  assert.deepEqual([job.xp,job.gain],[0,10])
  for (const block of [
    s=>s.stock[4]=0,s=>s.stock[1]=0,s=>worker(s,mira).energy=0,s=>worker(s,hild).energy=0,
    s=>worker(s,mira).debt=1,s=>worker(s,hild).debt=1,s=>s.assistant=true,
    s=>delegate(s,2,1,mira),s=>delegate(s,2,1,hild),
  ]) {
    const branch=structuredClone(c)
    block(branch.shop)
    unchanged(branch,()=>instruct(branch,hild,mira,job))
  }
  const prior=[w.energy,student.energy,s.stock[4],s.stock[1],c.silver]
  const progress=s.handForged, standing=s.identity!.overall
  assert(instruct(c,hild,mira,job))
  assert.deepEqual([w.energy,student.energy,s.stock[4],s.stock[1],c.silver],
    prior.map((v,i)=>v-[job.energy,job.energy,1,1,job.fee][i]))
  assert.equal(calendarMinute(s),job.minute+job.minutes)
  unchanged(c,()=>instruct(c,hild,mira,job))
  assert.equal(specialty(s,mira,'grind'),10)
  assert.equal(experience(s,hild).taught,1)
  assert.equal(s.handForged,progress)
  assert.equal(s.identity!.overall,standing)
  assert(instruct(c,hild,mira,lesson(c,hild,mira,'grind')!))
  assert(!lesson(c,hild,mira,'grind'))
  c.silver=9
  advanceMinutes(c,1440)
  assert.equal(w.debt,5)
  assert.equal(accounts(c).arrears,5)
  assert(!fire(c,hild))
  c.silver=15
  assert(payArrears(c,hild))
  assert.equal(accounts(c).arrears,0)
  assert.equal(reload(c).shop!.guildStaff!.hild!.rank,1)
}

{
  // Equal hammer scores need not give equal work. Mira's journeyman
  // pass is Common, Aldwin's master pass allows Fine on the same job.
  const c=team(),s=c.shop,x=s.shift.specialties!
  c.silver=1000
  delete c.accounts
  x.mira.hammer=30
  x.aldwin={hammer:20,quench:60}
  x.hild.grind=40
  assert(promote(c,mira,promotion(c,mira)!))
  assert(promote(c,aldwin,promotion(c,aldwin)!))
  x.aldwin.quench+=20
  assert(promote(c,aldwin,promotion(c,aldwin)!))
  assert(designate(s,s.items[1].id))
  const pattern=s.patterns![0]
  const q=copyQuote(s,pattern)
  assert.equal(q.grade,'Fine')
  assert.equal(q.results.hammer.assistant,aldwin.id)
  assert.equal(q.results.hammer.score,83)
  assert(bookCopy(s,pattern.id))
  const restored=reload(c)
  advanceMinutes(restored,q.minutes)
  assert.equal(restored.shop!.items[0].quality,'Fine')
  assert.equal(restored.shop!.items[0].results.hammer.assistant,aldwin.id)
}

const promoted=senior()
{
  const c=promoted,s=c.shop
  assert.equal(s.guildStaff!.hild!.rank,2)
  assert(!promotion(c,hild))
  assert.equal(dailyWage(s,hild),8)
  assert.equal(teamWages(s),16)
  assert.equal(stageTerms(s,hild,'grind').fine,20)
  assert.equal(experience(s,hild).standing,8)
  assert(hasTrade(c,'Brackenford'))
  assert.deepEqual(s.discovery!.rights.at(-1),{town:'Brackenford',from:'Hild · master’s introduction',day:s.day})
  assert(c.silver>=0)
  assert.equal(lesson(c,hild,aldwin,'grind')!.gain,20)
  const played=reload(c)
  advanceMinutes(played,1440)
  assert(instruct(played,hild,aldwin,lesson(played,hild,aldwin,'grind')!))
  assert.equal(specialty(played.shop!,aldwin,'grind'),20)
  assert.equal(played.shop!.guildStaff!.hild!.taught,3)
  assert.equal(played.shop!.items.length,s.items.length)
  assert.equal(played.shop!.identity!.overall,s.identity!.overall)
  assert.equal(reload(played).shop!.guildStaff!.hild!.taught,3)
  console.log('Hild made master · '+s.day+' days · '+c.silver+' silver left · '+accounts(c).wages+' per night · Brackenford vouched')
}

const original=sought()
{
  const c=reload(original),s=c.shop!,a=s.guildStaff!.hild!
  const q=proposal(c,hild)!
  assert.equal(q.rate,9)
  assert(rival(c,q.town).owned===false)
  assert.match(staffNotice(s),/Hild has another offer/)
  assert.deepEqual(proposal(reload(c),hild),q)
  assert(!fire(c,hild))
  unchanged(c,()=>answerBid(c,hild,{...q,bonus:0},'bonus'))
  unchanged(c,()=>answerBid(c,mira,q,'raise'))
  advanceMinutes(c,14*1440)
  assert(worker(s,hild).hired)
  assert(!a.bid!.week)
  unchanged(c,()=>answerBid(c,hild,q,'bonus'))
  const current=proposal(c,hild)!
  const purse=c.silver, pay=accounts(c).book.wages
  assert(answerBid(c,hild,current,'bonus'))
  assert.equal(c.silver,purse-current.bonus)
  assert.equal(accounts(c).book.wages,pay-current.bonus)
  assert.equal(staffNotice(s),'')
  assert.equal(dailyWage(s,hild),8)
  unchanged(c,()=>answerBid(c,hild,current,'bonus'))
  advanceMinutes(c,27*1440)
  assert(!proposal(c,hild))
  assert.equal(reload(c).shop!.guildStaff!.hild!.last!.result,'bonus')
}
{
  const c=reload(original),s=c.shop!
  for (let i=1;i<=3;i++) {
    for (let day=0;day<120 && !proposal(c,hild);day++)advanceMinutes(c,1440)
    const q=proposal(c,hild)!
    assert.equal(q.rate,8+i)
    const before=c.silver
    assert(answerBid(c,hild,q,'raise'))
    assert.equal(c.silver,before)
    advanceMinutes(c,1440)
    assert.equal(c.silver,before-16-i)
    assert.equal(accounts(c).wages,16+i)
    assert.equal(s.guildStaff!.hild!.raises,i)
  }
  advanceMinutes(c,84*1440)
  assert(!proposal(c,hild))
  assert(fire(c,hild) && hire(c,hild))
  assert.equal(dailyWage(reload(c).shop!,hild),11)
}
{
  const c=reload(original),s=c.shop!,q=proposal(c,hild)!
  assert(answerBid(c,hild,q,'week'))
  assert(!answerBid(c,hild,q,'week'))
  assert.match(staffNotice(s),new RegExp('day '+q.until))
  const copy=reload(c)
  assert.equal(proposal(copy,hild)!.until,q.until)
  const pattern=copy.shop!.patterns![0]
  for(let i=0;i<2;i++) {
    const task=copyQuote(copy.shop!,pattern)
    assert(bookCopy(copy.shop!,pattern.id))
    advanceMinutes(copy,task.minutes)
  }
  assert.match(staffNotice(copy.shop!),/Promise kept/)
  advanceMinutes(copy,1440)
  assert.equal(copy.shop!.guildStaff!.hild!.last!.result,'stay')
  assert.equal(dailyWage(copy.shop!,hild),8)
  const qt=lesson(c,hild,aldwin,'grind')!
  assert(instruct(c,hild,aldwin,qt))
  assert.match(staffNotice(s),/Promise kept/)
  assert(!answerBid(c,hild,proposal(c,hild)!,'bonus'))
  advanceMinutes(c,1440)
  assert(!proposal(c,hild))
  assert.equal(s.guildStaff!.hild!.last!.result,'stay')
  assert.equal(accounts(c).wages,16)
}
{
  const c=reload(original),s=c.shop!,q=proposal(c,hild)!
  assert(answerBid(c,hild,q,'week'))
  const split=reload(c)
  advanceMinutes(c,7*1440)
  for(let i=0;i<28;i++)advanceMinutes(split,360)
  assert.deepEqual(split.shop!.guildStaff,s.guildStaff)
  assert.equal(split.silver,c.silver)
  const a=s.guildStaff!.hild!
  assert.equal(a.last!.result,'depart')
  assert.equal(a.away!.until,q.until+14)
  assert(!worker(s,hild).hired)
  assert.equal(accounts(c).wages,8)
  assert(!hire(c,hild))
  assert(!delegate(s,2,1,hild))
  assert(!proposal(c,hild))
  assert(!lesson(c,hild,mira,'grind'))
  const away=reload(c)
  advanceMinutes(away,13*1440)
  assert(!hire(away,hild))
  const old=specialty(away.shop!,hild,'grind')
  advanceMinutes(away,1440)
  assert.equal(specialty(away.shop!,hild,'grind'),old+10)
  assert.match(staffNotice(away.shop!),/Hild is back/)
  assert(hire(away,hild))
  assert.equal(staffNotice(away.shop!), '')
  assert.equal(teamWages(away.shop!),16)
  assert.equal(reload(away).shop!.guildStaff!.hild!.last!.result,'return')
}

// A departing employee must be free of debts and of all assignments.
{
  const c=reload(notice()),s=c.shop!
  const w=worker(s,hild)
  assert(w.hired && w.debt===56)
  assert(!answerBid(c,hild,proposal(c,hild)!,'release'))
  assert(payArrears(c,hild))
  assert(onNotice(s,hild))
  assert.equal(w.energy,100)
  assert(!delegate(s,2,5,hild))
  assert(!assign(s,assignments(s)[0],hild))
  assert(!collect(c,'wood',1,hild))
  assert(!lesson(c,hild,aldwin,'grind'))
  assert.match(tripQuote(c,hild,'Wulfhamstead',{'supply-0':1})!.reason,/given notice/)
  const kept=reload(c)
  assert(answerBid(kept,hild,proposal(kept,hild)!,'bonus'))
  assert(!onNotice(kept.shop!,hild))
  assert(delegate(kept.shop!,2,5,hild))
  advanceMinutes(c,1440)
  assert(!w.hired && !w.queue.length)
  assert.equal(s.guildStaff!.hild!.last!.result,'depart')
}
{
  // Two accepted jobs can finish late even after Rest. They still earn
  // their XP, but the smith cannot keep extending the promised week.
  const c=reload(original),s=c.shop!,q=proposal(c,hild)!
  assert(answerBid(c,hild,q,'week'))
  advanceMinutes(c,7*1440-s.shift.minute-10)
  const pattern=s.patterns![0], count=s.items.length
  assert(bookCopy(s,pattern.id))
  assert(bookCopy(s,pattern.id))
  assert(rest(c))
  assert.equal(s.day,q.until)
  assert(onNotice(s,hild))
  assert(!delegate(s,2,1,hild))
  const restored=reload(c),shop=restored.shop!
  advanceMinutes(restored,600)
  assert.equal(shop.items.length,count+2)
  assert.equal(proposal(restored,hild)!.credit,q.goal)
  assert.match(staffNotice(shop),/given notice/)
  assert(copyQuote(shop,pattern).crew!.every(job=>job.person!==hild))
  assert(delegate(shop,2,1,aldwin))
  assert(!delegate(shop,2,1,hild))
  const counter=reload(restored)
  assert(answerBid(counter,hild,proposal(counter,hild)!,'raise'))
  assert(delegate(counter.shop!,2,1,hild))
  advanceMinutes(restored,1440)
  assert.equal(shop.guildStaff!.hild!.last!.result,'depart')
}
{
  const c=reload(original),s=c.shop!,q=proposal(c,hild)!
  assert(answerBid(c,hild,q,'release'))
  assert(!hire(c,hild))
  assert(!answerBid(c,hild,q,'release'))
  assert.equal(s.guildStaff!.hild!.last!.result,'release')
  assert.equal(employed(s).length,2)
  assert.equal(reload(c).shop!.guildStaff!.hild!.away!.until,q.back)
}
{
  const c=reload(original),q=proposal(c,hild)!
  withdrawBid(c,q.town)
  assert(proposal(c,hild))
  c.house={branches:[{town:q.town,acquired:true}]}
  assert(!proposal(c,hild))
  assert(!answerBid(c,hild,q,'release'))
  const immediate=structuredClone(c)
  withdrawBid(immediate,q.town)
  assert.equal(staffNotice(immediate.shop!), '')
  advanceStaff(c)
  assert.equal(c.shop!.guildStaff!.hild!.last!.result,'withdraw')
  assert.deepEqual(c.shop!.guildStaff,immediate.shop!.guildStaff)
  assert(worker(c.shop,hild).hired)
}

// Start with the reputation to purchase, then wait for the actual bidder
// to retire. Buying out the house closes the invitation before travelling home.
{
  const c=reload(original), s=c.shop!, {town}=proposal(c,hild)!
  assert(hasTrade(c,town))
  s.handForged=18
  s.identity!.overall=90
  c.regions={...c.regions,[district(town)]:4}
  c.travel={destinations:[town]}
  for (let term=0;term<40 && !premises(c,town)?.buy;term++) advanceMinutes(c,14*1440)
  const deed=premises(c,town)!
  assert(deed.buy && s.guildStaff!.hild!.bid)
  assert(establish(c,deed,'buy'))
  assert(worker(s,hild).hired)
  assert(!s.guildStaff!.hild!.bid)
  assert.equal(s.guildStaff!.hild!.last!.result,'withdraw')
  assert.equal(staffNotice(s),'')
  assert(reload(c))
}

// Lace a belt while the previous one still runs. The same spare can be
// used early by hand or by the miller at midnight, never both.
{
  assert(!spareQuote(original,hild))
  const c=millOwner(), s=c.shop, w=worker(s,hild), quote=spareQuote(c,hild)!
  assert(!spareQuote(c,mira))
  assert.equal(quote.left,beltLife)
  unchanged(c,()=>laceSpare(c,hild,{...quote,fee:0}))
  for (const block of [
    c=>c.silver=beltFee-1,c=>worker(c.shop,hild).energy=11,c=>worker(c.shop,hild).debt=1,
    c=>delegate(c.shop,2,1,hild),c=>c.travel={destinations:['Thornburh']},
  ]) {
    const copy=reload(c)
    block(copy)
    unchanged(copy,()=>laceSpare(copy,hild,quote))
  }
  const balance=c.silver, time=calendarMinute(s)
  assert(laceSpare(c,hild,quote))
  assert.equal(c.silver,balance-beltFee)
  assert.equal(calendarMinute(s),time)
  assert.equal(w.energy,88)
  unchanged(c,()=>laceSpare(c,hild,quote))
  assert(!takeSpare(s))
  assert(!newBelt(c))
  assert.equal(staffSpare(s),hild)
  advanceMinutes(c,1440)
  assert.equal(staffSpare(s),hild)
  s.grounds!.belt=1
  forge(c,3,[1,1,1,1])
  assert.equal(s.grounds!.belt,0)
  const manual=reload(c)
  const before=manual.silver, start=calendarMinute(manual.shop!)
  assert(newBelt(manual))
  assert.equal(calendarMinute(manual.shop!),start+45)
  assert.equal(manual.silver,before)
  assert.equal(manual.shop!.grounds!.belt,beltLife)
  assert(!staffSpare(manual.shop!))
  assert(!newBelt(manual))
  assert(answerBid(c,hild,proposal(c,hild)!,'release'))
  const away=reload(c)
  advanceMinutes(away,1440)
  assert(!staffSpare(away.shop!))
  assert.equal(away.shop!.grounds!.belt,beltLife)
  assert.equal(away.silver,before-8)
  assert.match(away.house!.news![0].text,/Hild’s spare/)
  assert(!newBelt(away))
  assert(reload(away))
}

for(const change of [
  g=>g.hild.spare=1,g=>g.hild.spare=500,
  g=>g.random={},g=>g.hild=null,g=>g.hild.rank=3,g=>g.hild.stage='hammer',g=>g.hild.raises=-2,
  g=>g.hild.review=0,g=>g.hild.review=500,g=>g.hild.review++,g=>g.hild.day=500,
  g=>g.hild.taught=-1,g=>g.hild.taught=99,g=>g.hild.start=99,g=>g.hild.raises=1,
  g=>g.hild.bid.day=0,g=>g.hild.bid.town='Atlantis',g=>g.hild.bid.week={until:1000,goal:2},
  g=>g.hild.bid.week={until:g.hild.bid.day+7,goal:999},
  g=>g.hild.away={until:24,town:g.hild.bid.town},g=>g.hild.last={day:0,result:'bad',town:'Acworth'},
]) {
  const c=structuredClone(original)
  change(c.shop.guildStaff)
  assert(!validStaff(c))
  assert.throws(()=>reload(c),/Invalid or unsupported/)
}

// Completely ordinary teams stay on their original contract for years.
{
  const c=workshop()
  c.silver=25000
  for (const p of assistants) assert(hire(c,p))
  advanceMinutes(c,1440*730)
  assert.equal(teamWages(c.shop),6*wage)
  assert.equal(c.silver,25000-180-6*wage*730)
  assert(!c.shop.guildStaff)
}

// Let six journeymen compete for the same single invitation for two years.
// Fund this payroll separately, so a liquidity crisis cannot hide a missed
// return, a duplicate invitation or a broken save after interleaved raises.
{
  const c=team(),s=c.shop
  c.silver=40000
  delete c.accounts
  for (const p of assistants) if (!worker(s,p).hired) assert(hire(c,p))
  for (const p of assistants.slice(0,3)) assert(promote(c,p,promotion(c,p)!))
  for (const [i,stage] of stages.entries()) {
    const teacher=assistants[i]
    for (const pupil of assistants) {
      if (pupil===teacher) continue
      for (let pass=0;pass<2;pass++) {
        if (lesson(c,teacher,pupil,stage)!.reason) advanceMinutes(c,1440)
        assert(instruct(c,teacher,pupil,lesson(c,teacher,pupil,stage)!))
        assert(validStaff(c))
      }
    }
  }
  for (const p of assistants.slice(3)) assert(promote(c,p,promotion(c,p)!))
  for (const p of assistants) assert.deepEqual(stages.map(stage=>specialty(s,p,stage)),[20,20,20])
  assert.equal(teamWages(s),36)
  const choices=['raise','bonus','release','week'] as const
  let bids=0,returns=0
  for (let day=0;day<730;day++) {
    const offers=assistants.filter(p=>proposal(c,p))
    assert(offers.length<=1)
    for (const p of offers) {
      const q=proposal(c,p)!
      if (!q.started) assert(answerBid(c,p,q,choices[bids++%choices.length]))
    }
    for (const p of assistants) if (!worker(s,p).hired && !s.guildStaff![p.id]?.away) {
      assert(hire(c,p))
      returns++
    }
    advanceMinutes(c,1440)
    assert(validStaff(c))
    if (day%7===0) assert(reload(c))
  }
  assert(bids>12 && returns>4 && teamWages(s)<=54)
  console.log('Six journeymen · '+bids+' offers · '+returns+' rehires in two years')
}
console.log('Advancement, concurrent work, mentorship, wages, rival bids, arrears and prepaid belt maintenance passed')
