import assert from 'node:assert/strict'
import { bench, begin, complete, named, portable, shape } from './sketch-fixture'
import { exemplars, fold, following, inscribe, sameLayout, sketchReason, tracing, validSketches } from './sketches'
import { beginWork, resolveStage, timed } from './workpiece'
import { resolveGrind, reworkStock, sweepMs } from './grind'
import { restoreProgress } from './milestones'
import { sellStock } from './apprenticeship'
import { advanceMinutes, rest } from './shift'
import { houseRate, publicWork } from './identity'
import { familyOrder } from './craft'
import { history, workshop } from './identity-fixture'
import { selectJob, type Career } from './career'
import { takeLetter } from './commission-fixture'

const invalid=(c:Career,tweak:(s:Career)=>void)=>{
  const copy=structuredClone(c)
  tweak(copy)
  assert(!validSketches(copy))
  assert.throws(()=>portable(copy))
}
{
  function wheel(c:Career) {
    const s=c.shop!
    s.stamina=120
    assert(begin(c,1))
    const p=s.pending[0]
    for (const stage of ['hammer','quench'] as const)
      assert(resolveStage(c,p.id,stage,timed,undefined,()=>{}))
    const sweep=sweepMs(p.challenges.grind)
    const pass=(dir=1,lift=sweep/2)=>({angle:50-dir*5,turns:[{at:sweep/4,delta:-dir*5}],lift})
    const passes=[pass(),pass(-1),pass(1,sweep*.32)]
    assert(resolveGrind(c,p.id,{passes},()=>{}))
    assert.equal(s.items[0].results.grind.score,85)
    return pass()
  }
  const c=bench(), s=c.shop!, page=inscribe(s,shape(3),'Dagger of Light')!
  const perfect=wheel(c), blade=s.items[0], previous=structuredClone(page)
  const count=s.handForged, xp=s.xp
  assert(reworkStock(c,blade,perfect))
  assert.equal(blade.name,'Dagger of Light · Masterwork Dagger')
  assert.deepEqual([page.made,page.good,page.master,s.handForged,s.xp],[1,1,1,count,xp])
  assert.deepEqual(page.best!.scores,[100,100,97])
  assert.deepEqual(page.last,page.best)
  assert(!reworkStock(c,blade,perfect))
  const old=portable(c)
  old.shop!.sketches![0]=previous
  old.shop!.items[0].name='Masterwork Dagger'
  restoreProgress(old)
  restoreProgress(old)
  assert.equal(old.shop!.items[0].name,blade.name)
  assert.deepEqual(portable(old).shop!.sketches![0],page)

  const worse={angle:0,turns:[],lift:0}
  const series=bench()
  assert(inscribe(series.shop!,shape(3),'River Rose'))
  assert(begin(series,1))
  const first=complete(series,81)
  wheel(series)
  const middle=series.shop!.items[0].id
  series.shop!.stamina=120
  assert(begin(series,1))
  const latest=complete(series,80)
  const copy=portable(series), book=copy.shop!.sketches![0]
  assert.equal(book.best!.id,middle)
  assert(reworkStock(copy,copy.shop!.items.find(i=>i.id===middle),worse))
  assert.deepEqual([book.best!.id,book.last!.id,book.good,book.made],[first.id,latest.id,2,3])
  assert(portable(copy))
  const called=history(0)
  assert(inscribe(called.shop,shape(3),'Black Mill'))
  called.shop.stamina=120
  assert(begin(called,1))
  complete(called)
  assert(sellStock(called,0))
  wheel(called)
  for (let days=0;days<100 && !called.house?.guild?.call;days++) advanceMinutes(called,1440)
  assert(called.house?.guild?.call)
  assert(reworkStock(called,called.shop.items[0],worse))
  assert.equal(called.shop.sketches![0].good,1)
  assert(portable(called).house?.guild?.call)
  console.log('Deferred rework, older saved grades, best and latest examples and existing proving invitations passed')
}
{
  const fresh=workshop(), opening=bench()
  assert(!inscribe(fresh.shop,shape(),'Untested'))
  const s=opening.shop!, stock=s.stock.slice(), cash=opening.silver, xp=s.xp
  assert(!inscribe(s,{...shape(),parts:[1,3,1,1]},'Unknown guard'))
  assert(!inscribe(s,{...shape(),parts:[1,1,1,0]},'Incomplete'))
  assert(!inscribe(s,{...shape(),treatment:'jet'},'No jet in stock'))
  assert(!inscribe(s,{...shape(),source:'acworth'},'No billet'))
  assert(!inscribe(s,shape(),'<Metal>'))
  assert(!s.sketches)
  for (const type of familyOrder) for (let i=0;i<8;i++) {
    const q=shape(type,i)
    const entry=inscribe(s,q,'Plain '+type+' on '+i)!
    assert(entry)
    assert.equal(sketchReason(s,q),'')
    const model=tracing(s,entry.no)!
    assert(sameLayout(q,model))
    model.parts[0]=5
    assert.notEqual(entry.parts[0],5)
    assert(!inscribe(s,q,'Renamed'))
  }
  assert.equal(s.sketches!.length,48)
  assert.equal(s.xp,xp)
  assert.deepEqual(s.stock,stock)
  assert.equal(opening.silver,cash)
  assert.deepEqual(portable(opening).shop!.sketches,s.sketches)
  assert(fold(s,3,true))
  assert(!tracing(s,3))
  assert(!fold(s,3,true))
  assert(fold(s,3,false))
  assert(tracing(s,3))
  console.log('48 named layouts across all families · hidden parts, absent stock, exact measures and shelving passed')
}
{
  const c=bench(), s=c.shop!, plate=inscribe(s,shape(),'Copper Rain')!
  const before=structuredClone(s)
  assert(!beginWork(s,0,[6,1,1,1],c.signature!,1,()=>{},undefined,undefined,undefined,c.travel,undefined,plate.no))
  assert.deepEqual(s,before)
  assert(begin(c,plate.no))
  assert.deepEqual(portable(c).shop!.pending,JSON.parse(JSON.stringify(s.pending)))
  assert(!fold(s,plate.no,true))
  assert.equal(s.pending[0].sketch,plate.no)
  assert.equal(s.stock[4],before.stock[4]-4)
  assert.equal(s.stock[1],before.stock[1]-1)
  assert(resolveStage(c,s.pending[0].id,'hammer',()=>({score:2,reasons:['fracture'],disposition:'scrap'}),null,()=>{}))
  assert.equal(plate.made,0)
  s.stamina=120
  assert(begin(c,plate.no))
  const delegated=complete(c,70,true)
  assert(!delegated.sketch)
  assert.equal(plate.made,0)
  s.stamina=120
  assert(begin(c,plate.no))
  const own=complete(c,76)
  assert.equal(own.sketch,1)
  assert.equal(plate.good,1)
  assert.equal(plate.master,0)
  assert.equal(plate.best!.id,own.id)
  assert(sellStock(c,0))
  assert.equal(following(c,1).signed[0].sketch,1)
  s.stamina=120
  assert(begin(c,1))
  const best=complete(c)
  assert.equal(plate.made,2)
  assert.equal(plate.master,1)
  assert.equal(plate.best!.id,best.id)
  assert.deepEqual(plate.last!.scores,[95,95,95])
  assert.match(best.name,/Copper Rain/)
  s.stamina=120
  assert(begin(c,1))
  const latest=complete(c,83)
  assert.equal(plate.last!.id,latest.id)
  assert.equal(plate.best!.id,best.id)
  assert.equal(plate.first,own.id)
  assert(exemplars(c,0).some(a=>a.id===own.id))
  assert(!exemplars(c,0).some(a=>a.id===delegated.id))
  advanceMinutes(c,1440*5)
  const copy=portable(c)
  assert.deepEqual(copy.shop!.sketches,s.sketches)
  invalid(c,a=>a.shop!.sketches![0].parts[0]=5)
  invalid(c,a=>a.shop!.sketches![0].made+=50)
  invalid(c,a=>a.shop!.sketches![0].best!.scores[2]=117)
  invalid(c,a=>a.shop!.sketches![0].plan!.values[3]=3)
  invalid(c,a=>a.shop!.items[0].parts[0]=6)
  console.log('One paid blank, no borrowed grades, scrap, personal series, best, latest and signed cash receipt passed')
}
{
  // Set aside a paid knife while fulfilling the working knife letter
  // from the same drawing. The older blank can still become the best.
  const c=bench(), s=c.shop!, page=inscribe(s,shape(5),'Twin Emblems')!
  assert(begin(c,page.no))
  const older=s.pending[0].id
  assert(takeLetter(c,0) && rest(c))
  assert.equal(c.active!.type,page.type)
  assert.equal(s.held![0][0].id,older)
  const model=tracing(s,page.no)!
  assert(beginWork(s,model.type,model.parts,c.signature!,1,()=>{},c.active,model.plan,model.source,c.travel,model.treatment,page.no))
  const newer=complete(c,76)
  assert(newer.id>older && newer.sketch===page.no)
  const resumed=portable(c)
  assert(rest(resumed))
  selectJob(resumed,null,older)
  assert.equal(complete(resumed,95).id,older)
  const loaded=portable(resumed), saved=loaded.shop!.sketches![0]
  assert.deepEqual([saved.made,saved.first,saved.best!.id,saved.last!.id],[2,newer.id,older,older])
  invalid(loaded,x=>x.shop!.sketches![0].first=x.shop!.serial+1)
  invalid(loaded,x=>x.shop!.sketches![0].last!.day=1)
  console.log('An unfinished knife overtaken by a commission kept its earlier serial and later Masterwork on reload')
}
{
  const c=named(), s=c.shop!, before=structuredClone(s.identity!), item=s.items[0]
  assert(sellStock(c,0))
  const known=structuredClone(s.identity!)
  const price=houseRate(s,0)
  for (let i=0;i<20;i++) publicWork(c,{...item,id:100+i,masterId:item.id,quality:'Rough'})
  assert(houseRate(s,0)<price)
  assert.equal(s.identity!.families[0].house!.confidence,-45)
  for (let i=0;i<40;i++) publicWork(c,{...item,id:200+i,masterId:item.id,quality:'Fine'})
  assert(houseRate(s,0)>price)
  const record=s.identity!.families[0].house!
  assert.deepEqual(record,{sold:60,rough:20,fine:40,confidence:30})
  assert(s.identity!.craft>before.craft)
  assert.deepEqual(s.identity,{...known,families:known.families.map((f,i)=>i?f:{...f,house:record})})
  assert(portable(c))
  console.log('Rough copies affect house bids, recovery through Fine work, no personal practice or recognition from staff passed')
}
