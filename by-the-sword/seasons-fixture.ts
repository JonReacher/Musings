import { admit } from './discovery'
import { takeRequest } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { fenOffer, masterworkOffer } from './customer-trade'
import { servedWorld } from './replay-fixture'
import { advanceMinutes, secureIron } from './shift'
import { calendarMinute } from './transactions'

export function until(state,day:number,minute=420) {
  advanceMinutes(state,(day-1)*1440+minute-calendarMinute(state.shop))
}

export function beforeSummer(minute=1200) {
  const state = servedWorld(22)
  state.shop.xp = smithingXP(62)
  assert(secureIron(state))
  admit(state,'Bastards Haven','Existing iron trader')
  const agnes = state.customers!.buyers.find(b=>b.id==='agnes')!
  const terms = fenOffer(state,masterworkOffer(state,agnes))!
  assert(takeRequest(state,terms))
  until(state,21,minute)
  return state
}
