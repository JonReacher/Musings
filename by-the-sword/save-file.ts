import { validSketches } from './sketches'
import { validHouse } from './house-save'
import { validStaff } from './guild-staff'
import { validEchoes } from './echo-save'
import { validContracts } from './contracts'
import { validMetallurgy } from './metallurgy'
import { validCommerce } from './commerce'
import { names as towns } from './atlas/roads'
import { focusWindow } from './identity'
import type { Visit } from './relationships'
import { trades } from './traditions'
import { suits, treatment } from './rare-stock'
import { commissionLimit } from './commission-slots'
import { districts } from './roster'
import { fullStanding, weeklyLimit } from './progression'
import { validReturns } from './returns'
import { validSeasons } from './seasons'
import { validShowings } from './influence'
import { validCargo } from './cargo-save'
import { validSpecialists } from './specialists'
import { saveVersion, type Career } from './career'
import { nextNeed, validNetwork } from './customers'
import { materials, slots, type Shop } from './smithy'
import { names } from './marks'
import { stages } from './workpiece'

export type SaveSlot = { name:string; date:number; data:Career }
const game = 'By The Sword'
const format = 1
export const maxSaveBytes = 10 * 1024 * 1024

// Only one snapshot travels. The career keeps its own version for normal migrations.
export function serializeSave({name, date, data}:SaveSlot) {
  return JSON.stringify({game, format, name, date, data})
}

function record(value:unknown) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

// Workshop views embed game-authored text in HTML and double-quoted attributes.
// File metadata is separate. The preview displays the slot name with textContent.
function safeData(value:unknown, depth = 0):boolean {
  if (depth > 40) return false
  if (typeof value === 'string') return !/[<>"]/.test(value)
  if (typeof value === 'number') return Number.isFinite(value)
  if (Array.isArray(value)) return value.every(v=>safeData(v,depth+1))
  if (value && typeof value === 'object') return Object.entries(value).every(([key,v]) =>
    !['__proto__','constructor','prototype'].includes(key) && !/[<>"]/.test(key) && safeData(v,depth+1))
  return true
}

const whole = (n:number) => Number.isSafeInteger(n) && n >= 0
const records = (a:unknown) => Array.isArray(a) && a.every(record)
// lots() fills one entry per unit, even in earlier saves without graded stock.
const inventory = (a:unknown, length:number) => Array.isArray(a) && a.length === length &&
  a.every(n=>whole(n) && n <= 1_000_000)

function validWork(group:Shop['pending']) {
  return Array.isArray(group) && group.every(p=>record(p) && whole(p.id) && slots[p.type] &&
    Array.isArray(p.parts) && p.parts.length === slots[p.type].length && p.parts.every(whole) &&
    (p.treatment===undefined || suits(p.type,p.treatment)) && stages.includes(p.stage) && record(p.results) && record(p.challenges?.[p.stage]))
}

function validProgress(c:Career) {
  const time = n => Number.isFinite(n) && n>=0
  if (c.playMs !== undefined && !time(c.playMs)) return false
  const m = c.milestones
  if (m === undefined) return true
  const observed = n => n === null || (time(n) && n <= (c.playMs ?? 0))
  return record(m) && [m.designMs,m.renownMs,m.tierOpenedMs].every(times =>
    record(times) && Object.entries(times).every(([k,v])=>/^[1-5]$/.test(k) && observed(v))) &&
    [m.smithing100Ms,m.renown100Ms].every(v=>v===undefined || observed(v))
}

function validShop(s:Shop) {
  if (s.xpCurve !== undefined && (s.xpCurve !== 1 || !whole(s.handForged))) return false
  if (s.legacyDesigns !== undefined && typeof s.legacyDesigns !== 'boolean') return false
  if (s.priorStanding !== undefined && (!whole(s.priorStanding) || s.priorStanding>fullStanding)) return false
  const week = s.standingWeek
  if (week !== undefined && (!record(week) || !whole(week.week) || week.week>Math.floor((s.day-1)/7) ||
      !record(week.earned) || !Object.values(week.earned).every(n=>whole(n) && n<=weeklyLimit))) return false
  if (!whole(s.day) || s.day < 1 || !whole(s.xp) || !whole(s.end) || !Number.isFinite(s.stamina) ||
      !inventory(s.stock,materials.length) || !records(s.items)) return false
  if (!Array.isArray(s.parts) || !s.parts.length || s.parts.length > slots.length ||
      !s.parts.every((family,i)=>Array.isArray(family) && family.length === slots[i].length &&
        family.every(row=>Array.isArray(row) && row.length && row.every(whole)))) return false
  if (s.apprentice?.nellVisit !== undefined && !whole(s.apprentice.nellVisit)) return false
  if (s.apprentice?.lessonCredit !== undefined && typeof s.apprentice.lessonCredit !== 'boolean') return false
  if (s.pending !== undefined && !validWork(s.pending)) return false
  if (s.held !== undefined && (!Array.isArray(s.held) || !s.held.every(validWork))) return false
  if (s.lots !== undefined && (!Array.isArray(s.lots) || s.lots.length !== materials.length+2 ||
      !s.lots.every(Array.isArray))) return false
  const x = s.shift
  return x === undefined || (record(x) && Number.isFinite(x.minute) && x.minute >= 0 && x.minute < 1440 &&
    (x.justWoke === undefined || typeof x.justWoke === 'boolean') &&
    inventory(x.goods,2) && Array.isArray(x.relations) && records(x.orders) && records(x.queue))
}

function validIdentity(c:Career) {
  const s=c.shop!, p=s.identity
  const date=(n:number)=>whole(n) && n>0 && n<=s.day
  const label=(v:string)=>typeof v==='string' && v.length<=300
  if (p!==undefined && (!record(p) || ![p.overall,p.craft,p.prestige,p.utility,p.reliability].every(whole) ||
      !Array.isArray(p.hand) || p.hand.length>focusWindow || !p.hand.every(t=>whole(t) && t<slots.length) ||
      !records(p.seen) || p.seen.length>focusWindow || !p.seen.every(e=>whole(e.type) && e.type<slots.length && Number.isSafeInteger(e.gain)) ||
      !records(p.recent) || p.recent.length>8 ||
      !p.recent.every(r=>date(r.day) && label(r.reason) && Number.isSafeInteger(r.change)) ||
      !records(p.families) || p.families.length!==slots.length || !p.families.every((f,type)=>{
        const e=f.example, h=f.house
        if (h!==undefined && (!record(h) || ![h.sold,h.fine,h.rough].every(whole) || h.rough+h.fine>h.sold ||
            !Number.isInteger(h.confidence) || h.confidence>30 || h.confidence< -45)) return false
        return [f.made,f.ordinary,f.renown].every(whole) && (e===undefined ||
          record(e) && whole(e.id) && e.id>0 && date(e.day) && e.type===type && typeof e.exceptional==='boolean' &&
          whole(e.tier) && e.tier>0 && e.tier<=5 && Array.isArray(e.parts) && e.parts.length===slots[type].length &&
          e.parts.every(n=>whole(n) && n>0 && n<=10) && (e.treatment===undefined || suits(type,e.treatment)))
      }))) return false
  function visit(v:Visit,type:number) {
    const d=v?.lesson
    return record(v) && label(v.reason) && label(v.line) && whole(v.funds) && v.funds>0 &&
      whole(v.premium) && v.premium<=21 && (v.itemId===undefined || whole(v.itemId) && v.itemId>0) &&
      (v.gift===undefined || v.itemId && !d && suits(type,v.gift)) &&
      (d===undefined || v.itemId && record(d) && whole(d.type) && whole(d.slot) && slots[d.type]?.[d.slot] &&
        d.part===10 && !Object.values(trades).some(t=>t.type===d.type && t.slot===d.slot))
  }
  const claimed=new Set(s.items.map(i=>i.id))
  for (const b of c.customers?.buyers ?? []) {
    const {traits:t,barter,met}=b, terms=b.accepted?.terms
    if (t!==undefined && (!record(t) || !treatment(t.material) || ![0,1].includes(t.style) ||
        ![t.risk,t.loyalty,t.ambition,t.generosity].every(n=>whole(n) && n<=3))) return false
    if (met!==undefined && (!record(met) || !date(met.day) || !label(met.reason))) return false
    if (b.visit!==undefined && (!b.enquiry || b.accepted || b.copyOffer || !visit(b.visit,nextNeed(b).type))) return false
    if (terms?.visit!==undefined && (!visit(terms.visit,terms.need.type) || terms.visit.funds!==terms.budget)) return false
    if (barter!==undefined) {
      const id=barter?.weapon?.id
      if (!date(barter?.day) || !id || !whole(id) || claimed.has(id) || barter.weapon.quality!=='Masterwork') return false
      claimed.add(id)
    }
  }
  return true
}

function validEconomy(c:Career) {
  const {mail,shop} = c
  const date = d=>whole(d) && d>0 && d<=shop!.day
  if (mail!==undefined && (!record(mail) || !date(mail.day) ||
      !records(mail.letters) || mail.letters.length>commissionLimit ||
      new Set(mail.letters.map(l=>l.index)).size!==mail.letters.length ||
      mail.letters.some(l=>!date(l.day) || !whole(l.index) || l.index>9) ||
      (mail.returnAfter!==undefined && mail.returnAfter!==7 && mail.returnAfter!==14) ||
      (mail.returned!==undefined && (!record(mail.returned) || !date(mail.returned.day) ||
        mail.returned.day>mail.day || !whole(mail.returned.count) || mail.returned.count<1 || mail.returned.count>commissionLimit)) ||
      (mail.pair!==undefined && !date(mail.pair)))) return false
  if (c.customers?.buyers.some(b=>b.enquiry!==undefined && !date(b.enquiry))) return false
  const book=shop!.discovery
  if (book!==undefined) {
    const source=r=>date(r.day) && typeof r.from==='string' && r.from.length<=250
    if (!record(book) || !whole(book.seed) || book.seed>0xffffffff || !whole(book.studies) ||
        !records(book.rights) || book.rights.length>towns.length ||
        !book.rights.every(r=>towns.includes(r.town) && source(r)) ||
        new Set(book.rights.map(r=>r.town)).size!==book.rights.length ||
        !['Acworth','Wulfhamstead'].every(t=>book.rights.some(r=>r.town===t)) ||
        !records(book.drawings) || book.drawings.length>210 ||
        !book.drawings.every(d=>source(d) && whole(d.type) && whole(d.slot) && whole(d.part) && d.part>0 && d.part<=10 &&
          shop!.parts[d.type]?.[d.slot]?.includes((d.part-1)%5+1)) ||
        new Set(book.drawings.map(d=>[d.type,d.slot,d.part].join('/'))).size!==book.drawings.length ||
        !record(book.supplies) || !Object.entries(book.supplies).every(([id,n])=>treatment(id) && whole(n) && n<=1000000) ||
        !record(book.claimed) || !Object.entries(book.claimed).every(([id,n])=>
          (towns.some(t=>t===id) || /^patron-(1|4|8)$/.test(id)) && date(n)) ||
        (book.exchanges!==undefined && (!records(book.exchanges) || book.exchanges.length>towns.length ||
          !book.exchanges.every(e=>date(e.day) && towns.includes(e.town) && whole(e.weapon?.id))))) return false
  }
  const pressure = shop!.pressure
  return pressure===undefined || (record(pressure) && Object.entries(pressure).every(([key,p])=>
    districts.some(d=>key.startsWith(d.regionId+'/')) && /^[^/]+\/[0-7]$/.test(key) &&
    record(p) && date(p.day) && whole(p.sold) && p.sold<=5))
}

function validCareer(c:Career) {
  if (!record(c) || !safeData(c) || !validProgress(c) ||
      (c.version !== undefined && (!whole(c.version) || c.version > saveVersion)) ||
      !whole(c.count) || !whole(c.skill) || !whole(c.silver) || !whole(c.finish) || c.finish > 2 ||
      typeof c.royal !== 'boolean' || !records(c.archive) ||
      (c.signature !== null && (!whole(c.signature?.m) || !names[c.signature.m] || typeof c.signature.initials !== 'string')) ||
      (c.customers !== undefined && !validNetwork(c.customers))) return false
  // The prototype collection predates the first workshop.
  if (c.shop === undefined) return c.version === undefined && c.archive.length > 0 && c.succession === undefined
  return record(c.shop) && validShop(c.shop) && validIdentity(c) && validEconomy(c) && validSeasons(c.shop) && validShowings(c) && validSpecialists(c.shop) && validCargo(c) && validHouse(c) && validSketches(c) && validMetallurgy(c) && validCommerce(c) && validContracts(c) && validStaff(c) && validEchoes(c) && validReturns(c)
}

export function parseSave(text:string):SaveSlot {
  const file = JSON.parse(text)
  if (file?.game !== game || file.format !== format ||
      typeof file.name !== 'string' || !file.name.trim() || file.name.length > 48 ||
      !whole(file.date) || !validCareer(file.data)) throw Error('Invalid or unsupported save')
  return {name:file.name, date:file.date, data:file.data}
}

export function downloadSave(slot:SaveSlot) {
  const blob = new Blob([serializeSave(slot)], {type:'application/json'})
  // Leave a backup available even if this version cannot reopen it.
  if (blob.size > maxSaveBytes && !window.confirm(
    'This save exceeds the 10 MiB import limit. You can keep a copy, but this version cannot load it. Download for archival use?'
  )) return
  const link = document.createElement('a')
  const slug = slot.name.replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'') || 'save'
  const day = slot.data.shop?.day
  link.download = 'by-the-sword-' + slug + (day ? '-day-'+day : '') + '.json'
  const url = URL.createObjectURL(blob)
  try {
    link.href = url
    document.body.append(link)
    link.click()
    return link.download
  } finally {
    link.remove()
    setTimeout(()=>URL.revokeObjectURL(url), 1000)
  }
}

// Render an empty live region immediately after each download button. Updating
// only that region keeps the save list, focus and storage warnings intact.
export const downloadStatus = '<span class="downloadStatus" role="status" aria-atomic="true"></span>'

export function onDownload(snapshot:()=>SaveSlot|Promise<SaveSlot>) {
  let label: string
  return async function(this:HTMLButtonElement) {
    const status = this.nextElementSibling!
    label ??= this.textContent!
    this.focus({preventScroll:true})
    try {
      const result=snapshot()
      if (result instanceof Promise) status.textContent='Opening save…'
      const slot=result instanceof Promise?await result:result
      if (!this.isConnected) return
      const filename = downloadSave(slot)
      this.textContent = label
      status.textContent = !filename ? 'Download cancelled. The save exceeds the 10 MiB import limit.' : 'Download requested. Check your browser’s downloads.\n' + filename
    } catch {
      this.textContent = 'Retry download'
      status.textContent = 'Could not request the download. Try again.'
    }
    status.scrollIntoView({block:'nearest'})
  }
}
