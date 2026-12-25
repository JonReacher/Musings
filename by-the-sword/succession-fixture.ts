import { takeLetter } from './commission-fixture'
import assert from 'node:assert/strict'
import { assistants, hire } from './assistants'
import { forge } from './campaign-fixture'
import { benchPrice, post } from './cashbook'
import { named } from './return-fixture'
import { buyBack, returnOffer } from './returns'
import { advanceMinutes, delegate, rest } from './shift'
import { bookCopy, designate } from './specialists'
import { collect } from './supplies'
import { buyTransport, dispatchTrip, tripQuote } from './trade-trips'
import { beginWork } from './workpiece'

export function returned(method:'cash'|'credit'='credit') {
  const state = named()
  assert(buyBack(state,returnOffer(state,state.archive[0])!,method))
  return state
}

export function heron(method:'cash'|'credit'='credit') {
  const state = returned(method)
  post(state,'investments',-benchPrice,'Improved bench')
  state.shop.shift.tools = true
  return state
}

// All six workers have paid time left. The rider carries an old mark,
// three specialists share a drawing, and the smith has a paid blank.
export function lateShift() {
  const state = heron()
  const s = state.shop
  const [mira,aldwin,hild,godric,edith,leofric] = assistants
  assert(takeLetter(state,1))
  const blade = forge(state,0,[1,1,1,1],[85,85,85],state.active)
  blade.f = state.active.finish
  assert(rest(state))
  state.signature = {m:18,initials:'G'}
  assert(beginWork(s,3,[1,1,1,1],state.signature,1,()=>{}))
  for (const a of assistants) assert(hire(state,a))
  assert(buyTransport(state,'horse') && buyTransport(state,'wagon'))
  advanceMinutes(state,1420-s.shift.minute)
  s.shift.specialties = {aldwin:{hammer:20},hild:{quench:20},godric:{grind:20}}
  assert(designate(s,1) && bookCopy(s,1) && bookCopy(s,1))
  const trip = tripQuote(state,mira,'Acworth',{'deliver-2':1,'supply-1':3})!
  assert(trip.wagon && dispatchTrip(state,trip))
  assert(collect(state,'ore',1,edith) && delegate(s,2,2,leofric))
  advanceMinutes(state,10)
  s.shift.visitDay = s.day
  return state
}
