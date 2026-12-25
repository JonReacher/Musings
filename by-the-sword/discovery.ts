import { names, type Kingdom } from './atlas/roads'
import type { Shop } from './smithy'
import type { Career } from './career'
import { post } from './cashbook'
import { trades } from './traditions'
import { profiles } from './roster'

export type Drawing = {type:number; slot:number; part:number; day:number; from:string}
export type Discovery = {
  seed:number
  rights:{town:Kingdom; from:string; day:number}[]
  drawings:Drawing[]
  supplies:Record<string,number>
  claimed:Record<string,number>
  studies:number
  exchanges?:{day:number; town:Kingdom; weapon:import('./career').Piece}[]
}

export function discovery(seed:number, legacy=false):Discovery {
  const towns = legacy ? names : ['Acworth','Wulfhamstead'] as Kingdom[]
  return {seed,rights:towns.map(town=>({town,from:legacy?'Earlier trading rights':'River Gate compact',day:1})),
    drawings:[],supplies:{},claimed:{},studies:0}
}

// An imported career predating the compact keeps all of its existing rights.
// A new career always carries its own book, even before the first save.
export function restoreDiscovery(state:Career) {
  const s = state.shop!
  if (s.discovery) return
  s.discovery = discovery(state.customers?.seed ?? 21,true)
  for (const [type,row] of s.parts.entries()) for (const [slot,tiers] of row.entries())
    for (const tier of tiers) for (const part of [tier,tier+5])
      s.discovery.drawings.push({type,slot,part,day:s.day,from:'Earlier workshop records'})
}

export function hasTrade(state:Career,town:Kingdom) {
  const book = state.shop?.discovery
  return names.includes(town) && (!book || book.rights.some(r=>r.town===town))
}

export function admit(state:Career,town:Kingdom,from:string) {
  const s = state.shop!
  if (!s.discovery || !names.includes(town) || hasTrade(state,town)) return false
  s.discovery.rights.push({town,from,day:s.day})
  return true
}

export function welcomeClient(state:Career,id:string) {
  const buyer=profiles.get(id)
  if (buyer) return admit(state,buyer.town,buyer.name+' · personal invitation')
  return false
}

export const fees:Record<Kingdom,number> = {
  Acworth:0,Wulfhamstead:0,Brackenford:36,Oakhaven:50,Hrafnaburh:62,Stanburh:76,
  Thornburh:90,Dunstanmere:110,Thorncastel:135,'Bastards Haven':145,'Ashwold Keep':170,Eorlstan:240,
}

export function buyCharter(state:Career,town:Kingdom) {
  const visit = state.travel
  if (visit?.underway || (visit?.destinations.at(-1) ?? 'Acworth')!=='Acworth' ||
      !fees[town] || state.silver<fees[town] || !admit(state,town,'Charter purchased at River Gate')) return false
  post(state,'investments',-fees[town],town+' · trading charter')
  return true
}

// The existing parts field indexes tiers for progression and old saves.
// Each new drawing teaches one exact style. An unannotated tier is a pair
// from the original curriculum or a legacy workshop.
export function knows(s:Shop,type:number,slot:number,part:number) {
  const tier=(part-1)%5+1
  if (!s.parts[type]?.[slot]?.includes(tier) || part>10 || part<1 || !Number.isInteger(part)) return false
  if (tier===1 || !s.discovery) return true
  const entries=s.discovery.drawings.filter(d=>d.type===type && d.slot===slot && (d.part-1)%5+1===tier)
  return !entries.length || entries.some(d=>d.part===part)
}

export function learn(s:Shop,type:number,slot:number,part:number,from:string) {
  const known=s.parts[type]?.[slot]
  if (!known || part<1 || part>10 || !Number.isInteger(part) || knows(s,type,slot,part)) return false
  const tier=(part-1)%5+1
  if (!known.includes(tier)) {
    known.push(tier)
    known.sort()
  }
  s.discovery?.drawings.push({type,slot,part,from,day:s.day})
  return true
}

// A patron can send a family pattern for exceptional work. Leave the
// guild masters' own styles to their private lessons.
export function patronDrawing(s:Shop,item:{type:number;id:number},client:string) {
  if (!s.discovery || !s.parts[item.type]) return false
  const source=client+' · Gift for #'
  if (s.discovery.drawings.some(d=>d.from.startsWith(source))) return false
  return s.parts[item.type].some((_,slot)=>
    !Object.values(trades).some(t=>t.type===item.type && t.slot===slot) &&
    learn(s,item.type,slot,10,source+item.id))
}

export function draw(seed:number,day:number,stream:number) {
  let n=seed ^ Math.imul(day,0x9e3779b9) ^ Math.imul(stream,0x85ebca6b)
  n=Math.imul(n ^ n>>>16,0x7feb352d)
  n=Math.imul(n ^ n>>>15,0x846ca68b)
  return ((n ^ n>>>16)>>>0)/2**32
}
