import type { Career } from './career'
import type { Buyer } from './customers'
import type { Echo } from './echoes'
import type { Traits, Visit } from './relationships'
import { names } from './atlas/roads'
import { value } from './craft'
import { draw } from './discovery'
import { houses } from './houses'
import { suits, treatments, workshopLots } from './rare-stock'
import { profiles } from './roster'
import { seasonDays } from './seasons'
import { trades } from './traditions'

// Customers have a trade as well as a purse. Keep these small changes for
// two whole seasons. The same household can have an expensive week while
// doing well for itself over the longer term.
type Turn = [name:string,line:string]
const livelihoods:Record<string,[Turn,Turn]> = {
  osric:[
    ['A spoiled beam','I found rot in the oak when I had the first mortise cut. I’ll have to buy the timber twice.'],
    ['A new roof','I’ve the framing of the whole east roof. My lad has been cutting pegs for a week.'],
  ],
  edwin:[
    ['Dear oats','The horses still want feeding, even at the price of oats. I’m counting every penny.'],
    ['A full stable','I’ve let the last stall and had to turn a rider away. Good news for both of us.'],
  ],
  matthias:[
    ['A broken axle','I paid a wheelwright on the road. He knew just what it would cost me to stay there.'],
    ['A second cart','I’ve another cart on the river road with my lad at the reins. He brings home more than I did.'],
  ],
  agnes:[
    ['Kitchen economies','I had to lay in another winter’s worth of salt. Even the cook has given up asking for more.'],
    ['A crowded hall','We’re setting a third table at supper. They’ve doubled the allowance for knives and linen.'],
  ],
  nell:[
    ['Wet wool','Rain got into the lower bales. The buyers took them, but they named their own price.'],
    ['The first shearing','I bought the wool before a single sheep was shorn. It’s the best bargain I ever struck.'],
  ],
  wulfric:[
    ['Wharf dues','Every bar goes over the new scales. The weighing costs as much as the unloading.'],
    ['A full hold','A ship came in with iron to the waterline. I sold the last bar before the tide turned.'],
  ],
  'Farm and woodland':[
    ['Rent in advance','They want the rent before I’ve sold a thing. I’m keeping a little by.'],
    ['A second holding','I’ve the use of another strip by the water. It earned its rent and paid me besides.'],
  ],
  'Craft and labour':[
    ['Repairs at home','I’ve had to pay for a roof twice. Once to put it up, once to keep it there.'],
    ['Work for the hall','The steward paid the whole account. I had the coin counted twice.'],
  ],
  'Trade and travel':[
    ['A lost load','I came home with an empty cart and an empty purse. I’m still paying the carrier.'],
    ['A new market','They’ve let me take a stall inside the walls. Even on a wet day I have buyers.'],
  ],
  'Guard and levy':[
    ['Pay in arrears','Three times the pay cart has gone past without stopping. My purse is getting thin.'],
    ['A place on the watch','I’ve a place on the paid watch now. There’s silver for the night hours.'],
  ],
  'Knights and fighters':[
    ['A costly remount','A new horse has eaten most of my purse. A fine animal, mind you.'],
    ['A richer retainer','I signed for another season and took half the pay up front.'],
  ],
  'Outlaws and rebels':[
    ['A road closed','Every path to market has a watchman on it. I’ve sold very little.'],
    ['Safe passage','Our last two loads got through. I can spend a few of the good coins this time.'],
  ],
  'Court and household':[
    ['Household economies','Even the candles are counted these days. I’ve a smaller allowance to spend.'],
    ['Household surplus','The old accounts came out in our favour. The house can afford a finer piece.'],
  ],
  'Church and charity':[
    ['An open kitchen','We’ve twice as many mouths at supper. I have to make the silver last.'],
    ['A bequest','A traveller left us a small purse. I was asked to spend it on something that would last.'],
  ],
}

const halfYear=seasonDays*2
const voices=new Map([...profiles.keys()].map((id,i)=>[id,10000+16*i]))
export type Patronage={first:number;last:number}
// Use the arrival draw's existing pass over receipts. An older undated
// handover still makes a regular, but cannot set the date of a memory.
export function notePayment(book:Map<string,Patronage|undefined>,id:string,day?:number,paid?:number) {
  const previous=book.get(id)
  if (!day || day<0 || !Number.isSafeInteger(day) || !paid || paid<0 || !Number.isSafeInteger(paid)) {
    if (!previous) book.set(id,undefined)
  } else if (previous) {
    previous.first=Math.min(previous.first,day)
    previous.last=Math.max(previous.last,day)
  } else book.set(id,{first:day,last:day})
}
const knownSince=(b:Buyer,prior?:Patronage)=>Math.min(b.sale?.day ?? Infinity,b.met?.day ?? Infinity,prior?.first ?? Infinity)
function premises(state:Career,b:Buyer) {
  const branch=state.house?.branches?.find(v=>v.town===b.town && !v.shut)
  if (branch) return branch.forge ? 'forge' : 'shop'
}
function heard(state:Career,b:Buyer,period:number,part:number) {
  return draw(state.customers!.seed,period,voices.get(b.id)!+part)
}

// One trace of a real piece. An unresolved claim never prejudges fault,
// and an accident won't become proof of bad smithing by waiting a week.
function recollection(e:Echo) {
  const reply=e.reply, piece='#'+e.id
  if (reply?.restored) return {
    title:'A repair remembered',rate:12,
    line:'You set '+piece+' right for us. I put aside a little more for this order.',
  }
  if (reply?.choice==='pay') return {
    title:'A debt honoured',rate:7,
    line:'I kept the coin you sent over '+piece+'. It belongs in this payment.',
  }
  if (e.issue==='fault' && (reply?.choice==='refuse' || reply?.choice==='lapsed')) return {
    title:'An unsettled fault',rate:-14,
    line:'I paid another hand to put '+piece+' right. I’m willing to try again, for a smaller sum.',
  }
  if (reply?.choice==='lend' || reply?.choice==='exhibit') return {
    title:'Remembered at the hall',rate:10,
    line:'They still ask me about '+piece+' at the hall. I told them I’d come back to you.',
  }
  if (e.heir || !e.held) return
  if (e.scene==='song' && e.read && e.name) return {title:'A name in song',rate:10,
    line:'I heard them sing of ‘'+e.name+'’ in a town I’d never visited. I showed them the number, '+piece+'.'}
  if (e.issue) return
  if (e.luck) return {title:'Proven in use',rate:6,
    line:'The day we needed it, '+piece+' held. That’s why I’ve come back.'}
}

type Circumstance={title:string;line:string;rate:number;favour?:number}
export function householdTurn(state:Career,b:Buyer,t:Traits,prior?:Patronage):Circumstance|undefined {
  const day=state.shop!.day, since=knownSince(b,prior)
  if (since>=day || !state.customers || !state.shop!.independent || day<8) return
  const letters=state.echoes?.letters
  if (letters) for (let i=letters.length-1;i>=0;i--) {
    const e=letters[i]
    if (e.day<day-halfYear*2) break
    if (e.patron!==b.id || !e.id || e.owner!==b.name || (e.reply?.day ?? e.day)<day-halfYear) continue
    const memory=recollection(e)
    if (memory) {
      const last=Math.max(b.repeats?.at(-1)?.day ?? b.sale?.day ?? 0,prior?.last ?? 0)
      // The speaker can remember a good repair through the whole season.
      // Its extra silver only belongs to the first purchase afterwards.
      const fresh=last && last<(e.reply?.day ?? e.day)
      return {...memory,favour:fresh ? Math.round(memory.rate/4) : 0}
    }
  }
  const age=day-since
  if (age<seasonDays) return
  const period=Math.floor((age-seasonDays)/halfYear)
  const roll=heard(state,b,period,0)
  const place=premises(state,b)
  if (place && roll<.34) return {
    title:'A local customer',rate:6,
    line:'Word came from your '+place+' in '+b.town+'. I’d sooner buy from a hand I know.',
  }
  const profile=profiles.get(b.id)!
  if (b.sale?.id && (b.repeats?.length ?? 0)>=2 && age>=halfYear && (state.trust?.[b.id] ?? 0)>=3 && roll<.6) return {
    title:'A standing account',rate:10,
    line:'I can still read the number on my first receipt, #'+b.sale.id+'. I’ve asked them to set aside a purse for your work.',
  }
  const good=roll<.39+.05*t.ambition+.02*t.risk
  // Leave room for the usual dialogue. Holding the same account through
  // several seasons can bring a better purse or a less frequent caller.
  if (!good && roll<.82-.025*t.risk) return
  const [title,line]=(livelihoods[b.id] ?? livelihoods[profile.category])[Number(good)]
  const rate=b.sale ? (good ? 6+2*t.generosity : -9) : (good ? 4 : -4)
  return {title,line,rate}
}

// One subject in one week of a season, attached to this speaker. The
// objects and local crafts exist. Learning about them books no appointment,
// reserves no stock, and doesn't change any other person's availability.
export function hearsay(state:Career,b:Buyer,prior?:Patronage) {
  const s=state.shop!
  if (knownSince(b,prior)>=s.day || !s.independent || !state.customers || s.day<8) return
  const season=Math.floor((s.day-1)/seasonDays)
  const roll=(i:number)=>heard(state,b,season,i+1)
  if (roll(0)>.44 || Math.floor((s.day-1)/7)%3!==Math.floor(roll(1)*3)) return
  const town=names[Math.floor(roll(2)*names.length)]
  const trade=trades[town], lot=treatments[trade.goods]
  const place=premises(state,b)
  if (place && roll(3)<.45) return 'I passed your '+place+' in '+b.town+'. They were arguing about '+
    trades[b.town].craft.toLowerCase()+' all the way down the street.'
  const partner=state.house?.dealings?.[b.town]
  if (partner?.taught && roll(3)<.45) {
    const house=houses[b.town]
    return 'They still talk about the day you and '+house.smith+' bent over a drawing together at '+house.name+
      '. There’s a long tradition of '+trades[b.town].craft.toLowerCase()+' in '+b.town+'.'
  }
  if (roll(3)<.3) return 'A traveller sketched a design from '+town+' in the dust. The smiths there are known for '+
    trade.craft.toLowerCase()+'.'
  if (roll(3)<.4) {
    const methods=Object.values(workshopLots)
    const sample=methods[Math.floor(roll(4)*methods.length)]
    return 'I saw work they called ‘'+sample.name+'’. The smith broke three samples in front of me and kept the fourth.'
  }
  return 'Someone brought '+lot.name.toLowerCase()+' from '+town+'. I saw the wrapping. The buyer kept the rest to himself.'
}

// Run once on a candidate's unsaved visit. The selected enquiry and any
// later agreement already preserve the exact purse, words and promised lot.
export function returningVisit(state:Career,b:Buyer,type:number,t:Traits,offer:Visit,weight:number,prior?:Patronage) {
  if (knownSince(b,prior)>=state.shop!.day || b.accepted || b.enquiry || b.copyOffer) return {visit:offer,weight}
  const visit={...offer}
  const turn=householdTurn(state,b,t,prior)
  if (turn) {
    visit.reason+=' · '+turn.title
    visit.funds=Math.max(value(type,1,1),Math.round(visit.funds*(1+turn.rate/100)))
    if (b.sale) weight*=1+turn.rate/100
  }
  if (visit.itemId) return {visit,weight}
  const last=b.repeats?.at(-1) ?? b.sale
  const goods=trades[b.town].goods
  // A household may put a fitting aside for one further job. Only an
  // agreed handover can pay it out. The preceding sale fixes the draw.
  if (last?.agreement && last.id && !last.merchant && !last.agreement.terms.visit?.gift &&
      turn && turn.rate>0 && (state.trust?.[b.id] ?? 0)>=2 && suits(type,goods) &&
      heard(state,b,last.id,11)<treatments[goods].chance*(1+t.generosity/3)) {
    visit.itemId=last.id
    visit.gift=goods
    visit.line='We’ve kept a little '+treatments[goods].name.toLowerCase()+' in the family since you made #'+last.id+
      '. Finish this order and it goes with the silver.'
  } else {
    if (turn?.favour) visit.premium=Math.max(0,Math.min(21,visit.premium+turn.favour))
    const tale=hearsay(state,b,prior)
    visit.line=turn && (tale==null || turn.rate>=10 || turn.rate<=-10) ? turn.line : tale ?? visit.line
  }
  return {visit,weight}
}
