import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { assistants, hire } from './assistants'
import { forge } from './campaign-fixture'
import { acceptCommission } from './career'
import { workshop } from './replay-fixture'
import { cancelAssignment } from './shift'
import { collect } from './supplies'
import { buyTransport, dispatchTrip, tripQuote } from './trade-trips'

export function crossing() {
  const s = workshop(22,smithingXP(12))
  assert(acceptCommission(s,1))
  return s
}

// The smith has enough for two hires and a mixed trade trip, but only
// the refunded pickup will be in the purse when wages fall due.
export function evening() {
  const s = workshop(22,smithingXP(12))
  const [mira,aldwin] = assistants
  const sword = forge(s,0,[1,1,1,1])
  s.silver = 155
  s.shop.stock.fill(0)
  s.shop.shift.minute = 1425
  assert(hire(s,mira) && hire(s,aldwin))
  assert(buyTransport(s,'horse') && buyTransport(s,'wagon'))
  const quote = tripQuote(s,mira,'Wulfhamstead',{nell:1,wulfhamstead:2,['item-'+sword.id]:1})!
  assert(dispatchTrip(s,quote))
  assert(!dispatchTrip(s,quote))
  assert(collect(s,'wood',1,aldwin) && collect(s,'wood',1,aldwin))
  assert(cancelAssignment(s,1,aldwin))
  assert(!cancelAssignment(s,1,aldwin))
  return s
}
