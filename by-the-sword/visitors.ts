import type { Kingdom } from './atlas/roads'
import type { Career, Piece, Signature } from './career'
import { post } from './cashbook'
import { lots } from './craft'
import { draw, knows, learn } from './discovery'
import { openClaim } from './echo-witness'
import { atHome, houseSign, legalName, recordHouse, type Dye, type Lot } from './estates'
import { acclaim } from './identity'
import { spareStamina } from './opening'
import { partName } from './partNames'
import { appearance } from './provenance'
import { districts, profiles } from './roster'
import { collection } from './set-trade'
import { seasonDays } from './seasons'
import { advanceWork } from './shift'
import { types } from './smithy'
import { calendarMinute } from './transactions'

export type Guest={
  day:number; through:number; ref:string; purchase:number; person:string; town:Kingdom
  patron?:string; sold:number; type:number
}
export type Exhibit=Signature & {
  id:number; type:number; parts:number[]; f:number; treatment?:string; name:string
  drawn?:number[]; wear:number; day:number; quality:string; tier:number; material:number
  returned?:true; sketch?:number; scores:number[]
}
export type Leaf={
  guest:Guest; exhibit:Exhibit; day:number; arms:Signature & {name:string; dye:Dye}
  fame:number; trust:number; sketch?:{slot:number; part:number}
  strikes?:number[]; score?:number
}
export type Visitors={next:number; guest?:Guest; pages:Leaf[]}
export const guestDays=12
export const supper={fee:48,minutes:120}
export const classCost={fee:12,energy:12,minutes:150}

export function unshown(c:Career) {
  const s=c.shop!, known=new Set(c.house?.visitors?.pages.map(p=>p.exhibit.id))
  return (s.grounds?.display ?? []).flatMap(id=>{
    const p=s.items.find(i=>i.id===id)
    return p && !known.has(id)?[p as Lot]:[]
  })
}

// A visitor remembers a real purchase even if its owner has changed. A
// market delegation can call on a solitary smith who never took an order.
export function witness(p:Piece,day:number):Guest|undefined {
  if (!p.id || !p.day || p.day>day-4 || !p.dealId || p.type==null || !p.client || p.masterId ||
      (!p.paid && !p.firstOwner)) return
  const record=p.patronId && profiles.get(p.patronId)
  const town=districts.find(d=>d.regionId===p.regionId)?.town || (record && record.town) || 'Acworth'
  return {day,through:day+guestDays-1,ref:p.dealId,purchase:p.id,
    person:p.dealId.startsWith('cash-')?'The factors of '+town:p.client,town,
    ...(record && {patron:p.patronId}),sold:p.day,type:p.type}
}

export function advanceVisitors(c:Career) {
  const s=c.shop!, day=s.day, estate=s.grounds?.estate
  if (!estate || !c.customers || day<=estate) return
  const v=(c.house ??= {}).visitors ??= {next:day,pages:[]}
  if (v.guest && day>v.guest.through) {
    recordHouse(c,v.guest.person+' left word at the gate. Another season, perhaps.')
    delete v.guest
  }
  if (v.guest || day<v.next) return
  const seed=c.customers.seed, wall=unshown(c)
  v.next=day+5
  if (!wall.length || draw(seed,day,3911)>.78) return
  const claims=new Set(c.echoes?.letters.filter(openClaim).map(e=>e.id))
  const past=new Set(v.pages.map(p=>p.guest.purchase))
  const recent=new Set(v.pages.slice(-3).map(p=>p.guest.person))
  const types=new Set(wall.map(p=>p.type))
  const buyers=new Map<string,{guest:Guest; weight:number}>()
  for (const p of collection(c)) {
    if (past.has(p.id) || claims.has(p.id)) continue
    const guest=witness(p,day)
    if (!guest) continue
    const weight=(guest.patron?2:0)+Number(types.has(guest.type))*2+
      Number(wall.some(i=>i.id===p.id))*6+Number(!!p.honor)+Number(!recent.has(guest.person))*3+
      draw(seed,day,p.id+3950)
    if ((buyers.get(guest.person)?.weight??-1)<weight) buyers.set(guest.person,{guest,weight})
  }
  const best=[...buyers.values()].sort((a,b)=>b.weight-a.weight).slice(0,3)
  if (!best.length) return
  const {guest}=best[Math.floor(draw(seed,day,3922)**2*best.length)]
  v.guest=guest
  v.next=day+seasonDays+Math.floor(draw(seed,day,3923)*15)
  recordHouse(c,guest.person+' · A call at the Hall by day '+guest.through+'.')
}

export function postpone(c:Career,guest:Guest) {
  const v=c.house?.visitors
  if (!atHome(c) || !v?.guest || !guest || guest.purchase!==v.guest.purchase || guest.day!==v.guest.day) return false
  recordHouse(c,'Sent regrets to '+v.guest.person+'. No debt is owed.')
  delete v.guest
  return true
}

function familyDrawing(c:Career,g:Guest,p:Lot) {
  if (!g.patron || g.type!==p.type || (c.trust?.[g.patron]??0)<2 || !c.shop!.discovery) return
  // A household may share a working design. The masters' private
  // patterns and the fifth tier remain with their usual teachers.
  const options=p.parts.flatMap((_,slot)=>[2,7,3,8,4,9].flatMap(part=>
    knows(c.shop!,p.type,slot,part)?[]:[{slot,part}]))
  return options[Math.floor(draw(c.customers!.seed,g.purchase,3913)*options.length)]
}

export function visitTerms(c:Career,id:number,teaching:boolean) {
  const s=c.shop!, g=c.house?.visitors?.guest
  if (!s.grounds?.estate || !atHome(c) || !g || g.day>s.day || g.through<s.day) return
  const item=unshown(c).find(p=>p.id===id)
  if (!item) return
  const {fee,minutes}=teaching?classCost:supper
  const sketch=teaching?undefined:familyDrawing(c,g,item)
  const reason=c.silver<fee?'Need '+fee+' silver.':teaching && spareStamina(s)<classCost.energy?'Rest first.':
    teaching && (!s.stock[1] || !s.stock[4])?'Set aside one wrought iron and one charcoal.':''
  return {minute:calendarMinute(s),guest:g,teaching,id,fee,minutes,reason,sketch,
    matched:item.type===g.type,reunion:id===g.purchase,trust:g.patron && !teaching?1:0}
}
export type VisitTerms=NonNullable<ReturnType<typeof visitTerms>>

// The five studs of the binding. Signed timing errors are in thousandths
// of a revolution, so the same taps score identically at any frame rate.
export const studs=5
export const accuracy=(error:number)=>Math.round(Math.max(0,100-Math.max(0,Math.abs(error)-34)*.95))
export const classScore=(strikes:number[])=>Math.round(strikes.reduce((sum,e)=>sum+accuracy(e),0)/studs)
export const validStrikes=(v:number[])=>Array.isArray(v) && v.length===studs &&
  v.every(e=>Number.isInteger(e) && Math.abs(e)<=500)
export const classBonus=(score:number)=>score>=90?10:score>=70?6:0

// The archive has no custody. The plate must work next year, after the
// displayed item has been sold, shipped or dismantled.
function exhibit(p:Lot,title?:string):Exhibit {
  const {parts,values,wear,f}=appearance(p)
  return {id:p.id,m:p.m,initials:p.initials,type:p.type,parts:[...parts],f,wear,
    ...(values && {drawn:[...values]}),...(p.treatment && {treatment:p.treatment}),
    ...(p.returnDeal && {returned:true as const}),...(p.sketch && {sketch:p.sketch}),day:p.origin!.day,
    quality:p.quality,tier:p.tier,material:p.material,name:p.honor?.name || title || p.name || types[p.type],
    scores:[p.results?.hammer?.score,p.results?.quench?.score,p.results?.grind?.score].map(n=>Math.round(n??0))}
}

export function receive(c:Career,q:VisitTerms,strikes?:number[],alias?:string) {
  const terms=visitTerms(c,q.id,q.teaching)
  const title=alias?.trim().replace(/\s+/g,' ')
  if (!terms || terms.reason || JSON.stringify(terms)!==JSON.stringify(q) ||
      (q.teaching?!validStrikes(strikes!):strikes!==undefined) || (title && !legalName(title))) return false
  const v=c.house!.visitors!, s=c.shop!, g=v.guest!, arms=houseSign(c)!
  const item=s.items.find(p=>p.id===q.id) as Lot
  const score=strikes && classScore(strikes)
  const credit=1+Number(q.matched)+Number(q.reunion)+(q.teaching?(score!>=90?4:score!>=70?2:0):1)
  const name='The visitors’ book · '+g.person
  if (q.sketch && !learn(s,item.type,q.sketch.slot,q.sketch.part,name)) return false
  if (q.teaching) {
    s.stamina-=classCost.energy
    s.stock[1]--
    s.stock[4]--
    lots(s)
  } else if (q.trust) (c.trust ??= {})[g.patron!]=(c.trust?.[g.patron!]??0)+q.trust
  const fame=acclaim(c,item,credit,q.teaching?'An open lesson':'An evening at River Gate')
  post(c,'expenses',-q.fee,(q.teaching?'Open lesson':'Supper')+' · '+g.person)
  const leaf:Leaf={guest:g,exhibit:exhibit(item,title),day:s.day,arms,fame,trust:q.trust,
    ...(q.sketch && {sketch:q.sketch}),...(strikes && {strikes:[...strikes],score})}
  v.pages.push(leaf)
  delete v.guest
  recordHouse(c,'Day '+s.day+' · '+g.person+' signed for '+leaf.exhibit.name+' #'+item.id+'.')
  advanceWork(c,q.minutes)
  return true
}

export function wallLesson(c:Career,type:number) {
  const wall=c.shop?.grounds?.display
  if (!wall?.length) return 0
  let best=0
  for (const l of c.house?.visitors?.pages ?? [])
    if (l.exhibit.type===type && wall.includes(l.exhibit.id)) best=Math.max(best,classBonus(l.score??0))
  return best
}

export const heading=(l:Leaf)=>l.strikes?'A lesson at the gate':'A place at the table'
export function leafNote(l:Leaf) {
  const {guest:g,exhibit:p}=l
  const things=['picked it up by the guard to feel where the weight lay','sighted along the haft to the bit',
    'followed the socket seam with a thumbnail','turned the point into the candlelight',
    'rolled the weight of the head from one palm to the other','held it the way a miller holds a knife']
  const before=g.purchase===p.id?'I knew the mark. I had last seen it leaving this house in my own keeping.':
    g.type===p.type?'I remembered the '+types[p.type].toLowerCase()+' we took on day '+g.sold+'. I '+things[p.type]+'.':
    'I came for a look at the hand that made our '+types[g.type].toLowerCase()+'. I stayed for the '+types[p.type].toLowerCase()+'.'
  const after=l.strikes ?
    l.score!>=90?'Five pins set so true the apprentices ran their nails over the rim, feeling for a catch.':
      l.score!>=70?'One of the apprentices drew the setting in charcoal on a board to carry back to the shop.':
      'The youngest waited until everyone had gone to ask for another turn with the punch.':
    l.sketch?'In the morning I left a drawing of the '+partName(p.type,l.sketch.slot,l.sketch.part)+' folded in this book.':
      ['We passed it round until the last candle drowned in its wax.','The cook let the broth go cold while we argued over the balance.',
        'On the way home we were still talking about the line of it.'][g.purchase%3]
  return before+' '+after
}
