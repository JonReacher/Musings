import assert from 'node:assert/strict'
import { axe } from './echo-fixture'
import { land, portable } from './estate-fixture'
import { make } from './identity-fixture'
import { advanceMinutes } from './shift'
import { display, improve } from './works'
import type { Career } from './career'
export { portable } from './echo-fixture'

// Use the first qualifying call. A gold reserve and a mature reputation
// let the second fixture isolate the solo route to the estate. The sale,
// mounted pieces, trade rights, building and the visitor are earned in play.
export function caller(solo=false) {
  const c:Career=solo?axe(49):land()
  if (solo) {
    c.silver=5000
    c.trust!.matthias=2
    c.shop!.identity!.prestige=100
    for (const type of [1,0,5]) make(c,type)
    assert(improve(c,'hall'))
    for (const id of [2,3,4]) assert(display(c,id,true))
    assert(improve(c,'estate'))
  }
  c.house!.name='Fell & Fallow'
  c.house!.dye='woad'
  for (let i=0;i<32 && !c.house!.visitors?.guest;i++) advanceMinutes(c,1440)
  assert(c.house!.visitors?.guest)
  return portable(c)
}
