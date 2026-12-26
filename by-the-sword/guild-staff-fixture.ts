import assert from 'node:assert/strict'
import { sellStock } from './apprenticeship'
import { assistants } from './assistants'
import { forge } from './campaign-fixture'
import { answerBid, instruct, lesson, promote, promotion, proposal } from './guild-staff'
import { advanceMinutes, rest } from './shift'
import { team } from './specialist-fixture'
import { bookCopy, copyQuote, designate } from './specialists'
import { improve } from './works'

// Hild earned 20 grind XP on a real blade. Fund her advancement by
// selling a master's original and two copies at the ordinary counter.
export function senior() {
  const c=team(),s=c.shop,[mira,,hild]=assistants
  const master=s.items[1]
  assert(designate(s,master.id))
  assert(sellStock(c,1))
  assert(promote(c,hild,promotion(c,hild)!))
  assert(instruct(c,hild,mira,lesson(c,hild,mira,'grind')!))
  for (let i=0;i<2;i++) {
    const pattern=copyQuote(s,s.patterns![0])
    assert.equal(pattern.results.grind.gradeCap,i+1)
    assert(bookCopy(s,master.id))
    advanceMinutes(c,pattern.minutes)
    assert.equal(s.items[0].results.grind.assistant,hild.id)
    assert(sellStock(c,0))
  }
  assert(instruct(c,hild,mira,lesson(c,hild,mira,'grind')!))
  assert(promote(c,hild,promotion(c,hild)!))
  return c
}

// Keep the shop solvent while waiting out a variable number of payrolls.
export function sought() {
  const c=senior(), hild=assistants[2]
  c.silver=10000
  delete c.accounts
  for(let day=0;day<120 && !proposal(c,hild);day++)advanceMinutes(c,1440)
  assert(proposal(c,hild))
  return c
}

export function millOwner() {
  const c=sought()
  assert(rest(c))
  forge(c,0,[1,1,1,1])
  assert(improve(c,'mill'))
  return c
}

export function notice() {
  const c=sought(), hild=assistants[2]
  assert(answerBid(c,hild,proposal(c,hild)!,'week'))
  c.silver=0
  advanceMinutes(c,7*1440)
  c.silver=500
  delete c.accounts
  return c
}
