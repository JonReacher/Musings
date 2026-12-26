import { journeyState, names, type Kingdom } from './atlas/roads'
import type { Career } from './career'
import type { Shop } from './smithy'
import { draw, hasTrade } from './discovery'
import { post } from './cashbook'
import { lots, record } from './craft'
import { profiles } from './roster'
import { embargo, seasonDays, seasonName } from './seasons'
import { trades } from './traditions'
import { treatments } from './rare-stock'

// Market news is public for the whole week. It does not consume a roll from
// the customers, the levy, the exchange or the player's next piece of work.
export type Condition = {
  key:string; title:string; line:string; through:number
  kind:number; rate:number; risk:number; metal:number; fuel:number
}
type News = Omit<Condition,'through'>
const weekOf = (day:number)=>Math.floor((day-1)/7)
const family = ['swords','axes','polearms','daggers','maces','knives','nails','horseshoes']

function news(key:string,title:string,line:string,kind:number,rate:number,risk=0,metal=0,fuel=0):News {
  return {key,title,line,kind,rate,risk,metal,fuel}
}

const stalls = {
  timber:news('timber','New roof trees','I counted twelve new doorways on the way in. Every joiner wants nails before the rain.',6,10,0,-1,-2),
  fair:news('fair','An open purse','The trestles are up for the feast. Even the cooks want a knife to show off at table.',5,12,-5,1),
  lists:news('lists','The painted lists','There’s prize money for the best cut. Half the knights have brought a second purse for a sword.',0,15,-5,0,2),
  watch:news('watch','A second watch','They doubled the watch at the gate. The reeve can pay for hafts and heads, but he’s keeping the good wagons.',2,14,12,-2),
  lean:news('lean','Empty bins','The grain carts came back half full. Folk are buying bread and sharpening last year’s knives.',5,-12,8,0,-3),
  coppice:news('coppice','The coppice cut','You can smell the new charcoal from the ridge. The woodcutters will pay for an axe that keeps its bite.',1,12,-6,0,6),
  toll:news('toll','A new road toll','The toll took the shine off the fair. Fine daggers came back in the same velvet they went out in.',3,-11,14,-2,-3),
  mail:news('mail','A test of mail','The armorer has offered a purse for a dent in his best mail. Bring a mace if you want a crowd.',4,15,0,-1),
  flood:news('flood','A broken span','The ford took a cart and both wheels. They’re repairing the bridge and paying well for nails.',6,10,22,-2,-4),
  drive:news('drive','The long drove','The dealers slept in the stables last night. At first light every farrier had a queue.',7,10,8,-1),
  freeze:news('freeze','Ice on the road','I led my mare down the last hill. The stable yard wants shoes, and the fuel carts are late.',7,10,20,-1,-6),
  glut:news('glut','Surplus arms','A captain sold a rack of swords to cover his men’s pay. The stalls have enough to last the week.',0,-12,0,2),
  freight:news('freight','The iron wagons','Three wagons of ore arrived together. Their drivers have silver to spend on daggers.',3,10,-7,3,2),
}
const seasonal:Record<string,News[]> = {
  Spring:[stalls.flood,stalls.fair,stalls.timber,stalls.drive],
  Summer:[stalls.lists,stalls.watch,stalls.toll,stalls.mail],
  Autumn:[stalls.lean,stalls.coppice,stalls.glut,stalls.freight],
  Winter:[stalls.freeze,stalls.toll,stalls.glut,stalls.lean],
}

export function townCondition(s:Shop, town:Kingdom):Condition | undefined {
  if (!s.independent || !s.discovery || s.day<8 || !names.includes(town)) return
  const week=weekOf(s.day), through=(week+1)*7
  const war=embargo(s)
  if (war?.town===town) return {
    ...news('levy','The summer levy','Two metal lots go straight to the muster. The quartermaster will pay to fill the ranks.',war.weapon,12,18),
    through:war.day+seasonDays-1,
  }
  const roll=draw(s.discovery.seed,week,4100+names.indexOf(town))
  if (roll<.16) return
  const local=trades[town]
  const custom=news('custom',local.craft,'The local masters are showing their work. Travellers want to take a piece home.',local.type,12,-4)
  const options=[...seasonal[seasonName(s.day)],custom,stalls.timber,stalls.lists,stalls.freight]
  return {...options[Math.floor((roll-.16)/.84*options.length)],through}
}

// A traveller can repeat news from one other market where the smith has
// a right to trade. Only the story travels, never an offer or a supplier.
export function roadNews(state:Career,town:Kingdom) {
  const s=state.shop!
  if (!visiting(state,town)) return
  const towns=names.filter(t=>t!==town && hasTrade(state,t) && townCondition(s,t))
  if (!towns.length) return
  const other=towns[Math.floor(draw(s.discovery!.seed,weekOf(s.day),4120+names.indexOf(town))*towns.length)]
  return {town:other,condition:townCondition(s,other)!}
}

export function marketHeadline(condition:Condition) {
  const {title,through,kind,rate}=condition
  const change=kind>=6 ? (rate>0?'+1':'−1')+' silver per batch before grading' : (rate>0?'+':'−')+Math.abs(rate)+'% of appraisal on cash bids'
  return title+' · '+family[kind]+' '+change+' through day '+through
}

type Order = {
  day:number; due:number; risk:number; paid:number; rare:boolean; grade:number
  delay?:true
}
type Report = Pick<Order,'rare'|'paid'|'grade'> & {day:number; delivery:'on time'|'late'|'relief'|'recalled'}
type Account = {booked:number; bond:number; orders:number; cargo?:Order; report?:Report}
export type Commerce = {
  carriers?:Partial<Record<Kingdom,Account>>
  stock?:Partial<Record<Kingdom,{week:number; metal:number; fuel:number}>>
  emergency?:number
}

export function commercePrepaid(s:Shop) {
  return Object.values(s.commerce?.carriers ?? {}).reduce((sum,a)=>sum+(a.cargo?.paid ?? 0),0)
}

export function commerceNotice(state:Career) {
  const s=state.shop!
  if (!postOpen(s)) return ''
  const carriers=s.commerce?.carriers ?? {}
  const stalled=names.find(t=>carriers[t]?.cargo?.delay)
  const recent=names.find(t=>carriers[t]?.report?.day===s.day && carriers[t]?.report?.delivery!=='recalled')
  const label='Craft exchange → Carters’ post'
  if (stalled) return stalled+' cargo delayed. '+label+' for help.'
  if (recent) return recent+' cargo arrived. See '+label+'.'
  if (emergencyOffer(state)) return 'Emergency stores available. See '+label+'.'
  const pending=onTheRoad(s)
  if (pending.length) return pending.map(t=>t+' cart due day '+carriers[t]!.cargo!.due).join(' · ')+'. See '+label+'.'
  const local=townCondition(s,'Acworth')
  const away=townCondition(s,'Wulfhamstead')
  return local ? marketHeadline(local)+'.' : away ? 'Wulfhamstead · '+marketHeadline(away)+'.' : ''
}

// The ordinary counter and these prepaid loads are separate stocks. The same
// person always trades in the same town. An introduction is never inferred
// just because someone has bought a charter or sent an assistant.
type Carrier = {
  id:string; goods:[material:number,count:number][]; price:number
  days:number; risk:number; line:string
}
const carriers:Record<Kingdom,Carrier> = {
  Acworth:{id:'matthias',goods:[[2,3],[1,6]],price:12,days:2,risk:16,
    line:'I pass the pits on my way back from market. Give me the silver now and I’ll keep the tail of the cart for you.'},
  Wulfhamstead:{id:'nell',goods:[[1,14],[0,4]],price:18,days:2,risk:10,
    line:'I’ve a wool cart going back empty. A tarp of my own over the charcoal and it’ll all reach you dry.'},
  Hrafnaburh:{id:'wulfric',goods:[[4,8]],price:19,days:3,risk:17,
    line:'Bars of equal weight. I’ll chalk a mark across the ends so you know they left the wharf together.'},
  Brackenford:{id:'alys',goods:[[2,9],[0,4]],price:14,days:3,risk:26,
    line:'I can take ore as ballast. Costs you next to nothing until the river remembers it’s a river.'},
  Oakhaven:{id:'githa',goods:[[1,24],[0,8]],price:27,days:3,risk:20,
    line:'My brother tends the clamps. I weigh the sacks. You’ll find very little dust at the bottom.'},
  Thornburh:{id:'candida',goods:[[5,6],[1,3]],price:17,days:2,risk:13,
    line:'We buy iron for the clappers. The smaller lengths I can spare, if you take the lot.'},
  Stanburh:{id:'wade',goods:[[2,5],[1,15]],price:21,days:4,risk:19,
    line:'There’s a place for your sacks on the lime road. They’ll look white, mind. The coals inside will be quite black.'},
  Dunstanmere:{id:'sigurd',goods:[[4,6],[0,4]],price:16,days:2,risk:15,
    line:'A good boat needs more nails than you’d think. I keep a store of bars for the yards.'},
  Thorncastel:{id:'aldhelm',goods:[[1,12],[5,6]],price:25,days:3,risk:17,
    line:'They’ve moved the gatehouse on me again. I’ll have no use for hinge stock till the mortar sets.'},
  'Ashwold Keep':{id:'orman',goods:[[0,16],[6,4]],price:24,days:3,risk:16,
    line:'Old apple wood from the orchard. Take some of the estate steel too. The last buyer left me with all the short bars.'},
  'Bastards Haven':{id:'grim',goods:[[2,6],[6,4]],price:18,days:4,risk:34,
    line:'The marsh will give you plenty of iron for your money. Getting it off the marsh is what you pay me for.'},
  Eorlstan:{id:'wilmot',goods:[[7,4],[1,3]],price:36,days:4,risk:9,
    line:'I know a fellow at the palace forge. Send a purse with me and you can have the pick of his surplus.'},
}

export const postOpen=(s:Shop)=>!!(s.independent && s.discovery && s.day>=8)

// Outlying public stalls restock in step with the two home towns. Backed
// orders and the detour for Blackfen iron draw from separate stores.
const warehouses:Partial<Record<Kingdom,[number,number]>>={
  Hrafnaburh:[12,12],Brackenford:[8,17],Oakhaven:[5,32],Thornburh:[9,17],
  Stanburh:[9,19],Dunstanmere:[5,15],Thorncastel:[8,18],'Ashwold Keep':[6,16],
  'Bastards Haven':[10,10],Eorlstan:[11,15],
}

export function publicStock(s:Shop,town:Kingdom) {
  if (!s.independent || !s.discovery || !Object.hasOwn(warehouses,town)) return
  const week=weekOf(s.day)
  const stored=s.commerce?.stock?.[town]
  if (stored?.week===week) return stored
  const [ore,coal]=warehouses[town]!, event=townCondition(s,town)
  return {week,metal:ore+(event?.metal ?? 0),fuel:coal+(event?.fuel ?? 0)}
}

export function ironToll(s:Shop,town:Kingdom) {
  return Number(Object.hasOwn(warehouses,town) && (townCondition(s,town)?.risk ?? 0)>=12)
}

export function onTheRoad(s:Shop) {
  return names.filter(t=>s.commerce?.carriers?.[t]?.cargo)
}

function visiting(state:Career,town:Kingdom) {
  if (!postOpen(state.shop!) || !hasTrade(state,town)) return false
  const {current,underway}=journeyState(state.travel)
  return !underway && current===town
}

// Keep Wulfric’s introduction meaningful. A sale can introduce the local
// travelling merchant. A charter elsewhere gives access to the road only.
export function localCarrier(state:Career,town:Kingdom) {
  if (!visiting(state,town)) return
  const s=state.shop!, carrier=carriers[town], account=s.commerce?.carriers?.[town]
  if (town==='Hrafnaburh' && !state.supplier) return
  if (town==='Acworth' && !account && !s.shift?.rep && !s.identity?.overall &&
      !state.customers?.toolDays && !s.shift?.deliveries?.length) return
  if (town==='Wulfhamstead' && !state.woolfordTrade && !account) return
  return carrier
}

export function supplierName(town:Kingdom) {
  return profiles.get(carriers[town].id)!.name
}

const disruption:Record<string,string>={
  flood:'The bridge beams floated past us at dawn. Your load is dry. We’re taking the upper ford.',
  levy:'The quartermaster put the muster wagons first. We’ve a place just behind the last of them.',
  watch:'Two watches at the gate, each counting the very same carts.',
  toll:'They held us over the new toll. I’ve paid my share. Your price stands.',
  freeze:'My mare slipped on the hill. We’re waiting on the farrier for ice nails.',
  drive:'The road is a river of cattle. We’ll follow the last of the herd.',
  lean:'They’re checking each load for hidden grain. The lane is full of carts.',
}
const hindrance:Record<Kingdom,string>={
  Acworth:'A wheel split at the hub. We’re making another. It won’t cost you a penny more.',
  Wulfhamstead:'A wool bale broke its ropes. We had to strip the cart and load it again.',
  Hrafnaburh:'The iron came off the ship too late for the night gate.',
  Brackenford:'The ferryman took one look at his rope and sent for a new one.',
  Oakhaven:'A sack started smoking. We’re waiting for a fresh batch to cool.',
  Thornburh:'The mare threw a shoe outside the guildhall. No harm done.',
  Stanburh:'Both wheels stuck in the ruts from the quarry carts.',
  Dunstanmere:'A headwind kept the boat in harbour. I’ll meet it on the farther bank.',
  Thorncastel:'The masons blocked the gate with a stone too wide for the arch.',
  'Ashwold Keep':'A tree fell across the orchard road. We’ve sent for axes.',
  'Bastards Haven':'We lost the causeway in the mist. Better to wait than lose a cart.',
  Eorlstan:'They called my driver up to the palace. I’ve sent my nephew in his place.',
}

// A cart can miss its date after the road has already cleared. Tell the
// story of the journey that was actually booked, including last week's news.
export function delayMessage(s:Shop,town:Kingdom) {
  const q=s.commerce?.carriers?.[town]?.cargo
  if (!q?.delay) return
  const event=townCondition({...s,day:q.day},town)
  return (event && disruption[event.key]) ?? hindrance[town]
}

// The best loads include one bar for testing the batch. For a carter
// dealing in raw ore or fuel this is wrought iron from the local forge.
export function consignable(town:Kingdom,grade:number):Carrier['goods'] {
  const goods=carriers[town].goods
  if (grade!==2) return goods
  if (!goods.some(([id])=>id>=4)) return [...goods,[4,1]]
  return goods.map(([id,n])=>[id,n+Number(id>=4)])
}

function terms(s:Shop,town:Kingdom,bond:number,client:number,guard:boolean,rare:boolean) {
  const carrier=carriers[town], day=s.day, week=weekOf(day)
  const weather=townCondition(s,town)
  const roll=(stream:number)=>draw(s.discovery!.seed,week,4200+10*names.indexOf(town)+stream)
  // Other workshops can secure the local cart first. Matthias keeps his
  // return journey open for the village, even while other roads are closed.
  if (town!=='Acworth' && roll(0)<Math.max(0,.14-.04*bond)) return
  const discount=bond+client
  const risk=guard?0:Math.min(60,Math.max(4,carrier.risk+(weather?.risk ?? 0)-2*bond))
  const due=day+carrier.days-Number(guard)
  // Rare parcels ride with the regular order. Their seal stays separate
  // from the exchange's one public lot. They cannot be previewed from home.
  const lot=treatments[trades[town].goods]
  if (rare && (bond<2 || roll(1)>=lot.chance*(1+client/4))) return
  // Low-grade sweepings cost less. A regular is more often offered the
  // hand-picked stock. Quality is shown and recorded before any payment.
  const quality=roll(4)+.06*bond
  const grade=quality<.15 ? 0 : quality>.85 ? 2 : 1
  const change=Math.floor(roll(2)*5)-2+Math.round((weather?.risk ?? 0)/6)+2*(grade-1)
  const paid=carrier.price+change-discount+(guard?carrier.days+3:0)+(rare?Math.ceil(lot.price*.8):0)
  return {town,guard,day,due,risk,paid,change,discount,rare,grade}
}

export function cargoOffer(state:Career,town:Kingdom,guard=false,rare=false) {
  if (typeof guard!=='boolean' || typeof rare!=='boolean') return
  const s=state.shop!, carrier=localCarrier(state,town)
  if (!carrier || onTheRoad(s).length>=2) return
  const account=s.commerce?.carriers?.[town]
  if (account && (account.cargo || weekOf(account.booked)===weekOf(s.day))) return
  const client=Math.min(2,Math.max(0,Math.floor(state.trust?.[carrier.id] ?? 0)))
  return terms(s,town,account?.bond ?? 0,client,guard,rare)
}

type Quote=NonNullable<ReturnType<typeof cargoOffer>>

export function bookCargo(state:Career,preview:Quote) {
  const q=cargoOffer(state,preview.town,preview.guard,preview.rare)
  if (!q || state.silver<q.paid || JSON.stringify(q)!==JSON.stringify(preview)) return false
  const {day,due,risk,paid,town,rare,grade}=q
  const s=state.shop!, book=(s.commerce??={}).carriers??={}
  const account=book[town]??={booked:day,bond:0,orders:0}
  account.booked=day
  account.cargo={day,due,risk,paid,rare,grade}
  const person=state.customers?.buyers.find(b=>b.id===carriers[town].id)
  if (person) person.met??={day,reason:'Booked a cart in '+town}
  post(state,'supplies',-paid,supplierName(town)+' · cart due day '+due)
  return true
}

export const graceDays=2

function finishCargo(s:Shop,town:Kingdom,delivery:Report['delivery']) {
  const account=s.commerce!.carriers![town]!
  const {rare,paid,grade}=account.cargo!
  if (delivery==='recalled') {
    account.bond=Math.max(0,account.bond-1)
  } else {
    for (const [id,n] of consignable(town,grade)) {
      s.stock[id]+=n
      record(s,id,n,grade)
    }
    if (rare) {
      const id=trades[town].goods, stock=s.discovery!.supplies
      stock[id]=(stock[id] ?? 0)+1
    }
    account.orders++
    account.bond=Math.min(3,account.bond+1)
  }
  account.report={day:s.day,rare,paid,delivery,grade}
  delete account.cargo
}

function delayed(s:Shop,town:Kingdom,q:Order) {
  return draw(s.discovery!.seed,weekOf(q.day),4203+10*names.indexOf(town))*100<q.risk
}

// Only the shared calendar settles shipments. A delay is determined by the
// booked route and week, even when a different season has begun at delivery.
export function advanceCommerce(state:Career) {
  const s=state.shop!
  if (!s.commerce?.carriers) return
  for (const town of onTheRoad(s)) {
    const q=s.commerce.carriers[town]!.cargo!
    if (s.day<q.due) continue
    if (delayed(s,town,q)) {
      if (s.day<q.due+graceDays) {
        q.delay=true
        continue
      }
      finishCargo(s,town,'late')
    } else finishCargo(s,town,'on time')
  }
}

// A breakdown is a choice, never a forfeiture. Doing nothing keeps the full
// load and relationship. A relief cart can unload at the forge immediately.
export function rescueOffer(state:Career,town:Kingdom) {
  const s=state.shop!, q=s.commerce?.carriers?.[town]?.cargo
  if (!q?.delay || !visiting(state,'Acworth')) return
  return {day:s.day,town,booked:q.day,cost:carriers[town].days+4,refund:Math.floor(q.paid*.75)}
}

// One costly reserve can save a short-blade promise when the public
// allowance runs short. Foraging remains available to a penniless smith.
export function emergencyOffer(state:Career) {
  const s=state.shop!
  if (!visiting(state,'Acworth')) return
  const week=weekOf(s.day)
  if (s.commerce?.emergency && weekOf(s.commerce.emergency)===week) return
  if ((s.market?.week===week && (!s.market.metal || s.market.fuel<3)) ||
      onTheRoad(s).some(t=>s.commerce!.carriers![t]!.cargo!.delay))
    return {day:s.day,price:9}
}

export function buyReserve(state:Career,day:number) {
  const q=emergencyOffer(state)
  if (!q || q.day!==day || state.silver<q.price) return false
  const s=state.shop!
  post(state,'supplies',-q.price,'Acworth · emergency ore and fuel')
  ;(s.commerce??={}).emergency=day
  s.stock[2]++
  s.stock[1]+=3
  lots(s)
  return true
}

export function resolveDelay(state:Career,preview:NonNullable<ReturnType<typeof rescueOffer>>,choice:'relief'|'recalled') {
  const q=rescueOffer(state,preview.town)
  if (!q || !['relief','recalled'].includes(choice) || JSON.stringify(q)!==JSON.stringify(preview)) return false
  if (choice==='relief') {
    if (state.silver<q.cost) return false
    post(state,'expenses',-q.cost,q.town+' · relief cart')
  } else post(state,'refunds',q.refund,q.town+' · recalled load')
  finishCargo(state.shop!,q.town,choice)
  return true
}

export function validCommerce(state:Career) {
  const s=state.shop!, book=s.commerce
  if (book===undefined) return true
  const object=(v:unknown)=>!!v && typeof v==='object' && !Array.isArray(v)
  const count=(n:number,max:number,low=0)=>Number.isSafeInteger(n) && n>=low && n<=max
  const date=(n:number)=>count(n,s.day,8)
  if (!object(book) || !s.independent || !s.discovery) return false
  if (book.emergency!==undefined && !date(book.emergency)) return false
  if (book.stock!==undefined) {
    if (!object(book.stock)) return false
    for (const [key,item] of Object.entries(book.stock)) {
      const town=key as Kingdom
      if (!hasTrade(state,town) || !object(item) || !count(item.week,weekOf(s.day))) return false
      const full=publicStock({...s,day:item.week*7+1,commerce:undefined},town)
      if (!full || !count(item.metal,full.metal) || !count(item.fuel,full.fuel)) return false
    }
  }
  if (book.carriers===undefined) return true
  if (!object(book.carriers) || !postOpen(s)) return false
  for (const [key,account] of Object.entries(book.carriers)) {
    const town=key as Kingdom
    if (!hasTrade(state,town) || !object(account) || !date(account.booked) ||
        !count(account.orders,weekOf(account.booked)) || !count(account.bond,Math.min(3,account.orders))) return false
    const cargo=account.cargo, previous=account.report, actor=carriers[town]
    const purchase=(receipt:Order|Report)=>object(receipt) && date(receipt.day) &&
      typeof receipt.rare==='boolean' && count(receipt.grade,2) &&
      count(receipt.paid,actor.price+(receipt.rare?treatments[trades[town].goods].price:0)+15,1)
    if (cargo!==undefined) {
      if (!purchase(cargo) || cargo.day!==account.booked || s.day>=cargo.due+graceDays ||
          account.orders>=weekOf(account.booked) ||
          (s.day<cargo.due?cargo.delay!==undefined:cargo.delay!==true || !delayed(s,town,cargo))) return false
      // Customer trust can change in transit. The original terms must still
      // match an available quote at one of the three possible trust rates.
      const placed={...s,day:cargo.day}
      if (![0,1,2].some(client=>{
        const q=terms(placed,town,account.bond,client,cargo.risk===0,cargo.rare)
        return q && q.due===cargo.due && q.paid===cargo.paid && q.grade===cargo.grade && q.risk===cargo.risk
      })) return false
    }
    if (previous!==undefined && (!purchase(previous) ||
        !['on time','late','relief','recalled'].includes(previous.delivery) ||
        (previous.delivery!=='recalled' && (!account.orders || !account.bond)) ||
        (cargo?previous.day>account.booked:previous.day<=account.booked))) return false
    if (!previous && (!cargo || account.orders)) return false
  }
  return onTheRoad(s).length<=2
}
