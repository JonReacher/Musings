import { journeyState } from './atlas/roads'
import { learning } from './apprenticeship'
import type { Career } from './career'
import { post } from './cashbook'
import { lots, ranks } from './craft'
import { draw } from './discovery'
import { stock } from './gifts'
import { houses, seats } from './houses'
import { practice } from './identity'
import { names } from './marks'
import { suits, treatments, workshopLots, type Technique, type Treatment } from './rare-stock'
import { advanceWork } from './shift'
import { level, slots, type Shop } from './smithy'
import { personal } from './specialists'
import { trades } from './traditions'
import { calendarMinute, claimItem } from './transactions'
import { stages, type Stage } from './workpiece'

export const hearthPrice = 180

type Method = {
  stream:number; stage:Stage; skill:number; bar:number; quality?:number; parcel?:Treatment
  clue:string; idea:string; fault:string; result:string
}

// The clue is an observation the smith can try now. The method's actual
// name and the finished specimen are revealed by a sound trial.
export const methods:Record<Technique,Method> = {
  braid:{
    stream:71, stage:'hammer', skill:8, bar:4,
    clue:'A firmer grip',
    idea:'A smooth haft turns in a wet hand. What if I beat iron into fine strands and plaited a grip?',
    fault:'The strands parted where the wire went thin. I marked the high spots on the draw plate.',
    result:'Even wet, the dark braid catches on my glove. The extra weight sits close to the hand.',
  },
  seam:{
    stream:72, stage:'quench', skill:10, bar:6,
    clue:'Two shades of steel',
    idea:'The thin edge cooled before the back. Could a coat of clay keep the spine supple as the edge hardens?',
    fault:'The clay lifted at one corner. A rougher surface should give the next coat a purchase.',
    result:'A pale line follows the edge. The file slips there, yet still bites into the softer back.',
  },
  shell:{
    stream:73, stage:'grind', skill:25, bar:5,
    clue:'An empty cap',
    idea:'The balance point comes back too far on a heavy hilt. I could dress two thin caps to fit round a wooden core.',
    fault:'The shells met at the ends, with daylight between them. I took a rubbing of the gap.',
    result:'The join disappears under a cloth. The point now draws my hand forward.',
  },
  bands:{
    stream:74, stage:'hammer', skill:30, bar:6,
    clue:'Iron round the socket',
    idea:'Each heavy blow forces the haft against its socket. A pair of tight steel bands might hold it true.',
    fault:'One ring rattled as the steel cooled. Its bright patch shows where the fit went wrong.',
    result:'I struck the block until the dogs began to bark. Both bands still ring clear.',
  },
  lattice:{
    stream:75, stage:'grind', skill:30, bar:5, parcel:'wire',
    clue:'A net under the fingers',
    idea:'I could seat copper in crossed grooves on an iron grip. A proud wire would chafe, a deep one would go unseen.',
    fault:'A thread caught the polishing cloth. There’s a burr on the last cut.',
    result:'The mesh lies smooth as linen. A turn in the light shows every crossing in red.',
  },
  twist:{
    stream:76, stage:'hammer', skill:40, bar:7, quality:2,
    clue:'A pair of twists',
    idea:'If I twist two striped rods in opposite directions, their lines might meet without a break down the middle.',
    fault:'The stripes ran out of step halfway along. I laid a cord against each turn to find the longer one.',
    result:'The two rods take the weld. The little bones of a herring show through the polish.',
  },
  serpent:{
    stream:77, stage:'quench', skill:70, bar:7, parcel:'shear', quality:2,
    clue:'A winding core',
    idea:'The shear steel runs in straight streaks. Could I bend those streaks into waves inside a steeled edge?',
    fault:'A bright seam opened at the bend. The two steels need to cool together there.',
    result:'The test piece springs back straight. Down the centre, a dark serpent winds between two pale lines.',
  },
  raven:{
    stream:78, stage:'grind', skill:80, bar:7, parcel:'silver', quality:2,
    clue:'Black on bright',
    idea:'I have a little niello silver. A feather cut in a guard might hold the black long after the hand wears the silver bright.',
    fault:'A flake of black came away under the stone. The deepest cuts held fast.',
    result:'The grooves keep their black as the silver brightens. A raven’s wing opens under the cloth.',
  },
  river:{
    stream:79, stage:'quench', skill:100, bar:8, parcel:'crucible', quality:3,
    clue:'Water in the steel',
    idea:'The imported steel carries a watered grain. Can it keep those ripples through the final heat?',
    fault:'The grain faded at the tip first. I marked the last colour at which the ripples still showed.',
    result:'A thousand silver currents run through the blue. In one still pool I can read my mark.',
  },
}
const techniques = Object.keys(methods) as Technique[]

// A notebook keeps just the sketch and the test reading. The specimen can
// leave the workshop later. It is never a second weapon or a claim on one.
type Study = {
  day:number; id:number; type:number; parts:number[]; m:number; initials:string
  score:number; broken:boolean; misses:number; made:number
}
export type Metallurgy = {hearth?:number; notes:Partial<Record<Technique,Study>>}

export function canStudy(s:Shop) {
  return !!s.discovery && !learning(s) && level(s)>=8
}

function atHome(state:Career) {
  const s=state.shop
  if (!s?.shift || s.assistant || !canStudy(s)) return false
  const {current,underway}=journeyState(state.travel)
  return current==='Acworth' && !underway
}

export function hearthQuote(state:Career) {
  const s=state.shop!
  if (!atHome(state) || s.metallurgy?.hearth) return
  return {minute:calendarMinute(s),minutes:150,price:hearthPrice,allowed:state.silver>=hearthPrice}
}

export function fitHearth(state:Career, quote:NonNullable<ReturnType<typeof hearthQuote>>) {
  const q=hearthQuote(state)
  if (!q?.allowed || JSON.stringify(q)!==JSON.stringify(quote)) return false
  post(state,'investments',-q.price,'Muffle hearth · River Gate')
  advanceWork(state,q.minutes)
  const s=state.shop!
  ;(s.metallurgy ??= {notes:{}}).hearth=s.day
  return true
}

export function specimens(state:Career) {
  if (!atHome(state)) return []
  const s=state.shop!
  const count=new Map<number,number>()
  for (const item of s.items) count.set(item.id,(count.get(item.id)??0)+1)
  return stock(state).filter(item=>count.get(item.id)===1 && item.id!==(s.equipped?.id ?? s.equipped) &&
    item.id<=s.serial && Number.isInteger(item.tier) && item.tier>=1 && item.tier<=5 &&
    ranks.includes(item.quality) && personal(s,item) && stages.every(stage=>validScore(item.results[stage].score)))
}

const validScore=(score:number)=>Number.isFinite(score) && score>=0 && score<=100

export function learned(s:Shop) {
  const notes=s.metallurgy?.notes
  return notes ? techniques.filter(key=>notes[key]?.made)
    .sort((a,b)=>notes[b]!.day-notes[a]!.day) : []
}

export function trials(s:Shop,item:Shop['items'][number]) {
  return techniques.filter(key=>{
    const {skill,quality,parcel}=methods[key]
    return !s.metallurgy?.notes[key]?.made && suits(item.type,key) &&
      level(s)>=skill && ranks.indexOf(item.quality)>=(quality??0) &&
      (!parcel || Object.hasOwn(s.discovery!.supplies,parcel))
  })
}

// A meeting only counts after the rival accepted help or handed over a
// workshop. Keep other houses private, even when the local trade is known.
function teacher(state:Career,type:number) {
  const h=state.house
  const town=h && seats.find(place=>trades[place].type===type && (h.dealings?.[place]?.help ||
    h.branches?.some(b=>b.town===place && b.acquired)))
  return town && houses[town].smith
}

export type TrialChoice = 'compare'|'break'|'repeat'
export function studyQuote(state:Career,key:Technique,choice:TrialChoice,id?:number) {
  if (!atHome(state) || !techniques.includes(key) || !['compare','break','repeat'].includes(choice)) return
  const s=state.shop!, book=s.metallurgy, note=book?.notes[key]
  const trial=choice!=='repeat', broken=choice==='break'
  if (trial===!!note?.made || (!trial && id!==undefined)) return
  const {stage,bar,parcel}=methods[key]
  const lot=workshopLots[key]
  const subject=trial && specimens(state).find(i=>i.id===id)
  if (trial && (!subject || !trials(s,subject).includes(key))) return
  const mentor=subject && teacher(state,subject.type)
  const skill=subject ? practice(s,subject.type) : 0
  const score=subject ? subject.results[stage].score : 0
  const misses=note?.misses ?? 0
  const hearth=!!book?.hearth
  const bars=choice==='compare'?2:1
  // Refining and supply contracts grade the oldest bars first. Read the
  // same prefix lots() will spend, without generating a grade on preview.
  const grades=s.lots?.[bar]??[]
  const first=Math.max(0,grades.length-s.stock[bar])
  const purity=trial?grades.slice(first,first+bars).reduce((sum,g)=>sum+(g===2?4:g===3?8:0),0)/bars:0
  const base=subject?35+subject.tier-2*lot.work:100
  const quality=subject?3*ranks.indexOf(subject.quality):0
  const chance=trial ? Math.min(100,
    base+Math.floor(score/4)+quality+2*skill+
    (mentor?8:0)+(broken?20:0)+(hearth?12:0)+25*misses+purity) : 100
  // Selling a loose lot at 60% cannot cover these costs, even counting
  // the alternative of selling a rare input straight to the exchange.
  const cost=Math.ceil(.62*lot.price-(parcel ? treatments[parcel].price*.55 : 0))
  const silver=cost+(trial?4+lot.work*3:0)
  const charcoal=2+Number(lot.work>=5)+Number(trial)-Number(hearth)
  const energy=8+lot.work+(trial?8:0)
  const minutes=45+15*Math.ceil(lot.work/2)+(trial?60:0)-(hearth?15:0)
  const materials=s.discovery!.supplies
  const allowed=s.stamina>=energy && s.stock[bar]>=bars && s.stock[1]>=charcoal && state.silver>=silver &&
    (!parcel || materials[parcel]>=1) && (materials[key]??0)<1000000
  return {key,choice,id,minute:calendarMinute(s),trial,stage,bar,bars,parcel,charcoal,silver,energy,minutes,
    chance,misses,score,skill,mentor,hearth,purity,base,quality,allowed}
}

export type StudyQuote = NonNullable<ReturnType<typeof studyQuote>>

// Each method has its own sequence. The same trial reads the same roll
// even after a detour, another experiment or a reload. Keep a rare parcel
// until the sample passes. Fuel, bars, fittings and a broken piece are spent.
export function fireStudy(state:Career, quote:StudyQuote) {
  const q=studyQuote(state,quote.key,quote.choice,quote.id)
  if (!q?.allowed || JSON.stringify(q)!==JSON.stringify(quote)) return
  const s=state.shop!, book=s.discovery!, method=methods[q.key]
  const subject=q.trial && s.items.find(i=>i.id===q.id)
  const broken=q.choice==='break'
  if (broken && !claimItem(s,q.id!)) return
  const pass=!q.trial || 100*draw(book.seed,q.misses+1,7400+method.stream)<q.chance
  s.stock[1]-=q.charcoal
  s.stock[q.bar]-=q.bars
  s.stamina-=q.energy
  lots(s)
  post(state,'supplies',-q.silver,q.trial?'Proof · '+method.clue+' · #'+q.id:workshopLots[q.key].name+' · one lot')
  advanceWork(state,q.minutes)
  const notes=(s.metallurgy ??= {notes:{}}).notes
  if (subject) notes[q.key]={
    day:s.day,id:subject.id,type:subject.type,parts:[...subject.parts],m:subject.m,initials:subject.initials,
    score:q.score,broken,misses:q.misses+Number(!pass),made:0,
  }
  if (pass) {
    if (q.parcel) book.supplies[q.parcel]--
    book.supplies[q.key]=(book.supplies[q.key]??0)+1
    notes[q.key]!.made++
  }
  return {pass,study:notes[q.key]!}
}

export function validMetallurgy(state:Career) {
  const s=state.shop!, book=s.metallurgy
  const date=(n:number)=>Number.isSafeInteger(n) && n>0 && n<=s.day
  if (book!==undefined && (!book || !s.discovery || !s.shift || !book.notes || Array.isArray(book.notes) ||
      typeof book.notes!=='object' || Object.keys(book.notes).some(k=>!Object.hasOwn(methods,k)) ||
      (book.hearth!==undefined && !date(book.hearth)))) return false
  const broken=new Set<number>()
  const live=[...s.items,...(s.pending??[]),...(s.held??[]).flat(),
    ...(state.house?.branches??[]).flatMap(b=>b.stock),...(state.house?.cargo??[]).map(c=>c.lot)]
  const counts=new Map<string,number>()
  for (const item of live) if (Object.hasOwn(methods,item.treatment)) {
    if (!suits(item.type,item.treatment)) return false
    counts.set(item.treatment,(counts.get(item.treatment)??0)+1)
  }
  for (const key of techniques) {
    const n=book?.notes[key]
    const claimed=(s.discovery?.supplies[key]??0)+(counts.get(key)??0)
    if (claimed>(n?.made??0)) return false
    if (n===undefined) continue
    if (!n || !date(n.day) || !Number.isSafeInteger(s.serial) || !Number.isSafeInteger(n.id) || n.id<=0 || n.id>s.serial ||
        !suits(n.type,key) || !Array.isArray(n.parts) || n.parts.length!==slots[n.type].length ||
        !n.parts.every(p=>Number.isInteger(p) && p>=1 && p<=10) ||
        !Number.isInteger(n.m) || !names[n.m] || typeof n.initials!=='string' ||
        !validScore(n.score) || typeof n.broken!=='boolean' ||
        !Number.isSafeInteger(n.misses) || n.misses<0 || n.misses>4 ||
        !Number.isSafeInteger(n.made) || n.made<0 || (!n.made && !n.misses)) return false
    if (n.broken) {
      if (broken.has(n.id) || live.some(i=>i.id===n.id)) return false
      broken.add(n.id)
    }
  }
  return true
}
