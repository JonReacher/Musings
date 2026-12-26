import { bequest, underRepair } from './echo-witness'
import { hasRoom } from './commission-slots'
import type { Career, Piece } from './career'
import { value } from './craft'
import { nextNeed, type CustomerRequest } from './customers'
import { partBonus, requestPrice, returnDay, stageBonus } from './customer-trade'
import { planContest } from './contests'
import { distantScore, goodScore, openToWork } from './referrals'
import { firstOwnerId, recordedSword, resaleFunds, type Resale } from './sword-history'
import { forgeLevel, grade, level } from './smithy'
import { calendarMinute, tierUnlocked } from './transactions'

export { currentOwner, resaleFor, resaleFunds, trackable, type Resale } from './sword-history'
type Bid = Omit<Resale,'dealId'> & {request:CustomerRequest; score:number}

const purpose:Record<string,string> = {
  iven:'The other watch needs a sword to match. I want both shifts drilling with the same hilt.',
  leof:'My relief takes the quay at dawn. Make another like mine so we can trade posts in the dark.',
  mara:'My escort rides in pairs. I want the same steel at my left hand as at my right.',
  agnes:'The doors to our hall have two guards. Make a second sword to match the first.',
  collector:'I want a sword on either side of the hearth. Can you match all four parts?',
}

export function resaleBids(state:Career, piece:Pick<Piece,'id'|'dealId'>):Bid[] {
  const s = state.shop, world = state.customers
  if (!s || !world || !hasRoom(state) || !piece.id || !piece.dealId) return []
  const original = recordedSword(state,piece.id,piece.dealId)
  if (!original || underRepair(state,piece) || bequest(state,piece) || original.day >= s.day || world.resales?.some(r => r.itemId === piece.id)) return []
  const {firstOwner:from,parts,id} = original
  const fromId = firstOwnerId(original)
  if (!fromId) return []
  const seller = world.buyers.find(b => b.id === fromId)
  const tier = Math.max(...parts.map(grade))
  if (level(s) < forgeLevel(s,0,tier)) return []
  const common = value(0,tier,1)
  // A customer will part with a working sword for more than they paid.
  // Value a named presentation piece without the patron’s commission fee.
  const price = original.honor ? common + partBonus + stageBonus : (original.merchant?.gross ?? original.paid) + stageBonus
  const minute = calendarMinute(s)

  return world.buyers.flatMap(b => {
    // An earned name can travel beyond the original owner's circle.
    if (b.enquiry || !purpose[b.id] || !tierUnlocked(state,b.regionId,tier) || b.id === original.patronId || (!original.honor && !seller?.contacts.includes(b.id)) ||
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
  const sale = {...transfer,dealId}
  world.resales.push(sale)
  state.dealSerial = serial
  buyer.copyOffer = request
  planContest(state,buyer,sale,request)
  return true
}
