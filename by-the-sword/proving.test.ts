import assert from 'node:assert/strict'
import { sellStock } from './apprenticeship'
import { production, manage, management } from './branches'
import type { Career } from './career'
import { knows } from './discovery'
import { district } from './estates'
import { lease } from './estate-fixture'
import { endowment, entryFee, panel, premium, privilege, term, verdict } from './guild-record'
import { history } from './identity-fixture'
import { cashBid } from './merchant'
import { ceremony, fair, portable, repeat, ride, student } from './proving-fixture'
import { entry, examples, graduate, grant, inspectPanel, parcel, present, shareParcel, teach } from './proving'
import { validGuild } from './proving-save'
import { advanceMinutes } from './shift'
import { inscribe, fold } from './sketches'
import { shape } from './sketch-fixture'
import { occupied } from './commission-slots'

const advance=(c:Career,n:number)=>advanceMinutes(c,n*1440)
function unchanged(c:Career,op:()=>unknown) {
  const value=JSON.stringify(c)
  assert(!op())
  assert.equal(JSON.stringify(c),value)
}
function invalid(c:Career,...edits:((z:Career,g:NonNullable<NonNullable<Career['house']>['guild']>)=>void)[]) {
  for (const edit of edits) {
    const x=structuredClone(c)
    edit(x,x.house!.guild!)
    assert(!validGuild(x),String(edit))
    assert.throws(()=>portable(x))
  }
}

{
  const c=history(0)
  assert(inscribe(c.shop,shape(0,2),'Swallowtail'))
  repeat(c)
  repeat(c)
  advance(c,180)
  assert(!c.house?.guild)
  assert(sellStock(c,0))
  assert(fold(c.shop,1,true))
  advance(c,120)
  assert(!c.house?.guild)
  assert(fold(c.shop,1,false))
  const restored=portable(c)
  for(let k=0;k<200 && !c.house?.guild?.call;k++) {
    advance(c,1)
    advance(restored,1)
    assert(occupied(c)<=4)
  }
  const g=c.house!.guild!, a=g.call!
  assert(a && a.witness===26)
  assert.deepEqual(a,restored.house!.guild!.call)
  advance(c,a.through-c.shop.day)
  assert(g.call)
  advance(c,1)
  assert(!g.call)
  assert.equal(g.proofs.length,0)
  assert(portable(c))
  console.log('A private or shelved sketch never drew a proving. A public example prompted one dated, optional invitation.')
}
const clean=fair(22)
{
  const c=portable(clean), s=c.shop!, g=c.house!.guild!, a=g.call!
  invalid(c,(_,z)=>z.call!.witness=22,(_,z)=>z.call!.town='Stanburh',(_,z)=>z.call!.through++)
  unchanged(c,()=>entry(c,26,0))
  unchanged(c,()=>inspectPanel(c,a))
  ride(c,a.town)
  const cash=c.silver, p=examples(c,1)[0]
  assert(p.id===26 && a.town==='Wulfhamstead')
  const stale=entry(c,26,1)!
  assert(inspectPanel(c,structuredClone(a)))
  unchanged(c,()=>inspectPanel(c,a))
  unchanged(c,()=>present(c,stale))
  assert.deepEqual(panel(c,a).marks,[93,91,92])
  s.equipped=p.id
  unchanged(c,()=>entry(c,26,0))
  s.equipped=undefined
  const j=repeat(c,92)
  const failed=entry(c,j.id,1)!
  assert(!verdict(c,failed).win)
  assert.equal(verdict(c,failed).margin,-1)
  j.trialHits=3
  unchanged(c,()=>present(c,failed))
  const q=entry(c,j.id,1)!
  assert(!verdict(c,entry(c,j.id,0)!).win && verdict(c,q).win)
  const loss=portable(c)
  assert(present(loss,entry(loss,j.id,0)!))
  assert(!premium(loss,loss.shop!.items[0]))
  unchanged(loss,()=>grant(loss,1,'privilege'))
  invalid(loss,(_,z)=>z.proofs[0].exclusive=loss.shop!.day)
  for(let k=0;k<100 && !loss.house!.guild!.call;k++) advance(loss,1)
  assert(loss.house!.guild!.call)
  assert(portable(loss))
  const prior=s.identity!.overall
  assert(present(c,q))
  assert.equal(s.identity!.overall,prior+9)
  assert.equal(c.silver,cash-45-entryFee)
  assert.equal(s.items.length,2)
  assert.equal(g.proofs.length,1)
  unchanged(c,()=>present(c,q))
  assert.equal(premium(c,j),7)
  invalid(c,(_,z)=>z.proofs[0].day=3,(_,z)=>z.proofs[0].marks.pop(),(_,z)=>z.proofs[0].tested=3 as any)
  const before=cashBid(c,j,district(a.town))
  const earned=s.identity!.overall
  assert(grant(c,1,'privilege'))
  unchanged(c,()=>grant(c,1,'school'))
  assert.equal(c.silver,cash-45-entryFee-privilege)
  assert.equal(earned,s.identity!.overall)
  assert.equal(premium(c,j),27)
  assert.equal(premium(c,{...j,masterId:26}),0)
  assert.equal(premium(c,{...j,quality:'Common'}),0)
  assert.equal(cashBid(c,j,district(a.town)).price,before.price+20)
  const funds=c.silver
  assert(sellStock(c,0))
  assert.equal(c.silver,funds+before.price+20)
  advance(c,240)
  assert(!g.call)
  assert(portable(c))
  console.log('A 3-point straw trial and the choice of defence swung the judgement on #27. One seal, cash privilege, no automatic repeats.')
}

{
  const c=student(22), p=c.house!.guild!.proofs[0], h=p.school!, town=p.call.town
  assert(c.silver>=12000-endowment)
  unchanged(c,()=>grant(c,1,'privilege'))
  unchanged(c,()=>teach(c,1,26))
  const model=repeat(c)
  unchanged(c,()=>teach(c,1,model.id))
  ride(c,town)
  unchanged(c,()=>teach(c,1,26))
  assert(teach(c,1,model.id))
  assert.equal(h.study!.ready-h.study!.day,term)
  unchanged(c,()=>teach(c,1,model.id))
  unchanged(c,()=>graduate(c,1,'teacher'))
  advance(c,term)
  lease(c,town)
  assert(manage(c,management(c,town)!,'switch',model.id))
  const before=production(c,town,model.id,1,true)!
  assert(before && !before.teaching)
  assert(graduate(c,1,'teacher'))
  unchanged(c,()=>graduate(c,1,'trader'))
  const after=production(c,town,model.id,1,true)!
  assert.equal(after.fine-before.fine,12)
  const {slot,part}=h.graduate!.drawing!
  assert(part<10 && knows(c.shop!,0,slot,part))
  invalid(c,(_,z)=>z.proofs[0].school!.study!.ready++,(_,z)=>z.proofs[0].school!.graduate!.drawing!.part=10,
    (_,z)=>z.proofs[0].school!.graduate!.last=c.shop!.day,(_,z)=>z.proofs[0].exclusive=c.shop!.day)
  assert(portable(c))
  console.log('A fresh hand-forged model shortened the term. A graduate taught an unknown fitting and raised the local crew forecast by 12 points.')
}

{
  const c=student(4), s=c.shop!, levels=[s.stock[4],s.stock[1],c.silver]
  s.stock[4]=3
  unchanged(c,()=>teach(c,1))
  s.stock[4]=levels[0]
  assert(teach(c,1))
  assert.deepEqual([s.stock[4],s.stock[1],c.silver],[levels[0]-4,levels[1]-6,levels[2]-72])
  assert.equal(s.lots![4].length,s.stock[4])
  assert.equal(s.lots![1].length,s.stock[1])
  const z=ceremony(4), p=z.shop!.items[0], base=cashBid(z,p)
  assert(graduate(z,1,'trader'))
  assert.equal(cashBid(z,p).rate,base.rate-4)
  for (let k=0;k<10 && !parcel(z,1);k++) advance(z,term*2)
  const q=parcel(z,1)!
  assert(q)
  const old=z.shop!.discovery!.supplies[q.id]??0, purse=z.silver
  assert(shareParcel(z,q))
  unchanged(z,()=>shareParcel(z,q))
  assert.equal(z.shop!.discovery!.supplies[q.id],old+1)
  assert.equal(z.silver,purse-q.fee)
  assert(!parcel(portable(z),1))
  console.log('Correspondence consumed paid stock once. Independent graduate competed for local buyers and held one parcel on day',q.day)
}

for (let type=0;type<6;type++) {
  const c=fair(11+type,type), a=c.house!.guild!.call!
  ride(c,a.town)
  const q=entry(c,26,0)!
  assert(present(c,q))
  assert(premium(c,c.shop!.items[0])>=3)
  assert(portable(c))
}
console.log('All six families reached the guild without owning a shop, hiring staff or taking a contract.')
