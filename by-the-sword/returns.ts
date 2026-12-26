import { bequest, openClaim, storyIndex, storyOf } from './echo-witness'
import { shortBlade } from './craft'
import type { Career, Piece } from './career'
import { post } from './cashbook'
import { contestFor, contestReport, entryFee } from './contests'
import { inheritance, validSuccession } from './succession'
import { names } from './marks'
import { partName } from './partNames'
import { buyers, collection } from './set-trade'
import { committedElsewhere, firstOwnerId, handedOver, heldByOwner, resaleFor, trackable } from './sword-history'
import { calendarMinute } from './transactions'

export type Refusal = {itemId:number; ownerDealId:string; minute:number}
type Offer = Refusal & {
  originalDealId:string; fromId:string; from:string; price:number
  reason:'win'|'loss'|'name'|'pair'|'story'
}
export type Buyback = Offer & {dealId:string; paid:number; balance:number; settled?:number}
export const creditFee = 6
export const creditTerms = (price:number) => {
  const paid = Math.ceil(price/2)
  return {paid,balance:price-paid+creditFee}
}
export const outstanding = (b:Buyback) => b.settled == null ? b.balance : 0
const positive = n => Number.isSafeInteger(n) && n>0
const day = (minute:number) => 1+Math.floor(minute/1440)

// Rebuild terms from the original handover and the carrier at the time of
// the offer. A report remains about its entrant even after another sale.
function terms(state:Career, piece, minute:number, history=storyOf(state,piece)):Offer | undefined {
  const {id:itemId,dealId:originalDealId,firstOwner,value} = piece
  if (!positive(itemId) || !originalDealId || !positive(value) || !Number.isInteger(piece.m) || !names[piece.m] ||
      !Array.isArray(piece.parts) || piece.parts.length!==(piece.type===1||piece.type===2||piece.type===4?3:4) || !piece.parts.every((p,i)=>partName(piece.type,i,p))) return
  const transfers = state.customers!.resales?.filter(r=>r.itemId===itemId) ?? []
  const base = {itemId,originalDealId,ownerDealId:originalDealId,minute}
  // A later owner or a sung name can bring any family back. Rebuild the
  // price from the story visible at that minute, never from today's renown.
  const legacy=history.filter(e=>e.day<=day(minute) && (e.heir || e.name))
  if (legacy.length && handedOver(piece,piece.day)) {
    const heir=legacy.find(e=>e.heir)
    const sale=transfers[0]
    if (sale && (sale.minute>minute || sale.originalDealId!==originalDealId)) return
    const from=heir?.heir ?? sale?.to ?? firstOwner
    const ownerDealId=heir?'heir-'+itemId+'-'+heir.day:sale?.dealId ?? originalDealId
    const fromId=heir?'heir-'+itemId:sale?.toId ?? firstOwnerId(piece) ?? 'market'
    const price=Math.max(value,piece.paid??0,sale?.price??0)+legacy.length*18
    if (from && positive(price)) return {...base,fromId,from,price,ownerDealId,reason:'story'}
  }
  const set = state.setSales?.find(s=>s.dealId===originalDealId)
  if (set) {
    const fromId = set.quote.buyer
    if (!Object.hasOwn(buyers,fromId) || transfers.length || !positive(set.day) || set.day>=day(minute) || set.items.length!==2 ||
        set.items[0].id===set.items[1].id || firstOwner!==buyers[fromId]?.name ||
        set.client!==firstOwner || !handedOver(piece,set.day) ||
        !set.quote.items?.some(i=>i.id===itemId && i.value===value)) return
    return {...base,fromId,from:firstOwner,price:value,reason:'pair'}
  }
  if (!trackable(state,piece) || piece.day>=day(minute) || !handedOver(piece,piece.day)) return
  const firstId = firstOwnerId(piece)
  const sale = transfers[0]
  if (!firstId || transfers.length>1 || (sale && (sale.originalDealId!==originalDealId ||
      sale.fromId!==firstId || sale.from!==firstOwner || !positive(sale.price) ||
      !Number.isFinite(sale.minute) || sale.minute>minute || day(sale.minute)<=piece.day ||
      !state.customers!.buyers.some(b=>b.id===sale.toId && b.name===sale.to)))) return
  const contest = contestFor(state,piece)
  const news = contest && contestReport(contest)
  if (contest) {
    if (!contest.result || !Number.isFinite(contest.due) || contest.due>minute) return
    // A sale at the same minute as the result comes after the contest.
    const entrant = sale && sale.minute<contest.due ? sale : undefined
    if (contest.dealId!==(entrant?.dealId ?? originalDealId) ||
        contest.ownerId!==(entrant?.toId ?? firstId) || contest.owner!==(entrant?.to ?? firstOwner)) return
  }
  if (!news && !piece.honor) return
  const price = Math.max(value,sale?.price ?? piece.merchant?.gross ?? piece.paid) + (news?.outcome==='win' ? entryFee : 0)
  if (!positive(price)) return
  return {...base,ownerDealId:sale?.dealId ?? originalDealId,fromId:sale?.toId ?? firstId,
    from:sale?.to ?? firstOwner,price,reason:news?.outcome ?? 'name'}
}

function available(state:Career, piece, history=storyOf(state,piece)) {
  if (!state.shop || !state.customers || history.some(openClaim)) return
  const offer = terms(state,piece,calendarMinute(state.shop),history)
  if (!offer || state.passedReturns?.some(r=>r.itemId===piece.id && r.ownerDealId===offer.ownerDealId) ||
      !heldByOwner(state,piece.id)) return
  return offer
}

// The list already has the full archive. On confirmation always look up
// the unique receipt again before moving any silver.
export function returnListings(state:Career, archive:Piece[]) {
  const prices = new Map<number,number>()
  const seen = new Set<number>(), history=storyIndex(state)
  for (const piece of archive) {
    if (!piece.id) continue
    if (seen.has(piece.id)) {
      prices.delete(piece.id)
      continue
    }
    seen.add(piece.id)
    const letters=history(piece)
    if (!piece.dealId || (piece.type!==0 && !shortBlade(piece.type) && !letters.length)) continue
    const offer = available(state,piece,letters)
    if (offer) prices.set(piece.id,offer.price)
  }
  return prices
}

function proposal(state:Career, id:number, originalDealId:string) {
  const matches = collection(state).filter(p=>p.id===id)
  if (matches.length!==1 || matches[0].dealId!==originalDealId) return
  const piece = matches[0]
  const offer = available(state,piece)
  if (offer) return {piece,offer}
}

export function returnOffer(state:Career, piece:Pick<Piece,'id'|'dealId'>) {
  if (piece.id && piece.dealId) return proposal(state,piece.id,piece.dealId)?.offer
}

export function declineReturn(state:Career, offer:Offer) {
  const {itemId,originalDealId,ownerDealId,minute} = offer
  const now = proposal(state,itemId,originalDealId)
  if (!now || JSON.stringify(now.offer)!==JSON.stringify(offer)) return false
  ;(state.passedReturns ??= []).push({itemId,ownerDealId,minute})
  return true
}

// Restore just the weapon. The old job, rewards, demands and inspections
// stay attached to the original receipt in Collection.
function heirloom(state:Career, piece, receipt:Buyback) {
  const sale = resaleFor(state,piece)
  const history = [...piece.history]
  if (sale) history.push({day:day(sale.minute),owner:sale.to,dealId:sale.dealId})
  const heir=bequest(state,piece,receipt.minute)
  if (heir) history.push({day:heir.day,owner:heir.heir,dealId:receipt.ownerDealId})
  history.push({day:day(receipt.minute),owner:'You',dealId:receipt.dealId})
  if (state.succession?.buyback===receipt.dealId) history.push(inheritance(state.succession))
  const item:Partial<Piece> = {returnDeal:receipt.dealId,history}
  for (const key of ['id','type','tier','parts','name','quality','value','stats','wear','f','m','initials',
    'appearanceVersion','origin','material','source','treatment','plan','finished','results','masterId','firstOwner','honor'])
    if (piece[key]!==undefined) item[key] = piece[key]
  return structuredClone(item)
}

export function buyBack(state:Career, offer:Offer, method:'cash'|'credit') {
  const now = proposal(state,offer.itemId,offer.originalDealId)
  if (!now || JSON.stringify(now.offer)!==JSON.stringify(offer)) return false
  if (method!=='credit' && method!=='cash') return false
  const payment = method==='credit' ? creditTerms(offer.price) : {paid:offer.price,balance:0}
  const next = (state.dealSerial ?? 0)+1
  if (!positive(next) || !Number.isSafeInteger(state.silver) || state.silver<payment.paid) return false
  const receipt = {...now.offer,...payment,dealId:'deal-'+next}
  const item = heirloom(state,now.piece,receipt)
  if (now.piece.trialHits) Object.assign(item,{trialHits:now.piece.trialHits})
  state.dealSerial = next
  ;(state.buybacks ??= []).push(receipt)
  state.shop!.items.unshift(item)
  post(state,'buybacks',-payment.paid,offer.from+' · #'+offer.itemId+(payment.balance?' part payment':' buyback'))
  return true
}

export function repay(state:Career, quoted:Buyback) {
  const b = state.buybacks?.find(b=>b.dealId===quoted.dealId)
  if (!b || JSON.stringify(b)!==JSON.stringify(quoted) || !positive(outstanding(b)) ||
      !Number.isSafeInteger(state.silver) || state.silver<b.balance) return false
  b.settled = calendarMinute(state.shop!)
  post(state,'buybacks',-b.balance,b.from+' · #'+b.itemId+' balance')
  return true
}

// A portable career must have exactly one live copy of every recovered ID,
// even if equipped or reserved in a new display set.
export function validReturns(state:Career) {
  const s = state.shop!
  const items = s.items.filter(i=>i.returnDeal!==undefined)
  const {buybacks=[],passedReturns=[]} = state
  if (!Array.isArray(buybacks) || !Array.isArray(passedReturns) || items.length!==buybacks.length) return false
  if (!buybacks.length && !passedReturns.length) return !state.accounts?.buybacks && state.succession===undefined
  if (!state.customers || !s.shift) return false
  if (buybacks.some(b=>typeof b?.dealId!=='string' || !b.dealId) ||
      passedReturns.some(r=>!r || typeof r!=='object' || 'dealId' in r)) return false
  const date = t=>Number.isFinite(t) && t>=0 && t<=calendarMinute(s)
  const archive = collection(state)
  const deals = new Set([...archive,...(state.customers.resales ?? [])].map(p=>p.dealId))
  const seen = new Set<string>()
  let paid = 0
  const decisions: (Refusal | Buyback)[] = [...passedReturns,...buybacks]
  for (const r of decisions) {
    if (!r || !date(r.minute) || !positive(r.itemId)) return false
    const key = r.itemId+'-'+r.ownerDealId
    if (seen.has(key)) return false
    seen.add(key)
    const matches = archive.filter(p=>p.id===r.itemId)
    if (matches.length!==1) return false
    const piece = matches[0]
    if (!('dealId' in r)) {
      if (!r.ownerDealId || (r.ownerDealId!==piece.dealId && r.ownerDealId!==resaleFor(state,piece)?.dealId &&
          r.ownerDealId!==(bequest(state,piece,r.minute) && 'heir-'+r.itemId+'-'+bequest(state,piece,r.minute)!.day))) return false
      continue
    }
    const offer = terms(state,piece,r.minute)
    if (!offer || Object.keys(offer).some(k=>offer[k]!==r[k]) || !/^deal-[1-9]\d*$/.test(r.dealId) ||
        !positive(Number(r.dealId.slice(5))) ||
        deals.has(r.dealId) || committedElsewhere(state,r.itemId)) return false
    deals.add(r.dealId)
    const credit = creditTerms(r.price)
    if (r.balance===0 ? r.paid!==r.price || r.settled!==undefined :
        r.paid!==credit.paid || r.balance!==credit.balance ||
        (r.settled!==undefined && (!date(r.settled) || r.settled<r.minute))) return false
    paid += r.paid+(r.settled!=null ? r.balance : 0)
    const stock = s.items.filter(i=>i.id===r.itemId)
    const expected = heirloom(state,piece,r)
    // Prior v14 purchases omitted the treatment when copying the original.
    if (stock[0] && !('treatment' in stock[0]) && r.reason!=='story') delete expected.treatment
    if (stock.length!==1 || stock[0].commission || !!stock[0].honor!==!!piece.honor ||
        Object.keys(expected).some(k=>JSON.stringify(expected[k])!==JSON.stringify(stock[0][k]))) return false
  }
  return (state.accounts?.buybacks ?? 0)===-paid && validSuccession(state,deals)
}
