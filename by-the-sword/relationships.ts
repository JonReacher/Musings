import type { Career } from './career'
import type { Buyer } from './customers'
import { value } from './craft'
import { draw, knows } from './discovery'
import { returningVisit, type Patronage } from './household'
import { distinction, markRate, type Example } from './identity'
import { profiles } from './roster'
import { suits, treatment, treatments, type Treatment } from './rare-stock'
import { embargo } from './seasons'
import { types } from './smithy'
import { trades } from './traditions'

export type Traits = {
  loyalty:number; generosity:number; ambition:number; risk:number
  material:Treatment; style:number
}
export type Visit = {
  reason:string; line:string; funds:number; premium:number
  itemId?:number; gift?:Treatment; lesson?:{type:number;slot:number;part:number}
}

// Extra streams must never shift a single old contact, voice or purse.
function key(id:string) {
  let n=0
  for (const c of id) n=Math.imul(n,31)+c.charCodeAt(0)
  return n
}

export function traitsFor(seed:number,id:string):Traits {
  const choose=(i:number,n=4)=>Math.floor(draw(seed,key(id),900+i)*n)
  const materials=Object.keys(treatments) as Treatment[]
  return {loyalty:choose(0),generosity:choose(1),ambition:choose(2),risk:choose(3),
    material:materials[choose(4,materials.length)],style:choose(5,2)}
}

// A household's commission purse is separate from its original draw and
// second-hand money. Reconstruct the same circumstances on a split day.
export function circumstances(state:Career,b:Buyer,type:number) {
  const s=state.shop!, profile=profiles.get(b.id)!
  const traits=b.traits ?? traitsFor(state.customers!.seed,b.id)
  const week=Math.floor((s.day-1)/7)
  const roll=draw(state.customers!.seed,week,key(b.id))
  const war=embargo(s)
  const levy=war && war.town===b.town && war.weapon===type
  const purchases=b.sale ? 1+(b.repeats?.length ?? 0) : 0
  const trusted=Math.min(4,(state.trust?.[b.id] ?? 0)+purchases)
  const promotion=week>0 && roll<.08+.04*traits.ambition
  const short=week>0 && roll>.8
  const status=levy ? 'Levy funds' : promotion ? 'Spending for the household' : short ? 'A lean week' : ''
  const funds=Math.max(value(type,1,1),Math.round(b.budget*(levy || promotion ? 1.2 : short ? .85 : 1)))
  const influence=!!profile.household || profile.purse>=140 || b.id==='collector' || promotion || levy
  return {traits,status,funds,influence,trusted,levy}
}

function interest(example:Example,t:Traits,type:number) {
  const {parts,treatment:metal}=example
  return (example.type===type ? 4 : 0)+(metal===t.material ? 5 : metal ? 1 : 0)+
    (example.tier>=3 && parts.some(p=>(p>5?1:0)===t.style) ? 3 : 0)+(example.exceptional ? 2 : 0)
}

function collectorLesson(state:Career,type:number) {
  const s=state.shop!
  const slot=s.parts[type].findIndex((_,i)=>!knows(s,type,i,10) &&
    !Object.values(trades).some(t=>t.type===type && t.slot===i))
  if (slot>=0) return {type,slot,part:10}
}

// Generate evidence before drawing the sender. Only the winning enquiry
// gets saved. Nobody can look up an undiscovered buyer or request a lead.
export function prospect(state:Career,b:Buyer,type:number,source:string,plainDraw:boolean,prior?:Patronage) {
  const s=state.shop!, p=s.identity!, seed=state.customers!.seed
  const {traits:t,status,funds,influence,trusted,levy}=circumstances(state,b,type)
  const roll=(i:number)=>draw(seed,s.day,key(b.id)+i*10000)
  const family=p.families[type]
  const best=p.families.flatMap(f=>f.example ? [f.example] : [])
    .sort((a,b)=>interest(b,t,type)-interest(a,t,type) || b.day-a.day)[0]
  const affinity=best ? interest(best,t,type) : 0
  const collector=influence && best && affinity>=2 && p.prestige>0 &&
    roll(1)<Math.min(.35,.012*affinity+.002*Math.min(50,p.prestige)+.01*t.ambition)
  const noted=family.renown>=4
  const region=b.regionId==='river-gate' ? s.shift!.rep : state.regions?.[b.regionId] ?? 0
  let reason=source
  if (!reason && collector) reason='Collector'
  if (!reason && levy) reason='Summer levy'
  if (!reason && (p.craft || noted) && roll(2)<.008+.004*t.risk+
      Math.min(.06,p.overall/2000)+Math.min(.03,region/3000)+(plainDraw?0:Math.min(.06,family.renown/500)))
    reason='Word of your mark'
  if (!reason) return
  const lead=distinction(s,'renown')
  const known=lead===type
  const wary=lead!=null && !known && family.renown<4 && t.risk<2 && !trusted
  const weapon=types[type].toLowerCase()
  const article=weapon==='axe'?'an axe':'a '+weapon
  const visit:Visit={reason,line:'',funds,premium:0}
  if (collector) {
    const metal=treatment(best.treatment)
    const feature=metal ? 'the '+metal.name.toLowerCase() : best.tier>=3 ? 'the unusual fittings' : 'the finish'
    visit.itemId=best.id
    visit.line='I collect fine work. I remember '+feature+' on your '+types[best.type].toLowerCase()+' #'+best.id+'.'
    // One alternative to the paid order, never a reward for merely
    // looking at it. The exchange takes a different personal Masterwork.
    if (!b.barter && roll(3)<.48) {
      const lesson=collectorLesson(state,best.type)
      if (lesson) visit.lesson=lesson
    }
    if (!visit.lesson) {
      const goods=Object.keys(treatments).filter(id=>suits(type,id)) as Treatment[]
      visit.gift=suits(type,t.material) ? t.material : goods[Math.floor(roll(4)*goods.length)]
    }
  } else if (wary) {
    visit.line='I know your mark from the '+types[lead!].toLowerCase()+' trade. Let me see what you can do with '+article+'.'
  } else if (known) {
    visit.line='Every time I ask who should make my '+weapon+', someone shows me your mark.'
  } else if (trusted && noted) {
    visit.line='I’ve seen what you can do with '+article+'. I’d like one under your mark.'
  } else if (p.families.filter(f=>f.renown>=4).length>=3) {
    visit.line='I hear you can turn your hand to half the work in the market.'
  }
  if (status) visit.reason+=' · '+status
  const rate=Math.max(0,markRate(s,type))
  visit.premium=(collector?6:0)+(rate ? rate+t.generosity : 0)
  const preference=plainDraw ? 1 : known ? 2.2 : wary ? .75 : noted ? 1.3 : 1
  const weight=preference*(1+trusted*t.loyalty/10+(collector?1.5:0)+(levy?1:0)+
    (influence?Math.min(1,p.prestige/50):0))
  return returningVisit(state,b,type,t,visit,weight,prior)
}
