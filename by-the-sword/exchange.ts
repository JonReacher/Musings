import { markRate } from './identity'
import type { Career } from './career'
import { journeyState, names, type Kingdom } from './atlas/roads'
import { admit, draw, hasTrade, knows, learn } from './discovery'
import { post } from './cashbook'
import { profiles } from './roster'
import { treatments, treatment, type Treatment } from './rare-stock'
import { slots, types, tiers, grade, forgeLevel } from './smithy'
import { partName } from './partNames'
import { stock } from './gifts'
import { claimItem } from './transactions'
import { ranks } from './craft'

import { trades } from './traditions'
export { trades } from './traditions'

export function drawingName(type:number,slot:number,part:number) {
  return partName(type,slot,part)+' '+types[type].toLowerCase()+' '+slots[type][slot].toLowerCase()+' · '+tiers[grade(part)-1]
}
export function localMarket(state:Career) {
  const {current,underway}=journeyState(state.travel)
  if (!underway && state.shop?.discovery && hasTrade(state,current)) return current
}

// One account of something real, on some days. No visit counter and no
// dependency between the tale and the local shipment roll.
export function rumour(state:Career,town:Kingdom) {
  const s=state.shop!, book=s.discovery
  if (!book || draw(book.seed,s.day,400)>.44) return ''
  const place=names[Math.floor(draw(book.seed,s.day,401)*names.length)]
  const {goods,craft}=trades[place]
  const speaker=profiles.get(trades[town].master)!.name
  const lines=[
    'A carter from '+place+' described a piece of '+treatments[goods].name.toLowerCase()+'. He swore the lot was gone before dinner.',
    'I saw a drawing bearing the seal of '+place+'. '+craft+' are their speciality there.',
    'A traveller spoke of a '+types[trades[place].type].toLowerCase()+' from '+place+'. They say the local masters sometimes teach in exchange for good work.',
  ]
  return speaker+' · “'+lines[Math.floor(draw(book.seed,s.day,402)*lines.length)]+'”'
}

export type Offer = {town:Kingdom; day:number; key:string; price:number; goods?:Treatment;
  drawing?:{type:number;slot:number;part:number}; barter?:boolean}

export function localOffers(state:Career):Offer[] {
  const town=localMarket(state)
  if (!town) return []
  const s=state.shop!, book=s.discovery!, day=s.day
  const {goods,type,slot}=trades[town]
  const roll=(i:number)=>draw(book.seed,day,500+names.indexOf(town)*20+i)
  const list:Offer[]=[]
  function sheet(key:string,t:number,j:number,part:number,barter=false) {
    if (knows(s,t,j,part) || list.some(q=>q.drawing?.type===t && q.drawing.slot===j && q.drawing.part===part)) return
    const price=barter ? 0 : [0,0,22,68,155,360][grade(part)]
    list.push({town,day,key,price,drawing:{type:t,slot:j,part},...(barter && {barter})})
  }
  // The resident's drawing is local. Passing merchants have ordinary
  // alternatives, but never the master's exclusive Tier V counterpart.
  const lessons=[7,8,9].filter(p=>!knows(s,type,slot,p))
  if (lessons.length) sheet('local',type,slot,lessons[0])
  const t=Math.floor(roll(0)*slots.length),j=Math.floor(roll(1)*slots[t].length)
  const rarity=roll(2)
  const tier=rarity<.045 ? 5 : rarity<.18 ? 4 : rarity<.48 ? 3 : 2
  sheet('visitor',t,j,tier+(tier<5 && roll(3)<.35 ? 5 : 0))
  if (exchangeStock(state).length) sheet('lesson',type,slot,10,true)
  // One extra chance of a family drawing, linked to a real public
  // example. The same daily stock and single-lot claim still apply.
  const family=s.identity?.families[type]
  const standing=Math.max(0,markRate(s,type))
  if (family?.example && roll(5)<.06+standing*.02) {
    const other=Math.floor(roll(6)*slots[type].length)
    sheet('invitation',type,other,5)
  }
  if (book.claimed[town]!==day && roll(4)<treatments[goods].chance*(1+standing*.08))
    list.push({town,day,key:'shipment',price:treatments[goods].price,goods})
  return list
}

export function exchangeStock(state:Career) {
  const s=state.shop!
  return stock(state).filter(item=>item.id!==(s.equipped?.id ?? s.equipped) && item.m!=null &&
    item.parts && item.origin && ranks.indexOf(item.quality)>=2 && !item.masterId &&
    ['hammer','quench','grind'].every(k=>item.results?.[k] && !item.results[k].assistant))
}

export function tradeLocal(state:Career,preview:Offer,weapon?:number) {
  const q=localOffers(state).find(o=>o.key===preview.key)
  if (!q || JSON.stringify(q)!==JSON.stringify(preview) || state.silver<q.price) return false
  const s=state.shop!,book=s.discovery!, master=profiles.get(trades[q.town].master)!.name
  const submitted=q.barter && exchangeStock(state).find(i=>i.id===weapon)
  if (q.barter && (!submitted || !claimItem(s,submitted.id))) return false
  const source=master+' · '+q.town
  if (q.drawing) {
    const {type,slot,part}=q.drawing
    const origin=q.barter ? 'Taught by '+source+' for #'+weapon : q.key==='local' ? source : 'Travelling merchant · '+q.town
    learn(s,type,slot,part,origin)
    if (q.barter) {
      admit(state,'Thornburh','Guild sponsor · '+master+' accepted #'+weapon)
      if (q.town==='Thornburh') {
        admit(state,'Stanburh','Guild exchange · Roan')
        admit(state,'Thorncastel','Guild exchange · Roan')
      }
      ;(book.exchanges??=[]).push({day:s.day,town:q.town,weapon:submitted})
    }
  } else if (q.goods) {
    book.supplies[q.goods]=(book.supplies[q.goods]??0)+1
    book.claimed[q.town]=s.day
  }
  post(state,q.drawing?'investments':'supplies',-q.price,q.town+' · '+(q.goods?treatments[q.goods].name:'blueprint'))
  return true
}

export function sellMaterial(state:Career,id:string) {
  const town=localMarket(state), material=treatment(id), book=state.shop?.discovery
  if (!town || !material || !book || !(book.supplies[id]>0)) return false
  book.supplies[id]--
  post(state,'sales',Math.floor(material.price*.6),town+' · '+material.name)
  return true
}

export function drawingLevel(state:Career,d:{type:number;part:number}) {
  return forgeLevel(state.shop!,d.type,grade(d.part))
}
