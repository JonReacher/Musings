import assert from 'node:assert/strict'
import { make, workshop } from './identity-fixture'
import { portable } from './echo-fixture'
import { fitPlan, measuredFamily, preset } from './forge-specs'
import { beginWork, resolveStage, stages } from './workpiece'
import { inscribe, tracing, type Layout } from './sketches'
import { slots } from './smithy'
import type { Career } from './career'
export {portable} from './echo-fixture'

export function bench(seed=22) {
  const c=workshop(seed)
  make(c,0)
  c.shop.stamina=120
  return portable(c)
}
export function shape(type=0,variant=0):Layout {
  const parts=slots[type].map((_,i)=>(variant>>i)&1?6:1)
  return {type,parts,...(measuredFamily(type) && {plan:fitPlan(type,parts,preset(type,variant%4))})}
}
export function begin(c:Career,no:number) {
  const s=c.shop!, d=tracing(s,no)!
  return beginWork(s,d.type,d.parts,c.signature!,1,()=>{},undefined,d.plan,d.source,c.travel,d.treatment,no)
}
export function complete(c:Career,score=95,assisted=false) {
  const s=c.shop!
  for (const stage of stages) assert(resolveStage(c,s.pending[0].id,stage,
    ()=>({score,reasons:[],disposition:'continue',...(assisted && stage==='hammer'?{assistant:'mira' as const}:{})}),
    undefined,()=>{}))
  return s.items[0]
}
export function named(seed=22) {
  const c=bench(seed), s=c.shop!
  const d=shape(0,2)
  assert(inscribe(s,d,'The Low Road'))
  assert(begin(c,1))
  complete(c)
  s.stamina=120
  return portable(c)
}
