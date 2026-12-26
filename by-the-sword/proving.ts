import { contacts } from './assessment'
import type { Kingdom } from './atlas/roads'
import type { Career } from './career'
import { post } from './cashbook'
import { lots } from './craft'
import { availableStock } from './customer-trade'
import { draw, hasTrade, knows, learn } from './discovery'
import { atHome, district, readyHouse, recordHouse, visiting, type Lot } from './estates'
import { hasMeasurements } from './forge-specs'
import { atSchool, endowment, entryFee, galleryFee, invitationDays, letterDay, privilege,
  proven, pupilStamp, pupils, term, verdict, type Call, type Proof } from './guild-record'
import { seats } from './houses'
import { acclaim, houseWork } from './identity'
import { names } from './marks'
import { treatment } from './rare-stock'
import { collection, privateSale } from './set-trade'
import { advanceWork } from './shift'
import { sketch, type Sketch } from './sketchwork'
import { trades } from './traditions'
import { awardStanding } from './transactions'

export const published=(d:Sketch)=>!d.shelved && d.good>=2 && d.master>0
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
const here=(c:Career,a:Call)=>visiting(c,a.town) && c.shop!.day<=a.through
const sound=(p:Lot)=>p.quality==='Fine' || p.quality==='Masterwork'

// Only public work can prompt an invitation. Merely writing down a
// pattern, copying it in a branch or owning a hall has no effect.
export function witnesses(c:Career) {
  const examples=new Map<number,number>()
  const add=p=>{if (p?.sketch && !houseWork(p) && sound(p)) examples.set(p.sketch,p.id)}
  for (const p of c.house?.visitors?.pages ?? []) add(p.exhibit)
  for (const p of collection(c)) if (!privateSale(p)) add(p)
  return examples
}
export function advanceGuild(c:Career) {
  const s=c.shop!
  if (!s?.sketches?.length || !c.customers) return
  const g=c.house?.guild, day=s.day, seed=c.customers.seed
  if (g) {
    for (const {school:h,call} of g.proofs) {
      if (!h || h.graduate) continue
      if (day===h.letter) recordHouse(c,call.town+' · A letter from '+pupils[call.town].name+' at the school.')
      if (day===h.study?.ready) recordHouse(c,pupils[call.town].name+' is ready to strike a mark in '+call.town+'.')
    }
    if (g.call && day>g.call.through) {
      recordHouse(c,g.call.town+' · The proving is over. Your standing is unchanged.')
      delete g.call
    }
    if (g.call || day<g.next) return
  }
  if (!readyHouse(c) || (s.identity?.prestige??0)<18 || day%4!==seed%4 || draw(seed,day,6690)>.38) return
  const eligible=s.sketches.filter(d=>published(d) && !proven(c,d.no))
  if (!eligible.length) return
  const publicWork=witnesses(c)
  const book=eligible.filter(d=>publicWork.has(d.no))
  if (!book.length) return
  const page=book[Math.floor(draw(seed,day,6691)*book.length)]
  const available=seats.filter(t=>hasTrade(c,t))
  if (!available.length) return
  const weight=(t:Kingdom)=>draw(seed,day,6700+seats.indexOf(t))*2+Number(trades[t].type===page.type)+
    Number(!atSchool(c,t))*.7+Number(!!c.house?.dealings?.[t]?.help)*.25
  const town=available.sort((a,b)=>weight(b)-weight(a))[0]
  const guild=(c.house ??= {}).guild ??= {next:0,proofs:[]}
  guild.call={town,day,no:page.no,witness:publicWork.get(page.no)!,through:day+invitationDays-1}
  guild.next=day+2*term
  recordHouse(c,town+' · Bring '+page.name+' to the guild proving by day '+guild.call.through+'.')
}

export function examples(c:Career,no:number,since=0) {
  const d=sketch(c.shop!,no)
  if (!d) return [] as Lot[]
  return availableStock(c,d.type).filter(p=>p.sketch===no && p.origin?.day>=since &&
    p.origin.forge==='River Gate' && !houseWork(p) && sound(p)) as Lot[]
}
export function inspectPanel(c:Career,a:Call) {
  const call=c.house?.guild?.call
  if (!call || !same(call,a) || call.studied || !here(c,call) || c.silver<galleryFee) return false
  call.studied=c.shop!.day
  post(c,'expenses',-galleryFee,call.town+' · guild gallery')
  recordHouse(c,call.town+' · Saw all three judges at work.')
  advanceWork(c,45)
  return true
}

// Shape rewards fidelity to the chosen length. The wheel controls final
// balance. A rare edge can help the temper, never repair a poor drawing.
export function assessments(p:Lot) {
  const {hammer,quench,grind}=p.results!
  const clip=(x:number)=>Math.min(100,Math.max(0,Math.round(x)))
  const dev=(i:number)=>hasMeasurements(p)?Math.abs(p.plan!.values[i]-p.finished!.values[i]):0
  const fit=treatment(p.treatment)
  return [
    clip(hammer!.score-2*dev(0)),
    clip(quench!.score+Math.min(4,(p.material-4)+(fit?.temper??0))),
    clip(grind!.score-Math.max(0,dev(2)-1)*2),
  ]
}
export function entry(c:Career,id:number,focus:number) {
  const call=c.house?.guild?.call
  if (!call || !here(c,call) || ![0,1,2].includes(focus)) return
  const p=examples(c,call.no).find(p=>p.id===id)
  if (!p) return
  return {call:{...call},day:c.shop!.day,id,marks:assessments(p),focus,tested:contacts(p)===3}
}
export function present(c:Career,q:Proof) {
  const g=c.house?.guild
  if (!g || !same(entry(c,q.id,q.focus),q) || c.silver<entryFee) return false
  const p=c.shop!.items.find(p=>p.id===q.id)
  const title=sketch(c.shop!,q.call.no)!.name, town=q.call.town
  const {win}=verdict(c,q)
  g.proofs.push(structuredClone(q))
  delete g.call
  post(c,'expenses',-entryFee,town+' · guild proving #'+q.id)
  if (win) {
    acclaim(c,p,9,town+' · Guild seal')
    awardStanding(c,district(town),2)
  }
  recordHouse(c,town+' · '+title+' #'+q.id+(win?' took the guild seal.':' did not take the seal. Another fair may call.'))
  advanceWork(c,120)
  return true
}

export function grant(c:Career,no:number,kind:'privilege'|'school') {
  const p=proven(c,no)
  if (!p || p.exclusive || p.school || !visiting(c,p.call.town) || !['privilege','school'].includes(kind)) return false
  const town=p.call.town, day=c.shop!.day, school=kind==='school'
  const cost=school ? endowment : privilege
  if (c.silver<cost || school && atSchool(c,town)) return false
  const name=sketch(c.shop!,no)!.name
  if (school) p.school={began:day,letter:letterDay(c,p,day),stamp:pupilStamp(c,p)}
  else p.exclusive=day
  const text=town+' · '+(school?'Founded a school for ':'Sole privilege for ')+name
  recordHouse(c,text+'.')
  post(c,'investments',-cost,text)
  advanceWork(c,180)
  return true
}

export const schoolKit={iron:4,coal:6,fee:72}
export function teach(c:Career,no:number,model?:number) {
  const p=proven(c,no), h=p?.school, s=c.shop!
  if (!p || !h || h.study || s.day<h.letter) return false
  const town=p.call.town, pupil=pupils[town]
  if (model!==undefined) {
    if (!visiting(c,town) || !examples(c,no,h.letter).some(x=>x.id===model)) return false
    h.study={day:s.day,model,ready:s.day+term}
    recordHouse(c,pupil.name+' traced #'+model+' in your company. Return to '+town+' from day '+h.study.ready+'.')
  } else {
    const {iron,coal,fee}=schoolKit
    if (!atHome(c) || s.stock[4]<iron || s.stock[1]<coal || c.silver<fee) return false
    s.stock[4]-=iron
    s.stock[1]-=coal
    lots(s)
    post(c,'supplies',-fee,town+' · school supplies')
    h.study={day:s.day,ready:s.day+2*term}
    recordHouse(c,'Sent iron and charcoal to '+pupil.name+'. Return to '+town+' from day '+h.study.ready+'.')
  }
  advanceWork(c,model?180:45)
  return true
}

export function graduate(c:Career,no:number,path:'teacher'|'trader') {
  const p=proven(c,no), h=p?.school, s=c.shop!
  if (!p || !h?.study || h.graduate || s.day<h.study.ready || !visiting(c,p.call.town) ||
      (path!=='teacher' && path!=='trader')) return false
  const town=p.call.town, {name}=pupils[town], page=sketch(s,no)!
  const source=name+' · '+town+' · '+page.name
  h.graduate={day:s.day,path}
  if (path==='teacher') {
    // The pupil brings back a variant from a journeyman's travels. Never
    // hand out a regional master's private fitting or a duplicate lesson.
    const first=Math.floor(draw(c.customers!.seed,p.day,6740)*page.parts.length)
    for (let k=0;k<page.parts.length;k++) {
      const slot=(first+k)%page.parts.length
      const part=[9,5,4,8,3,7,2].find(v=>!knows(s,page.type,slot,v))
      if (part && learn(s,page.type,slot,part,source)) {h.graduate.drawing={slot,part};break}
    }
  }
  recordHouse(c,name+' struck the '+names[h.stamp]+' mark and '+(path==='teacher'?'took the teaching bench':'opened a counter')+' in '+town+'.')
  advanceWork(c,120)
  return true
}

// An independent pupil can occasionally share one local parcel while the
// smith is in town. This follows the pupil's own calendar, not shop stock.
export function parcel(c:Career,no:number) {
  const p=proven(c,no), f=p?.school?.graduate
  if (!p || !f || f.path!=='trader' || !visiting(c,p.call.town)) return
  const day=c.shop!.day, town=p.call.town
  const batch=Math.floor((day-f.day)/(2*term))
  const first=f.day+batch*2*term
  if (f.last!=null && f.last>=first || draw(c.customers!.seed,first,6760+seats.indexOf(town))>.58) return
  const id=trades[town].goods, good=treatment(id)!
  return {no,town,id,day,through:first+2*term-1,fee:Math.ceil(good.price*.7)}
}
export function shareParcel(c:Career,q:NonNullable<ReturnType<typeof parcel>>) {
  if (!same(parcel(c,q.no),q) || c.silver<q.fee) return false
  const stock=c.shop!.discovery!.supplies
  stock[q.id]=(stock[q.id]??0)+1
  proven(c,q.no)!.school!.graduate!.last=q.day
  const text=pupils[q.town].name+' · '+treatment(q.id)!.name
  post(c,'supplies',-q.fee,text)
  recordHouse(c,text+' carried home.')
  advanceWork(c,45)
  return true
}
