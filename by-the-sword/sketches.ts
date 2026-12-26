import { billet, bundles } from './billets'
import type { Career } from './career'
import { ranks } from './craft'
import { knows } from './discovery'
import { storyIndex } from './echo-witness'
import { legalName } from './estates'
import { fitPlan, measuredFamily } from './forge-specs'
import { suits, treatment } from './rare-stock'
import { collection } from './set-trade'
import { design, forgeLevel, level, materials, slots, type Shop } from './smithy'
import { layout, sameDrawing, sameLayout, sketch, type Impression, type Layout, type Sketch } from './sketchwork'
export { sameDrawing, sameLayout, sketch, type Layout, type Sketch } from './sketchwork'

const count=(n:number)=>Number.isSafeInteger(n) && n>=0
const sum=(p:Layout)=>design(p.type,p.parts,p.source)

function possible(s:Shop,d:Layout) {
  const row=d && slots[d.type]
  if (!row || !count(d.type) || !Array.isArray(d.parts) || row.length!==d.parts.length ||
      !d.parts.every((n,i)=>count(n) && n>0 && n<=10 && knows(s,d.type,i,n))) return false
  if (d.source!==undefined && billet(d.source)?.material!==sum(d).mat ||
      d.treatment!==undefined && !suits(d.type,d.treatment)) return false
  const p=d.plan
  if (!measuredFamily(d.type)) return p===undefined
  return !!p && count(p.intent) && p.intent<4 && Array.isArray(p.values) && p.values.length===4 &&
    p.values.every(n=>Number.isFinite(n) && n>0) &&
    fitPlan(d.type,d.parts,p).values.every((n,i)=>n===p.values[i])
}

export function sketchReason(s:Shop,d:Layout) {
  if (!possible(s,d)) return 'Finish selecting the parts at the Forge.'
  const recipe=sum(d)
  const skill=Math.max(recipe.d+(treatment(d.treatment)?.work??0),forgeLevel(s,d.type,recipe.tier))
  if (level(s)<skill) return 'Requires Smithing '+skill+'.'
  if (d.source && !bundles(s,d.source)) return 'Find another '+billet(d.source)!.name+' billet.'
  if (d.treatment && !s.discovery?.supplies[d.treatment]) return 'Requires '+treatment(d.treatment)!.name+'.'
  return ''
}

export const cleanTitle=(name:string)=>name.trim().replace(/\s+/g,' ')
export function inscribe(s:Shop,d:Layout,raw:string) {
  const name=cleanTitle(raw)
  if (!s.handForged || s.pending.length || !legalName(name) || sketchReason(s,d) || sameDrawing(s,d) ||
      s.sketches?.some(p=>p.name.toLowerCase()===name.toLowerCase())) return
  const pages=s.sketches ??= []
  const entry:Sketch={no:pages.length+1,day:s.day,name,...layout(d),made:0,good:0,master:0}
  pages.push(entry)
  return entry
}

export function fold(s:Shop,no:number,shelve:boolean) {
  const sheet=sketch(s,no)
  if (!sheet || s.pending.length || shelve===!!sheet.shelved || typeof shelve!=='boolean') return false
  if (shelve) sheet.shelved=true
  else delete sheet.shelved
  return true
}

export function tracing(s:Shop,no:number) {
  const sheet=sketch(s,no)
  if (!sheet || sheet.shelved || s.pending.length || sketchReason(s,sheet)) return
  return layout(sheet)
}

// Drawing an earlier shape is a convenience, never a way to borrow a
// technique, regain spent material or change any of its previous owners.
export function exemplars(c:Career,type:number) {
  const s=c.shop!, ids=new Set<number>()
  const examples=[]
  for (const p of [...s.items,...collection(c)]) {
    if (!p?.id || p.type!==type || p.masterId || ids.has(p.id) || p.origin?.forge!=='River Gate' ||
        !possible(s,p) || ['hammer','quench','grind'].some(k=>!p.results?.[k] || p.results[k].assistant)) continue
    ids.add(p.id)
    examples.push(p)
  }
  return examples.sort((a,b)=>b.id-a.id)
}

export function costText(d:Layout) {
  const {mat,bars}=sum(d)
  return [d.source && billet(d.source)!.name+' billet',bars?bars+' '+materials[mat].toLowerCase():'',
    '1 charcoal',treatment(d.treatment)?.name].filter(Boolean).join(' · ')
}

export function following(c:Career,no:number) {
  const signed=collection(c).filter(p=>p.sketch===no)
  const stories=signed.flatMap(storyIndex(c)).sort((a,b)=>a.day-b.day)
  return {signed,customers:new Set(signed.map(p=>p.client)).size,stories}
}

export function validSketches(c:Career) {
  const s=c.shop!, pages=s.sketches
  if (pages===undefined) return true
  if (!Array.isArray(pages) || !s.handForged) return false
  const date=(n:number)=>count(n) && n>0 && n<=s.day
  const id=(n:number)=>count(n) && n>0 && n<=s.serial
  const result=(e:Impression|undefined)=>e && id(e.id) && date(e.day) && ranks.includes(e.quality) &&
    Array.isArray(e.scores) && e.scores.length===3 && e.scores.every(n=>count(n) && n<=100)
  const seen=new Set<string>(), forms=new Set<string>()
  let total=0, day=0
  for (const [n,p] of pages.entries()) {
    // Serial numbers follow the paid blanks. A commission can finish
    // before an older piece on the same drawing comes back to the bench.
    if (!p || !date(p.day) || p.day<day || p.no!==n+1 || !legalName(p.name) || seen.has(p.name.toLowerCase()) ||
        (p.shelved!==undefined && p.shelved!==true) || !possible(s,p) || ![p.made,p.good,p.master].every(count) ||
        p.made<p.good || p.good<p.master || (p.made?!id(p.first!) || !result(p.best) || !result(p.last) ||
          p.best!.day<p.day || p.last!.day<p.best!.day :
          p.first!==undefined || p.best!==undefined || p.last!==undefined)) return false
    if (p.peakGood!==undefined && (!count(p.peakGood) || p.peakGood<=p.good || p.peakGood>p.made)) return false
    if (p.alternates!==undefined && (!Array.isArray(p.alternates) || p.alternates.length>=p.made ||
        !p.alternates.every(v=>result(v) && v.day>=p.day && v.day<=p.last!.day && v.id!==p.best!.id) ||
        new Set(p.alternates.map(v=>v.id)).size!==p.alternates.length)) return false
    const key=JSON.stringify(layout(p))
    if (forms.has(key)) return false
    forms.add(key)
    seen.add(p.name.toLowerCase())
    total+=p.made
    day=p.day
  }
  if (total>s.handForged) return false
  return [...s.pending,...(s.held??[]).flat(),...s.items,...collection(c)].every(piece=>{
    const n=piece.sketch
    if (n===undefined) return true
    return count(n) && n>0 && n<=pages.length && Array.isArray(piece.parts) && sameLayout(pages[n-1],piece)
  })
}
