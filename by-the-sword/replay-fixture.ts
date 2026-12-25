import { takeRequest, takeLetter } from './commission-fixture'
import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import { forge } from './campaign-fixture'
import { newCareer } from './new-career'
import { customerQuotes, deliverRequest, requestFits, requestFor, requestedParts, sellToCustomer } from './customer-trade'
import { beginWork, resolveStage, stages, timed } from './workpiece'
import { hammer } from './hammer'
import { quench } from './heat'
import { resolveGrind, sweepMs } from './grind'
import { preset } from './forge-specs'
import { guardOf, showDraw, wharf } from './contacts'
import { rest, advanceMinutes } from './shift'
import { deliver } from './career'
import { towns, type Kingdom } from './atlas/roads'
import { profiles } from './roster'
import { slots } from './smithy'
import type { CustomerRequest } from './customers'

// Isolate demand from supply. One piece per morning, all trade routes
// already visited, ample materials, actual station costs and handovers.
export function workshop(seed:number, xp = smithingXP(30)) {
  const s = newCareer('independent',seed)
  s.version = 14
  s.signature = {m:16,initials:'A'}
  Object.assign(s.shop,{xp,stock:Array(9).fill(600)})
  return s
}

// Follow the same regulars so the numbered pieces in the workshop
// comparisons stay identifiable. The rest of the town book stays open.
export function regulars(s:ReturnType<typeof workshop>) {
  return s.customers.buyers.filter(b=>profiles.get(b.id)?.earlyAccess)
}

// Exercise real customers and handovers in a well supplied workshop.
// Set up a winning patrol and supply access to the other towns and court.
export function allTowns() {
  const s = workshop(22,smithingXP(70))
  assert(takeLetter(s,2))
  assert(beginWork(s.shop,0,[1,6,6,6],s.signature!,1,()=>{},s.active,preset(0,1)))
  for (const stage of stages) assert(resolveStage(s,s.shop.serial,stage,timed,undefined,()=>{}))
  Object.assign(s,deliver(s,false,s.shop.items[0]))
  advanceMinutes(s,360)
  rest(s)
  assert(s.patrol!.win)
  const visited = (Object.keys(towns) as Kingdom[]).filter(town=>town!=='Acworth')
  s.travel = {destinations:[...visited,'Acworth']}
  s.royal = true
  s.archive.push({patronId:'enid',title:'The Orchard'}, {patronId:'steward',title:'Vigil'})
  s.shop.shift.rep = 15
  s.shop.stock.fill(2000)
  s.customers.toolDays = {0:1,1:1}
  s.supplier = {by:'nell',minute:1860,cause:'woolford-420-1860'}
  const dagger = forge(s,3,[1,1,1,1],[90,90,70])
  assert(showDraw(s,dagger.id,guardOf(dagger)))
  rest(s)
  for (let round=0;round<2;round++)
    for (const b of s.customers.buyers) {
      const job = requestFor(s,b)
      assert(job,b.id)
      fill(s,job)
    }
  return s
}

export function servedWorld(seed:number) {
  const s = workshop(seed)
  s.shop.shift.rep = 2
  s.travel = {destinations:['Wulfhamstead',wharf,'Acworth']}
  s.customers!.toolDays = {0:1,1:1}
  s.supplier = {by:'nell',minute:1860,cause:'woolford-420-1860'}
  for (const b of regulars(s)) {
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
  const fixed = requestedParts(terms)
  for (const f of fixed) parts[f.slot] = f.part
  if (terms.tier && terms.tier > 1 && !terms.copy) {
    const free = parts.findIndex((_,i)=>!fixed.some(f=>f.slot===i))
    assert(free >= 0)
    parts[free] = terms.tier
  }
  return parts
}

export function fill(s:ReturnType<typeof workshop>, terms:CustomerRequest) {
  assert(takeRequest(s,terms))
  // Keep within every budget, including the poorest. Hold stage scores
  // constant so a change of minimum cannot hide a repeated drawing.
  const scores = ['hammer','quench','grind'].map(k=>k===terms.stage ? 90 : 70)
  forge(s,terms.need.type,drawing(terms),scores)
  const fit = requestFits(s,terms)[0]
  assert(deliverRequest(s,fit),terms.patronId+' '+fit.reason)
  rest(s)
}

export function lateWorld() {
  const s = servedWorld(22)
  for (let round=0; round<8; round++)
    for (const b of regulars(s)) fill(s,requestFor(s,b)!)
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
