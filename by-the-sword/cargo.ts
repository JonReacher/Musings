import { courier } from './assistants'
import { journeyMinutes, routeBetween, type Kingdom } from './atlas/roads'
import { acceptedBriefs, evaluatePatron, finishes, recordDelivery } from './career'
import { place } from './gifts'
import { priceSet, quoteSet, recordSetSale } from './set-trade'
import { dismantle, reserved, type WeaponSet } from './sets'
import { calendarMinute, claimItem, river } from './transactions'
import type { Offer } from './trade-trips'

export type Consignment = { orderId:string; ids:number[]; setId?:number }
export type Delivery = {
  orderId:string; label:string; pieces:any[]; set?:WeaponSet
  receipt?:{ amount:number; note:string; dealId?:string }
}

export function destination(job) {
  return (place(job.regionId)?.kingdom ?? 'Acworth') as Kingdom
}

// River Gate's household rounds take the local courier's hour, even
// though ordinary business at the Acworth stall has no road miles.
export function deliveryMinutes(town:Kingdom) {
  return town==='Acworth' ? place(river)!.minutes : journeyMinutes(routeBetween('Acworth',town).miles)
}

export function consignments(state, town:Kingdom):Offer[] {
  const s = state.shop
  const day = 1 + Math.floor((calendarMinute(s)+deliveryMinutes(town))/1440)
  const equipped = s.equipped?.id ?? s.equipped
  const offers:Offer[] = []
  for (const job of acceptedBriefs(state)) {
    if (!state.signature || destination(job)!==town || courier(s,job.orderId)) continue
    for (const item of s.items) {
      if (!item.id || item.id===equipped || item.commission?.orderId!==job.orderId || reserved(s,item.id)) continue
      const result = evaluatePatron(job,item,day)
      const timing = result.late ? 'Late · no bonus or trust' : 'On time'
      const pay = job.fee-job.deposit+' fee after deposit + '+(item.value||0)+' stock'+
        (result.bonus ? ' + '+result.bonus+' finish' : '')
      offers.push({id:'deliver-'+item.id, label:job.client+' · '+job.title+' #'+item.id,
        size:1,limit:1,price:result.paid, consignment:{orderId:job.orderId,ids:[item.id]},
        note:finishes[item.f ?? 0]+' · Due day '+job.due+' · '+timing+' · '+
          (result.accepted ? pay : 'Will refuse · '+result.verdict)})
    }
  }
  const order = state.pairOrder
  if (town==='Wulfhamstead' && order && !courier(s,order.orderId)) {
    for (const set of s.sets ?? []) {
      if (set.members.includes(equipped)) continue
      const quote = quoteSet(state,set.id,'collector',order.higher)
      if (!quote?.orderId) continue
      offers.push({id:'pair-'+set.id,label:'Aldith · '+set.name+' · #'+set.members.join(' & #'),
        size:1,limit:1,price:quote.reason ? 0 : quote.price,
        consignment:{orderId:quote.orderId,ids:[...set.members],setId:set.id},
        note:'Two daggers · No deadline · '+(quote.reason ? 'Will refuse · '+quote.reason : quote.minimum+' or better')})
    }
  }
  return offers
}

export function loadDelivery(s, offer:Offer):Delivery {
  const {orderId,ids,setId} = offer.consignment!
  const set = setId && s.sets.find(entry=>entry.id===setId)
  if (set) {
    s.setSerial = Math.max(s.setSerial ?? 0,set.id)
    dismantle(s,set.id)
  }
  const pieces = ids.map(id=>claimItem(s,id))
  return {orderId,label:offer.label,pieces,...(set && {set})}
}

// Recheck the actual pieces at the buyer. An accepted order moves out
// of cargo into Collection. A refused one remains intact on the horse.
export function handOver(state, cargo:Delivery, rider:string) {
  const {orderId,pieces,set} = cargo
  if (cargo.receipt) return
  const refuse = (why:string) => cargo.receipt = {amount:0,note:'Refused · '+why}
  if (set) {
    const order = state.pairOrder
    if (order?.orderId!==orderId) return refuse('Pair order closed')
    const quote = priceSet(state,set,pieces,'collector',order.higher)
    if (!quote || quote.orderId!==orderId || quote.reason) return refuse(quote?.reason || 'Pair does not match')
    recordSetSale(state,quote,pieces,rider)
    cargo.receipt = {amount:quote.price,note:'Pair delivered',dealId:state.setSales[0].dealId}
    delete cargo.set
  } else {
    const job = acceptedBriefs(state).find(j=>j.orderId===orderId)
    const [item] = pieces
    if (!job || !state.signature || item.commission?.orderId!==orderId) return refuse('Letter unavailable')
    const result = evaluatePatron(job,item,state.shop.day)
    if (!result.accepted) return refuse(result.verdict)
    const next = recordDelivery(state,job,item,result,false,item.f ?? 0,rider)
    Object.assign(state,next)
    if (item.type===0) state.firstSwordDeliveryMs ??= state.playMs
    cargo.receipt = {amount:result.paid,note:result.late ? 'Late · no bonus or trust' : 'Delivered on time',
      dealId:state.archive[0].dealId}
  }
  cargo.pieces = []
}

export function unload(s, cargo:Delivery) {
  if (!cargo.pieces.length) return
  s.items.unshift(...cargo.pieces)
  if (cargo.set) (s.sets ??= []).push(cargo.set)
}

export function cargoValue(trade) {
  const delivery = trade?.delivery
  return delivery?.pieces.reduce((n,piece)=>n+(piece.value || 5),0) ?? 0
}
