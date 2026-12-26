import type { Plan } from './forge-specs'
import type { Career } from './career'
import type { Shop } from './smithy'
import { ranks } from './craft'

export type Layout={
  type:number; parts:number[]; plan?:Plan; source?:string; treatment?:string
}
export type Impression={id:number; day:number; scores:number[]; quality:string}
export type Sketch=Layout & {
  no:number; name:string; day:number; made:number; good:number; master:number
  first?:number; best?:Impression; last?:Impression
  alternates?:Impression[]; peakGood?:number
  shelved?:true
}

export function layout({type,parts,source,treatment,plan}:Layout):Layout {
  return {type,parts:[...parts],
    ...(source && {source}),...(treatment && {treatment}),
    ...(plan && {plan:{intent:plan.intent,values:[...plan.values]}})}
}
export function sameLayout(a:Layout,b:Layout) {
  return a.type===b.type && a.source===b.source && a.treatment===b.treatment &&
    a.parts.length===b.parts.length && a.parts.every((p,i)=>p===b.parts[i]) &&
    a.plan?.intent===b.plan?.intent && (!a.plan || a.plan.values.every((v,i)=>b.plan?.values[i]===v))
}
export const sketch=(s:Shop,no?:number)=>no?s.sketches?.[no-1]:undefined
export const sameDrawing=(s:Shop,q:Layout)=>s.sketches?.find(page=>sameLayout(page,q))

const merit=(v:Impression)=>1000*ranks.indexOf(v.quality)+Math.min(...v.scores)*3+v.scores.reduce((a,b)=>a+b,0)
const good=(quality:string)=>Number(ranks.indexOf(quality)>=2)

// A poorer second pass can displace the best piece. Keep just the contenders
// through the first one with a final score, including work held away from home.
function rank(c:Career,page:Sketch,entry:Impression,initial:boolean) {
  const scores=[page.best,...(page.alternates??[]),page.last]
  const byId=new Map<number,Impression>()
  for (const score of scores) if (score) byId.set(score.id,score)
  byId.set(entry.id,entry)
  const [best,...others]=[...byId.values()].sort((a,b)=>merit(b)-merit(a))
  page.best=best
  delete page.alternates
  if (!others.length || best.scores[2]>=90) return
  const open=new Set<number>()
  const add=p=>{if (p.sketch===page.no && p.edgePasses) open.add(p.id)}
  c.shop!.items.forEach(add)
  c.house?.branches?.forEach(b=>b.stock.forEach(add))
  c.house?.cargo?.forEach(box=>add(box.lot))
  c.customers?.stalls?.forEach(listing=>add(listing.item))
  // The first assessment is recorded just before the wheel saves its trace.
  if (initial && entry.scores[2]<90) open.add(entry.id)
  if (!open.has(best.id)) return
  const fixed=others.findIndex(v=>!open.has(v.id))
  page.alternates=fixed<0?others:others.slice(0,fixed+1)
}

// A drawing saves a shape. Only a finished, fully hand-worked weapon can
// carry the name. A commissioned item keeps its client and actual history.
export function recordSketch(c:Career,item,no:number,previous?:string) {
  const page=sketch(c.shop!,no)
  if (!page || !sameLayout(page,item) || item.masterId || !item.id || item.origin?.forge!=='River Gate') return
  if (previous ? item.sketch!==no : item.sketch || page.last?.id===item.id) return
  const stages=[item.results?.hammer,item.results?.quench,item.results?.grind]
  if (stages.some(r=>!r || r.assistant || r.disposition!=='continue')) return
  const scores=stages.map(r=>Math.round(r.score))
  const impression={id:item.id,day:item.origin.day,quality:item.quality,scores}
  rank(c,page,impression,!previous)
  if (!previous) {
    page.first ??= item.id
    page.made++
  }
  if (!previous || page.last?.id===item.id) page.last=impression
  // A prior invitation remains legitimate even if a later pass costs a grade.
  const peak=page.peakGood??page.good
  page.good+=good(item.quality)-good(previous??'')
  if (page.good<peak) page.peakGood=peak
  else delete page.peakGood
  page.master+=Number(item.quality==='Masterwork')-Number(previous==='Masterwork')
  item.sketch=page.no
  item.name=page.name+' · '+item.name
}
