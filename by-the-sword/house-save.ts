import { assistants, worker } from './assistants'
import type { Kingdom } from './atlas/roads'
import { roomFor, serviceLife } from './branches'
import type { Career } from './career'
import { groups } from './commission-work'
import { ranks } from './craft'
import { hasTrade } from './discovery'
import { dyes, homeBase, legalName, type Lot } from './estates'
import { seats } from './houses'
import { validGuild } from './proving-save'
import { sketch } from './sketchwork'
import { suits } from './rare-stock'
import { collection } from './set-trade'
import { names } from './marks'
import { partName } from './partNames'
import { classScore, validStrikes, witness, type Guest, type Exhibit } from './visitors'
import { design, grade, slots } from './smithy'
import { validPattern } from './specialists'
import { stages } from './workpiece'
import { beltLife, cycleLimit, industries, overhead, property, sites, wallPiece, wallSize } from './works'

const record=(v:unknown)=>v!==null && typeof v==='object' && !Array.isArray(v)
const count=(n:number)=>Number.isSafeInteger(n) && n>=0
const label=(v:string)=>typeof v==='string' && v.length>0 && v.length<=320
const family=(n:number)=>count(n) && n<slots.length
const town=(t:string)=>seats.includes(t as Kingdom)

function validVisitors(c:Career) {
  const v=c.house!.visitors
  if (v===undefined) return true
  const s=c.shop!, estate=s.grounds?.estate
  if (!estate || !record(v) || !count(v.next) || v.next<=s.day || v.next>s.day+35 ||
      !Array.isArray(v.pages)) return false
  const source=new Map(collection(c).map(p=>[p.dealId+'/'+p.id,p]))
  const used=new Set<number>(), exhibited=new Set<number>()
  let last=estate
  function validGuest(g:Guest) {
    if (!record(g) || !count(g.day) || g.day<=last || g.day>s.day || !count(g.purchase) || used.has(g.purchase) ||
        !label(g.ref) || !label(g.person) || !town(g.town)) return false
    const p=source.get(g.ref+'/'+g.purchase), q=p && witness(p,g.day)
    if (!q || g.through!==q.through || g.sold!==q.sold || g.person!==q.person || g.town!==q.town ||
        g.type!==q.type || g.patron!==q.patron) return false
    used.add(g.purchase)
    last=g.through
    return true
  }
  const stamp=(p:{m:number;initials:string})=>record(p) && count(p.m) && !!names[p.m] &&
    typeof p.initials==='string' && p.initials.length<=20
  function validPlate(p:Exhibit,day:number) {
    if (!stamp(p) || !count(p.id) || !p.id || p.id>s.serial || exhibited.has(p.id) || !label(p.name) ||
        !count(p.day) || !p.day || p.day>day || !family(p.type) || !ranks.includes(p.quality) ||
        !Array.isArray(p.parts) || p.parts.length!==slots[p.type].length ||
        !p.parts.every((n,j)=>count(n) && n>0 && n<=10 && partName(p.type,j,n)) ||
        p.material!==design(p.type,p.parts).mat || p.tier!==Math.max(...p.parts.map(grade)) ||
        !count(p.f) || p.f>30 || !Number.isFinite(p.wear) || p.wear<0 || p.wear>1 ||
        !Array.isArray(p.scores) || p.scores.length!==3 || !p.scores.every(n=>count(n) && n<=100) ||
        (p.returned!==undefined && p.returned!==true) ||
        (p.sketch!==undefined && (!count(p.sketch) || sketch(s,p.sketch)?.type!==p.type)) ||
        (p.drawn!==undefined && (!Array.isArray(p.drawn) || p.drawn.length!==4 ||
          !p.drawn.every(n=>Number.isFinite(n) && n>0 && n<150))) ||
        (p.treatment!==undefined && !suits(p.type,p.treatment))) return false
    exhibited.add(p.id)
    return true
  }
  for (const l of v.pages) {
    if (!record(l) || !validGuest(l.guest) || !count(l.day) || l.day<l.guest.day || l.day>l.guest.through || l.day>s.day ||
        !validPlate(l.exhibit,l.day) || !stamp(l.arms) || !label(l.arms.name) || !Object.hasOwn(dyes,l.arms.dye) ||
        !count(l.fame) || l.fame>7 || l.trust!==Number(!!l.guest.patron && !l.strikes)) return false
    if (l.strikes!==undefined) {
      if (!validStrikes(l.strikes) || l.score!==classScore(l.strikes) || l.sketch!==undefined) return false
    } else if (l.score!==undefined) return false
    const d=l.sketch
    if (d!==undefined && (!l.guest.patron || l.exhibit.type!==l.guest.type || !record(d) ||
        !count(d.slot) || d.slot>=l.exhibit.parts.length || ![2,7,3,8,4,9].includes(d.part) ||
        !s.discovery?.drawings.some(a=>a.type===l.exhibit.type && a.slot===d.slot && a.part===d.part))) return false
  }
  return v.guest===undefined || validGuest(v.guest) && v.guest.through>=s.day
}

export function validHouse(c:Career) {
  const s=c.shop!, g=s.grounds, h=c.house
  if (h===undefined && g===undefined) return true
  if (!s.shift || !s.discovery || !c.customers || !count(s.serial)) return false
  const date=(d:number)=>count(d) && d>0 && d<=s.day
  if (g!==undefined) {
    if (!record(g) || !Object.keys(g).every(k=>Object.hasOwn(property,k) || k==='display' || k==='belt') ||
        !Object.keys(property).every(k=>g[k]===undefined || date(g[k])) ||
        (g.mill ? !count(g.belt) || g.belt>beltLife : g.belt!==undefined) ||
        (g.estate && (!g.hall || g.estate<g.hall)) ||
        (g.hall ? !Array.isArray(g.display) || g.display.length>wallSize(s) ||
          new Set(g.display).size!==g.display.length || !g.display.every(id=>
            id!==(s.equipped?.id ?? s.equipped) && !s.sets?.some(set=>set.members.includes(id)) &&
            s.items.filter(p=>p.id===id).length===1 && wallPiece(s.items.find(p=>p.id===id)))
          : g.display!==undefined)) return false
  }
  if (h===undefined) return true
  if (!record(h) || !validVisitors(c) || !validGuild(c) || (h.dye!==undefined && !Object.hasOwn(dyes,h.dye)) || (h.name!==undefined && !legalName(h.name)) ||
      (h.news!==undefined && (!Array.isArray(h.news) || h.news.length>16 ||
        !h.news.every(n=>date(n?.day) && label(n.text)))) ||
      (h.dealings!==undefined && (!record(h.dealings) || !Object.entries(h.dealings).every(([k,v])=>
        town(k) && record(v) && (v.day===undefined || date(v.day)) && [v.won,v.help,v.taught].every(n=>n===undefined || count(n)) &&
        (v.taught??0)<=(v.help??0)))) ||
      (h.trade!==undefined && (!record(h.trade) || !Object.entries(h.trade).every(([k,row])=>
        String(+k)===k && family(+k) && record(row) && [row.made,row.sold,row.cost,row.takings].every(count))))) return false

  if (h.works!==undefined) {
    if (!record(h.works) || !Object.keys(h.works).every(k=>Object.hasOwn(sites,k))) return false
    for (const k of industries) {
      const w=h.works[k], site=sites[k]
      if (w===undefined) continue
      const material=(n:number)=>k==='pit'?n===2:k==='burn'?n===1:n===6 || n===7
      if (!record(w) || !date(w.bought) || !hasTrade(c,site.town) || ![w.runs,w.costs,w.wear,w.next].every(count) ||
          w.wear!==(w.runs ? (w.runs-1)%cycleLimit+1 : 0) || w.next<w.bought || w.next>s.day+7) return false
      const q=w.order, r=w.receipt
      if (r!==undefined && (!date(r?.day) || r.day<=w.bought || !count(r.count) || !r.count || r.count>24 ||
          !material(r.material) || ![0,1,2].includes(r.grade) || r.poor!==(r.grade===0))) return false
      if (q!==undefined && (!w.runs || !date(q?.day) || q.day<w.bought || q.day+7!==w.next ||
          q.due!==q.day+site.through || q.due<=s.day || !count(q.risk) || q.risk<5 || q.risk>65 ||
          typeof q.insured!=='boolean' || !material(q.material) ||
          q.cost!==site.hire+(q.insured?4:0)+(q.material===7?6:0)+(w.runs>1 && w.wear===1?overhead:0))) return false
    }
  }

  const {branches=[],cargo=[]}=h
  if (!Array.isArray(branches) || !Array.isArray(cargo) || cargo.length>(g?.depot?6:2) ||
      branches.length>seats.length || !branches.every(b=>b && town(b.town) && hasTrade(c,b.town) && Array.isArray(b.stock)) ||
      !cargo.every(v=>record(v)) || new Set(branches.map(b=>b.town)).size!==branches.length) return false
  if (!branches.length) return !cargo.length

  // A cart, a batch in the fire and a town shelf each take sole custody.
  // A receipt can be held twice only after repurchase, and a bought-back
  // heirloom is never eligible for freight.
  const held=new Set<number>()
  const hold=(p:{id?:number}|undefined)=>{if (p?.id) held.add(p.id)}
  for (const p of [...s.items,...groups(s).flat(),...collection(c)]) hold(p)
  for (const b of c.customers.buyers) hold(b.barter?.weapon)
  for (const e of s.discovery.exchanges ?? []) hold(e.weapon)
  for (const a of c.customers.stalls ?? []) hold(a.item)
  for (const a of c.shipments ?? []) hold(a.item)
  for (const d of s.shift.deliveries ?? []) for (const p of d.items ?? []) hold(p)
  for (const person of assistants) for (const q of worker(s,person).queue) {
    if (q.copyId) held.add(q.copyId)
    hold(q.item)
    for (const p of q.trade?.pieces ?? []) hold(p)
    for (const p of q.trade?.delivery?.pieces ?? []) hold(p)
  }
  function unique(id:number) {
    if (!count(id) || !id || id>s.serial || held.has(id) || id===(s.equipped?.id ?? s.equipped)) return false
    held.add(id)
    return true
  }
  const depot=(t:string)=>t===homeBase || branches.some(b=>b.town===t)
  function validLot(p:Lot) {
    return validPattern(p) && unique(p.id) && label(p.name) && count(p.value) && p.value>0 &&
      ranks.includes(p.quality) && p.tier===Math.max(...p.parts.map(grade)) && !p.returnDeal && !p.commission &&
      (p.masterId===undefined || count(p.masterId) && p.masterId>0 && p.masterId<p.id) &&
      (!p.branch || p.masterId && p.branch===p.origin?.forge) && date(p.origin?.day) && depot(p.origin?.forge) &&
      (p.treatment===undefined || suits(p.type,p.treatment)) && stages.every(k=>{
        const r=p.results?.[k]
        return r?.disposition==='continue' && Number.isFinite(r.score) && r.score>=0 && r.score<=100
      })
  }
  for (const b of branches) {
    if (!date(b.day) || !family(b.specialty) || typeof b.acquired!=='boolean' ||
        (b.forge!==undefined ? !date(b.forge) || b.forge<b.day : b.acquired || b.batch || b.wear || b.made) ||
        b.rent!==(b.acquired?17:b.forge?16:9) || (b.shut!==undefined && b.shut!==true) ||
        (b.debt!==undefined && (!b.shut || b.debt!==b.rent)) || b.paidThrough<b.day || b.paidThrough>s.day+6 ||
        (!b.shut && b.paidThrough<s.day) || ![b.price,b.paidThrough,b.wear,b.made,b.sold,b.cost,b.takings].every(count) ||
        b.wear>serviceLife || (b.last!==undefined && !label(b.last)) || !b.stock.every(validLot)) return false
    const q=b.batch
    if (q!==undefined && (!date(q?.ordered) || q.ordered<b.forge || !validPattern(q.drawing) || q.drawing.source!==undefined ||
        q.drawing.type!==b.specialty || !Array.isArray(q.ids) || !q.ids.length || q.ids.length>3 || q.ids.length>b.wear ||
        !q.ids.every((id,i)=>id>q.drawing.id && (!i || id===q.ids[i-1]+1) && unique(id)) ||
        !count(q.due) || q.due<=s.day || q.due>q.ordered+5 || typeof q.useBars!=='boolean' ||
        !count(q.cost) || q.cost<1 || !count(q.fault) || !count(q.fine) || q.fine+q.fault>100)) return false
    if (roomFor(c,b)<0) return false
  }
  return cargo.every(v=>v.from!==v.to && depot(v.from) && depot(v.to) && date(v.sent) && count(v.due) &&
    v.due>s.day && v.due<=v.sent+40 && count(v.paid) && v.paid>0 && count(v.risk) && v.risk>=2 && v.risk<=44 &&
    (v.delayed===undefined || v.delayed===true) && validLot(v.lot))
}
