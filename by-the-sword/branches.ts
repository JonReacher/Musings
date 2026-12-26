import { publicWork } from './identity'
import { settleCash, spreadWord } from './apprenticeship'
import { journeyState, routeBetween, type Kingdom } from './atlas/roads'
import type { Career } from './career'
import { post } from './cashbook'
import { townCondition } from './commerce'
import { lots, value } from './craft'
import { availableStock } from './customer-trade'
import { draw } from './discovery'
import { atHome, branch, district, homeBase, ledgerLine, originals, readyHouse, recordHouse, trace,
  visiting, type Batch, type Branch, type Cargo, type Depot, type Lot } from './estates'
import { schoolEffect, taughtBonus } from './guild-record'
import { seats } from './houses'
import { cashBid } from './merchant'
import { advanceWork } from './shift'
import { design, types } from './smithy'
import { validPattern } from './specialists'
import { trades } from './traditions'
import { reserveWeekly, weeklyStock } from './supplies'
import { claimItem } from './transactions'
import { wallLesson } from './visitors'
import { appraise, stages, type StageResult } from './workpiece'

const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b)
const amount=(n:number,low:number,high:number)=>Math.min(high,Math.max(low,n))
const here=(c:Career,t:Depot)=>t===homeBase?atHome(c):visiting(c,t)
const canDirect=(c:Career,t:Kingdom)=>atHome(c) || visiting(c,t)
const where=(t:Depot)=>t===homeBase?'Acworth':t
const unitCost=[1,1,1,1,1.5,2,2.5,3,3.5]
export const serviceFee=24
export const specialtyFee=36
export const serviceLife=12
export const limitOf=(c:Career,b:Branch)=>(b.acquired?6:4)+(c.shop?.grounds?.depot?4:0)

export function roomFor(c:Career,b:Branch) {
  const inbound=c.house?.cargo?.filter(w=>w.to===b.town).length ?? 0
  return limitOf(c,b)-b.stock.length-(b.batch?.ids.length ?? 0)-inbound
}

export function management(c:Career,town:Kingdom) {
  const b=branch(c,town)
  if (!b || !canDirect(c,town)) return
  return {
    town,day:c.shop!.day,rent:b.rent,through:b.paidThrough,shut:!!b.shut,
    due:b.debt??0,busy:!!b.batch,service:!!b.forge && b.wear>0,
    specialty:b.specialty,wear:b.wear,
  }
}
type Terms=NonNullable<ReturnType<typeof management>>

export function manage(c:Career,q:Terms,action:'shut'|'open'|'repair'|'switch',model?:number) {
  const b=branch(c,q.town)
  if (!b || !same(management(c,q.town),q)) return false
  let message:string, price=0
  if (action==='shut') {
    if (b.shut || b.batch) return false
    b.shut=true
    message='Closed the shutters. Prepaid rent runs through day '+b.paidThrough+'.'
  } else if (action==='open') {
    if (!b.shut) return false
    price=(b.debt??0)+(q.day>b.paidThrough?b.rent:0)
    if (c.silver<price) return false
    if (q.day>b.paidThrough) b.paidThrough=q.day+6
    delete b.debt
    delete b.shut
    message='Open through day '+b.paidThrough+'.'
  } else if (action==='repair') {
    if (!q.service || b.shut || b.batch || c.silver<serviceFee) return false
    price=serviceFee
    b.wear=0
    message='Re-faced the anvil and reset the wheel.'
  } else if (action==='switch') {
    if (b.shut || !b.forge || b.batch || c.silver<specialtyFee) return false
    const example=originals(c).find(p=>p.id===model)
    if (!example || example.type===b.specialty) return false
    b.specialty=example.type
    price=specialtyFee
    message='Retrained on '+types[b.specialty].toLowerCase()+' #'+model+'.'
  } else return false
  b.cost+=price
  post(c,'expenses',-price,q.town+' · '+(action==='open'?'rent':action==='switch'?'retooling':'maintenance'))
  recordHouse(c,q.town+' · '+message)
  if (price) advanceWork(c,30)
  return true
}

export function production(c:Career,town:Kingdom,model:number,count:number,useBars:boolean) {
  const b=branch(c,town), s=c.shop!
  if (!b || !canDirect(c,town) || !b.forge || b.shut || b.batch || !Number.isInteger(count) ||
      count<1 || count>3 || count>roomFor(c,b) || typeof useBars!=='boolean' || b.wear+count>serviceLife) return
  const p=originals(c,b.specialty).find(x=>x.id===model)
  if (!p) return
  const {tier,bars,mat}=design(p.type,p.parts)
  const regional=townCondition(s,town)
  const local=trades[town].type===p.type
  const veteran=Math.min(18,Math.floor(b.made/3)*3)
  const lesson=wallLesson(c,p.type)
  const teaching=schoolEffect(c,town,p.type)==='teacher'?taughtBonus:0
  const training=(b.acquired?10:0)+(local?8:0)+veteran+lesson+teaching
  const fine=amount(39+training+(p.quality==='Masterwork'?13:0)-4*(tier-1)-Math.max(0,b.wear-5)*3,10,87)
  const fault=amount(5+2*tier+Math.max(0,b.wear-6)*2-Math.floor(training/6),2,23)
  // One silver to set up. Let simple utility work pay its way while the
  // crew claims a larger share for intricate designs, up to a master’s fee.
  const wages=1+count*amount(Math.round(value(p.type,tier,1)*.57-10),1,96)
  // Local suppliers compete with the levy. A wagon from River Gate costs
  // less silver but removes real bars and fuel from the smith's shelf now.
  const inputs=count*(useBars?1:Math.max(2,Math.round(bars*unitCost[mat]+(tier-1)*1.5-(regional?.metal??0)/2)))
  // The public stalls have the same weekly allotment for the player,
  // riders and local crews. Higher steels must come from River Gate.
  const stock=weeklyStock(s,town)
  const order={metal:Math.ceil(count*bars/4)*Math.max(1,tier-1),fuel:count*(tier+1)}
  const shortage=useBars?'':tier>3?'Send the higher steel from River Gate.':
    !stock || order.metal>stock.metal || order.fuel>stock.fuel ? 'Short at the local stalls. Send bars from home or wait for next week.':''
  const fuel=useBars?count:0, metal=useBars?count*bars:0
  const cost=wages+inputs
  const drawings=trace(p)
  const due=s.day+Math.ceil((count+tier)/2)+Number(useBars && town!=='Acworth')
  const width={town,ordered:s.day,drawing:drawings,count,mat,metal,fuel,due,cost,wages,inputs,fine,fault,lesson,teaching,useBars}
  const example={...p,masterId:p.id,source:undefined,treatment:undefined,value:value(p.type,tier,1)}
  const prices=(quality:number)=>Array.from({length:count},(_,k)=>cashBid(c,{...example,
    quality:quality===2?'Fine':'Common',value:value(p.type,tier,quality)},district(town),k).price)
  const common=prices(1), better=prices(2), sum=(prices:number[])=>prices.reduce((a,v)=>a+v,0)
  return {...width,common:sum(common),better:sum(better),wanted:common.filter(Boolean).length,order,stock,shortage,
    eligible:!shortage && c.silver>=cost && s.stock[mat]>=metal && s.stock[1]>=fuel}
}
export type Production=NonNullable<ReturnType<typeof production>>

export function commissionBatch(c:Career,q:Production) {
  if (!q.eligible || !same(production(c,q.town,q.drawing.id,q.count,q.useBars),q)) return false
  const b=branch(c,q.town)!, s=c.shop!
  const {ordered,due,drawing,useBars,cost,fault,fine}=q
  if (!useBars && !reserveWeekly(s,q.town,q.order)) return false
  const ids=Array.from({length:q.count},()=>++s.serial)
  b.batch={ordered,due,drawing:structuredClone(drawing),useBars,cost,fault,fine,ids}
  post(c,'wages',-q.wages,q.town+' · bench #'+ids[0])
  post(c,useBars?'expenses':'supplies',-q.inputs,q.town+(useBars?' · carriage':' · local bars'))
  s.stock[1]-=q.fuel
  s.stock[q.mat]-=q.metal
  if (useBars) lots(s)
  b.wear+=q.count
  b.cost+=cost
  ledgerLine(c,drawing.type).cost+=cost
  recordHouse(c,q.town+' · '+ids.length+' from #'+drawing.id+' due day '+due+'.')
  advanceWork(c,30)
  return true
}

function finish(c:Career,b:Branch,job:Batch) {
  const pattern=job.drawing, seed=c.customers!.seed, today=c.shop!.day
  const quality=[0,0,0]
  for (const id of job.ids) {
    const roll=(stream:number)=>draw(seed,id,6050+seats.indexOf(b.town)*8+stream)
    const n=roll(0)*100
    const q=n<job.fault?0:n>=100-job.fine?2:1
    quality[q]++
    const weak=Math.floor(roll(1)*3)
    const results:Partial<Record<typeof stages[number],StageResult>>={}
    for (const [i,stage] of stages.entries()) {
      const cap=i===weak?q:2
      results[stage]={disposition:'continue',gradeCap:cap,
        score:[46,61,76][cap]+Math.floor(roll(2+i)*11),reasons:['automatic']}
    }
    const appraisal=appraise({...pattern,results},2)
    const item={...appraisal,id,type:pattern.type,masterId:pattern.id,m:pattern.m,initials:pattern.initials,
      material:pattern.material,appearanceVersion:1,f:0,branch:b.town,origin:{day:today,forge:b.town},
      ...(pattern.plan && {plan:structuredClone(pattern.plan)}),results}
    b.stock.push(item)
    b.made++
    ledgerLine(c,pattern.type).made++
  }
  delete b.batch
  b.last=quality.map((n,i)=>n?n+' '+['Rough','Common','Fine'][i]:'').filter(Boolean).join(' · ')+' from #'+pattern.id
  recordHouse(c,b.town+' · '+b.last)
}

export function selling(c:Career,town:Kingdom,id:number) {
  const b=branch(c,town)
  if (!b || b.shut || !canDirect(c,town)) return
  const item=b.stock.find(p=>p.id===id)
  if (!item) return
  const quote=cashBid(c,item,district(town))
  return {town,id,day:c.shop!.day,price:quote.price,remaining:quote.remaining,rate:quote.rate}
}

export function sellLocal(c:Career,q:NonNullable<ReturnType<typeof selling>>) {
  const b=branch(c,q.town)
  if (!b || !q.price || !same(selling(c,q.town,q.id),q)) return false
  const index=b.stock.findIndex(p=>p.id===q.id)
  const p=b.stock[index]
  if (!settleCash(c,p,district(q.town))) return false
  b.stock.splice(index,1)
  b.takings+=q.price
  b.sold++
  const row=ledgerLine(c,p.type)
  row.sold++
  row.takings+=q.price
  recordHouse(c,b.town+' · Sold #'+q.id+' for '+q.price+' silver.')
  advanceWork(c,15)
  return true
}

// Quote one instruction to the factor. Only ordinary house copies are
// offered. Higher appraisals get first refusal. Simulate how the house’s
// reliability and first short-blade sale affect the very next bid, without
// cloning the Collection, consuming demand or recording a receipt.
export function counterOffer(c:Career,town:Kingdom) {
  const b=branch(c,town), s=c.shop!
  if (!b || b.shut || !canDirect(c,town)) return
  const list=b.stock.filter(p=>p.masterId && p.branch && (p.quality==='Fine' || p.quality==='Common'))
    .sort((a,b)=>b.value-a.value || a.id-b.id)
  if (list.length<2) return
  const quote={...c,shop:{...s,shift:{...s.shift},apprentice:s.apprentice && {...s.apprentice},
    independent:s.independent && {...s.independent},standingWeek:structuredClone(s.standingWeek),
    identity:structuredClone(s.identity)}}
  const reserved=new Map<number,number>(), bids:{id:number;price:number}[]=[]
  let total=0
  for (const p of list) {
    const prior=reserved.get(p.type)??0
    const {price}=cashBid(quote,p,district(town),prior)
    if (!price) continue
    bids.push({id:p.id,price})
    total+=price
    reserved.set(p.type,prior+1)
    spreadWord(quote.shop,p)
    publicWork(quote,p)
  }
  if (bids.length>1) return {town,bids,total,day:s.day,minutes:15*bids.length}
}

export function releaseCopies(c:Career,q:NonNullable<ReturnType<typeof counterOffer>>) {
  if (!same(counterOffer(c,q.town),q)) return false
  // The merchant takes the lot on today's terms. Only after the sale
  // does the clerk spend the same time posting each individual receipt.
  const b=branch(c,q.town)!
  for (const bid of q.bids) {
    const item=b.stock.splice(b.stock.findIndex(p=>p.id===bid.id),1)[0]
    settleCash(c,item,district(q.town))
    const row=ledgerLine(c,item.type)
    row.sold++
    row.takings+=bid.price
  }
  b.sold+=q.bids.length
  b.takings+=q.total
  recordHouse(c,q.town+' · Sold '+q.bids.map(v=>'#'+v.id).join(', ')+' for '+q.total+' silver.')
  advanceWork(c,q.minutes)
  return true
}

export function lotsAt(c:Career,from:Depot) {
  if (from===homeBase) return availableStock(c).filter(p=>p.origin && p.results && !p.returnDeal && validPattern(p)) as Lot[]
  return branch(c,from)?.stock ?? []
}

export function freight(c:Career,from:Depot,to:Depot,id:number) {
  if (from===to || !readyHouse(c) || (!atHome(c) && !here(c,from) && !here(c,to)) ||
      (from!==homeBase && !branch(c,from)) || (to!==homeBase && !branch(c,to))) return
  const dest=branch(c,to)
  if (dest && (dest.shut || roomFor(c,dest)<1)) return
  const lot=lotsAt(c,from).find(l=>l.id===id)
  if (!lot) return
  const s=c.shop!, store=s.grounds?.depot
  const roads=where(from)===where(to)?0:routeBetween(where(from),where(to)).miles
  const local=here(c,from) && to===homeBase || here(c,to) && from===homeBase
  const hereNow=journeyState(c.travel).current
  // While physically at a shop you may carry a piece yourself. Returning
  // to the map still means taking the road home with the rest of your stock.
  const carry=local && (from===hereNow || to===hereNow)
  const slots=store?6:2
  if (!carry && (c.house?.cargo?.length ?? 0)>=slots) return
  const weather=townCondition(s,where(to)) ?? townCondition(s,where(from))
  const fee=carry?0:Math.max(1,2+Math.ceil(roads/50)-(store?2:0))
  const due=carry?s.day:s.day+Math.max(1,Math.ceil(roads/140))
  const risk=carry?0:amount(12+(weather?.risk ?? 0)-(store?8:0),2,44)
  return {from,to,id,day:s.day,fee,due,risk,carry,eligible:c.silver>=fee}
}
export type Route=NonNullable<ReturnType<typeof freight>>

function receive(c:Career,box:Cargo) {
  if (box.to===homeBase) c.shop!.items.unshift(box.lot)
  else branch(c,box.to)!.stock.push(box.lot)
  recordHouse(c,box.to+' · Received #'+box.lot.id+' from '+box.from+'.')
}

export function dispatch(c:Career,q:Route) {
  if (!q.eligible || !same(freight(c,q.from,q.to,q.id),q)) return false
  const b=branch(c,q.from)
  const lot:Lot=b?b.stock.splice(b.stock.findIndex(l=>l.id===q.id),1)[0]:claimItem(c.shop!,q.id)
  if (!lot) return false
  post(c,'expenses',-q.fee,'#'+lot.id+' · '+q.from+' to '+q.to)
  const owner=b ?? branch(c,q.to)!
  owner.cost+=q.fee
  ledgerLine(c,lot.type).cost+=q.fee
  const box:Cargo={from:q.from,to:q.to,sent:q.day,due:q.due,risk:q.risk,paid:q.fee,lot}
  if (q.carry) receive(c,box)
  else {
    const h=c.house!
    ;(h.cargo ??= []).push(box)
    recordHouse(c,'#'+q.id+' · '+q.from+' to '+q.to+' by day '+q.due+'.')
    advanceWork(c,15)
  }
  return true
}

export function advanceBranches(c:Career) {
  const h=c.house
  if (!h?.branches?.length) return
  const day=c.shop!.day
  for (const b of h.branches) {
    if (b.batch && b.batch.due<=day) finish(c,b,b.batch)
    if (b.shut || day<=b.paidThrough) continue
    if (c.silver<b.rent) {
      b.shut=true
      // Arrears cover one missed week, never an unbounded daily charge.
      b.debt=b.rent
      b.paidThrough=day+6
      recordHouse(c,b.town+' shuttered. Settle '+b.rent+' silver in rent or bring stock home.')
    } else {
      b.cost+=b.rent
      b.paidThrough=day+6
      post(c,'expenses',-b.rent,b.town+' · seven days’ rent')
    }
  }
  if (h.cargo) h.cargo=h.cargo.filter(box=>{
    if (box.due>day) return true
    if (!box.delayed && draw(c.customers!.seed,box.lot.id,6510+box.sent+seats.indexOf(where(box.to)))<box.risk/100) {
      box.due++
      box.delayed=true
      recordHouse(c,'#'+box.lot.id+' held up on the road. Expected day '+box.due+'.')
      return true
    }
    receive(c,box)
    return false
  })
}
