import assert from 'node:assert/strict'
import { sellStock } from './apprenticeship'
import type { Career } from './career'
import { ride } from './estate-fixture'
import { history } from './identity-fixture'
import { grant, present, entry, teach } from './proving'
import { advanceMinutes } from './shift'
import { begin, complete, portable, shape } from './sketch-fixture'
import { inscribe } from './sketches'
export {ride,portable}

export function repeat(c:Career,score=95,no=1) {
  c.shop!.stamina=120
  assert(begin(c,no))
  return complete(c,score)
}

export function fair(seed=22,type=0) {
  const c=history(type,seed)
  const s=c.shop
  assert(inscribe(s,shape(type,2),'The Last Ferry'))
  repeat(c)
  assert(sellStock(c,0))
  repeat(c,98)
  c.silver=12500
  for(let k=0;k<200 && !c.house?.guild?.call;k++) advanceMinutes(c,1440)
  assert(c.house?.guild?.call)
  return portable(c)
}

export function funded(seed=22) {
  const c=fair(seed), call=c.house!.guild!.call!
  ride(c,call.town)
  assert(present(c,entry(c,26,0)!))
  assert(grant(c,1,'school'))
  ride(c,'Acworth')
  return portable(c)
}
export function student(seed=22) {
  const c=funded(seed)
  advanceMinutes(c,(c.house!.guild!.proofs[0].school!.letter-c.shop!.day)*1440)
  return portable(c)
}
export function ceremony(seed=22) {
  const c=student(seed), p=c.house!.guild!.proofs[0]
  assert(teach(c,1))
  advanceMinutes(c,42*1440)
  ride(c,p.call.town)
  return portable(c)
}
