import assert from 'node:assert/strict'
import { newCareer } from './new-career'
import { forge } from './campaign-fixture'
import { workshop } from './replay-fixture'
import { smithingXP } from './progression'
import { admit, buyCharter, fees, hasTrade, knows, restoreDiscovery } from './discovery'
import { localOffers, tradeLocal, sellMaterial, rumour, trades } from './exchange'
import { treatments } from './rare-stock'
import { parseSave, serializeSave } from './save-file'
import { names } from './atlas/roads'
import { advanceMinutes } from './shift'
import { marketGoods } from './market'
import { marketOffers, tripQuote } from './trade-trips'
import { assistants } from './assistants'
import { consign } from './consignment'
import { sellStock } from './apprenticeship'
import { sellGoods } from './toolGoods'
import { recordCharcoal, supplierOffer } from './contacts'
import { sendGift } from './gifts'
import { canForge, smelt } from './smithy'
import { beginWork, stages, resolveStage, finish, abandon } from './workpiece'
import { accounts } from './accounts'
import { cashBid } from './merchant'
import { acceptCommission, deliver, offers, releaseBrief } from './career'
import { customerQuotes, sellToCustomer } from './customer-trade'
import { introduce, propose } from './referrals'

const portable=state=>parseSave(serializeSave({name:'River Gate',date:1,data:state})).data
const plain=[1,1,1,1]
for (const route of ['independent','guided'] as const) {
  const state=newCareer(route,7)
  const initial=names.filter(t=>hasTrade(state,t)).sort()
  assert.deepEqual(initial,['Acworth','Wulfhamstead'])
  state.shop.xp=smithingXP(100)
  state.shop.end=5
  state.silver=2000
  assert.deepEqual(names.filter(t=>hasTrade(state,t)).sort(),initial)
  assert(!supplierOffer(state,'wulfric'))
  for (const town of names.filter(t=>!initial.includes(t))) {
    assert(!marketOffers(state,town).length)
    assert(!tripQuote(state,assistants[0],town,{'supply-2':1}))
    const locked=portable(state)
    locked.travel={destinations:[town]}
    assert(!marketGoods(locked).length && !localOffers(locked).length)
    assert(!buyCharter(locked,town))
    const open=portable(state)
    assert(buyCharter(open,town))
    assert.equal(open.silver,state.silver-fees[town])
    assert(!buyCharter(open,town))
    assert(marketOffers(open,town).length)
    assert(localOffers(open).every(o=>o.town==='Acworth'))
    open.travel={destinations:[],underway:{target:town,progress:.8,paused:true}}
    assert(!localOffers(open).length)
    open.travel={destinations:[town]}
    assert(marketGoods(open).length)
    assert(localOffers(portable(open)).every(o=>o.town===town))
  }
}
const restricted=workshop(15)
const blade=forge(restricted,5,plain)
restricted.shop.shift.goods=[10,0]
restricted.travel={destinations:['Oakhaven']}
const old=portable(restricted)
assert(!consign(restricted,{town:'Oakhaven',ask:'Quick',id:blade.id}))
assert(!sellStock(restricted,0) && !sellGoods(restricted,0,1))
assert.deepEqual(portable(restricted),old)
delete old.shop.discovery
old.shop.parts[5][0].push(2)
old.travel.underway={target:'Stanburh',progress:.4,paused:true}
restoreDiscovery(old)
const resumed=portable(old)
assert(names.every(t=>hasTrade(resumed,t)) && knows(resumed.shop,5,0,7))
assert.deepEqual(resumed.travel,old.travel)
restoreDiscovery(resumed)
assert.deepEqual(resumed,old)
console.log('Both starts, ten locked towns, remote trade, purchased rights and legacy journey passed.')

// One world, distinct routes. A referral uses the actual speaker and sale.
// Touring is never required to mail a gift or receive an invitation.
const ferryman=workshop(22)
ferryman.silver=200
const knife=forge(ferryman,3,plain)
const merchant=portable(ferryman), drawing=portable(ferryman)
recordCharcoal(merchant,0)
advanceMinutes(merchant,1440)
recordCharcoal(merchant,1440)
assert(hasTrade(merchant,'Hrafnaburh'))
assert(!hasTrade(ferryman,'Hrafnaburh'))
assert(sendGift(ferryman,knife.id,'woolford',()=>{}))
advanceMinutes(ferryman,180)
assert(hasTrade(ferryman,'Ashwold Keep'))
assert(!hasTrade(merchant,'Ashwold Keep'))
const nell=drawing.customers.buyers.find(b=>b.id==='nell')
assert(sellToCustomer(drawing,customerQuotes(drawing,nell)[0]))
const word=propose(drawing,'nell','leof')!
assert(word)
const contact=drawing.customers.buyers.find(b=>b.id==='leof')
assert(introduce(drawing,word) && hasTrade(portable(drawing),contact.town))
assert(!introduce(drawing,word))

const novice=newCareer('independent',44)
const offer=localOffers(novice).find(o=>o.key==='local')!
assert(!tradeLocal(novice,offer))
assert(!localOffers(novice).some(q=>q.barter))
novice.silver=100
assert(tradeLocal(novice,offer))
assert(!tradeLocal(novice,offer))
assert(!localOffers(novice).some(q=>q.barter))
assert.equal(novice.silver,78)
const plan=[7,1,1,1]
const saved=portable(novice)
assert.equal(saved.shop.discovery.drawings[0].from.includes('Acworth'),true)
saved.shop.stock.fill(50)
saved.signature={m:16,initials:'A'}
saved.shop.xp=smithingXP(49)
assert(!canForge(saved.shop,5,plan,saved.signature,1))
saved.shop.xp=smithingXP(50)
assert(canForge(saved.shop,5,plan,saved.signature,1))
assert(!canForge(saved.shop,5,[2,1,1,1],saved.signature,1))
assert(knows(saved.shop,5,0,7) && !knows(saved.shop,5,0,2))
const customary={type:5,parts:plan,value:100}
assert.equal(cashBid(saved,customary).price,cashBid(saved,{...customary,parts:[2,1,1,1]}).price+10)
assert.equal(cashBid(saved,customary,'woolford').price,cashBid(saved,{...customary,parts:[2,1,1,1]},'woolford').price)
const work=forge(saved,5,plain)
const trade=localOffers(saved).find(q=>q.barter)!
assert(!tradeLocal(saved,trade))
saved.shop.equipped=work.id
assert(!tradeLocal(saved,trade,work.id))
saved.shop.equipped=null
assert(tradeLocal(saved,trade,work.id))
assert(!saved.shop.items.length && hasTrade(saved,'Thornburh'))
assert(!tradeLocal(saved,trade,work.id))
assert.equal(portable(saved).shop.discovery.exchanges[0].weapon.id,work.id)
assert(knows(saved.shop,5,0,10) && !knows(saved.shop,5,0,5))
console.log('Sponsor, gift, introduction, early drawing, exact variants, guild exchange and provenance passed.')

// The merchant has one lot on some days. The same day, seed and place
// always agree. Reopening, crossing town lines and splitting time give no extra stock.
const sample=newCareer('independent',0)
sample.silver=500
const supply=new Set<string>()
let silent=0,heard=0
for (const town of names) {
  admit(sample,town,'Trading house')
  sample.travel={destinations:[town]}
  let found=false
  for(let day=1;day<=500;day++) {
    sample.shop.day=day
    const q=localOffers(sample).find(q=>q.goods)
    if(!q) continue
    assert.equal(q.goods,trades[town].goods)
    assert.equal(q.price,treatments[q.goods!].price)
    supply.add(q.goods!)
    found=true
    break
  }
  assert(found)
}
assert.equal(supply.size,12)
const market=workshop(42,smithingXP(62))
market.silver=500
admit(market,'Hrafnaburh','Wharf')
market.travel={destinations:['Hrafnaburh']}
for(let day=0;day<60;day++) {
  const say=rumour(market,'Hrafnaburh')
  assert.equal(say,rumour(market,'Hrafnaburh'))
  if(say) heard++
  else silent++
  const q=localOffers(market).find(o=>o.goods)
  if(q && !say && heard) {
    const later=portable(market)
    advanceMinutes(later,1440)
    assert(!tradeLocal(later,q))
    assert.deepEqual(localOffers(portable(market)),localOffers(market))
    const before=accounts(market)
    assert(tradeLocal(market,q))
    assert.equal(accounts(market).stock,before.stock+q.price)
    assert.equal(accounts(market).netWorth,before.netWorth)
    assert(!tradeLocal(market,q))
    assert(!localOffers(portable(market)).some(o=>o.goods))
    break
  }
  advanceMinutes(market,1440)
}
assert(heard && silent)
assert.equal(market.shop.discovery!.supplies.shear,1)
const cash=portable(market)
assert(sellMaterial(cash,'shear') && !sellMaterial(cash,'shear'))
assert(cash.silver>market.silver)
market.travel.destinations.push('Acworth')
const special=()=>beginWork(market.shop,0,plain,market.signature!,1,()=>{},undefined,undefined,undefined,market.travel,'shear')
const valueBefore=accounts(market).netWorth
assert(special())
assert.equal(accounts(market).netWorth,valueBefore)
const paid=portable(market)
assert.equal(paid.shop.discovery.supplies.shear,0)
assert(abandon(market.shop,market.shop.pending[0].id,()=>{}))
assert(!special())
assert(accounts(market).netWorth<valueBefore)
const blank=paid.shop.pending[0]
assert.equal(blank.challenges.hammer.difficulty,15)
for (const stage of stages) assert(resolveStage(paid,blank.id,stage,()=>({score:80,disposition:'continue',reasons:[]}),undefined,()=>{}))
const completed=paid.shop.items[0]
const standard=finish({...blank,treatment:undefined},paid.shop.day)
assert.equal(completed.finished.temper,85)
assert.equal(completed.value,standard.value+treatments.shear.price)
assert.equal(portable(paid).shop.items[0].treatment,'shear')
const invalid=portable(paid)
invalid.shop.discovery.supplies.fiction=5
assert.throws(()=>portable(invalid))
const duplicate=portable(saved)
duplicate.shop.discovery.rights.push(duplicate.shop.discovery.rights[0])
assert.throws(()=>portable(duplicate))
const malformed=portable(saved)
malformed.shop.discovery.drawings[0].part=11
assert.throws(()=>portable(malformed))
const commission=workshop(12)
commission.mail.letters.push({index:4,day:1})
assert.equal(offers(commission)[0].parcel,'horn')
assert(acceptCommission(commission,4))
assert.equal(portable(commission).shop.discovery.supplies.horn,1)
assert(!acceptCommission(commission,4))
assert(releaseBrief(commission,commission.active))
commission.mail.letters.push({index:4,day:1})
assert.equal(offers(commission)[0].parcel,undefined)
assert(acceptCommission(commission,4))
assert.equal(commission.shop.discovery!.supplies.horn,1)
const celebrated=workshop(19,smithingXP(70))
celebrated.mail.letters.push({index:1,day:1})
assert(acceptCommission(celebrated,1))
const masterpiece=forge(celebrated,0,plain,[95,95,95],celebrated.active)
Object.assign(celebrated,deliver(celebrated,false,masterpiece))
assert(hasTrade(celebrated,'Dunstanmere') && hasTrade(celebrated,'Eorlstan'))
const rewarded=portable(celebrated).shop.discovery.drawings
assert(rewarded.some(d=>d.from.includes('Gift for #'+masterpiece.id) && d.part===10 && d.slot===2))
const studies=workshop(4,smithingXP(70))
studies.shop.items.push({type:3,tier:3,name:'Old dagger'})
const unstudied=portable(studies)
assert(smelt(studies.shop,0))
assert(smelt(unstudied.shop,0))
assert.deepEqual(studies.shop.discovery,unstudied.shop.discovery)
assert(studies.shop.discovery!.drawings.length)
for(const d of studies.shop.discovery!.drawings) {
  assert(d.part>=2 && d.part<=3)
  assert(!knows(studies.shop,d.type,d.slot,d.part+5))
}
const visitor=workshop(9)
visitor.silver=359
for(let day=1;day<=500;day++){
  visitor.shop.day=day
  const drawing=localOffers(visitor).find(o=>o.key==='visitor' && o.price===360)
  if (!drawing) continue
  assert(!tradeLocal(visitor,drawing))
  visitor.silver++
  const missed=portable(visitor)
  advanceMinutes(missed,1440)
  assert(!tradeLocal(missed,drawing))
  assert(tradeLocal(visitor,drawing))
  assert(!tradeLocal(visitor,drawing))
  break
}
assert.equal(visitor.silver,0)
assert.equal(portable(visitor).shop.discovery.drawings[0].part,5)
console.log('Twelve local shipments, changing rumours, expiry, sale, reservation, scrap, temper, premium and patron gift passed.')
