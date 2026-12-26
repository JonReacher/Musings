import assert from 'node:assert/strict'
import { commissionBatch, production } from './branches'
import { history, make } from './identity-fixture'
import { clearUnsigned } from './commission-fixture'
import { portable } from './echo-fixture'
import { district, establish, premises } from './estates'
import { acquireSite, display, improve, industries, investment, sites } from './works'
import { admit } from './discovery'
import { journeyState, journeyMinutes, routeBetween, type Kingdom } from './atlas/roads'
import { advanceMinutes } from './shift'
import type { Career } from './career'
export { portable } from './echo-fixture'

// Endgame checks use the same stage submissions and actual market as the
// identity tests. Supply extra capital without fabricating any receipts.
export function founder(seed=22) {
  const c=history(undefined,seed)
  c.silver=12500
  for (const type of [5,1,3,2,4,0]) make(c,type)
  clearUnsigned(c)
  return portable(c)
}

export function shopDay(seed=22) {
  const c=land(seed)
  const batch=production(c,'Acworth',25,3,true)!
  assert(commissionBatch(c,batch))
  advanceMinutes(c,(batch.due-c.shop!.day)*1440)
  c.silver=16
  return portable(c)
}

export function ride(c:Career,town:Kingdom) {
  const log=c.travel ??= {destinations:[]}, here=journeyState(log).current
  if (town===here) return
  advanceMinutes(c,journeyMinutes(routeBetween(here,town).miles))
  log.destinations.push(town)
}

export function lease(c:Career,town:Kingdom,forge=true) {
  c.regions ??= {}
  if (town!=='Acworth') c.regions[district(town)]=3
  ride(c,town)
  assert(establish(c,premises(c,town)!,'shop'))
  if (forge) assert(establish(c,premises(c,town)!,'expand'))
}

export function land(seed=22) {
  const c=founder(seed)
  lease(c,'Acworth')
  lease(c,'Wulfhamstead',false)
  for (const k of industries) {
    const town=sites[k].town
    admit(c,town,'Guild charter')
    c.regions![district(town)]=3
    ride(c,town)
    assert(acquireSite(c,investment(c,k)!))
  }
  ride(c,'Acworth')
  assert(improve(c,'mill'))
  assert(improve(c,'depot'))
  assert(improve(c,'hall'))
  for (const id of [30,29,28]) assert(display(c,id,true))
  assert(improve(c,'estate'))
  for (const id of [27,26,25]) assert(display(c,id,true))
  clearUnsigned(c)
  return portable(c)
}
