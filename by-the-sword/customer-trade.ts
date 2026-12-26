import { personalWork, publicWork } from './identity'
import { knows, learn, welcomeClient, patronDrawing } from './discovery'
import { fenIron, fenPremium } from './billets'
import { answer, recordShowing, serviceTerms, validAudience, type Audience } from './influence'
import { post } from './cashbook'
import { spreadWord } from './apprenticeship'
import { eligibleLetters, acceptedBriefs, firstBriefReturn, refusalDays, served, type Career, type Piece } from './career'
import { planContest, contestReport, witnessedWin, courses, courseFor, courseResult } from './contests'
import { wharf } from './contacts'
import { customerLine } from './customer-dialogue'
import { latestPurchase, nextNeed, type Buyer, type CustomerRequest } from './customers'
import { absorb } from './merchant'
import { demand, recordDemand } from './demand'
import { need as skill, nominal, value } from './craft'
import { hasMeasurements } from './forge-specs'
import { designLevels, orderStanding } from './progression'
import { forgeLevel, grade, level, slots, tiers } from './smithy'
import { stock } from './gifts'
import { partName } from './partNames'
import { transferRecord } from './provenance'
import { distantScore, goodScore, invitation, invited, openToWork, unavailable } from './referrals'
import { profiles } from './roster'
import { awardStanding, claimItem, reputation, river } from './transactions'

// These are ways to find someone buying loose stock. No letters, introductions,
// standing or trust are created by reading the book or by knowing a name.
export function access(state:Career, buyer:Buyer) {
  const s = state.shop!
  const visited = state.travel?.destinations.includes(buyer.town)
  const tools = state.customers!.toolDays
  const id = buyer.id
  const locked = unavailable(state,buyer)
  if (locked) return locked
  if (buyer.sale || buyer.accepted || buyer.copyOffer || (buyer.visit && buyer.enquiry) || invited(state,id)) return ''
  if (witnessedWin(state,buyer) && openToWork(state,id)) return ''
  if (id === 'wren') return state.demonstration ? '' : 'Show Wren a dagger in Inventory.'
  if (id === 'wulfric') return !state.supplier ? 'Ask Wren after her pair sale or buy Nell’s charcoal on two days.' :
    visited ? '' : 'Visit Wulfric in '+wharf+'.'
  if (id === 'edwin') return tools?.[1] || s.shift.deliveries?.some(o => o.patronId === id) ? '' : 'Sell a batch of horseshoes.'
  if (id === 'matthias') return tools || s.shift.rep ? '' : 'Sell nails or horseshoes, or earn local renown.'
  if (id === 'agnes') return s.shift.rep >= 2 ? '' : 'Earn two River Gate renown.'
  if (id === 'collector') return ''
  if (id === 'cenric') return visited || tools?.[0] ? '' : 'Sell nails or visit '+buyer.town+'.'
  if (id === 'ulf') return visited || tools?.[1] ? '' : 'Sell horseshoes or visit '+buyer.town+'.'
  if (['osric','mara','iven','nell'].includes(id)) {
    if ([...acceptedBriefs(state),...eligibleLetters(state)].some(j => j.patronId === id)) return ''
    if (s.apprentice && !s.independent) {
      if (id === 'osric' || (id === 'nell' && visited) || state.archive.some(p=>p.patronId === id)) return ''
      if (id === 'nell') return 'Visit '+buyer.town+' on the map.'
      return 'Meet this patron through the master’s letters.'
    }
    const until = firstBriefReturn(state,id)
    if (until && until > s.day) return 'Declined until day '+until+'.'
    return 'Check Commissions when you reach the Smithing level for their work.'
  }
  return visited || buyer.town === 'Acworth' ? '' : 'Visit '+buyer.town+' on the map.'
}

// Keep personal and public evidence separate. The smith can remember a
// private meeting without revealing it to other customers.
export function acquaintance(state:Career, buyer:Buyer) {
  const id = buyer.id
  return !!buyer.met || served(state,id) ||
    (id === 'wren' && !!state.demonstration) || (id === 'nell' && !!state.woolfordTrade) ||
    (id === 'wulfric' && state.ironPurchase != null)
}

// A buyer can tell the smith what a contact likes. This is a hint for the
// bench, never access to the contact, an endorsement or a second-hand sale.
export function tasteSource(state:Career, target:Buyer) {
  return state.customers?.buyers.find(b => b.sale && b.contacts.includes(target.id))
}

export const partBonus = 8, stageBonus = 6

// One eligibility check for both ways to sell. A reserved, equipped or
// ambiguous piece must disappear from both the offer and the inspection.
export function availableStock(state:Career, type?:number) {
  const s = state.shop!
  const counts = new Map<number,number>()
  for (const item of s.items) counts.set(item.id,(counts.get(item.id) ?? 0)+1)
  return stock(state).filter(item => (type == null || item.type === type) && item.m != null && item.parts &&
    item.id !== (s.equipped?.id ?? s.equipped) && ['Common','Fine','Masterwork'].includes(item.quality) &&
    Number.isSafeInteger(item.value) && item.value > 0 && counts.get(item.id) === 1)
}

// A loose sale and the first request fill the same need.
export function customerQuotes(state:Career, buyer:Buyer) {
  if (!state.shop || !state.customers || buyer.sale || buyer.accepted || buyer.copyOffer || access(state,buyer)) return []
  const {type,slot,part} = buyer.need
  return availableStock(state,type).flatMap(item => {
    const style = partName(type,slot,item.parts[slot])
    if (!style) return []
    const fitting = item.parts[slot] === part
    const score = item.results?.[buyer.stage]?.score
    const extras = (fitting ? partBonus : 0) + (score >= goodScore ? stageBonus : 0)
    const {discount,recovery} = buyer.id === 'wren' ? {discount:0,recovery:0} :
      demand(state,buyer.regionId,type,item.parts[0],extras)
    const premium=buyer.visit?.premium ?? 0
    const bid = item.value + extras - discount + premium
    const paid = Math.min(buyer.visit?.funds ?? buyer.budget, bid)
    return [{id:item.id, patronId:buyer.id, value:item.value, style, fitting, score, discount, recovery, paid, bid}]
  })
}

type Quote = ReturnType<typeof customerQuotes>[number]

export function sellToCustomer(state:Career, quote:Quote, audience?:Audience) {
  const buyer = state.customers?.buyers.find(b => b.id === quote.patronId)
  if (!buyer) return false
  const current = customerQuotes(state,buyer).find(q => q.id === quote.id)
  if (!current || JSON.stringify(current) !== JSON.stringify(quote)) return false
  return purchase(state,buyer,current.id,current.paid,audience)
}

export function returnDay(buyer:Buyer) {
  const last = latestPurchase(buyer)
  return Math.max(buyer.declinedUntil ?? 0, last?.day ? last.day+1 : 0)
}

export function requestPrice(type:number, tier:number, minimum:number, budget:number) {
  return Math.min(budget, value(type,tier,2) + partBonus + stageBonus * (minimum === distantScore ? 2 : 1))
}

// The profile's usual purse reflects the job or household. A lucky draw
// can fund a dearer weapon, but cannot change the buyer's station.
const upgrades = [
  {tier:2, purse:50},
  {tier:3, purse:90},
  {tier:4, purse:115},
  {tier:5, purse:140},
]

export function requestTier(job:CustomerRequest) {
  return job.copy ? Math.max(...job.copy.parts.map(grade)) : job.tier ?? 1
}

export function tierSlot(state:Career, {need,contrast}:CustomerRequest, tier:number) {
  return slots[need.type].find((_,i) =>
    i !== need.slot && i !== contrast?.slot && state.shop!.parts[need.type][i].includes(tier))
}

// Keep the spoken fittings. The smith chooses which other part sets the
// tier. Today's supplies, helper skill and personal trust don't set terms.
export function tierOptions(state:Career, buyer:Buyer, job:CustomerRequest) {
  const shop = state.shop!
  const {need,minimum,budget} = job
  const station = profiles.get(buyer.id)?.purse ?? 0
  const renown = Math.max(reputation(state,river),reputation(state,buyer.regionId))
  const options = []
  const smith = level(shop)
  for (const {tier,purse} of upgrades) {
    const standing = orderStanding[tier]
    // Cover the full ordinary quote before raising the tier. Only the
    // extra six for a proven score of 90 can be clipped on an upgrade.
    if (station < purse || budget < requestPrice(need.type,tier,goodScore,Infinity)) break
    const smithing = Math.max(skill(need.type,tier),designLevels[tier])
    const learned = !!tierSlot(state,job,tier)
    const ready = smith >= smithing && renown >= standing && learned
    const price=Math.min(budget,requestPrice(need.type,tier,minimum,budget)+(job.visit?.premium ?? 0))
    options.push({tier,price,smithing,standing,learned,ready})
  }
  return options
}

// After two purchases the customer can point to an earlier piece in this
// family. Change a detail on that piece, preferring a combination they
// haven't owned, then the one they bought longest ago.
function differentDetail({sale,repeats = []}:Buyer, need:Buyer['need']):CustomerRequest['contrast'] {
  const {type,slot,part} = need
  if (!sale) return
  const prior = repeats.findLast(p => p.type === type) ?? (sale.type === type ? sale : undefined)
  if (!prior?.parts) return
  const parts = prior.parts
  if (!repeats.length) {
    if (parts[slot] !== part) return
    const other = slot === 2 ? (slots[type].length === 3 ? 0 : 3) : 2
    return {slot:other,part:parts[other] === 1 ? 6 : 1}
  }
  const choices = slots[type].flatMap((_,i) => {
    if (i === slot) return []
    const other = parts[i] === 1 ? 6 : 1
    const matches = (p:Piece) => p.type === type && p.parts?.[slot] === part && p.parts[i] === other
    const recent = repeats.findLastIndex(matches)
    const last = recent >= 0 ? recent : matches(sale) ? -1 : -2
    return [{slot:i,part:other,last}]
  })
  const chosen = choices.sort((a,b) => a.last-b.last)[0]
  return {slot:chosen.slot,part:chosen.part,from:prior.id}
}

// Evidence sets the stage score independently of the design tier.
export function requestFor(state:Career, buyer:Buyer, referral = false):CustomerRequest | undefined {
  if (!state.shop || !state.customers) return
  if (buyer.accepted) return buyer.accepted.terms
  if (buyer.copyOffer) {
    const copy = buyer.copyOffer
    return level(state.shop) >= forgeLevel(state.shop,copy.need.type,requestTier(copy)) ? copy : undefined
  }
  if (state.shop.day < returnDay(buyer) || (!referral && access(state,buyer))) return
  const {id,stage,visit} = buyer
  const budget=visit?.funds ?? buyer.budget
  const need = nextNeed(buyer)
  // An early trade contact can be known before their weapon is available.
  if (level(state.shop) < forgeLevel(state.shop,need.type,1)) return
  if (!Number.isSafeInteger(budget) || budget < value(need.type,1,1)) return
  const last = latestPurchase(buyer)
  const voices = invited(state,id) ? invitation(state,id)!.voices : []
  const word = voices.find(v => v.score >= distantScore) ?? voices[0]
  const contest = !last && !word && witnessedWin(state,buyer)
  const evidence = last?.id && last.dealId ?
    {source:id,itemId:last.id,dealId:last.dealId,score:last.results?.[stage]?.score} :
    word ? {source:word.source,itemId:word.itemId,dealId:word.dealId,score:word.score} :
    contest ? {source:id,itemId:contest.itemId,dealId:contest.dealId,score:contestReport(contest)!.witness.score,contest:true} : undefined
  const minimum = (evidence?.score ?? 0) >= distantScore ? distantScore : goodScore
  const price = Math.min(budget,requestPrice(need.type,1,minimum,budget)+(visit?.premium ?? 0))
  const terms:CustomerRequest = {patronId:id,need:{...need},stage,minimum,tier:1,price,budget}
  if (visit) terms.visit = visit
  if (evidence) terms.evidence = evidence
  const contrast = differentDetail(buyer,need)
  if (contrast) terms.contrast = contrast
  const upgrade = tierOptions(state,buyer,terms).findLast(option => option.ready)
  if (upgrade) {
    terms.tier = upgrade.tier
    terms.price = upgrade.price
  }
  terms.need.line = customerLine(state.customers!.seed,buyer,need,contrast)
  return terms
}

// A proven smith can quote for the ropes instead. The ordinary agreement
// stays available and an existing promise can never turn into this job.
export function masterworkOffer(state:Career, buyer:Buyer, job = requestFor(state,buyer)):CustomerRequest | undefined {
  const base = value(0,1,3)
  if (!job || job.need.type !== 0 || job.minimum !== distantScore ||
      !buyer.sale || buyer.accepted || buyer.copyOffer || job.budget <= base ||
      nominal(level(state.shop!),skill(0,1)) < 3) return
  // The contest alternative is quoted for a Tier I Masterwork. Blackfen
  // can only replace wrought iron, even if the ordinary job asks for steel.
  return {...job,tier:1,masterwork:courseFor(job.need),price:Math.min(job.budget,base+partBonus+stageBonus)}
}

// The customer can still choose the ordinary Masterwork price. The higher
// bid commits the smith to an actual billet, even after a week rolls over.
export function fenPrice(job:CustomerRequest) {
  return Math.min(job.budget,job.price+fenPremium)
}

export function fenOffer(state:Career, job?:CustomerRequest):CustomerRequest | undefined {
  if (!state.shop?.blackfen || !job?.masterwork || job.source || job.budget <= job.price) return
  return {...job,source:fenIron.id,price:fenPrice(job)}
}

function currentBuyer(state:Career, terms:CustomerRequest) {
  const buyer = state.customers?.buyers.find(b => b.id === terms.patronId)
  if (!buyer) return
  let current = requestFor(state,buyer)
  if (terms.service && !buyer.accepted) current = serviceTerms(state,buyer,current)
  if (terms.masterwork && !buyer.accepted) {
    current = masterworkOffer(state,buyer,current)
    if (terms.source) current = fenOffer(state,current)
  }
  if (JSON.stringify(current) === JSON.stringify(terms)) return buyer
}

export function acceptRequest(state:Career, terms:CustomerRequest) {
  const buyer = currentBuyer(state,terms)
  if (!buyer || buyer.accepted || (!buyer.enquiry && !buyer.copyOffer)) return false
  if (terms.service && !answer(state,buyer.id,terms.service,'accepted')) return false
  delete buyer.enquiry
  delete buyer.visit
  terms.copy?.parts.forEach((part,slot)=>learn(state.shop!,terms.need.type,slot,part,buyer.name+' · matching copy'))
  buyer.accepted = {terms:structuredClone(terms),day:state.shop!.day}
  delete buyer.declinedUntil
  return true
}

export function barterStock(state:Career,b:Buyer) {
  const d=b.visit?.lesson
  if (!d || b.accepted || b.barter || !b.enquiry || !requestFor(state,b) ||
      knows(state.shop!,d.type,d.slot,d.part)) return []
  return availableStock(state,d.type).filter(i=>i.quality==='Masterwork' && !i.masterId && i.origin &&
    ['hammer','quench','grind'].every(k=>i.results?.[k]?.score>=90 && !i.results[k].assistant))
}

export function barterRequest(state:Career,terms:CustomerRequest,id:number) {
  const buyer=currentBuyer(state,terms), d=buyer?.visit?.lesson
  if (!buyer || !d || !barterStock(state,buyer).some(i=>i.id===id)) return false
  const s=state.shop!
  const item=claimItem(s,id)!
  learn(s,d.type,d.slot,d.part,buyer.name+' · Exchanged for #'+id)
  buyer.barter={day:s.day,weapon:item}
  delete buyer.visit
  delete buyer.enquiry
  buyer.declinedUntil=s.day+refusalDays
  welcomeClient(state,buyer.id)
  return true
}

export function declineRequest(state:Career, terms:CustomerRequest) {
  const buyer = currentBuyer(state,terms)
  if (!buyer) return false
  if (terms.service && !buyer.accepted) return answer(state,buyer.id,terms.service,'declined')
  delete buyer.enquiry
  delete buyer.visit
  delete buyer.accepted
  if (terms.copy) delete buyer.copyOffer
  else buyer.declinedUntil = state.shop!.day + refusalDays
  return true
}

export function detailName(type:number, {slot,part}:{slot:number; part:number}) {
  return styleName(type,slot,partName(type,slot,part))
}

export function styleName(type:number, slot:number, style:string) {
  const name = slots[type][slot]
  return name === 'Shaft' || name === 'Crown' ? name+' with '+style : style+' '+name.toLowerCase()
}

export function requestedParts({need,contrast,copy}:CustomerRequest) {
  if (copy) return copy.parts.map((part,slot) => ({slot,part}))
  return contrast ? [need,contrast] : [need]
}

function tierLabel(terms:CustomerRequest) {
  const tier = requestTier(terms)
  const exact = terms.copy || terms.source || tier === tiers.length
  return 'Tier '+tiers[tier-1]+(exact ? '' : ' or higher')
}

export function requirements(terms:CustomerRequest) {
  return tierLabel(terms)+' · '+
    requestedParts(terms).map(f => detailName(terms.need.type,f)).join(' · ')+
    ' · '+terms.stage+' ≥ '+terms.minimum+
    (terms.service ? ' · Forge by hand' : '')+
    (terms.source ? ' · Blackfen billet' : '')+
    (terms.masterwork ? ' · Masterwork · '+courses[terms.masterwork].target : '')
}

export function requestFits(state:Career, terms:CustomerRequest) {
  const {need,stage,minimum,price} = terms
  const tier = requestTier(terms)
  const parts = requestedParts(terms)
  return availableStock(state,need.type).map(item => {
    const score = item.results?.[stage]?.score
    const faults:string[] = []
    if (tier > 1 && !(item.tier >= tier && item.parts.some(part => grade(part) >= tier)))
      faults.push('Needs '+tierLabel(terms))
    const result = terms.masterwork && hasMeasurements(item) && courseResult(terms.masterwork,item.finished.values)
    if (terms.masterwork) {
      if (item.quality !== 'Masterwork') faults.push('Needs Masterwork quality')
      if (!result || !result.suited) faults.push('Needs '+courses[terms.masterwork].target)
    }
    if (terms.service && !personalWork(item)) faults.push('Forge by hand for service')
    if (terms.source && item.source !== terms.source) faults.push('Needs a Blackfen billet')
    if (terms.copy && item.id === terms.evidence?.itemId) faults.push('Bring a different sword')
    for (const fit of parts) {
      if (item.parts[fit.slot] !== fit.part) faults.push('Needs '+detailName(need.type,fit))
    }
    if (!Number.isFinite(score) || score < minimum) faults.push(stage+' '+(score ?? '—')+' · need '+minimum)
    if (item.value > price) faults.push('Stock value exceeds '+price+' silver')
    return {terms,id:item.id,tier:item.tier,value:item.value,score,reason:faults.join(' · '),
      ...(result && {measurement:result.measurement})}
  })
}

export function deliverRequest(state:Career, fit:ReturnType<typeof requestFits>[number], audience?:Audience) {
  const buyer = currentBuyer(state,fit.terms)
  if (!buyer?.accepted || fit.reason) return false
  const current = requestFits(state,buyer.accepted.terms).find(f => f.id === fit.id)
  if (!current || current.reason || JSON.stringify(current) !== JSON.stringify(fit)) return false
  return purchase(state,buyer,current.id,buyer.accepted.terms.price,audience)
}

function purchase(state:Career, buyer:Buyer, id:number, paid:number, audience?:Audience) {
  if (audience && !validAudience(state,buyer,audience)) return false
  const s = state.shop!
  const item = s.items.find(i => i.id === id)
  const budget = buyer.accepted?.terms.budget ?? buyer.visit?.funds ?? buyer.budget
  if (!item || !Number.isSafeInteger(paid) || paid < item.value || paid > budget) return false
  if (!claimItem(s,id)) return false
  recordPurchase(state,buyer,item,paid,audience)
  return true
}

// Both the rack and the merchant must release the physical item first.
// A merchant earns a commission and introduces a customer. Only a
// personal transaction builds trust. Resale copies retain their own terms.
export function recordPurchase(state:Career, buyer:Buyer, item, paid:number, audience?:Audience, merchant?:Piece['merchant']) {
  const s = state.shop!
  const serial = state.dealSerial = (state.dealSerial ?? 0) + 1
  const record = transferRecord(item,'deal-'+serial,s.day,buyer.name)
  post(state,'sales',paid,buyer.name+' · #'+item.id+(merchant ? ' via '+merchant.town+' · net' : ''))
  const title = merchant ? 'Consignment' : buyer.copyOffer ? 'Matching sword' : buyer.sale ? 'Repeat work' : buyer.accepted ? 'Request' : 'Stock sale'
  const direct = !merchant && !buyer.accepted
  const trusted=direct || !!buyer.accepted && !buyer.copyOffer
  if (trusted) (state.trust ??= {})[buyer.id] = (state.trust[buyer.id] ?? 0)+1
  const regionId = merchant?.regionId ?? buyer.regionId
  if (buyer.accepted) {
    welcomeClient(state,buyer.id)
    const gift=buyer.accepted.terms.visit?.gift
    if (gift && s.discovery) s.discovery.supplies[gift]=(s.discovery.supplies[gift] ?? 0)+1
    if (item.quality==='Masterwork') patronDrawing(s,item,buyer.name)
  }
  publicWork(state,item,buyer.id,!!buyer.accepted)
  if (merchant) absorb(s,regionId,item.type)
  // The first public dagger is still news at home, including on an
  // away sale. Count it toward the grade award if both are local.
  const first = buyer.id !== 'wren' && spreadWord(s,item)
  const mark = first && regionId === river ? 1 : 0
  const reward = item.quality === 'Masterwork' ? 2 : item.quality === 'Fine' ? 1 : 0
  const standing = mark + awardStanding(state,regionId,Math.max(0,reward-mark))
  const receipt = {...record, standing, ...(merchant && {merchant}), ...(trusted && {trustGain:1}), patronId:buyer.id, regionId, client:buyer.name,
    day:s.day, title:title+' · '+buyer.name, paid, gain:0,
    ...(buyer.accepted && {agreement:buyer.accepted})}
  if (item.type === 0 && hasMeasurements(item)) planContest(state,buyer,record,buyer.accepted?.terms ?? {need:nextNeed(buyer),budget:buyer.visit?.funds ?? buyer.budget,stage:buyer.stage})
  recordShowing(state,buyer,receipt,audience)
  if (buyer.sale) (buyer.repeats ??= []).push(receipt)
  else buyer.sale = receipt
  delete buyer.enquiry
  delete buyer.visit
  delete buyer.accepted
  delete buyer.copyOffer
  // Selling from stock can fill a need whose fixed request was declined.
  delete buyer.declinedUntil
  if (buyer.id !== 'wren') {
    recordDemand(state,regionId,item)
  }
}
