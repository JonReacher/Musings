import assert from 'node:assert/strict'
import { forge } from './campaign-fixture'
import { newCareer } from './new-career'
import { acceptRequest, customerQuotes, deliverRequest, requestFits, requestFor, requestedParts, sellToCustomer } from './customer-trade'
import { beginWork, resolveStage } from './workpiece'
import { hammer } from './hammer'
import { quench } from './heat'
import { resolveGrind, sweepMs } from './grind'
import { preset } from './forge-specs'
import { guardOf, showDraw, wharf } from './contacts'
import { rest } from './shift'
import { slots } from './smithy'
import { customerWorld, districts, type CustomerRequest, type Customers } from './customers'

// Isolate demand from supply. One piece per morning, all trade routes
// already visited, ample materials, actual station costs and handovers.
export function workshop(seed:number, xp = 300) {
  const s = newCareer('independent',seed)
  s.version = 14
  s.signature = {m:16,initials:'A'}
  Object.assign(s.shop,{xp,stock:Array(9).fill(600)})
  return s
}

// A capacity test, never a playable population. Draw profiles from more
// worlds, then give each circle two neighbours and two distinct outside ties.
export function scaleSample(world:Customers) {
  const {buyers,seed} = world
  for (let i=1;buyers.length<100;i++) {
    for (const b of customerWorld((seed+i)>>>0).buyers) {
      buyers.push({...b,id:'sample-'+buyers.length,name:b.name+' '+i})
      if (buyers.length === 100) break
    }
  }
  const regions = districts.map(d=>buyers.filter(b=>b.regionId===d.regionId))
  regions.forEach((local,r)=>{
    const trade = regions[(r+1)%3], distant = regions[(r+2)%3]
    local.forEach((b,i)=>{
      const peers = trade.filter(p=>p.stage===b.stage)
      b.contacts = [local[(i+1)%local.length].id,local[(i+local.length-1)%local.length].id,
        (peers[i%peers.length] ?? trade[i%trade.length]).id,distant[(i+seed)%distant.length].id]
    })
  })
}

export function servedWorld(seed:number, scale = false) {
  const s = workshop(seed)
  if (scale) {
    scaleSample(s.customers!)
    s.shop.stock[4] = 1200
  }
  s.shop.shift.rep = 2
  s.travel = {destinations:['Wulfhamstead',wharf,'Acworth']}
  s.customers!.toolDays = {0:1,1:1}
  s.supplier = {by:'nell',minute:1860,cause:'woolford-420-1860'}
  for (const b of s.customers!.buyers) {
    const {type,slot,part} = b.need
    const parts = slots[type].map(()=>1)
    parts[slot] = part
    const item = forge(s,type,parts,[90,90,70])
    if (b.id === 'wren') assert(showDraw(s,item.id,guardOf(item)))
    assert(sellToCustomer(s,customerQuotes(s,b)[0]),b.id)
    rest(s)
  }
  return s
}

export function drawing(terms:CustomerRequest) {
  const parts = slots[terms.need.type].map(()=>1)
  for (const f of requestedParts(terms)) parts[f.slot] = f.part
  return parts
}

export function fill(s:ReturnType<typeof workshop>, terms:CustomerRequest) {
  assert(acceptRequest(s,terms))
  // Keep within every budget, including the poorest. Hold stage scores
  // constant so a change of minimum cannot hide a repeated drawing.
  const scores = ['hammer','quench','grind'].map(k=>k===terms.stage ? 90 : 70)
  forge(s,terms.need.type,drawing(terms),scores)
  const fit = requestFits(s,terms)[0]
  assert(deliverRequest(s,fit),terms.patronId+' '+fit.reason)
  rest(s)
}

export function lateWorld(scale = false) {
  const s = servedWorld(22,scale)
  for (let round=0; round<(scale ? 2 : 8); round++)
    for (const b of s.customers!.buyers) fill(s,requestFor(s,b)!)
  return s
}

export function sword(s:ReturnType<typeof workshop>, job:CustomerRequest, intent:number, source?:string) {
  assert(beginWork(s.shop,0,drawing(job),s.signature!,1,()=>{},undefined,preset(0,intent),source))
  const id = s.shop.serial
  const strikes = [0,0,1,1,2,2].map(zone=>({zone,elapsed:600}))
  assert(resolveStage(s,id,'hammer',hammer,{strikes},()=>{}))
  assert(resolveStage(s,id,'quench',quench,60,()=>{}))
  const sweep = sweepMs(s.shop.pending[0].challenges.grind)
  const passes = [1,-1,1].map(dir=>({
    angle:50-5*dir,turns:[{at:sweep/4,delta:-5*dir}],lift:sweep/2,
  }))
  assert(resolveGrind(s,id,{passes},()=>{}))
  return s.shop.items[0]
}
