import { journeyState } from './atlas/roads'
import type { Career, Signature } from './career'
import { names } from './marks'
import { calendarMinute } from './transactions'

export const heir = 'Eadric'
export type Succession = {
  heir:typeof heir; tool:'master-hammer'; previous:Signature; mark:number
  minute:number; dealId:string; itemId:number; buyback:string; balance:number
}

export function inheritance(d:Succession) {
  return {day:1+Math.floor(d.minute/1440),owner:d.heir,dealId:d.dealId}
}

// The active career owns the whole workshop. Only the chosen sword changes
// personal custody. Equipment, display pairs and work in progress stay put.
export function heirlooms(state:Career) {
  return state.shop!.items.filter(i=>i.type===0 && i.returnDeal &&
    state.buybacks?.some(b=>b.dealId===i.returnDeal && b.itemId===i.id && (i.honor || b.reason==='win' || b.reason==='loss' || b.reason==='story')))
}

export function marks(previous:Signature, blade:number) {
  return [16,17,18].filter(m=>m!==previous.m && m!==blade)
}

export function preview(state:Career, itemId:number, mark:number) {
  const s = state.shop
  const {underway,current} = journeyState(state.travel)
  if (state.succession || !s?.independent || !s.shift?.tools || !state.signature || underway || current!=='Acworth') return
  const item = heirlooms(state).find(i=>i.id===itemId)
  if (!item || !marks(state.signature,item.m).includes(mark)) return
  const receipt = state.buybacks!.find(b=>b.dealId===item.returnDeal)!
  const serial = (state.dealSerial ?? 0)+1
  if (!Number.isSafeInteger(serial) || serial<=1) return
  const deed:Succession = {heir,tool:'master-hammer',previous:{...state.signature},mark,
    minute:calendarMinute(s),dealId:'deal-'+serial,itemId,buyback:receipt.dealId,
    balance:receipt.settled==null ? receipt.balance : 0}
  // A changed queue, promise or purse also invalidates the displayed terms.
  // Time spent reading the preview has no bearing on the game clock.
  return {deed, snapshot:JSON.stringify({...state,playMs:undefined})}
}

export type Preview = NonNullable<ReturnType<typeof preview>>

export function validSuccession(state:Career, deals:Set<string>) {
  const d = state.succession
  if (d===undefined) return true
  if (!d || d.heir!==heir || d.tool!=='master-hammer' || state.shop?.shift?.tools!==true ||
      !state.signature || !Number.isInteger(d.previous?.m) || !names[d.previous.m] ||
      typeof d.previous.initials!=='string' || !Number.isFinite(d.minute) || d.minute>calendarMinute(state.shop) ||
      typeof d.dealId!=='string' || !/^deal-[1-9]\d*$/.test(d.dealId) || deals.has(d.dealId)) return false
  const b = state.buybacks?.find(r=>r.dealId===d.buyback)
  const item = heirlooms(state).find(i=>i.id===d.itemId)
  const serial = Number(d.dealId.slice(5))
  if (!b || !item || item.returnDeal!==b.dealId || !marks(d.previous,item.m).includes(d.mark) ||
      !Number.isSafeInteger(serial) || serial<=Number(b.dealId.slice(5)) || d.minute<b.minute) return false
  // A balance can be cleared immediately before or after the handover at
  // the same game minute. Keep the original letter in either case.
  return d.balance===0 ? !b.balance || (b.settled!=null && b.settled<=d.minute) :
    d.balance===b.balance && (b.settled==null || b.settled>=d.minute)
}

export function bladeName(item) {
  return (item.honor?.name ?? 'Sword')+' #'+item.id
}

// Quote the seller's own transaction. A later repayment only changes Accounts.
export function firstLetter(state:Career) {
  const d = state.succession!
  const item = state.shop!.items.find(i=>i.id===d.itemId)!
  const b = state.buybacks!.find(r=>r.dealId===d.buyback)!
  const line = b.fromId==='agnes' ? 'I keep two books for the hall. One lists the swords at the doors. The other lists what I am owed.' :
    b.fromId==='leof' ? 'We count the blades at every change of watch. I count my silver just as carefully.' :
    'I recognised the mark on the pommel when your master came to buy the sword back.'
  const deed = d.balance ? 'Your master took '+bladeName(item)+' home on credit. I counted '+b.paid+
    ' silver then. The forge still owes me '+d.balance+' silver. I expect you to honour that promise.' :
    b.balance ? 'Your master cleared the last '+b.balance+' silver on '+bladeName(item)+'. I trust you to keep your word as well.' :
    'Your master paid all '+b.price+' silver for '+bladeName(item)+' on the spot. I’m glad to see the forge in your hands.'
  return d.heir+', '+line+' '+deed
}
