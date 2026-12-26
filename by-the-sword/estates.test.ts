import assert from 'node:assert/strict'
import { midnightBills, propertyAccount, spendingNote } from './accounts'
import { assistants, hire } from './assistants'
import { counterOffer, releaseCopies } from './branches'
import { sellStock } from './apprenticeship'
import { commissionBatch, dispatch, freight, lotsAt, manage, management, production, roomFor, sellLocal,
  selling, serviceFee, serviceLife, specialtyFee } from './branches'
import type { Career } from './career'
import { knows } from './discovery'
import { portable } from './echo-fixture'
import { accessHouse, branch, collaborate, district, establish, homeBase, localSmith, originals,
  paintSign, premises, renameHouse } from './estates'
import { estateDisplay } from './estate-display'
import { founder, land, lease, ride, shopDay } from './estate-fixture'
import { validHouse } from './house-save'
import { competingBid, rival, rivalry, yieldBid } from './houses'
import { make, workshop } from './identity-fixture'
import { cashBid } from './merchant'
import { newCareer } from './new-career'
import { protectedPiece } from './salvage'
import { reserved } from './sets'
import { advanceMinutes } from './shift'
import { slots, smelt } from './smithy'
import { weeklyStock } from './supplies'
import { claimItem } from './transactions'
import { acquireSite, beltFee, beltLife, buildingPlans, cycleLimit, display, improve, investment,
  newBelt, orderRun, overhead, runTerms } from './works'
import { beginWork, stageMinutes } from './workpiece'

const local='Acworth', cloth='Wulfhamstead'
function unchanged(c:Career,action:()=>unknown) {
  const before=JSON.stringify(c)
  assert(!action())
  assert.equal(JSON.stringify(c),before)
}
const days=(c:Career,n:number)=>advanceMinutes(c,n*1440)
const until=(c:Career,day:number)=>days(c,day-c.shop!.day)
function invalid(c:Career,...edits:((copy:Career)=>void)[]) {
  for (const change of edits) {
    const x=structuredClone(c)
    change(x)
    assert(!validHouse(x),String(change))
    assert.throws(()=>portable(x),String(change))
  }
}
{
  const c=newCareer('independent',66)
  assert(!accessHouse(c))
  assert(!premises(c,local))
  assert(!investment(c,'pit'))
  assert.deepEqual(buildingPlans(c),[])
  assert(!estateDisplay(c).arms)
  const old=workshop()
  assert(!accessHouse(old))
  make(old,5)
  assert(accessHouse(old))
  assert(!premises(old,local)?.shop)
  assert(!localSmith(old,cloth))
  unchanged(old,()=>improve(old,'mill'))
  assert(renameHouse(old,'  Æthel &   Fox  '))
  assert.equal(estateDisplay(old).arms!.name,'Æthel & Fox')
  unchanged(old,()=>renameHouse(old,'<script>'))
  unchanged(old,()=>paintSign(old,'madder'))
  const silver=old.silver, mark=structuredClone(old.shop.items[0])
  assert(paintSign(old,'woad'))
  const view=estateDisplay(portable(old))
  assert.equal(view.arms!.dye,'woad')
  assert.equal(view.arms!.m,old.signature!.m)
  assert.equal(old.silver,silver-18)
  assert.deepEqual(old.shop.items[0],mark)
  assert(!view.wall)
  invalid(old,x=>x.house!.dye='unknown' as never,x=>x.house!.name='•••')
}
{
  const c=founder(),s=c.shop!, at=localSmith(c,local)!, t=at.teach!
  assert(!knows(s,t.type,t.slot,t.part))
  assert(!localSmith(c,cloth))
  const before=c.silver
  assert(collaborate(c,at))
  assert.equal(before-c.silver,t.fee)
  assert(knows(s,t.type,t.slot,t.part))
  unchanged(c,()=>collaborate(c,at))
  assert(!localSmith(c,local)!.free)
  assert.equal(rival(c,local).help,1)
  const p=premises(c,local)!, promise=p.shop!
  assert(promise)
  assert(establish(c,p,'shop'))
  unchanged(c,()=>establish(c,p,'shop'))
  const b=branch(c,local)!
  assert.equal(b.rent,promise.rent)
  assert(!production(c,local,t.model,1,false))
  ride(c,cloth)
  assert(!premises(c,local))
  assert(!management(c,local))
  unchanged(c,()=>renameHouse(c,'Bad timing'))
  ride(c,local)
  assert(establish(c,premises(c,local)!,'expand'))
  assert.equal(propertyAccount(c).rent,16)
  // While a neighbour thrives, bids leave a trace. Retirement is a
  // fortnightly window in the actual seeded world, never a reload roll.
  let rush=false, contest=false, bought=false
  for (let i=0;i<40;i++) {
    const q=localSmith(c,local)!, prop=premises(c,local)!
    assert.deepEqual(q,localSmith(portable(c),local))
    if (!rush && q.goods.length) {
      const offer=q.goods[0], silver=c.silver
      assert(collaborate(c,q,offer.id))
      assert.equal(c.silver,silver+offer.price)
      assert(!s.items.some(x=>x.id===offer.id))
      assert.equal(c.cashSales!.find(p=>p.id===offer.id)?.paid,offer.price)
      unchanged(c,()=>collaborate(c,q,offer.id))
      rush=true
    }
    const proposal=competingBid(c,local,b.specialty)
    if (!contest && proposal) {
      const earlier=rival(c,local)
      yieldBid(c,proposal.name)
      assert.equal(rival(c,local).prestige,earlier.prestige+3)
      contest=true
    }
    if (rush && contest && prop.buy) {
      const sale=premises(c,local)!, price=sale.buy!.price
      const cash=c.silver
      assert(establish(c,sale,'buy'))
      assert(c.silver<=cash-price)
      assert(b.acquired && rival(c,local).owned)
      assert.equal(propertyAccount(c).rent,17)
      assert(!premises(c,local)!.buy)
      assert.equal(rivalry(c,local,b.specialty),13)
      assert(!competingBid(c,local,b.specialty))
      unchanged(c,()=>establish(c,sale,'buy'))
      bought=true
      break
    }
    days(c,14)
  }
  assert(rush && contest && bought)
  portable(c)
  console.log('Hemma shared a drawing, paid a rush premium, won a rival bid and retired on day',s.day)
}

const built=land()
{
  const c=structuredClone(built), s=c.shop!, wall=s.grounds!.display!
  assert.deepEqual(estateDisplay(c).wall!.map(p=>p.id),wall)
  assert.equal(wall.length,6)
  const p=s.items[0]
  assert.equal(reserved(s,p.id)!.name,'Hall of blades')
  assert.match(protectedPiece(s,p),/hall/)
  unchanged(c,()=>sellStock(c,0))
  unchanged(c,()=>claimItem(s,p.id))
  unchanged(c,()=>smelt(s,0))
  unchanged(c,()=>freight(c,homeBase,local,p.id))
  unchanged(c,()=>display(c,p.id,true))
  assert(display(c,p.id,false))
  s.equipped=p.id
  assert(display(c,p.id,true))
  assert.equal(s.equipped,null)
  assert.equal(wall.at(-1),p.id)
  assert.equal(originals(c).length,30)
  assert.deepEqual(buildingPlans(c),[])
  assert(!investment(c,'pit'))
  const g=s.grounds!
  assert.equal(g.belt,beltLife)
  s.stamina=120
  assert(beginWork(s,5,slots[5].map(()=>1),c.signature!,1,()=>{}))
  assert.equal(g.belt,beltLife-1)
  const hammer=s.pending[0].challenges.hammer
  assert.equal(hammer.minutes,stageMinutes(1).hammer-30)
  g.belt=0
  const cash=c.silver
  assert(newBelt(c))
  assert.equal(c.silver,cash-beltFee)
  assert.equal(hammer.minutes,65)
  unchanged(c,()=>newBelt(c))
  assert.equal(portable(c).shop!.pending[0].challenges.hammer.minutes,65)
  invalid(c,x=>x.shop!.grounds!.belt=99,x=>x.shop!.grounds!.display![1]=wall[0],
    x=>x.shop!.equipped=wall[2],x=>delete x.shop!.grounds!.estate,
    x=>x.house!.branches!.push(x.house!.branches![0]))
  console.log('House colours, six original blades, buyback-safe wall, powered blank and old signature persisted')
}

{
  const c=structuredClone(built), s=c.shop!, b=branch(c,local)!
  const family=s.handForged, skill=s.xp, craft=s.identity!.craft
  const unspent=structuredClone(weeklyStock(s,local)!), cash=c.silver
  const q=production(c,local,25,3,false)!
  assert(q.eligible && q.wages===4 && q.cost===q.wages+q.inputs)
  assert(q.better>q.common && q.better>q.cost)
  assert.equal(q.wanted,3)
  unchanged(c,()=>commissionBatch(c,{...q,cost:0}))
  unchanged(c,()=>production(c,local,25,4,false))
  unchanged(c,()=>production(c,local,30,1,false))
  assert(commissionBatch(c,q))
  assert.equal(cash-c.silver,q.cost)
  assert.equal(weeklyStock(s,local)!.metal,unspent.metal-q.order.metal)
  assert.equal(weeklyStock(s,local)!.fuel,unspent.fuel-q.order.fuel)
  assert.equal(roomFor(c,b),5)
  assert.equal(propertyAccount(c).prepaid,q.cost)
  unchanged(c,()=>manage(c,management(c,local)!,'shut'))
  unchanged(c,()=>commissionBatch(c,q))
  const again=portable(c)
  invalid(c,x=>branch(x,local)!.batch!.ids[1]=31,x=>branch(x,local)!.batch!.due=s.day,
    x=>branch(x,local)!.batch!.fault=95,x=>branch(x,local)!.batch!.drawing.source='blackfen')
  until(c,q.due)
  advanceMinutes(again,577)
  advanceMinutes(again,1440*(q.due-q.ordered)-577)
  assert.deepEqual(branch(again,local)!.stock,b.stock)
  assert.equal(b.stock.length,3)
  for (const p of b.stock) {
    assert(p.id>30 && p.masterId===25 && p.initials===q.drawing.initials)
    assert.equal(p.origin!.forge,local)
    assert.notEqual(p.quality,'Masterwork')
    assert.equal(p.results!.hammer.disposition,'continue')
    assert.deepEqual(p.parts,q.drawing.parts)
    assert.equal(p.treatment,undefined)
  }
  assert.equal(s.handForged,family)
  assert.equal(s.xp,skill)
  assert.equal(s.identity!.craft,craft)
  const [a,d,e]=b.stock
  const bid=selling(c,local,a.id)!, stale=selling(c,local,d.id)!
  const received=c.silver
  const individual=structuredClone(s.identity!)
  assert(sellLocal(c,bid))
  assert.equal(s.identity!.craft,individual.craft)
  assert.equal(s.identity!.overall,individual.overall)
  assert.equal(s.identity!.families[5].renown,individual.families[5].renown)
  assert.deepEqual(s.identity!.seen,individual.seen)
  assert.equal(s.identity!.families[5].house!.sold,1)
  assert.equal(c.silver,received+bid.price)
  assert.equal(c.house!.trade![5].takings,bid.price)
  assert.equal(c.house!.trade![5].sold,1)
  assert.equal(s.handForged,family)
  assert.equal(s.xp,skill)
  unchanged(c,()=>sellLocal(c,stale))
  unchanged(c,()=>sellLocal(c,bid))
  const wagon=freight(c,local,cloth,d.id)!
  assert(!wagon.carry && wagon.fee>0)
  assert(dispatch(c,wagon))
  assert.equal(roomFor(c,branch(c,cloth)!),7)
  unchanged(c,()=>dispatch(c,wagon))
  const carry=freight(c,local,homeBase,e.id)!
  assert(carry.carry && !carry.fee)
  assert(dispatch(c,carry))
  assert.equal(s.items[0].id,e.id)
  assert(!originals(c).some(x=>x.id===e.id))
  assert(!production(c,local,e.id,1,true))
  assert(!b.stock.length)
  assert(!production(c,local,25,1,false)?.eligible)
  const barsBefore=[...s.stock]
  const send=production(c,local,25,1,true)!
  assert(commissionBatch(c,send))
  assert.equal(s.stock[send.mat],barsBefore[send.mat]-send.metal)
  assert.equal(s.stock[1],barsBefore[1]-send.fuel)
  const check=portable(c)
  invalid(c,x=>x.house!.cargo![0].lot.id=e.id,x=>x.house!.cargo![0].due=s.day,
    x=>x.house!.cargo![0].from=cloth,x=>branch(x,local)!.batch!.ids[0]=d.id)
  until(check,Math.max(wagon.due+1,send.due))
  assert.equal(branch(check,cloth)!.stock[0].id,d.id)
  assert(!check.house!.cargo!.length)
  assert(!branch(check,local)!.batch)
  assert.equal(branch(check,local)!.stock[0].id,34)
  assert.equal(propertyAccount(check).freight,0)
  portable(check)
  console.log('Three blades from #25 ·',q.cost,'paid ·',q.common,'Common /',q.better,'Fine quoted · stock, sale, pickup and transfer passed')
}
{
  const c=founder(99),s=c.shop!
  lease(c,local)
  const b=branch(c,local)!, rents=b.rent
  const cash=c.silver
  const m=management(c,local)!
  assert(manage(c,m,'switch',30))
  assert.equal(cash-c.silver,specialtyFee)
  unchanged(c,()=>manage(c,m,'switch',25))
  for (let turn=0;turn<4;turn++) {
    const q=production(c,local,30,3,true)!
    assert(q.eligible && q.metal===12)
    assert(commissionBatch(c,q))
    until(c,q.due)
    assert.equal(b.stock.length,3)
    assert.equal(roomFor(c,b),1)
    for (const lot of [...b.stock]) assert(dispatch(c,freight(c,local,homeBase,lot.id)!))
  }
  assert.equal(b.wear,serviceLife)
  unchanged(c,()=>production(c,local,30,1,true))
  const silver=c.silver
  assert(manage(c,management(c,local)!,'repair'))
  assert.equal(silver-c.silver,serviceFee)
  assert.equal(b.wear,0)
  const lot=lotsAt(c,homeBase)[0], id=lot.id
  assert(dispatch(c,freight(c,homeBase,local,id)!))
  c.silver=0
  until(c,b.paidThrough)
  assert.equal(propertyAccount(c).tonight,rents)
  days(c,1)
  assert(b.shut && b.debt===rents)
  assert.equal(propertyAccount(c).rent,0)
  days(c,365)
  assert.equal(b.debt,rents)
  assert(!selling(c,local,id))
  unchanged(c,()=>manage(c,management(c,local)!,'open'))
  assert(dispatch(c,freight(c,local,homeBase,id)!))
  assert(!!s.items.find(p=>p.id===id))
  portable(c)
  c.silver=100
  assert(manage(c,management(c,local)!,'open'))
  assert.equal(c.silver,100-2*rents)
  assert(!b.shut && !b.debt)
  assert(manage(c,management(c,local)!,'shut'))
  days(c,28)
  assert(!b.debt)
  portable(c)
  console.log('Retooling, twelve numbered copies, maintenance, one year shuttered, personal recovery, arrears and reopening passed')
}
{
  const c=structuredClone(built), s=c.shop!, w=c.house!.works!
  const initial=[...s.stock]
  const ore=runTerms(c,'pit')!, wood=runTerms(c,'burn',true)!, steel=runTerms(c,'mill',true,true)!
  assert(ore.eligible && wood.eligible && steel.eligible)
  assert(!runTerms(c,'pit',false,true))
  unchanged(c,()=>orderRun(c,{...steel,cost:0}))
  for (const run of [ore,wood,steel]) assert(orderRun(c,run))
  assert.equal(propertyAccount(c).prepaid,ore.cost+wood.cost+steel.cost)
  assert.equal(s.stock[2],initial[2]-steel.ore)
  assert.equal(s.stock[1],initial[1]-steel.fuel)
  assert(!runTerms(c,'burn'))
  unchanged(c,()=>orderRun(c,wood))
  const check=portable(c)
  invalid(c,x=>x.house!.works!.mill!.order!.material=1,x=>x.house!.works!.pit!.order!.cost++,
    x=>x.house!.works!.burn!.order!.due++,x=>x.house!.works!.burn!.next=0)
  until(c,steel.due)
  until(check,steel.due)
  assert.deepEqual(check.house!.works,w)
  assert(w.pit!.receipt && w.burn!.receipt && w.mill!.receipt)
  assert.equal(s.stock[2],initial[2]-steel.ore+w.pit!.receipt!.count)
  assert.equal(s.stock[1],initial[1]-steel.fuel+w.burn!.receipt!.count)
  assert.equal(s.stock[7],initial[7]+8)
  assert.equal(w.mill!.receipt!.poor,false)
  assert.equal(propertyAccount(c).prepaid,0)
  assert(!runTerms(c,'mill'))
  for (let i=1;i<=cycleLimit;i++) {
    until(c,w.pit!.next)
    const q=runTerms(c,'pit')!
    assert.equal(q.renewal,i===cycleLimit?overhead:0)
    assert(orderRun(c,q))
    portable(c)
    until(c,q.due)
  }
  assert.equal(w.pit!.wear,1)
  const made=w.pit!.runs
  days(c,30)
  assert.equal(w.pit!.runs,made)
  assert.equal(w.pit!.wear,1)
  assert.equal(c.house!.news!.length,16)
  portable(c)
  console.log('Three upstream works · material flow, guaranteed steel, seeded losses, upkeep, idle land and bounded news passed')
}

{
  const c=shopDay(), s=c.shop!, b=branch(c,local)!
  assert.deepEqual(midnightBills(c),{payroll:0,rent:16,total:16})
  assert(!spendingNote(c,0))
  assert.match(spendingNote(c,7),/leaves 9 silver.*16 rent.*7 more/)
  const q=counterOffer(c,local)!
  unchanged(c,()=>releaseCopies(c,{...q,total:1}))
  const original=s.items.find(i=>i.id===30)
  assert(original)
  assert(display(c,30,false))
  assert(dispatch(c,freight(c,homeBase,local,30)!))
  assert.deepEqual(counterOffer(c,local),q)
  assert(releaseCopies(c,q))
  assert.equal(c.silver,61)
  assert.equal(b.stock.length,1)
  assert.equal(b.stock[0].id,30)
  assert(hire(c,assistants[0]))
  assert.deepEqual(midnightBills(c),{payroll:4,rent:16,total:20})
  assert.match(spendingNote(c,15),/4 wages . 16 rent.*4 more/)
  assert(portable(c))
}

{
  let fills=0
  for (let seed=0;seed<24;seed++) {
    const c=shopDay(seed), s=c.shop!, b=branch(c,local)!
    for (let round=0;round<4;round++) {
      const offer=counterOffer(c,local)
      if (offer) {
        fills++
        const direct=structuredClone(c)
        const photos=structuredClone(c)
        assert.deepEqual(counterOffer(c,local),offer)
        assert.deepEqual(photos,c)
        // Avoid a calendar boundary for separate instructions. A single
        // grouped sale always takes place before posting time advances.
        for (const x of [direct,c]) x.shop!.shift!.minute=660
        const stock=b.stock.map(p=>p.id)
        assert(releaseCopies(c,offer))
        unchanged(c,()=>releaseCopies(c,offer))
        for (const {id,price} of offer.bids) {
          const row=selling(direct,local,id)!
          assert.equal(price,row.price)
          assert(sellLocal(direct,row))
        }
        assert.deepEqual(c.silver,direct.silver)
        assert.deepEqual(b,branch(direct,local))
        assert.deepEqual(c.shop!.identity,direct.shop!.identity)
        assert.deepEqual(c.shop!.pressure,direct.shop!.pressure)
        assert.deepEqual(c.cashSales,direct.cashSales)
        assert.deepEqual(c.shop!.shift!.minute,direct.shop!.shift!.minute)
        assert.deepEqual(c.house!.trade,direct.house!.trade)
        assert.equal(b.stock.length+offer.bids.length,stock.length)
      }
      if (round===3) break
      c.silver+=20
      if (b.shut && !manage(c,management(c,local)!,'open')) break
      const next=production(c,local,25,3,true)
      if (!next?.eligible || !commissionBatch(c,next)) break
      until(c,next.due)
    }
    assert(portable(c))
  }
  assert(fills>75)
  console.log(fills,'grouped instructions matched separate sales, through changes in demand, confidence, quality and time')
}
