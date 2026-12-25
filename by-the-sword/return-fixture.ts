import { takeLetter, takePair } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { forge, smith } from './campaign-fixture'
import { deliver } from './career'
import { customerQuotes, sellToCustomer } from './customer-trade'
import { customerWorld } from './customers'
import { newCareer } from './new-career'
import { arrangeResale, resaleBids } from './ownership'
import { introduce, propose } from './referrals'
import { quoteSet, sellSet } from './set-trade'
import { assemble } from './sets'
import { advanceMinutes, rest } from './shift'

export const buyer = (state,id:string) => state.customers.buyers.find(b=>b.id===id)!

export function reported() {
  const s = newCareer('independent',22)
  s.version = 14
  s.signature = {m:16,initials:'A'}
  Object.assign(s.shop,{xp:smithingXP(12),stock:Array(9).fill(32)})
  forge(s,3,[1,1,1,1])
  assert(sellToCustomer(s,customerQuotes(s,buyer(s,'nell'))[0]))
  assert(introduce(s,propose(s,'nell','leof')!))
  rest(s)
  forge(s,0,[1,1,1,6],[90,89,75])
  assert(sellToCustomer(s,customerQuotes(s,buyer(s,'leof'))[0]))
  rest(s)
  advanceMinutes(s,180)
  return s
}

export function orchard(index=6) {
  const s = smith()
  s.shop.independent = {}
  s.customers = customerWorld(22)
  assert(takeLetter(s,index))
  const sword = forge(s,0,[index===6 ? 2 : 1,1,1,1],undefined,s.active)
  Object.assign(s,deliver(s,false,sword))
  rest(s)
  s.shop.shift.visitDay = s.shop.day
  return s
}

export function named() {
  const s = orchard()
  const bid = resaleBids(s,s.archive[0]).find(b=>b.toId==='agnes')!
  assert(arrangeResale(s,bid))
  advanceMinutes(s,1440+180)
  s.shop.shift.visitDay = s.shop.day
  return s
}

export function swallows(seed=22) {
  const s = newCareer('independent',seed)
  s.version = 14
  s.signature = {m:16,initials:'A'}
  Object.assign(s.shop,{xp:smithingXP(12),stock:Array(9).fill(32)})
  assert(takePair(s,false))
  const a = forge(s,3,[1,1,1,1],[80,80,80])
  const b = forge(s,3,[1,1,6,1],[80,80,80])
  const pair = assemble(s.shop,[a.id,b.id],'Two Swallows')!
  assert(sellSet(s,quoteSet(s,pair.id,'collector',false)))
  rest(s)
  return s
}
