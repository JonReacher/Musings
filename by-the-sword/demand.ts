import type { Career } from './career'
import { partName } from './partNames'
import { districts } from './roster'

export const demandDays = 7, fallPerSale = 3
export type MarketSale = { regionId:string; day:number; id:number; type:number; part:number }

// Count the shape a buyer sees first. A change of binding or mark alone
// cannot clear a glut. A sale drops out on its own anniversary, even if the
// smith slept or travelled through several days in one action.
function recent(state:Career) {
  const day = state.shop!.day
  return (state.customers?.recentSales ?? []).filter(s => s.day <= day && s.day + demandDays > day)
}

export function recordDemand(state:Career, regionId:string, item) {
  const world = state.customers
  if (!world || !state.shop || !districts.some(d=>d.regionId===regionId) ||
      !item.id || item.m == null || item.commission || !['Common','Fine','Masterwork'].includes(item.quality) ||
      !partName(item.type,0,item.parts?.[0])) return
  world.recentSales = [...recent(state),{regionId,day:state.shop.day,id:item.id,type:item.type,part:item.parts[0]}]
}

export function recentFamily(state:Career, regionId:string, type:number) {
  return recent(state).filter(s => s.regionId===regionId && s.type===type).length
}

export function demand(state:Career, regionId:string, type:number, part:number, premium:number) {
  const sales = recent(state).filter(s => s.regionId === regionId && s.type === type && s.part === part)
  // When the bonus has hit zero, several sales might have to expire
  // before the price can rise. Quote the first day that makes a difference.
  const next = sales[Math.max(0,sales.length - Math.ceil(premium / fallPerSale))]
  return { count:sales.length, discount:Math.min(premium,sales.length * fallPerSale),
    recovery:next ? next.day + demandDays : 0 }
}
