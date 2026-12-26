import { markRate } from './identity'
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
const customs = new Map(fullRoster.map(b=>[b.regionId,trades[b.town]]))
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
  const capacity = 2 + Number(profile[8]>=13) + Number(interest>=3) + Number(interest>=7)
  const key = region+'/'+kind
  const last = s.pressure?.[key]
  const sold = last ? Math.max(0,last.sold-(s.day-last.day)) : 0
  return {key,capacity,sold,remaining:Math.max(0,capacity-sold),interest}
}

// Reserve orders on dispatch. The agreed silver still travels with the
// assistant. Reopening a counter never changes the last sale date.
export function absorb(s:Shop, region:string, kind:number, count=1) {
  const {key,sold} = marketRoom(s,region,kind)
  ;(s.pressure ??= {})[key] = {day:s.day,sold:Math.min(5,sold+count)}
}

export function cashBid(state, item, region=river, prior=0) {
  const room = marketRoom(state.shop,region,item.type)
  const remaining = Math.max(0,room.remaining-prior)
  const standing = Math.min(5,Math.floor(reputation(state,region)/10))
  const regional = region===river ? 0 : room.interest>=5 ? 8 : room.interest<3 ? -6 : 2
  const custom = customs.get(region)!
  const local = item.type===custom.type && item.parts?.[custom.slot]>=7 ? 10 : 0
  const mark = item.m==null || item.quality==='Rough' ? 0 : markRate(state.shop,item.type)
  const rate = 45+mark+standing+regional+local+(item.source==='blackfen'?8:0)-6*(room.sold+prior)
  const price = remaining ? Math.max(1,Math.round((item.value || 5)*rate/100)) : 0
  return {remaining,price,rate,mark}
}

export function toolBid(s:Shop, i:number, n:number, region=river) {
  const room = marketRoom(s,region,toolKind(i))
  const tool = toolBatches[i]
  const regional = region===river ? 0 : room.interest>=4 ? 1 : room.interest<2 ? -1 : 0
  const base = tool.price + regional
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
