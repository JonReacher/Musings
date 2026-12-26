import type { Kingdom } from './atlas/roads'
import type { Career } from './career'
import { post } from './cashbook'
import { townCondition } from './commerce'
import { lots, record } from './craft'
import { draw } from './discovery'
import { atHome, branch, district, recordHouse, visiting, type Lot } from './estates'
import { names } from './marks'
import { beltLife, beltFee, takeSpare } from './mill-belt'
import { reserved } from './sets'
import { advanceWork } from './shift'
import { level, materials, type Shop } from './smithy'
import { reputation } from './transactions'

export const property={
  mill:{name:'Water hammer',price:275,body:'Fit the mill drive to the forge. Save 30 working minutes on each new blank. The leather belt lasts for 12 blanks.'},
  depot:{name:'Carters’ yard',price:430,body:'Raise a covered warehouse. Four more shelf places per shop, six carts on the road, two silver off carriage and fewer delays.'},
  hall:{name:'Hall of blades',price:660,body:'Hang three of your finest pieces on the private wall. Displayed work stays in your stock, safe from sale and smelting.'},
  estate:{name:'The river estate',price:3200,body:'Rebuild the hall in oak and stone. Receive past buyers, keep a visitors’ book and display six blades under your colours.'},
}

export type Building=keyof typeof property
export type Grounds=Partial<Record<Building,number>> & {belt?:number; display?:number[]}
export { beltLife, beltFee }
export const wallSize=(s:Shop)=>s.grounds?.estate?6:s.grounds?.hall?3:0

export function buildingPlans(c:Career) {
  if (!atHome(c)) return []
  const s=c.shop!, known=s.grounds, plans:Building[]=[]
  if (!known?.mill && s.handForged>=3) plans.push('mill')
  if (!known?.depot && c.house?.branches?.length) plans.push('depot')
  if (!known?.hall && ((s.identity?.prestige??0)>=10 || c.buybacks?.length)) plans.push('hall')
  // An artisan working alone can earn the same estate as a distributor.
  if (!known?.estate && known?.hall && (known.display?.length??0)>=3 &&
      ((s.identity?.prestige??0)>=100 || (c.house?.branches?.length??0)>=2)) plans.push('estate')
  return plans
}

export function improve(c:Career,project:Building) {
  if (!buildingPlans(c).includes(project)) return false
  const {price,name}=property[project]
  if (c.silver<price) return false
  const s=c.shop!, g=s.grounds ??= {}
  g[project]=s.day
  if (project==='mill') g.belt=beltLife
  if (project==='hall') g.display=[]
  post(c,'investments',-price,name)
  recordHouse(c,name+' · Built at River Gate.')
  advanceWork(c,180)
  return true
}

export function newBelt(c:Career) {
  const g=c.shop?.grounds
  if (!atHome(c) || !g?.mill || g.belt!==0) return false
  if (!takeSpare(c.shop!)) {
    if (c.silver<beltFee) return false
    post(c,'expenses',-beltFee,'Water hammer · leather belt')
  }
  g.belt=beltLife
  recordHouse(c,'The water hammer is running again.')
  advanceWork(c,45)
  return true
}

export function wallPiece(lot:Lot) {
  return !!(lot?.id && lot.parts && names[lot.m] && lot.origin && !lot.masterId && !lot.commission &&
    (lot.returnDeal || lot.honor || lot.quality==='Masterwork' || (lot.quality==='Fine' && lot.treatment)))
}
export function canDisplay(s:Shop,lot:Lot) {
  return wallPiece(lot) && !reserved(s,lot.id)
}

export function display(c:Career,id:number,hang:boolean) {
  const s=c.shop!, wall=s.grounds?.display, item=s.items.find(p=>p.id===id)
  if (!atHome(c) || !wall || !item) return false
  if (!hang) {
    const i=wall.indexOf(id)
    if (i<0) return false
    wall.splice(i,1)
  } else {
    if (wall.length>=wallSize(s) || !canDisplay(s,item)) return false
    if ((s.equipped?.id??s.equipped)===id) s.equipped=null
    wall.push(id)
  }
  return true
}

type Site={town:Kingdom; name:string; price:number; hire:number; through:number; min:number; body:string}
export const sites={
  pit:{town:'Dunstanmere',name:'Reed bank mine',price:325,hire:7,through:2,min:15,
    body:'Work a seam of iron ore. Yields 10–16 ore. Flood water can cut the take in half.'},
  burn:{town:'Oakhaven',name:'Oakwood coppice',price:285,hire:7,through:2,min:15,
    body:'Burn a cut of managed wood. Yields 16–24 charcoal. Wet turf can spoil half a cut.'},
  mill:{town:'Stanburh',name:'Three-stream bloomery',price:720,hire:14,through:3,min:40,
    body:'Send 8 ore and 8 charcoal. Return 10 steel bars, or 6 in a poor firing. Experienced smiths can order finer steel.'},
} satisfies Record<string,Site>
export type Industry=keyof typeof sites
export const industries=Object.keys(sites) as Industry[]
type WorkOrder={
  day:number; due:number; risk:number; material:number; cost:number; insured:boolean
}
type WorksRecord={
  bought:number; runs:number; costs:number; wear:number; next:number; order?:WorkOrder
  receipt?:{day:number; count:number; material:number; grade:number; poor:boolean}
}
export type Works=Partial<Record<Industry,WorksRecord>>
export const cycleLimit=6, overhead=16

export function investment(c:Career,key:Industry) {
  if (!industries.includes(key)) return
  const site=sites[key], town=site.town
  if (!visiting(c,town) || c.house?.works?.[key] || level(c.shop!)<site.min) return
  const local=!!branch(c,town) || !!c.house?.dealings?.[town]?.help || reputation(c,district(town))>=2 ||
    (c.shop?.commerce?.carriers?.[town]?.orders??0)>0
  return {town,key,day:c.shop!.day,price:site.price,local}
}

export function acquireSite(c:Career,q:NonNullable<ReturnType<typeof investment>>) {
  if (!q.local || c.silver<q.price || JSON.stringify(q)!==JSON.stringify(investment(c,q.key))) return false
  const h=c.house ??= {}
  ;(h.works ??= {})[q.key]={bought:q.day,runs:0,costs:0,wear:0,next:q.day}
  post(c,'investments',-q.price,sites[q.key].name)
  recordHouse(c,sites[q.key].name+' · Deed sealed at '+q.town+'.')
  advanceWork(c,90)
  return true
}

export function runTerms(c:Career,key:Industry,insured=false,fine=false) {
  if (!atHome(c) || !industries.includes(key) || typeof insured!=='boolean' || typeof fine!=='boolean') return
  const s=c.shop!, site=sites[key], owned=c.house?.works?.[key]
  if (!owned || owned.order || owned.next>s.day || (fine && (key!=='mill' || level(s)<65))) return
  const weather=townCondition(s,site.town), backing=branch(c,site.town)
  const risk=Math.max(5,Math.min(65,23+(weather?.risk??0)-(backing && !backing.shut?10:0)))
  const material=key==='pit'?2:key==='burn'?1:fine?7:6
  const renewal=owned.wear===cycleLimit?overhead:0
  const cost=site.hire+renewal+(insured?4:0)+(fine?6:0)
  const ore=key==='mill'?8:0, fuel=key==='mill'?fine?12:8:0
  const eligible=c.silver>=cost && s.stock[2]>=ore && s.stock[1]>=fuel
  return {key,day:s.day,due:s.day+site.through,cost,insured,risk,material,renewal,ore,fuel,fine,eligible}
}

export function orderRun(c:Career,q:NonNullable<ReturnType<typeof runTerms>>) {
  if (!q.eligible || JSON.stringify(q)!==JSON.stringify(runTerms(c,q.key,q.insured,q.fine))) return false
  const site=sites[q.key], owned=c.house!.works![q.key]!, s=c.shop!
  const {day,due,risk,material,cost,insured,renewal}=q
  if (renewal) {
    owned.wear=0
    post(c,'expenses',-renewal,site.name+' · maintenance')
  }
  post(c,'supplies',renewal-cost,site.name+' · crew and carriage')
  s.stock[2]-=q.ore
  s.stock[1]-=q.fuel
  lots(s)
  owned.order={day,due,risk,material,cost,insured}
  owned.runs++
  owned.wear++
  owned.costs+=cost
  owned.next=day+7
  recordHouse(c,site.name+' · '+materials[material]+' due day '+due+'.')
  advanceWork(c,15)
  return true
}

// Pay a named crew for one cut. The calendar resolves a real shipment,
// never a factory increment from leaving the browser open.
export function advanceWorks(c:Career) {
  const works=c.house?.works, s=c.shop!
  if (!works) return
  for (const [i,key] of industries.entries()) {
    const holding=works[key], order=holding?.order
    if (!holding || !order || order.due>s.day) continue
    const roll=(n:number)=>draw(s.discovery!.seed,holding.runs,6660+i*5+n)
    const {material}=order
    const poor=!order.insured && roll(0)<order.risk/100
    const grade=poor?0:roll(1)<.34?2:1
    const good=key==='burn'?16+Math.floor(roll(2)*9):key==='pit'?10+Math.floor(roll(2)*7):order.material===7?8:10
    const count=poor?Math.ceil(good*(key==='mill' ? .6 : .5)):good
    s.stock[material]+=count
    record(s,material,count,grade)
    holding.receipt={day:s.day,count,material,grade,poor}
    delete holding.order
    recordHouse(c,sites[key].name+' · '+count+' '+materials[material].toLowerCase()+(poor?' after a bad run.':' delivered.'))
  }
}
