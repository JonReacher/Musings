import assert from 'node:assert/strict'
import { newCareer } from './new-career'
import { forge } from './campaign-fixture'
import { smithingXP } from './progression'
import { sellStock } from './apprenticeship'
import { advanceMinutes } from './shift'
import { clearUnsigned } from './commission-fixture'
import { occupied } from './commission-slots'
import { familyOrder } from './craft'
import { slots } from './smithy'

export function workshop(seed=22) {
  const c = newCareer('independent',seed)
  c.signature={m:16,initials:'A'}
  c.silver=1000
  Object.assign(c.shop,{xp:smithingXP(150),priorStanding:100,end:5,stock:Array(9).fill(800)})
  c.shop.shift.rep=100
  clearUnsigned(c)
  return c
}
export function make(c,type:number,score=95) {
  c.shop.stamina=120
  return forge(c,type,slots[type].map(()=>1),[score,score,score])
}
export function sell(c,type:number,score=95) {
  const item=make(c,type,score)
  assert(sellStock(c,0))
  assert(!sellStock(c,0))
  advanceMinutes(c,1440)
  assert(occupied(c)<=4)
  clearUnsigned(c)
  return item
}

// Isolate manufacturing from choice of visitors during the preparation.
// All three smiths start the measurement with the same clock and resources.
export function history(type?:number,seed=22) {
  const c=workshop(seed)
  delete c.mail
  for(let i=0;i<24;i++) sell(c,type ?? familyOrder[i%6])
  c.silver=1000
  c.shop.stock.fill(800)
  c.mail={day:c.shop.day,letters:[]}
  return c
}
export function collectorVisit(reward:'gift'|'lesson') {
  const c=history(0)
  make(c,0)
  for(let i=0;i<365;i++) {
    advanceMinutes(c,1440)
    const b=c.customers.buyers.find(b=>b.visit?.[reward])
    if(b) return {c,b}
    clearUnsigned(c)
  }
  throw Error('No collector for '+reward)
}
