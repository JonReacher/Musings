import type { Plan } from './forge-specs'
import type { Shop } from './smithy'

export type Layout={
  type:number; parts:number[]; plan?:Plan; source?:string; treatment?:string
}
export type Impression={id:number; day:number; scores:number[]; quality:string}
export type Sketch=Layout & {
  no:number; name:string; day:number; made:number; good:number; master:number
  first?:number; best?:Impression; last?:Impression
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

// A drawing saves a shape. Only a finished, fully hand-worked weapon can
// carry the name. A commissioned item keeps its client and actual history.
export function recordSketch(s:Shop,item,no?:number) {
  const page=sketch(s,no)
  if (!page || !sameLayout(page,item) || item.masterId || item.sketch || !item.id ||
      item.origin?.forge!=='River Gate' || page.last && page.last.id===item.id) return
  const stages=[item.results?.hammer,item.results?.quench,item.results?.grind]
  if (stages.some(r=>!r || r.assistant || r.disposition!=='continue')) return
  const scores=stages.map(r=>Math.round(r.score))
  const grade=['Rough','Common','Fine','Masterwork']
  const impression={id:item.id,day:item.origin.day,quality:item.quality,scores}
  const merit=(v:Impression)=>1000*grade.indexOf(v.quality)+Math.min(...v.scores)*3+v.scores.reduce((a,b)=>a+b,0)
  page.first ??= item.id
  if (!page.best || merit(impression)>merit(page.best)) page.best=impression
  page.last=impression
  page.made++
  if (grade.indexOf(item.quality)>=2) page.good++
  if (item.quality==='Masterwork') page.master++
  item.sketch=page.no
  item.name=page.name+' · '+item.name
}
