import type { Career } from './career'
import { hasTrade } from './discovery'
import { invitationDays, letterDay, term, verdict, type Call } from './guild-record'
import { names } from './marks'
import { collection } from './set-trade'
import { sketch } from './sketchwork'

const record=(v:unknown)=>v!==null && typeof v==='object' && !Array.isArray(v)
const count=(n:number)=>Number.isSafeInteger(n) && n>=0

// Custody can change after the fair. Keep the verdict with the historical
// pattern and its witness, without requiring the entry still be in stock.
export function validGuild(c:Career) {
  const s=c.shop!, g=c.house?.guild
  if (g===undefined) return true
  if (!record(g) || !c.customers || !c.signature || !Array.isArray(s.sketches) || !s.sketches.length ||
      !count(g.next) || !g.next || g.next>s.day+2*term || !Array.isArray(g.proofs)) return false
  const publicWork=new Set<string>()
  for (const p of [...collection(c),...(c.house?.visitors?.pages.map(l=>l.exhibit)??[])]) {
    if (p?.sketch) publicWork.add(p.sketch+'-'+p.id)
  }
  const dates=(n:number,earliest=1,latest=s.day)=>count(n) && n>=earliest && n<=latest
  const id=(n:number)=>dates(n,1,s.serial)
  const won=new Set<number>(), schools=new Set<string>(), stamps=new Set<number>()
  let next=1
  function validCall(a:Call) {
    if (!record(a) || !count(a.no) || !dates(a.day,next) || a.through!==a.day+invitationDays-1 ||
        !id(a.witness) || !publicWork.has(a.no+'-'+a.witness) || !hasTrade(c,a.town) || won.has(a.no) ||
        a.studied!==undefined && !dates(a.studied,a.day,Math.min(s.day,a.through))) return false
    const page=sketch(s,a.no)
    if (!page || !dates(page.day,1,a.day) || (page.peakGood??page.good)<2 || !page.master) return false
    next=a.day+2*term
    return true
  }
  for (const p of g.proofs) {
    if (!record(p) || !validCall(p.call) || !dates(p.day,p.call.studied??p.call.day,Math.min(s.day,p.call.through)) ||
        !id(p.id) || typeof p.tested!=='boolean' || ![0,1,2].includes(p.focus) || !Array.isArray(p.marks) ||
        p.marks.length!==3 || !p.marks.every(n=>count(n) && n<=100)) return false
    if (!verdict(c,p).win) {
      if (p.exclusive!==undefined || p.school!==undefined) return false
      continue
    }
    won.add(p.call.no)
    if (p.exclusive!==undefined && (!dates(p.exclusive,p.day) || p.school!==undefined)) return false
    const h=p.school
    if (h===undefined) continue
    if (!record(h) || !dates(h.began,p.day) || h.letter!==letterDay(c,p,h.began) || schools.has(p.call.town) ||
        !count(h.stamp) || !names[h.stamp] || stamps.has(h.stamp)) return false
    stamps.add(h.stamp)
    schools.add(p.call.town)
    const a=h.study
    if (a!==undefined && (!record(a) || !dates(a.day,h.letter) || a.model!==undefined && !id(a.model) ||
        a.ready!==a.day+(a.model?term:2*term))) return false
    const f=h.graduate
    if (f===undefined) continue
    if (!a || !record(f) || !dates(f.day,a.ready) || !['teacher','trader'].includes(f.path) ||
        f.last!==undefined && (f.path!=='trader' || !dates(f.last,f.day))) return false
    const d=f.drawing
    if (d!==undefined && (f.path!=='teacher' || !record(d) || !count(d.slot) || ![9,5,4,8,3,7,2].includes(d.part) ||
        !s.discovery?.drawings.some(v=>v.type===sketch(s,p.call.no)!.type && v.day===f.day && v.slot===d.slot && v.part===d.part))) return false
  }
  if (g.call!==undefined && (!validCall(g.call) || g.call.through<s.day || next!==g.next)) return false
  return g.next>=next
}
