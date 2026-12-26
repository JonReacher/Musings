import assert from 'node:assert/strict'
import { closeLetter } from './apprenticeship'
import { assistants, hire } from './assistants'
import { acceptCommission, type Career } from './career'
import { post } from './cashbook'
import { arrivals, restoreMail, returnDates, setReturnAfter } from './commission-arrivals'
import { clearUnsigned, visit } from './commission-fixture'
import { hasRoom, occupied } from './commission-slots'
import { awaitOffer, fullBook, pieceFor, proposal, supplier } from './contract-fixture'
import { acceptRequest, requestFor } from './customer-trade'
import { supplyChoices, warrants } from './contract-offers'
import {
  advanceContracts, client, contractAccount, contractStock, declineContract, deliverContract, extendContract,
  priceContract, quoteDelivery, releaseContract, repayContract, replyBy, sealContract, settlementDay,
  validContracts, windowFor, type Choice, type Contract,
} from './contracts'
import { hasTrade, knows, learn } from './discovery'
import { history, make } from './identity-fixture'
import { newCareer } from './new-career'
import { invitation, invited, openToWork } from './referrals'
import { arrangeResale, resaleBids } from './ownership'
import { buyer, reported } from './return-fixture'
import { parseSave, serializeSave } from './save-file'
import { assemble, dismantle } from './sets'
import { acceptPair } from './set-trade'
import { acceptOrder, advanceMinutes } from './shift'
import { benchJobs, bookCopy, designate } from './specialists'
import { handedOver } from './sword-history'

const exportFile=(data:Career)=>serializeSave({name:'A working account',date:123,data})
const restored=(c:Career)=>parseSave(exportFile(c)).data
function reject(c:Career,mutate:(c:Career)=>void) {
  const copy=structuredClone(c)
  mutate(copy)
  assert.throws(()=>restored(copy))
}
function accept(c:Career,q:Contract,method:Choice['method']='cash',size:Choice['size']='trial',minimum=q.minimum) {
  const places=occupied(c), cash=c.silver
  const offer=priceContract(q,c.shop!.day,{method,size,minimum})!
  assert(offer)
  assert(!sealContract(c,{...offer,unit:offer.unit+1}))
  assert(sealContract(c,offer))
  assert(!sealContract(c,offer))
  assert.equal(c.silver-cash,offer.deposit)
  assert.equal(occupied(c),places)
  assert.deepEqual(restored(c).contracts!.current!.terms,offer)
  return offer
}
function send(c:Career,ids:number[]) {
  const quote=quoteDelivery(c,ids)!
  assert(quote)
  assert(deliverContract(c,quote))
  assert(!deliverContract(c,quote))
  const records=c.archive.slice(0,ids.length)
  assert.deepEqual(records.map(p=>p.id),ids)
  assert.equal(new Set(records.map(p=>p.dealId)).size,1)
  assert(records.every(p=>handedOver(p,quote.day)))
  assert(!c.shop!.items.some(p=>ids.includes(p.id)))
  assert.deepEqual(restored(c).contracts,c.contracts)
  return quote
}
function until(c:Career,day:number) {
  assert(day>=c.shop!.day)
  advanceMinutes(c,(day-c.shop!.day)*1440)
}
function makeLot(c:Career,q:Contract) {
  return Array.from({length:q.terms!.count},()=>pieceFor(c,q,95).id)
}

// A full book without a single signature. The clerk takes no action until
// morning, then spends that day's draw even when the post would have come.
{
  const c=fullBook(), day=c.shop.day, keep=restored(c), fortnight=restored(c)
  const test=restored(c)
  clearUnsigned(test)
  until(test,day+1)
  assert.equal(occupied(test),1)
  until(keep,day+14)
  assert.equal(occupied(keep),4)
  assert(!keep.mail!.returned)
  for (const days of [0,1,8,15,'7',null]) reject(c,x=>x.mail!.returnAfter=days as 7)
  assert(!setReturnAfter(newCareer('independent',22),7))
  assert(setReturnAfter(fortnight,14))
  until(fortnight,day+4)
  assert.equal(occupied(fortnight),4)
  for (let d=5;d<=8;d++) {
    until(fortnight,day+d)
    assert.equal(occupied(fortnight),8-d)
    assert.deepEqual(fortnight.mail!.returned,{day:day+d,count:1})
  }
  assert(setReturnAfter(c,7))
  assert.equal(returnDates(c).size,4)
  assert.equal(occupied(c),4)
  const next=restored(c)
  until(next,day+1)
  assert.equal(occupied(next),0)
  assert.deepEqual(next.mail!.returned,{day:day+1,count:4})
  assert.deepEqual(next.trust,c.trust)
  assert.deepEqual(next.shop!.independent,c.shop.independent)
  assert.deepEqual(buyer(next,'alf').met,buyer(c,'alf').met)
  assert(!buyer(next,'alf').declinedUntil && !buyer(next,'alf').visit)
  assert(setReturnAfter(next,0))
  const saved=restored(next)
  assert(!saved.mail!.returnAfter && !hasRoom(saved))
  arrivals(saved,new Set())
  assert.equal(occupied(saved),0)
  for (const count of [0,1.5,5]) reject(saved,x=>x.mail!.returned!.count=count)
  for (const day of [0,saved.shop!.day+1]) reject(saved,x=>x.mail!.returned!.day=day)
  reject(saved,x=>x.mail!.day--)
  until(saved,day+2)
  assert.equal(occupied(saved),1)

  const b=buyer(c,'alf')
  assert(acceptCommission(c,0) && acceptPair(c,false) && acceptRequest(c,requestFor(c,b)!))
  assert.equal(returnDates(c).size,1)
  until(c,day+1)
  assert(c.active && c.pairOrder && b.accepted && occupied(c)===3)
  assert.equal(c.mail!.returned!.count,1)
}
{
  const c=proposal(), q=c.contracts.current!, s=c.shop
  const local=visit(s,0), standing=s.shift.relations[0]
  assert(local && setReturnAfter(c,7))
  c.mail!.pair=s.day-6
  until(c,s.day+1)
  assert.equal(c.mail!.returned!.count,1)
  assert(s.shift.orders.includes(local) && s.shift.relations[0]===standing)
  until(c,replyBy(q))
  assert.equal(c.contracts.current,q)
  until(c,replyBy(q)+1)
  assert(!c.contracts.current)
}
// Return a matching-copy request only if the visit has its own dated
// transfer. A completed resale and its payment are independent of the mail.
{
  const c=reported()
  assert(!setReturnAfter(c,7))
  make(c,3)
  clearUnsigned(c)
  const referred=restored(c)
  assert(setReturnAfter(referred,7))
  until(referred,c.shop.day+1)
  const contact=buyer(referred,'collector')
  assert(contact.enquiry && invited(referred,contact.id))
  const word=structuredClone(invitation(referred,contact.id))
  until(referred,contact.enquiry+7)
  assert(!contact.enquiry && invited(referred,contact.id))
  assert.deepEqual(invitation(referred,contact.id),word)
  const item=buyer(c,'leof').sale
  clearUnsigned(referred)
  assert(setReturnAfter(referred,0))
  assert.deepEqual(resaleBids(referred,item),[])
  until(referred,referred.shop!.day+1)
  assert.equal(resaleBids(referred,item)[0].toId,'iven')
  assert(arrangeResale(c,resaleBids(c,item)[0]) && setReturnAfter(c,7))
  const held=restored(c), missing=restored(c)
  missing.customers!.resales![0].toId='another'
  assert(!returnDates(missing).has('personal-iven'))
  assert(acceptRequest(held,buyer(held,'iven').copyOffer))
  const receipt=structuredClone(c.customers.resales)
  until(c,c.shop.day+7)
  until(held,c.shop.day)
  assert(!buyer(c,'iven').copyOffer && buyer(held,'iven').accepted)
  assert.deepEqual(c.customers.resales,receipt)
}

// Same seed, hands, hours and supplies, different specialities.
{
  const axe=history(1,22), sword=history(0,22)
  assert.equal(axe.shop.day,sword.shop.day)
  assert.equal(axe.shop.identity.overall,sword.shop.identity.overall)
  const requests=(c:Career)=>supplyChoices(c,new Set()).map(o=>o.type)
  assert(requests(axe).includes(1) && !requests(axe).includes(0))
  assert(requests(sword).includes(0) && !requests(sword).includes(1))
}

// The same evidence qualifies a graduated apprentice and an independent.
// No direct lesson, empty new career, unsigned stock or free place bypass.
for (const route of ['independent','guided'] as const) {
  const young=newCareer(route,22)
  assert.deepEqual(supplyChoices(young,new Set()),[])
  const c=supplier()
  if (route==='guided') {
    c.shop.apprentice=young.shop.apprentice
    delete c.shop.independent
    delete c.shop.apprentice!.morning
    assert(!setReturnAfter(c,7))
    assert.deepEqual(supplyChoices(c,new Set()),[])
    closeLetter(c.shop,2)
  }
  const others=restored(c)
  const q=awaitOffer(c)
  assert.deepEqual(awaitOffer(others),q)
  assert.equal(occupied(c),1)
  assert(!openToWork(c,q.patronId))
  const fresh=restored(c)
  restoreMail(fresh)
  assert.deepEqual(fresh.contracts,c.contracts)
  const cash=c.silver
  until(c,replyBy(q))
  assert.equal(c.contracts.current,q)
  advanceMinutes(c,1440)
  assert(!c.contracts.current)
  assert.equal(c.silver,cash)
  assert.equal(c.contracts.history.length,0)
  assert.deepEqual(supplyChoices(c,new Set()),[])
}

// A signed over-cap legacy save keeps every promise. Restore drops surplus
// unsigned business and a spent day's draw can never be banked.
{
  const c=supplier()
  const q=awaitOffer(c)
  c.shop.shift.relations[2]=1
  for (let i=0;i<4;i++) assert(acceptOrder(c.shop,visit(c.shop,i)))
  const signed=restored(c)
  accept(signed,signed.contracts!.current!)
  restoreMail(c)
  assert(!c.contracts.current)
  assert.equal(occupied(c),4)
  restoreMail(signed)
  assert.equal(occupied(signed),5)
  assert.equal(signed.contracts!.current!.patronId,q.patronId)
  signed.mail!.day--
  arrivals(signed,new Set())
  signed.shop!.shift.orders=[]
  arrivals(signed,new Set())
  assert.equal(occupied(signed),1)
}

// A firm price for a trade, a different price for quantity or credit, the
// same piece never twice. A changed inventory invalidates the entire quote.
{
  const c=proposal(), q=c.contracts.current!
  const minimum=q.maximum, day=c.shop.day
  const cash=priceContract(q,day,{size:'full',method:'cash',minimum})!
  const weekly=priceContract(q,day,{size:'weekly',method:'credit',minimum})!
  assert(weekly.unit>cash.unit && weekly.lots>cash.lots && weekly.count<cash.count)
  assert(!priceContract(q,day,{size:'weekly',method:'cash',minimum:4}))
  assert(!priceContract(q,replyBy(q)+1,{size:'full',method:'cash',minimum}))
  assert(!priceContract({...q,weeks:1},day,{size:'weekly',method:'cash',minimum}))
  const passed=restored(c), missed=passed.contracts!.current!, town=client(q).town
  const wins=passed.house?.dealings?.[town]?.won ?? 0
  assert(declineContract(passed,missed))
  assert(!declineContract(passed,missed))
  assert(!sealContract(passed,cash))
  if (q.rival) assert.equal(passed.house!.dealings![town]!.won,wins+1)
  const money=c.silver, oldTrust=c.trust?.[q.patronId] ?? 0
  const t=accept(c,q,'barter','trial',minimum)
  reject(c,p=>p.contracts!.current!.terms!.deposit++)
  reject(c,p=>p.contracts!.current!.terms!.firstDue++)
  reject(c,p=>p.contracts!.current!.loads.push(null!))
  const ids=c.shop.items.slice(0,2).map(p=>p.id)
  const [a,b]=ids
  const offer=quoteDelivery(c,ids)!
  assert(offer?.grant)
  assert(!quoteDelivery(c,[a,a]) && !quoteDelivery(c,[a]) && !quoteDelivery(c,[a,999]))
  assert(!quoteDelivery(c,[a,c.shop.items[2].id]))
  assert.equal(contractStock(c,q,minimum).filter(r=>!r.reason).length,2)
  c.shop.equipped=a
  assert(!deliverContract(c,offer))
  c.shop.equipped=null
  const pair=assemble(c.shop,[a,b],'Two for the loom')!
  assert(pair && !deliverContract(c,offer))
  assert(dismantle(c.shop,pair.id))
  c.shop.items.push(structuredClone(c.shop.items[0]))
  assert(!deliverContract(c,offer))
  c.shop.items.pop()
  assert.equal(c.shop.items.length,3)
  assert.equal(c.silver,money+t.deposit)
  assert(q.payment.kind==='drawing')
  const {type,slot,part}=q.payment.drawing
  assert(!knows(c.shop,type,slot,part))
  const same=restored(c)
  assert(learn(same.shop!,type,slot,part,'A separate lesson'))
  assert(!deliverContract(same,offer))
  assert(!send(same,ids).grant)
  assert.equal(same.silver,money+t.unit*t.count)
  send(c,ids)
  assert(knows(c.shop,type,slot,part))
  assert.equal(c.silver,money+t.unit*t.count-t.deduction)
  assert.equal(c.trust![q.patronId],oldTrust+1)
  assert.equal(c.contracts.history[0].outcome,'fulfilled')
  assert(!c.contracts.current)
  assert(!quoteDelivery(c,[a,b]))
  assert(!releaseContract(c,q))
  reject(c,p=>delete p.contracts)
  reject(c,p=>p.contracts!.history[0].loads[0].balance++)
  reject(c,p=>p.contracts!.history[0].loads[0].ids[0]=b)
  reject(c,p=>p.contracts!.history[0].loads[0].paid!++)
  reject(c,p=>p.archive[0].firstOwner='Unknown')
  reject(c,p=>p.archive[0].paid!++)
  reject(c,p=>p.shop!.items.push(structuredClone(p.archive[0])))
}

// Staff make a real copy. Its provenance follows the lot. Open and close
// the weekly windows on time, then earn a third week from the same buyer.
{
  const c=supplier(55), q=awaitOffer(c,q=>q.payment.kind==='charter' && !q.pattern && q.quantity===3 && q.weeks===2)
  const s=c.shop, before=s.identity.reliability, town=client(q).town
  const t=accept(c,q,'barter','weekly')
  assert(!hasTrade(c,town))
  const original=pieceFor(c,q,95)
  const person=assistants[0]
  assert(hire(c,person))
  s.shift.specialties={[person.id]:{hammer:40,quench:40,grind:40}}
  assert(designate(s,original.id) && bookCopy(s,original.id))
  advanceMinutes(c,benchJobs(s)[0].minutes)
  const copy=s.items[0]
  assert.equal(copy.masterId,original.id)
  assert(!send(c,[original.id,copy.id]).grant)
  assert.equal(c.archive[1].masterId,original.id)
  assert.equal(s.identity.reliability,before+1)
  assert(!hasTrade(c,town))
  const second=makeLot(c,q)
  assert(!quoteDelivery(c,second))
  const dates=windowFor(q), cash=c.silver
  assert(extendContract(c,q))
  assert.equal(c.silver,cash-t.extensionCost)
  assert(!extendContract(c,q))
  assert.equal(windowFor(q).opens,dates.opens)
  assert.equal(windowFor(q).due,dates.due+3)
  until(c,dates.due+3)
  assert(send(c,second).grant)
  assert.equal(s.identity.reliability,before+2)
  assert(hasTrade(c,town))
  assert.equal(c.contracts.history[0].loads.length,2)
  const renewal=awaitOffer(c,o=>o.patronId===q.patronId,1000)
  assert(renewal.repeat && renewal.weeks===3)
  assert(validContracts(restored(c)))
}

// A late invoice survives the end of the contract. Reopening the save or
// processing the same midnight twice never turns one invoice into two.
{
  const c=supplier(8), q=awaitOffer(c), start=c.silver
  assert.equal(warrants[q.patronId].kind,'Muster')
  const t=accept(c,q,'credit')
  const quote=send(c,makeLot(c,q))
  assert.equal(c.silver,start+t.deposit)
  assert.equal(contractAccount(c).receivable,quote.balance)
  assert.equal(contractAccount(c).paymentDay,quote.day+3)
  const due=settlementDay(c.customers.seed,q,0)
  assert.equal(due,quote.day+5)
  until(c,quote.day+3)
  assert.equal(contractAccount(c).paymentDay,due)
  const again=restored(c)
  until(again,due)
  advanceContracts(again)
  assert.equal(again.silver,start+t.unit*t.count)
  assert.equal(contractAccount(again).receivable,0)
  assert.equal(restored(again).contracts!.history[0].loads[0].paid,due)
}

// Default on a later lot. The bill for delivered goods stands. Only the
// outstanding advance comes back out of the till, even when the till is dry.
{
  const c=supplier(55), q=awaitOffer(c)
  c.trust={[q.patronId]:2}
  const t=accept(c,q,'credit','weekly')
  const first=send(c,makeLot(c,q))
  const quit=restored(c), signed=quit.contracts!.current!
  post(quit,'supplies',-quit.silver,'Spend the advance')
  assert(releaseContract(quit,signed))
  assert(!releaseContract(quit,signed))
  assert.equal(quit.silver,0)
  assert.equal(contractAccount(quit).debt,t.deposit)
  assert.equal(quit.trust![q.patronId],1)
  const owed=quit.contracts!.history[0]
  assert(!repayContract(quit,owed))
  until(quit,first.day+10)
  assert.equal(quit.silver,first.balance)
  assert(!supplyChoices(quit,new Set()).length)
  assert(repayContract(quit,owed))
  assert(!repayContract(quit,owed))
  assert.equal(quit.silver,first.balance-t.deposit)
  assert.equal(contractAccount(quit).debt,0)
  assert(validContracts(restored(quit)))
  until(c,windowFor(q).due+1)
  assert.equal(c.contracts.history[0].outcome,'missed')
  assert.equal(c.contracts.history[0].debt,0)
  assert.equal(c.trust![q.patronId],1)
  const loss=c.shop.identity.recent.find(row=>row.reason.includes('broken supply contract'))
  assert.equal(loss?.change,-4)
  assert.equal(c.archive.filter(p=>p.orderId===t.orderId).length,t.count)
  assert.equal(c.contracts.history[0].loads[0].paid,first.day+3)
  assert.equal(c.accounts!.deposits,0)
  assert(validContracts(restored(c)))
}

// Noble households and a straightforward material exchange.
{
  const c=supplier(55)
  const q=awaitOffer(c,q=>warrants[q.patronId].kind==='Household' && !!q.pattern)
  const {type,slot,part}=q.pattern!
  assert(!knows(c.shop,type,slot,part))
  assert(q.minimum>=2)
  accept(c,q,'cash')
  assert(knows(c.shop,type,slot,part))
  assert(knows(restored(c).shop!,type,slot,part))
  reject(c,p=>p.contracts!.current!.pattern!.part=10)
  send(c,makeLot(c,q))
  assert(c.archive.slice(0,2).every(item=>item.parts![slot]===part))
  const repeat=awaitOffer(c,q=>q.payment.kind==='material')
  assert(repeat.payment.kind==='material')
  const id=repeat.payment.id, stock=c.shop.discovery.supplies
  const old=stock[id] ?? 0
  accept(c,repeat,'barter','full')
  send(c,makeLot(c,repeat))
  assert.equal(stock[id],old+1)
}

console.log('Supply contracts · seeded openings, slots, rivals, negotiation, staff, weekly renewals, default, credit, barter and saves passed')
