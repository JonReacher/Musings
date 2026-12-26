import type { Career, Piece } from './career'
import { types, type Shop } from './smithy'
import { familyOrder } from './craft'
import { profiles } from './roster'
import { treatment } from './rare-stock'

// Technical experience belongs to the hand. A public example is a small
// observation, never another weapon in stock or a claim on its owner.
export type Example = {
  id:number; day:number; type:number; tier:number; parts:number[]
  treatment?:string; exceptional:boolean
}
type ShopRecord={sold:number; fine:number; rough:number; confidence:number}
type Discipline = { made:number; renown:number; ordinary:number; example?:Example; house?:ShopRecord }
export type Identity = {
  overall:number; craft:number; reliability:number; prestige:number
  utility:number; families:Discipline[]
  hand:number[]; seen:{type:number;gain:number}[]
  recent:{day:number; reason:string; change:number}[]
}

export function identity(overall=0):Identity {
  return {overall,craft:0,reliability:0,prestige:0,utility:0,recent:[],hand:[],seen:[],
    families:familyOrder.map(()=>({made:0,renown:0,ordinary:0}))}
}

export function restoreIdentity(state:Career) {
  const s=state.shop!
  // A regional name is evidence of recognition, not of a particular
  // speciality. Don't replay receipts, grants or earlier staff production.
  return s.identity ??= identity(Math.max(0,s.shift?.rep ?? 0,...Object.values(state.regions ?? {})))
}

export function practice(s:Shop,type:number) {
  return Math.min(4,Math.floor((s.identity?.families[type]?.made ?? 0)/4))
}

// A veteran can change direction in the same span as a newer smith.
// Rolling evidence drives the two labels, lifetime totals keep their value.
export const focusWindow=32
export function personalFinish(state:Career,type:number) {
  const p=restoreIdentity(state)
  p.families[type].made++
  p.hand.push(type)
  if (p.hand.length>focusWindow) p.hand.shift()
}

function recognise(p:Identity,type:number,amount:number) {
  const f=p.families[type]
  const gain=Math.max(-f.renown,amount)
  f.renown+=gain
  p.seen.push({type,gain})
  if (p.seen.length>focusWindow) p.seen.shift()
}

export function distinction(s:Shop,field:'made'|'renown') {
  const p=s.identity
  if (!p) return
  const scores=familyOrder.map(()=>0)
  if (field==='made') for (const type of p.hand) scores[type]++
  else for (const {type,gain} of p.seen) scores[type]+=gain
  const [first,second]=familyOrder.slice().sort((a,b)=>scores[b]-scores[a])
  if (scores[first] < 2*scores[second]) return
  if (field==='made') return scores[first]>=8 ? first : undefined
  if (scores[first]>=16 && p.seen.filter(e=>e.type===first && e.gain>0).length>=4) return first
}

// Every signed family benefits from a good name. Two sound stock sales
// clear the small uncertainty discount even for a lifelong specialist.
export function markRate(s:Shop,type:number) {
  const p=s.identity
  if (!p || !p.families[type]) return 0
  const lead=distinction(s,'renown')
  const known=p.families[type].renown
  const doubt=lead!=null && lead!==type ? Math.max(0,4-known) : 0
  return Math.min(4,Math.floor(p.overall/40))+Math.min(8,Math.floor(known/12))-doubt
}

// A delegated sale can establish the house's consistency. It cannot
// train the founder or put a shop copy in the founder's portfolio.
export const houseWork=(item:Piece)=>!!item.masterId ||
  !!(item.results?.hammer?.assistant || item.results?.quench?.assistant || item.results?.grind?.assistant)
export const personalWork=(item:Piece)=>!houseWork(item) &&
  ['hammer','quench','grind'].every(k=>Number.isFinite(item.results?.[k]?.score))
export function houseRate(s:Shop,type:number) {
  const confidence=s.identity?.families[type]?.house?.confidence ?? 0
  return Math.min(9,Math.floor(markRate(s,type)/3)+Math.floor(confidence/5))
}
function scoreHouse(f:Discipline,delta:number,quality?:string) {
  const h=f.house ??= {sold:0,rough:0,fine:0,confidence:0}
  if (quality) {
    h.sold++
    if (quality==='Fine') h.fine++
    if (quality==='Rough') h.rough++
  }
  h.confidence=Math.min(30,Math.max(-45,h.confidence+delta))
}

function note(s:Shop,reason:string,amount:number) {
  const p=s.identity!
  const change=Math.max(-p.overall,amount)
  p.overall+=change
  p.recent.unshift({day:s.day,reason,change})
  p.recent.length=Math.min(p.recent.length,8)
  return change
}

// Only settled promises count. A preview, a failed inspection, a
// refusal or a lost blank has no public audience.
export function brokenPromise(state:Career,reason:string) {
  const p=restoreIdentity(state)
  p.reliability=Math.max(0,p.reliability-3)
  p.prestige=Math.max(0,p.prestige-1)
  return note(state.shop!,reason,-4)
}

export function utilityTrade(state:Career,count:number,order=false) {
  const p=restoreIdentity(state)
  const credit=(n:number)=>Math.min(6,n+Math.min(2,n))
  const change=credit(p.utility+count)-credit(p.utility)
  p.utility+=count
  if (order) p.reliability++
  if (change || order) note(state.shop!,order?'Village order':'Tools sold',change)
}

export function publicWork(state:Career,item:Piece,client?:string,order=false,late=false) {
  if (!item.id || item.m==null || item.returnDeal || item.type==null || !item.parts || client==='wren') return 0
  const s=state.shop!, p=restoreIdentity(state)
  const family=p.families[item.type]
  if (!family) return 0
  const who=client && profiles.get(client)
  const label=types[item.type].toLowerCase()+' #'+item.id+(who ? ' · '+who.name : '')
  if (houseWork(item)) {
    if (!['Rough','Common','Fine'].includes(item.quality!)) return 0
    scoreHouse(family,item.quality==='Rough'?-10:item.quality==='Fine'?2:1,item.quality)
    if (late) return brokenPromise(state,'Late · '+label)
    if (order) p.reliability++
    return 0
  }
  if (late || item.quality==='Rough') {
    recognise(p,item.type,-2)
    if (item.quality==='Rough') p.craft=Math.max(0,p.craft-2)
    return late ? brokenPromise(state,'Late · '+label) : note(s,'Rough work · '+label,-2)
  }
  if (!['Common','Fine','Masterwork'].includes(item.quality!)) return 0
  const tier=item.tier ?? 1
  const personal=personalWork(item)
  const exceptional=personal && item.quality==='Masterwork'
  const rare=treatment(item.treatment)
  const advanced=tier>=3
  const quality=exceptional ? 5 : personal && item.quality==='Fine' ? 2 : 0
  const patron=order && who && (who.household || who.purse>=140) ? 3 : 0
  const notable=personal && (exceptional || advanced || !!rare)
  const distinction=notable ? (exceptional ? 2 : 0)+(advanced ? tier-1 : 0)+(rare ? 1+Math.floor(rare.work/2) : 0) : 0
  const ordinary=!notable && tier===1 && !quality && !patron
  const base=ordinary ? Math.max(0,2-Math.floor(family.ordinary++/2)) : 2
  recognise(p,item.type,ordinary ? (base || Number(family.ordinary%3===0)) : 2+quality+distinction)
  p.craft+=quality
  if (order) p.reliability++
  p.prestige+=distinction+(personal ? patron : 0)
  if (notable) family.example={id:item.id,type:item.type,parts:[...item.parts],tier,day:s.day,
    exceptional,...(rare && {treatment:item.treatment})}
  const credit=[item.quality,rare?.name,advanced?'Tier '+tier:''].filter(Boolean).join(' · ')
  return note(s,credit+' '+label,base+quality+distinction+(order && !ordinary ? 2 : 0)+(personal ? patron : 0))
}

// Record only the net change once a report or a public response is settled.
// No second sale, craft practice or guild point follows from a story.
export function acclaim(state:Career,item:Piece,amount:number,label:string) {
  if (!item.id || item.type==null || !amount) return 0
  const p=restoreIdentity(state)
  if (!p.families[item.type]) return 0
  if (houseWork(item)) {
    scoreHouse(p.families[item.type],amount)
    return 0
  }
  recognise(p,item.type,Math.sign(amount)*Math.ceil(Math.abs(amount)/2))
  if (Math.abs(amount)>=3) p.prestige=Math.max(0,p.prestige+Math.sign(amount))
  return note(state.shop!,label+' · #'+item.id,amount)
}

// These are the existing one-shot reports, settled on the shared clock.
export function witnessedResult(state:Career,id:number,win:boolean,source:string) {
  const p=restoreIdentity(state)
  recognise(p,0,win?2:-1)
  p.prestige=Math.max(0,p.prestige+(win?2:-1))
  note(state.shop!,source+' · #'+id+(win?' won':' lost'),win?4:-2)
}
