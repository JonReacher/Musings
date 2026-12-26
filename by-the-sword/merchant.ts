import { premium, schoolEffect } from './guild-record'
import { rivalry } from './houses'
import { houseRate, houseWork, markRate } from './identity'
import { townCondition } from './commerce'
import { priceFactor, toolBatches } from './craft'
import { trades } from './traditions'
import { fullRoster } from './roster'
import { reputation, river } from './transactions'
import type { Shop } from './smithy'

// The roster supplies town size, trades and tastes. Tools trade by the
// batch, weapons by family, regardless of mark, fitting or sales channel.
export const toolKind = (i:number)=>6+i
export type Pressure = Record<string,{day:number; sold:number}>
const regions = new Map<string,number[]>()
const towns = new Map(fullRoster.map(b=>[b.regionId,b.town]))
for (const b of fullRoster) {
  const profile = regions.get(b.regionId) ?? Array(9).fill(0)
  profile[8]++
  for (const type of new Set(b.needs.map(n=>n.type))) profile[type]++
  if (['Craft and labour','Farm and woodland'].includes(b.category)) profile[6]++
  if (['Trade and travel','Knights and fighters'].includes(b.category)) profile[7]++
  regions.set(b.regionId,profile)
}

export function marketRoom(s:Shop, region:string, kind:number) {
  const profile = regions.get(region)!
  const interest = profile[kind]
  const event = townCondition(s,towns.get(region)!)
  const rate = event?.kind===kind ? event.rate : 0
  const usual = 2 + Number(profile[8]>=13) + Number(interest>=3) + Number(interest>=7)
  const capacity = Math.min(5,usual+Math.sign(rate))
  const key = region+'/'+kind
  const last = s.pressure?.[key]
  const sold = last ? Math.max(0,last.sold-(s.day-last.day)) : 0
  return {key,capacity,sold,remaining:Math.max(0,capacity-sold),interest,rate}
}

// Reserve orders on dispatch. The agreed silver still travels with the
// assistant. Reopening a counter never changes the last sale date.
export function absorb(s:Shop, region:string, kind:number, count=1) {
  const {key,sold} = marketRoom(s,region,kind)
  ;(s.pressure ??= {})[key] = {day:s.day,sold:Math.min(5,sold+count)}
}

// A matching counter builds regular custom for everyday pieces. Pay the
// same few silver on a personal blade as on the shop's own copies.
const shopCustom = [0,2,0,3,0,6] // axe, dagger and knife
export const localAllowance=(town:keyof typeof trades,type:number)=>trades[town]?.type===type ? shopCustom[type] : 0
export function cashBid(state, item, region=river, prior=0) {
  const room = marketRoom(state.shop,region,item.type)
  const remaining = Math.max(0,room.remaining-prior)
  const standing = Math.min(5,Math.floor(reputation(state,region)/10))
  const regional = region===river ? 0 : room.interest>=5 ? 8 : room.interest<3 ? -6 : 2
  const town = towns.get(region)!, trade = trades[town]
  const local = item.type===trade.type && item.parts?.[trade.slot]>=7 ? 10 : 0
  const mark = item.m==null || item.quality==='Rough' ? 0 : (houseWork(item)?houseRate:markRate)(state.shop,item.type)
  const competition = rivalry(state,town,item.type)-(schoolEffect(state,town,item.type)==='trader'?4:0)
  const guild = remaining ? premium(state,item) : 0
  const custom = remaining && localAllowance(town,item.type) &&
    item.id>0 && item.m!=null && ['Common','Fine','Masterwork'].includes(item.quality) &&
    state.house?.branches?.some(b=>b.town===town && !b.shut && b.specialty===item.type)
    ? shopCustom[item.type] : 0
  const rate = 45+mark+standing+regional+local+room.rate+competition+(item.source==='blackfen'?8:0)-6*(room.sold+prior)
  const price = remaining ? Math.max(1,Math.round((item.value || 5)*rate/100)+custom+guild) : 0
  return {remaining,price,rate,mark,custom,...(guild && {guild}),...(competition && {competition})}
}

export function toolBid(s:Shop, i:number, n:number, region=river) {
  const room = marketRoom(s,region,toolKind(i))
  const tool = toolBatches[i]
  const regional = region===river ? 0 : room.interest>=4 ? 1 : room.interest<2 ? -1 : 0
  const base = tool.price + regional + Math.sign(room.rate)
  let sale = 0
  if (Number.isSafeInteger(n) && n>0 && n<=room.remaining && s.shift!.goods[i]>=n*tool.count) {
    const grades = s.lots?.[9+i]?.slice(-s.shift!.goods[i]) ?? []
    // Price each complete lot in stock order, exactly as for separate sales.
    for (let k=0;k<n;k++) {
      const batch = grades.slice(k*tool.count,(k+1)*tool.count)
      // Legacy stock without a recorded grade is Common. Do not repair it during a quote.
      const quality = batch.reduce((sum,q)=>sum+priceFactor[q],tool.count-batch.length)/tool.count
      const price = Math.max(1,base - (room.sold+k)*(i ? 2 : 1))
      sale += Math.max(1,Math.round(quality*price))
    }
  }
  return {sale,remaining:room.remaining,base}
}
