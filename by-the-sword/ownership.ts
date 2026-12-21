import type { Career, Piece } from './career'
import { value } from './craft'
import { nextNeed, type Buyer, type CustomerRequest } from './customers'
import { partBonus, requestPrice, returnDay, stageBonus } from './customer-trade'
import { occasions } from './provenance'
import { partName } from './partNames'
import { distantScore, goodScore, openToWork } from './referrals'
import { collection } from './set-trade'
import { reserved } from './sets'
import { grade } from './smithy'
import { calendarMinute } from './transactions'

export type Resale = {
  itemId:number; originalDealId:string; dealId:string; minute:number
  fromId:string; from:string; toId:string; to:string; price:number
}
type Bid = Omit<Resale,'dealId'> & {request:CustomerRequest; score:number}

export function resaleFor(state:Career, piece:Piece) {
  return state.customers?.resales?.find(r => r.itemId === piece.id && r.originalDealId === piece.dealId)
}

export function currentOwner(state:Career, piece:Piece) {
  return resaleFor(state,piece)?.to ?? piece.firstOwner
}

// The same entry credits the seller and debits the bidder. Each starts with
// one purse for second-hand work, separate from the limit on a new commission.
export function resaleFunds(state:Career, buyer:Buyer) {
  return (state.customers?.resales ?? []).reduce((funds,r) =>
    funds + (r.fromId === buyer.id ? r.price : r.toId === buyer.id ? -r.price : 0),buyer.budget)
}

const purpose:Record<string,string> = {
  iven:'The other watch needs a sword to match. I want both shifts drilling with the same hilt.',
  leof:'My relief takes the quay at dawn. Make another like mine so we can trade posts in the dark.',
  mara:'My escort rides in pairs. I want the same steel at my left hand as at my right.',
  agnes:'The doors to our hall have two guards. Make a second sword to match the first.',
  collector:'I want a sword on either side of the hearth. Can you match all four parts?',
}

type Sword = Piece & Required<Pick<Piece,'id'|'dealId'|'firstOwner'|'day'|'patronId'|'client'|'paid'|'parts'>>

export function trackable(state:Career, piece:Piece):piece is Sword {
  if (!state.shop?.independent || !state.customers || piece.type !== 0 || !piece.client || !piece.firstOwner ||
      !piece.patronId || piece.patronId === 'wren' || !piece.dealId || !Number.isInteger(piece.m) ||
      ![piece.day,piece.paid,piece.id].every(v => v != null && Number.isSafeInteger(v) && v > 0) ||
      piece.parts?.length !== 4 || !piece.parts.every((v,i) => partName(0,i,v))) return false
  // Exclude sets, private work, prototype pieces and ordinary letters.
  if (piece.honor) return true
  const buyer = state.customers.buyers.find(b => b.id === piece.patronId)
  return buyer?.sale?.dealId === piece.dealId || !!buyer?.repeats?.some(r => r.dealId === piece.dealId)
}

function originalSale(state:Career, id:number, dealId:string) {
  const s = state.shop!
  const matches = collection(state).filter(p => p.id === id)
  const piece:Piece = matches[0]
  if (matches.length !== 1 || piece.dealId !== dealId || !trackable(state,piece) ||
      piece.day >= s.day || state.customers!.resales?.some(r => r.itemId === id) ||
      reserved(s,id) || (s.equipped?.id ?? s.equipped) === id ||
      s.items.some(p => p.id === id) || s.pending.some(p => p.id === id) ||
      s.held?.some(group => group.some(p => p.id === id)) || state.shipments?.some(g => g.item.id === id) ||
      s.shift?.deliveries?.some(d => d.items?.some(p => p.id === id))) return

  // A regrind before sale is fine. Require exactly one recorded handover.
  const transfers = piece.history?.filter(h => 'dealId' in h)
  if (transfers?.length === 1 && transfers[0].dealId === piece.dealId &&
      transfers[0].day === piece.day && transfers[0].owner === piece.firstOwner) return piece
}

export function resaleBids(state:Career, piece:Pick<Piece,'id'|'dealId'>):Bid[] {
  const s = state.shop, world = state.customers
  if (!s?.independent || !world || !piece.id || !piece.dealId) return []
  const original = originalSale(state,piece.id,piece.dealId)
  if (!original) return []
  const {firstOwner:from,parts,id} = original
  // The patron paid for the gift. Only the recipient can resell it.
  const occasion = occasions[original.title ?? '']
  const fromId = from === original.client ? original.patronId :
    from === occasion?.owner ? occasion.ownerId : undefined
  if (!fromId) return []
  const seller = world.buyers.find(b => b.id === fromId)
  const tier = Math.max(...parts.map(grade))
  const common = value(0,tier,1)
  // A customer will part with a working sword for more than they paid.
  // Value a named presentation piece without the patron’s commission fee.
  const price = original.honor ? common + partBonus + stageBonus : original.paid + stageBonus
  const minute = calendarMinute(s)

  return world.buyers.flatMap(b => {
    // An earned name can travel beyond the original owner's circle.
    if (!purpose[b.id] || b.id === original.patronId || (!original.honor && !seller?.contacts.includes(b.id)) ||
        returnDay(b) > s.day || !openToWork(state,b.id)) return []
    const {stage,budget} = b
    const need = nextNeed(b)
    const score = original.results?.[stage]?.score
    if (need.type !== 0 || parts[need.slot] !== need.part || score == null || !Number.isFinite(score) ||
        score < (seller?.contacts[3] === b.id ? distantScore : goodScore) || budget < common) return []
    const funds = resaleFunds(state,b)
    if (!Number.isSafeInteger(funds) || funds < price || !Number.isSafeInteger(budget)) return []
    const minimum = score >= distantScore ? distantScore : goodScore
    const request:CustomerRequest = {
      patronId:b.id,need:{...need,line:purpose[b.id]},stage,minimum,budget,
      price:requestPrice(0,tier,minimum,budget),
      copy:{parts:[...parts],...(original.honor && {name:original.honor.name})},
    }
    return [{itemId:id, originalDealId:original.dealId, minute, fromId, from, toId:b.id, to:b.name, price, request, score}]
  })
}

export function arrangeResale(state:Career, bid:Bid) {
  const current = resaleBids(state,{id:bid.itemId,dealId:bid.originalDealId}).find(b => b.toId === bid.toId)
  if (!current || JSON.stringify(current) !== JSON.stringify(bid)) return false
  const {request,score,...transfer} = current
  const world = state.customers!
  const buyer = world.buyers.find(b => b.id === transfer.toId)!
  const serial = (state.dealSerial ?? 0) + 1
  const dealId = 'deal-'+serial
  request.evidence = {source:transfer.fromId,itemId:transfer.itemId,dealId,score}
  world.resales ??= []
  world.resales.push({...transfer,dealId})
  state.dealSerial = serial
  buyer.copyOffer = request
  return true
}
