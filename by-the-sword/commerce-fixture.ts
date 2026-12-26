import assert from 'node:assert/strict'
import { bookCargo, cargoOffer } from './commerce'
import { newCareer } from './new-career'
import { smithingXP } from './progression'
import { advanceMinutes } from './shift'
import { sellGoods } from './toolGoods'
import { calendarMinute } from './transactions'

export function until(state,day:number,minute=420) {
  advanceMinutes(state,(day-1)*1440+minute-calendarMinute(state.shop))
}

// One sale during the first week. Leave a regular purse and stock for
// quoting and let the shared calendar advance every other part of the town.
export function seller(seed:number,day=8) {
  const state=newCareer('independent',seed)
  state.version=14
  state.signature={m:16,initials:'A'}
  state.shop.xp=smithingXP(12)
  state.silver=157
  state.shop.shift!.goods[0]=50
  assert(sellGoods(state,0,1))
  assert.equal(state.silver,160)
  until(state,day)
  return state
}

export function regular() {
  const state=seller(5)
  for (const day of [8,15]) {
    until(state,day)
    assert(bookCargo(state,cargoOffer(state,'Acworth',true)!))
  }
  until(state,22)
  return state
}
