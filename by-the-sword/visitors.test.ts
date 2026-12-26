import assert from 'node:assert/strict'
import type { Career } from './career'
import { caller, portable } from './visitors-fixture'
import { classBonus, classScore, advanceVisitors, postpone, receive, visitTerms, unshown, wallLesson } from './visitors'
import { production } from './branches'
import { claimItem } from './transactions'
import { knows } from './discovery'
import { occupied } from './commission-slots'
import { advanceMinutes } from './shift'
import { display } from './works'
import { validHouse } from './house-save'
import { land } from './estate-fixture'
import { renameHouse } from './estates'

const marked=caller(), solitary=caller(true), good=[3,-8,-33,28,19]
const invalid=(c:Career,tweak:(copy:Career)=>void)=>{
  const copy=structuredClone(c)
  tweak(copy)
  assert(!validHouse(copy))
  assert.throws(()=>portable(copy))
}
{
  const c=structuredClone(marked), s=c.shop!, v=c.house!.visitors!
  const guest=v.guest!, stock=s.stock.slice(), worth=c.silver
  const old=production(c,'Acworth',25,1,true)!
  assert(old && !old.lesson)
  assert.equal(guest.purchase,17)
  assert.equal(guest.person,'The factors of Acworth')
  assert.equal(guest.ref,'cash-17')
  assert.equal(guest.type,4)
  const q=visitTerms(c,25,true)!, slots=occupied(c)
  assert(q && !q.reason)
  const untouched=structuredClone(c)
  assert(!receive(c,q,[-2,2,3]))
  assert(!receive(c,q,[1,2,3,4,501]))
  assert(!receive(c,q,good,'<a>'))
  assert(!receive(c,{...q,fee:0},good))
  assert(!receive(c,{...q,guest:{...q.guest,purchase:43}},good))
  for (let i=0;i<9;i++) advanceVisitors(c)
  assert.deepEqual(c,untouched)
  assert(receive(c,q,good,'The Chanter'))
  assert(!receive(c,q,good))
  assert(!postpone(c,guest))
  assert.equal(v.pages.length,1)
  assert.equal(s.stock[1],stock[1]-1)
  assert.equal(s.stock[4],stock[4]-1)
  assert.equal(s.stamina,untouched.shop!.stamina-12)
  assert.equal(c.silver,worth-q.fee)
  assert.equal(s.xp,untouched.shop!.xp)
  assert(occupied(c)<=slots)
  assert.deepEqual(s.items,untouched.shop!.items)
  const lesson=v.pages[0]
  assert.equal(lesson.score,100)
  assert.equal(wallLesson(c,5),10)
  const batch=production(c,'Acworth',25,1,true)!
  assert.equal(batch.fine,old.fine+10)
  assert(batch.fault<=old.fault)
  assert(!unshown(c).some(p=>p.id===25))
  assert(display(c,25,false))
  assert.equal(wallLesson(c,5),0)
  assert.equal(production(c,'Acworth',25,1,true)!.fine,old.fine)
  assert(renameHouse(c,'Three Pines'))
  assert.equal(lesson.arms.name,'Fell & Fallow')
  assert(claimItem(s,25))
  const restored=portable(c)
  assert.deepEqual(restored.house!.visitors!.pages,[lesson])
  assert.equal(lesson.exhibit.name,'The Chanter')
  assert.equal(lesson.exhibit.id,25)
  invalid(restored,x=>x.house!.visitors!.pages[0].strikes![0]=411)
  invalid(restored,x=>x.house!.visitors!.pages[0].exhibit.parts[0]=42)
  invalid(restored,x=>x.house!.visitors!.pages[0].exhibit.day=s.day+2)
  invalid(restored,x=>x.house!.visitors!.pages[0].guest.ref='cash-40')
  assert.equal(classBonus(classScore([300,500,111,290,320])),0)
  assert.equal(classBonus(classScore([-60,23,-41,55,-79])),6)
  console.log('The Chanter · lesson bonus while displayed, single charge, retained portrait and mark after separation passed')
}
{
  const c=structuredClone(solitary)
  const v=c.house!.visitors!, g=v.guest!, cost=c.silver
  assert(!c.house!.branches?.length)
  assert.equal(g.person,'Matthias')
  assert.equal(g.purchase,1)
  const q=visitTerms(c,2,false)!, d=q.sketch!
  assert(d && !knows(c.shop!,1,d.slot,d.part))
  assert(!receive(c,q,good))
  assert(receive(c,q))
  assert(!receive(c,q))
  assert.equal(c.trust!.matthias,3)
  assert.equal(c.silver,cost-48)
  assert(knows(c.shop!,1,d.slot,d.part))
  assert(c.shop!.discovery!.drawings.some(e=>e.slot===d.slot && e.part===d.part && e.from.includes(g.person)))
  assert.equal(wallLesson(c,1),0)
  assert.deepEqual(portable(c).house!.visitors,v)
  advanceMinutes(c,180*1440)
  assert(!v.guest)
  assert.equal(v.pages.length,1)
  assert(portable(c))
  console.log('Solo artist · first receipt, supper with Matthias, guest trust, private drawing and no repeated invitation passed')
}
{
  const original=land(), other=portable(structuredClone(original))
  advanceMinutes(original,1440)
  for (let i=0;i<24;i++) advanceMinutes(other,60)
  assert.deepEqual(other.house!.visitors,original.house!.visitors)
  const q=visitTerms(original,28,false)!
  const visitor=original.house!.visitors!.guest!
  assert(postpone(original,visitor))
  assert(!postpone(original,visitor))
  assert(!receive(original,q))
  advanceVisitors(original)
  assert(!original.house!.visitors!.guest)
  assert(display(other,28,false))
  assert(!receive(other,q))
  assert(display(other,28,true))
  advanceMinutes(other,12*1440)
  assert(!other.house!.visitors!.guest)
  assert(!receive(other,q))
  assert(portable(other))
  invalid(marked,c=>{c.house!.visitors!.guest!.person='A stranger'})
  invalid(marked,c=>{c.house!.visitors!.next=c.shop!.day})
  const closed=structuredClone(marked)
  closed.silver=0
  assert(visitTerms(closed,28,true)!.reason)
  assert(!receive(closed,visitTerms(closed,28,true)!,good))
  console.log('Split clock, cancellation, changes to the wall, expiry, unknown guest and insufficient silver passed')
}
