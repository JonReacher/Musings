import { takeLetter, passLetter, possibleLetters, takePair } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { forge, reload } from './campaign-fixture'
import { newCareer } from './new-career'
import { guardOf, pairQuote, sellPair, showDraw } from './contacts'
import { access, customerQuotes, sellToCustomer, tasteSource } from './customer-trade'
import { calendarMinute } from './transactions'
import { declineInvitation, propose, introduce, invitation, invited } from './referrals'
import { deliver, introductionFor, served } from './career'
import { collection } from './set-trade'
import { rest, advanceMinutes } from './shift'

function blade(seed = 22, scores = [90,90,90], type = 3) {
  const state = newCareer('independent',seed)
  state.signature = {m:16,initials:'A'}
  Object.assign(state.shop,{xp:smithingXP(12),stock:Array(9).fill(24)})
  forge(state,type,[1,1,1,1],scores)
  return reload(state)
}
const buyer = (s,id:string) => s.customers.buyers.find(b => b.id === id)!
function sell(s,id:string) {
  const quote = customerQuotes(s,buyer(s,id))[0]
  assert(quote && sellToCustomer(s,quote),id)
}

const unsold = blade()
const publicSale = reload(unsold)
sell(publicSale,'nell')
const word = propose(publicSale,'nell','leof')
assert(word,'Nell can vouch for the quench of the dagger she bought')
assert.deepEqual(word,{source:'nell',target:'leof',dealId:'deal-1',itemId:1,
  minute:calendarMinute(publicSale.shop),stage:'quench',score:90})
assert(!propose(unsold,'nell','leof'))
const secret = reload(unsold)
assert(showDraw(secret,1,guardOf(secret.shop.items[0])))
sell(secret,'wren')
assert(buyer(secret,'wren').contacts.includes('leof'))
assert(!propose(secret,'wren','leof') && !introduce(secret,word))
const leof = buyer(publicSale,'leof')
assert.equal(tasteSource(publicSale,leof)?.id,'nell')
assert(access(publicSale,leof) && !invitation(publicSale,'leof'))
assert(introduce(publicSale,word))
assert(!access(publicSale,leof) && !leof.sale)
assert(!introduce(publicSale,word))
assert(!propose(publicSale,'nell','ulf'))
assert(!propose(publicSale,'leof','cenric'))
assert(!publicSale.supplier && publicSale.trust.nell===1 && !publicSale.regions)
assert.equal(publicSale.silver,25)
assert.equal(publicSale.shop.shift.rep,1)
assert.deepEqual(reload(publicSale),publicSale)
console.log('Seed 22 · Only Nell could vouch for #1. A hint, an unsold dagger and a private sale gave no access.')

const paid = (seed = 22, scores = [90,90,90]) => {
  const s = blade(seed,scores)
  sell(s,'nell')
  return s
}
const weak = paid(22,[90,90,74])
assert(!propose(weak,'nell','leof') && !propose(weak,'nell','collector'))
const close = paid(22,[90,89,75])
assert(!propose(close,'nell','leof') && propose(close,'nell','ulf'))
const elsewhere = paid(23)
assert(!propose(elsewhere,'nell','leof') && propose(elsewhere,'nell','mara'))
const local = blade()
sell(local,'osric')
assert(!propose(local,'osric','leof') && propose(local,'osric','edwin'))
assert(!propose(local,'nell','leof'))
const patron = blade()
assert(takeLetter(patron,4))
const handed = reload(deliver(patron,false,patron.shop.items[0]))
assert.deepEqual(propose(handed,'nell','leof'),word)
handed.archive[0].referral = false
assert(!propose(handed,'nell','leof'))
console.log('Changed buyer, world, speaker score, distant quench and commission verdict changed who would speak.')

// Two real clients know the iron merchant. Bring him a second piece
// without obtaining the right to order supplies or visiting the wharf.
const two = paid()
forge(two,3,[1,1,1,1])
sell(two,'osric')
const a = propose(two,'nell','wulfric')!, b = propose(two,'osric','wulfric')!
assert(a && b && a.dealId !== b.dealId)
const unasked = reload(two)
assert(introduce(two,a) && introduce(two,b))
assert.equal(two.customers.invitations.length,1)
assert.deepEqual(invitation(two,'wulfric')!.voices.map(v=>[v.source,v.dealId]),[['nell','deal-1'],['osric','deal-2']])
assert(!two.supplier && !two.ironPurchase && !two.travel)
assert(!propose(two,'nell','leof') && !propose(two,'osric','edwin'))
const after = reload(two)
rest(after)
assert(!propose(after,'nell','wulfric') && !introduce(after,a))
forge(after,3,[1,1,1,1])
const quotes = customerQuotes(after,buyer(after,'wulfric'))
assert.equal(quotes.length,1)
assert(sellToCustomer(after,quotes[0]))
assert(!sellToCustomer(after,quotes[0]) && !invited(after,'wulfric'))
assert.equal(collection(after).length,3)
assert(!after.supplier && after.trust.wulfric===1)
assert.equal(invitation(after,'wulfric')!.voices.length,2)
const passed = reload(two)
const letter = invitation(passed,'wulfric')!
assert(declineInvitation(passed,letter) && !declineInvitation(passed,letter))
assert(access(passed,buyer(passed,'wulfric')))
assert(!invited(reload(passed),'wulfric'))
assert.deepEqual(possibleLetters(passed),possibleLetters(unasked))
console.log('Nell and Osric, two receipts, one invitation, one sale. Declining kept ordinary work open.')

// Leof likes his quench but the hammer and grind fall short for his
// neighbors and the guard. The distant tie to Ulf needs a 90 quench.
// Revisit Nell once a day has turned, including a split clock and restore.
const blocked = reload(publicSale)
forge(blocked,0,[1,1,1,1],[74,89,74])
sell(blocked,'leof')
const next = reload(blocked), split = reload(blocked)
advanceMinutes(next,1440)
advanceMinutes(split,360)
const again = reload(split)
advanceMinutes(again,1080)
const revisit = propose(next,'nell','ulf')!
assert.deepEqual(revisit,propose(again,'nell','ulf'))
assert(!propose(next,'nell','leof') && !invited(next,'leof'))
assert(!buyer(next,'leof').contacts.some(id => propose(next,'leof',id)))
assert(access(next,buyer(next,'ulf')))
assert(revisit && introduce(next,revisit))
assert(!access(next,buyer(next,'ulf')))
assert.equal(revisit.dealId,word.dealId)
assert.equal(next.customers.invitations.length,2)
console.log('After Leof ran out of leads, Nell used the earlier dagger to reach Ulf. Split time agreed.')

// Each route into the previous client list must invalidate a pending ask.
for (const change of [
  s => { buyer(s,'collector').sale = {patronId:'collector'} },
  s => { s.archive.push({patronId:'collector'}) },
  s => { s.shop.shift.deliveries = [{patronId:'collector'}] },
  s => { s.setSales = [{quote:{buyer:'collector'}}] },
  s => assert(takePair(s,false)),
  s => { buyer(s,'collector').budget = 1 },
  s => { buyer(s,'nell').sale.dealId = 'deal-100' },
  s => { delete buyer(s,'nell').sale.id },
  s => { delete buyer(s,'nell').sale.results },
  s => { s.trust = {nell:100}; delete buyer(s,'nell').sale },
  s => { rest(s) },
]) {
  const s = paid()
  const ask = propose(s,'nell','collector')!
  assert(ask)
  change(s)
  const before = JSON.stringify(s)
  assert(!introduce(s,ask))
  assert.equal(JSON.stringify(s),before)
}
const met = reload(local)
met.ironPurchase = 0
assert(!served(met,'wulfric') && propose(met,'osric','wulfric'))
const privateBuyer = blade()
forge(privateBuyer,0,[1,1,1,1])
sell(privateBuyer,'collector')
assert(!propose(privateBuyer,'collector','wren'))
assert(showDraw(privateBuyer,1,guardOf(privateBuyer.shop.items[0])))
rest(privateBuyer)
forge(privateBuyer,3,[1,1,1,1])
const privateAsk = propose(privateBuyer,'collector','wren')
assert(privateAsk && !served(privateBuyer,'wren'))
assert(sellPair(privateBuyer,pairQuote(privateBuyer)!))
assert(served(privateBuyer,'wren') && !introduce(privateBuyer,privateAsk))
assert(!propose(privateBuyer,'wren','leof'))
const busy = reload(local)
busy.shop.shift.orders = [{patronId:'edwin',due:3}]
assert(!propose(busy,'osric','edwin'))
assert(takeLetter(busy,1) && takeLetter(busy,4))
assert(!propose(busy,'osric','mara'))
const quiet = reload(local)
assert(passLetter(quiet,possibleLetters(quiet).find(j=>j.index===1)!,1))
assert(!propose(quiet,'osric','mara'))
assert(propose(quiet,'osric','edwin'))
console.log('Other counters, active orders, refusal, budget, stale and missing evidence protected.')

// Accepting an existing letter pauses the invitation. Fulfilling that order
// closes it without a second payment or erasing who first spoke.
const letterSale = blade(22,undefined,5)
assert(takeLetter(letterSale,0))
const endorsed = reload(deliver(letterSale,false,letterSale.shop.items[0]))
assert.equal(introductionFor(endorsed,1),'Recommended by Osric')
const ask = propose(endorsed,'osric','mara')!
assert(ask && introduce(endorsed,ask) && invited(endorsed,'mara'))
const alternate = reload(endorsed)
forge(alternate,0,[1,1,1,1])
sell(alternate,'mara')
assert.equal(introductionFor(alternate,1),'')
assert(takeLetter(endorsed,1))
const terms = reload(endorsed.active)
assert(!invited(endorsed,'mara'))
forge(endorsed,0,[1,1,1,1])
assert.deepEqual(reload(endorsed.active),terms)
const finished = reload(deliver(endorsed,false,endorsed.shop.items[0]))
assert(!invited(finished,'mara') && served(finished,'mara'))
assert.equal(finished.dealSerial,2)
assert.equal(invitation(finished,'mara')!.voices[0].dealId,'deal-1')
assert.equal(introductionFor(finished,1),'')
assert(!propose(finished,'osric','mara'))
console.log('A prior commission or stock sale closed first introductions without changing letter terms.')

const watch = blade()
assert(takeLetter(watch,2))
const sword = forge(watch,0,[1,6,6,6],[100,100,100],watch.active)
const patrol = reload(deliver(watch,false,sword))
assert(patrol.archive[0].referral && patrol.patrol.win)
assert(!propose(patrol,'iven','edwin'))
advanceMinutes(patrol,360)
assert(propose(patrol,'iven','edwin'))
patrol.patrol.itemId++
assert(!propose(patrol,'iven','edwin'))
console.log('Iven waited for the winning patrol report for the right sword.')
