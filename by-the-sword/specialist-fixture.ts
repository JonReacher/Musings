import { takeLetter } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { assistants, hire } from './assistants'
import { forge } from './campaign-fixture'
import { workshop } from './replay-fixture'
import { advanceMinutes, rest } from './shift'
import { train } from './specialists'
import { beginWork, stages } from './workpiece'

export const plain = [1,1,1,1]
export function order() {
  const state = workshop(22,smithingXP(62))
  state.silver = 200
  assert(takeLetter(state,1))
  assert(hire(state,assistants[0]) && hire(state,assistants[1]))
  assert(beginWork(state.shop,0,plain,state.signature!,1,()=>{},state.active))
  return state
}

export function team() {
  const state = order()
  assert(hire(state,assistants[2]))
  const s = state.shop
  const p = s.pending[0]
  for (const [i,stage] of stages.entries()) {
    for (let pass=0;pass<2;pass++) {
      assert(train(s,assistants[i],p.id,stage))
      advanceMinutes(state,p.challenges[stage].minutes)
    }
  }
  assert(rest(state))
  forge(state,0,plain,[100,100,100])
  s.billets = {blackfen:2}
  forge(state,3,[6,1,1,1],undefined,undefined,undefined,'blackfen')
  assert(rest(state))
  return state
}
