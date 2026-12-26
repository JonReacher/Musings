import assert from 'node:assert/strict'
import { forge } from './campaign-fixture'
import { clearUnsigned } from './commission-fixture'
import { nextNeed } from './customers'
import { requestFor } from './customer-trade'
import { axe, portable } from './echo-fixture'
import { answerEcho, termsFor } from './echo-replies'
import { hearsay } from './household'
import { workshop } from './identity-fixture'
import { prospect } from './relationships'
import { drawing, fill } from './replay-fixture'
import { advanceMinutes } from './shift'
import { sellGoods } from './toolGoods'

export const buyer=(state,id:string)=>state.customers.buyers.find(b=>b.id===id)
export const ask=(state,b)=>prospect(state,b,nextNeed(b).type,'Returning customer',false)!

// Keep the same dated axe sale, owner and letter. Sample his next visit
// directly to isolate the household response from the daily arrival draw.
export function matthias(choice:'repair'|'pay'|'refuse') {
  const state=axe()
  const q=termsFor(state,state.echoes!.letters.at(-1)!)!
  assert(answerEcho(state,q,choice,choice==='repair'?{angle:q.section===1?55:45,turns:[],lift:1600}:undefined))
  advanceMinutes(state,1440)
  clearUnsigned(state)
  return portable(state)
}

// Start with two fulfilled orders. From there let the normal daily draw
// pick every arrival. Clear unsigned work to sample one fresh day at a time.
export function stable(seed:number) {
  const state=workshop(seed)
  state.version=14
  state.shop.shift!.goods[1]=4
  assert(sellGoods(state,1,1))
  const b=buyer(state,'edwin')
  for (let i=0;i<2;i++) {
    fill(state,requestFor(state,b)!)
    clearUnsigned(state)
  }
  return state
}

export function returnOfEdwin(kind:'gift'|'rumour') {
  const state=stable(kind==='gift'?1:2)
  const b=buyer(state,'edwin')
  for (let i=0;i<84;i++) {
    advanceMinutes(state,1440)
    const visit=b.visit
    if (visit && (kind==='gift'?visit.gift==='wire' && visit.line.includes('family'):
                                 visit.line && visit.line===hearsay(state,b))) {
      if (kind==='gift') {
        const q=requestFor(state,b)!
        state.shop.stamina=120
        forge(state,q.need.type,drawing(q),['hammer','quench','grind'].map(k=>k===q.stage ? 90 : 70))
      }
      return portable(state)
    }
    clearUnsigned(state)
  }
  throw Error('Missing return visit · '+kind)
}
