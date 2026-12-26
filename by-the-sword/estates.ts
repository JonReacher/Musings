import { learning, settleCash } from './apprenticeship'
import { journeyState, type Kingdom } from './atlas/roads'
import type { Career, Piece } from './career'
import { post } from './cashbook'
import { availableStock } from './customer-trade'
import { draw, hasTrade, knows, learn } from './discovery'
import { withdrawBid } from './guild-staff'
import { houses, rival, seats } from './houses'
import { cashBid } from './merchant'
import { names } from './marks'
import { districts } from './roster'
import { collection } from './set-trade'
import { advanceWork } from './shift'
import { grade } from './smithy'
import { validPattern, type Pattern } from './specialists'
import { claimItem, reputation, type OrderRef } from './transactions'
import { trades } from './traditions'
import { stages } from './workpiece'
import type { Works } from './works'

export type Hand={
  won?:number; help?:number; day?:number; taught?:number
}
export type Lot=Piece & Required<Pick<Piece,'id'|'type'|'parts'|'value'|'quality'|'material'|'tier'>> & {
  origin?:{day:number; forge:string}; name:string; branch?:Kingdom; commission?:OrderRef
}
export type Batch={
  ordered:number; due:number; drawing:Pattern; ids:number[]
  useBars:boolean; cost:number; fault:number; fine:number
}
export type Branch={
  town:Kingdom; day:number; price:number; acquired:boolean; forge?:number; specialty:number
  // Rent is paid in advance. One missed rent shuts the doors and stops
  // the clock. An apprentice never comes back to years of compounded rent.
  rent:number; paidThrough:number; shut?:true; debt?:number
  stock:Lot[]; batch?:Batch; wear:number; made:number; sold:number; cost:number; takings:number
  last?:string
}
export const homeBase='River Gate'
export type Depot=Kingdom | typeof homeBase
export type Cargo={
  from:Depot; to:Depot; sent:number; due:number; paid:number; risk:number; lot:Lot
  delayed?:true
}
export type House={
  guild?:import('./guild-record').Guild
  visitors?:import('./visitors').Visitors
  name?:string; dye?:Dye
  dealings?:Partial<Record<Kingdom,Hand>>
  branches?:Branch[]; cargo?:Cargo[]; works?:Works
  news?:{day:number; text:string}[]
  trade?:Partial<Record<number,{made:number; cost:number; sold:number; takings:number}>>
}

export function houseName(c:Career) {
  return c.house?.name || (c.signature?(c.signature.initials?c.signature.initials+' · ':'')+names[c.signature.m]+' Smithy':'River Gate Smithy')
}
export const legalName=(value:string)=>typeof value==='string' && /^[\p{L}\p{N}][\p{L}\p{N} &’'-]{1,30}$/u.test(value)

export function readyHouse(c:Career) {
  const s=c.shop
  return !!(s?.shift && c.customers && s.discovery && !s.assistant && !learning(s) && c.signature)
}
export function visiting(c:Career,town:Kingdom) {
  const {current,underway}=journeyState(c.travel)
  return readyHouse(c) && !underway && current===town && hasTrade(c,town)
}
export const atHome=(c:Career)=>visiting(c,'Acworth')
export const district=(town:Kingdom)=>districts.find(d=>d.town===town)!.regionId
export const branch=(c:Career,town:Depot)=>c.house?.branches?.find(b=>b.town===town)
export const accessHouse=(c:Career)=>readyHouse(c) && !!(c.shop!.handForged || c.house || c.shop!.grounds || c.shop!.identity?.craft)
export const currentName=(c:Career,town:Kingdom)=>branch(c,town)?.acquired?houses[town].name:houseName(c)

export function renameHouse(c:Career,raw:string) {
  const value=raw.trim().replace(/\s+/g,' ')
  if (!accessHouse(c) || !atHome(c) || !legalName(value) || value===c.house?.name) return false
  ;(c.house ??= {}).name=value
  return true
}

export const dyes={
  madder:{label:'Madder red',cloth:'#913122',trim:'#efc469'},
  woad:{label:'Woad blue',cloth:'#1b4760',trim:'#ecce8c'},
  moss:{label:'Moss green',cloth:'#285342',trim:'#f6c759'},
  walnut:{label:'Walnut brown',cloth:'#4f2b1b',trim:'#ffd58f'},
  soot:{label:'Lamp black',cloth:'#262229',trim:'#e3d9c2'},
  saffron:{label:'Weld yellow',cloth:'#ad7022',trim:'#fff2c8'},
}
export type Dye=keyof typeof dyes
export const dyeCost=18
export function houseSign(c:Career) {
  const h=c.house
  if (!c.signature || !(h?.name || h?.dye || h?.branches?.length || c.shop?.grounds?.estate)) return
  return {name:houseName(c),dye:h?.dye??'madder',...c.signature}
}
export function paintSign(c:Career,dye:Dye) {
  if (!accessHouse(c) || !atHome(c) || !Object.hasOwn(dyes,dye) || c.silver<dyeCost || houseSign(c)?.dye===dye) return false
  ;(c.house ??= {}).dye=dye
  post(c,'investments',-dyeCost,'The sign painter · '+dyes[dye].label)
  recordHouse(c,dyes[dye].label+' for the house colours.')
  advanceWork(c,45)
  return true
}

export function recordHouse(c:Career,text:string) {
  const h=c.house ??= {}
  ;(h.news ??= []).unshift({day:c.shop!.day,text})
  h.news.length=Math.min(16,h.news.length)
}

export function ledgerLine(c:Career,type:number) {
  const h=c.house ??= {}
  return ((h.trade ??= {})[type] ??= {made:0,cost:0,sold:0,takings:0})
}

export function notice(c:Career) {
  const s=c.shop!, h=c.house
  if (!h) return ''
  const arrears=h.branches?.find(b=>b.debt)
  if (arrears) return arrears.town+' shuttered · '+arrears.debt+' silver owed'
  const due=h.branches?.filter(b=>!b.shut && b.paidThrough<=s.day+1)
    .sort((a,b)=>a.paidThrough-b.paidThrough)[0]
  if (due) return due.town+' rent · '+due.rent+' due on day '+(due.paidThrough+1)
  const guest=h.visitors?.guest
  if (guest) return guest.person+' · At the Hall through day '+guest.through
  const fair=h.guild?.call
  if (fair) return fair.town+' · Guild proving through day '+fair.through
  const student=h.guild?.proofs.find(p=>p.school && !p.school.graduate &&
    (p.school.study?.ready??p.school.letter)<=s.day)
  if (student) return student.call.town+' · '+(student.school!.study?'Strike a new mark':'A letter from the school')
  const last=h.news?.[0]
  return last && last.day>=s.day-1 ? last.text : ''
}

export function originals(c:Career,type?:number) {
  const s=c.shop!
  const seen=new Set()
  // A copy never becomes a master, even when it is sold through a different
  // workshop. A proper pattern survives sale, display and change of owner.
  return [...s.items,...collection(c)].filter((p:Lot)=>{
    if (!p.id || seen.has(p.id) || p.masterId || (type!=null && p.type!==type) ||
        (p.quality!=='Fine' && p.quality!=='Masterwork') || !validPattern(p) || p.origin?.forge!=='River Gate' ||
        stages.some(k=>!p.results?.[k] || p.results[k]?.assistant || p.results[k]?.disposition!=='continue')) return false
    seen.add(p.id)
    return true
  }) as Lot[]
}

export function trace(p:Lot):Pattern {
  const {id,type,parts,material,m,initials,plan}=p
  // A source billet or a rare inlay is another individual purchase. Only
  // dimensions, fittings and the original seal travel with the drawing.
  return structuredClone({id,type,parts,material,m,initials,...(plan && {plan})})
}

export function localSmith(c:Career,town:Kingdom) {
  if (!visiting(c,town)) return
  const s=c.shop!, other=rival(c,town)
  const {type,slot}=trades[town]
  const relation=c.house?.dealings?.[town]
  const free=relation?.day==null || Math.floor((relation.day-1)/14)<other.term
  const models=originals(c,type)
  const known=models.length>0
  // One exchange per fortnight. This is a same-day bid on finished stock,
  // not an order that can be accepted and fulfilled later.
  const stock=other.busy && !other.owned && free ? availableStock(c,type).filter(p=>!p.masterId) : []
  const goods=stock.flatMap(item=>{
    const offer=cashBid(c,item,district(town))
    if (!offer.remaining) return []
    const bonus=Math.max(3,Math.round(item.value*.17))
    return [{id:item.id,base:offer.price,bonus,price:offer.price+bonus}]
  })
  const preferred=draw(c.customers!.seed,other.term,5610+seats.indexOf(town))<.5
  const craft=[...(preferred?[2,7,3,8,4,9]:[7,2,8,3,9,4]),5].find(n=>!knows(s,type,slot,n))
  const part=!other.owned && free && known && craft && grade(craft)<=Math.min(5,2+(relation?.help??0)) ? craft : undefined
  const fee=part?[0,0,27,72,164,340][grade(part)]:0
  const teach=part && {part,slot,type,fee,model:models[0].id}
  return {town,other,free,known,day:s.day,goods,teach}
}

type Bid=NonNullable<ReturnType<typeof localSmith>>
export function collaborate(c:Career,q:Bid,id?:number) {
  if (JSON.stringify(localSmith(c,q.town))!==JSON.stringify(q)) return false
  const s=c.shop!, {town,other,teach}=q
  let line:string
  if (id!=null) {
    const offer=q.goods.find(v=>v.id===id)
    if (!offer) return false
    const p=claimItem(s,id)
    if (!p) return false
    settleCash(c,p,district(town))
    post(c,'sales',offer.bonus,other.smith+' · rush premium #'+id)
    const receipt=c.cashSales?.find(x=>x.id===id)
    if (receipt) receipt.paid=offer.price
    line=other.smith+' paid '+offer.price+' silver for #'+id+' to clear the rush.'
  } else {
    if (!teach || c.silver<teach.fee ||
        !learn(s,teach.type,teach.slot,teach.part,other.smith+' · '+town+' · '+teach.fee+' silver · after #'+teach.model)) return false
    post(c,'investments',-teach.fee,other.smith+' · lesson at '+other.name)
    line='Shared #'+teach.model+' with '+other.smith+' and took home a drawing.'
  }
  const h=c.house ??= {}
  const hand=(h.dealings ??= {})[town] ??= {}
  hand.help=(hand.help??0)+1
  hand.day=s.day
  if (id==null) hand.taught=(hand.taught??0)+1
  recordHouse(c,line)
  advanceWork(c,id==null?90:30)
  return true
}

export const forgePrice=380

export function premises(c:Career,town:Kingdom) {
  if (!visiting(c,town)) return
  const s=c.shop!, b=branch(c,town), other=rival(c,town)
  const standing=reputation(c,district(town))
  const fame=s.identity?.overall ?? 0
  const base=220+seats.indexOf(town)*20
  const backing=standing>0 || !!other.help || !!s.commerce?.carriers?.[town]?.bond || !!b
  const eligible=s.handForged>=6 && fame>=30 && backing
  const shop=!b && eligible ? {price:base,rent:9} : undefined
  // The former owner teaches a conventional high-tier fitting. The local
  // master's unique counterpart still requires a personal exchange.
  const {type,slot}=trades[town]
  const part=[5,9,4,8,3,7,2].find(id=>!knows(s,type,slot,id))
  const allowed=eligible && fame>=90 && s.handForged>=18 && (other.help || standing>=3 || !!b)
  const price=Math.max(380,base+480+4*other.prestige-25*Math.min(other.help,4)-(b?.price ?? 0))
  const buy=allowed && other.retiring && !other.owned && !b?.batch && !b?.debt && !b?.shut ?
    {price,rent:17,part} : undefined
  const expand=b && !b.forge && !b.debt && !b.shut ? {price:forgePrice,rent:16}:undefined
  return {town,day:s.day,other,standing,fame,backing,shop,buy,expand,hand:s.handForged}
}

export type Deed='shop'|'buy'|'expand'
type Property=NonNullable<ReturnType<typeof premises>>
export function establish(c:Career,q:Property,kind:Deed) {
  if (!['shop','buy','expand'].includes(kind) || JSON.stringify(premises(c,q.town))!==JSON.stringify(q)) return false
  const terms=q[kind]
  if (!terms || c.silver<terms.price) return false
  const {town,other}=q, h=c.house ??= {}
  let b=branch(c,town)
  if (!b) {
    b={town,day:q.day,price:0,acquired:false,specialty:other.type,rent:terms.rent,
      paidThrough:q.day+6,stock:[],wear:0,made:0,sold:0,cost:0,takings:0}
    ;(h.branches ??= []).push(b)
  }
  b.price+=terms.price
  b.rent=terms.rent
  if (kind!=='shop') b.forge=q.day
  if (kind==='buy') {
    b.acquired=true
    withdrawBid(c,town)
    b.wear=0
    b.specialty=other.type
    if (q.buy?.part) learn(c.shop!,other.type,trades[town].slot,q.buy.part,other.smith+' · took over '+other.name)
  }
  const title=kind==='buy'?other.name:kind==='shop'?'Shop lease':'Workshop'
  post(c,'investments',-terms.price,town+' · '+title)
  recordHouse(c,town+' · '+title+' under your mark. Next rent on day '+(b.paidThrough+1)+'.')
  advanceWork(c,120)
  return true
}
