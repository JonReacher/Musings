import { smithingXP } from './progression'
import { post } from './cashbook'
import assert from 'node:assert/strict'
import { assistants, hire } from './assistants'
import { acceptCommission } from './career'
import { forge } from './campaign-fixture'
import { workshop } from './replay-fixture'
import { acceptPair } from './set-trade'
import { assemble } from './sets'
import { rest } from './shift'
import { buyTransport } from './trade-trips'

const [mira,aldwin] = assistants
const plain = [1,1,1,1]

export function merchant(seed = 22) {
  const s = workshop(seed,smithingXP(12))
  s.silver = 94
  assert(hire(s,mira) && buyTransport(s,'horse'))
  return s
}

export function letter(index = 1) {
  const s = merchant()
  post(s,'sales',100,'Previous work')
  assert(hire(s,aldwin) && acceptCommission(s,index))
  const blade = forge(s,s.active!.type,plain,index===4 ? [80,80,50] : undefined,s.active)
  blade.f = s.active!.finish
  return s
}

export function swallows(matches = true) {
  const s = merchant()
  post(s,'sales',150,'Previous work')
  assert(acceptPair(s,false))
  const a = forge(s,3,plain)
  const b = forge(s,3,matches ? plain : [1,6,1,1])
  assert(assemble(s.shop,[a.id,b.id],'The Swallows'))
  assert(rest(s))
  forge(s,3,plain)
  forge(s,3,plain)
  return s
}
