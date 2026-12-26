import { publicWork } from './identity'
import { patronLots } from './rare-stock'
import { knows, learn, welcomeClient, admit, patronDrawing } from './discovery'
import { knifeType, nominal, need } from './craft'
import { courier } from './assistants'
import { post } from './cashbook'
import { names } from './marks'
import { learning, takeLetter, closeLetter } from './apprenticeship'
import { reserved } from './sets'
import { naming, occasions, transferRecord } from './provenance'
import { openingLine } from './commission-dialogue'
import { groups, setBench, unlink } from './commission-work'
import { forgeLevel, grade, level, types } from './smithy'
import { dispatchPatrol, fittings, patrolSale, secondWatch, type Patrol } from './patrol'
import { dispute, type Incident } from './incident'
export const saveVersion = 14
import {
  claimItem,
  awardStanding,
  tierUnlocked,
  reputation,
  river,
  type OrderRef,
  type Shipment,
} from './transactions'
export const ranks = [
  { name: 'Apprentice', skill: 0, marks: [16, 17, 18] },
  { name: 'Journeyman', skill: 3, marks: [3, 5, 8, 10, 11] },
  { name: 'Artisan', skill: 8, marks: [0, 1, 6, 7, 12, 14] },
  { name: 'Master', skill: 15, marks: [2, 4, 9, 13, 15] },
]
export const rankAt = (skill: number) => ranks.filter((r) => skill >= r.skill).length - 1
export type Signature = { m: number; initials: string }
export type Piece = Signature &
  Partial<OrderRef> & {
    id?: number; sketch?:number; masterId?: number; type?: number; day?: number; parts?: number[]; excellent?:boolean; tier?:number; material?:number; value?:number; treatment?:string; cause?: string
    merchant?: import('./consignment').MerchantSale
    firstOwner?: string; returnDeal?: string
    history?: ({kind:'regrind';day:number} | {day:number;owner:string;dealId:string})[]
    honor?: { name: string; rank: number }; unnamed?: string; dealId?: string
    f: number; title?: string; client?: string; paid?: number; gain?: number; quality?: string
    trustGain?: number; standing?: number; referral?: boolean; verdict?: string; promise?: string
    request?: Request; plan?: Plan; finished?: Finished
    results?: import('./workpiece').Workpiece['results']
  }
export type Career = {
  cashSales?:Piece[]
  contracts?:import('./contracts').Contracts
  echoes?:import('./echoes').Echoes
  house?:import('./estates').House
  mail?:import('./commission-slots').Mail
  announced?:string[]
  succession?: import('./succession').Succession
  accounts?: import('./cashbook').Cashbook
  customers?: import('./customers').Customers
  setSales?: import('./set-trade').SetSale[]
  buybacks?: import('./returns').Buyback[]
  passedReturns?: import('./returns').Refusal[]
  pairOrder?: { buyer:string; orderId:string; higher:boolean; minimum:string; price:number }
  playMs?:number
  milestones?:import('./milestones').Milestones
  firstSwordMs?:number
  firstSwordDeliveryMs?:number
  active?: Brief
  otherBriefs?: Brief[]
  dealSerial?: number
  letterSerial?: number
  trust?: Record<string, number>
  demonstration?: import('./contacts').Demonstration
  pairSale?: import('./contacts').PairSale
  supplier?: import('./contacts').Introduction
  woolfordTrade?: { first: number; last: number }
  ironPurchase?: number
  marketVisit?: number
  supplierVisit?: number
  patrol?: Patrol
  incident?: Incident
  legacyCourt?: boolean
  regions?: Record<string, number>
  shipments?: Shipment[]
  travel?: import('./atlas/roads').JourneyLog
  version?: number
  shop?: import('./smithy').Shop
  signature: Signature | null
  skill: number
  silver: number
  count: number
  royal: boolean
  archive: Piece[]
  finish: number
}
import { destinations, known } from './gifts'
import { stages } from './workpiece'
import { requestFor, suitability, type Finished, type Plan, type Request } from './forge-specs'
import { wordOfMouth } from './encounters/feedback'

export const finishes = ['Moonsteel','Midnight','River mist']
export const finishBonus = 5

const briefs = [
  {
    patronId: 'osric',
    client: 'Osric',
    title: 'The working knife',
    finish: 0,
    brief: [
      'A working knife for the mill. Show me an even shape and a sound edge.',
      'My old knife’s been ground so thin you could shave with it. I need a working edge for the mill.',
      'A knife for the mill. Keep the shape even. The lads use the back to rule their tally marks.',
      'A working knife, please. It’s wet rope most days and bread on the days I remember to bring it.',
    ],
  },
  {
    patronId: 'mara',
    client: 'Lady Mara',
    title: 'Last Crossing',
    finish: 2,
    brief: 'My brother retires as captain of the river guard after Marl Ford. My gift to him is a straight blade, plain guard, chestnut grip and plain pommel. He needs to strike back the instant he blocks.',
  },
  {
    patronId: 'iven',
    client: 'Quartermaster Iven',
    title: 'First Light',
    finish: 0,
    brief: 'For my patrol in Blackthorn Wood, fit a straight blade with a short guard, flax grip and stepped pommel. I want to keep a mace at arm’s length.',
  },
  {
    patronId: 'iven',
    client: 'Quartermaster Iven',
    title: 'Tide Line',
    finish: 1,
    brief: [
      'This one goes on parade. Pay special attention to the finished edge.',
      'A sword for the parade. The captain says the edge of the river ought to show in it.',
      'A parade sword. The men will stand a crooked file, but they’ll spot a poor edge from the back rank.',
      'There’s a feast after the muster. Give the blade a clean finish. They’ll pass it down the whole table.',
    ],
  },
  {
    patronId: 'nell',
    client: 'Nell the factor',
    title: 'Market day',
    finish: 2,
    brief: [
      'I want a dagger to set out at my stall. A clean finish will draw the crowd.',
      'A dagger to catch the eye from across the stall. It needn’t survive a war.',
      'One good dagger for market day. A clean edge will sell the wool I cut with it.',
      'A dagger for the fair. A buyer who sees his face in the blade will stand there till I’ve sold him something.',
    ],
  },
  {
    patronId: 'roan',
    client: 'Guildmaster Roan',
    title: 'The Winter Hall',
    finish: 0,
    brief: [
      'A sword for the guild exhibition. Show us consistency across all three stages.',
      'A sword for the guild exhibition. Seven masters will judge it. Six were generous to the last smith. He didn’t get the seventh.',
      'The guild wants a sword for its exhibition. The man who judges the hammer work sits beside the one who judges the quench. They speak.',
      'Bring a sword to the Winter Hall. Seven masters will judge it, and six can be fed.',
    ],
  },
  {
    patronId: 'enid',
    client: 'Lady Enid',
    title: 'The Orchard',
    finish: 2,
    brief: [
      'I want a sword to present at court. The finish must be immaculate.',
      'Your name has been mentioned at court. I want a sword that tells me whether it should be mentioned again.',
      'A sword as a peace offering. It must be splendid, and it must not look eager.',
      'A sword to present at court. My lord has yet to hear what it will cost. I should like to be the one to tell him.',
    ],
  },
  {
    patronId: 'steward',
    client: 'Royal Steward',
    title: 'Vigil',
    finish: 1,
    brief: [
      'A ceremonial sword for the hall. I need an even shape from end to end.',
      'The King’s household requires an even blade from shoulder to point. It will be held aloft, and the court has nothing to do but look.',
      'A ceremonial sword for the hall. Every bend in the blade will throw a shadow on the white wall behind it.',
      'A sword of justice for the shire court. It is to be seen far more than felt.',
    ],
  },
  {
    patronId: 'edric',
    client: 'King Edric',
    title: 'The King’s Oath',
    finish: 0,
    brief: [
      'Bring a sword worthy of the oath hall.',
      'I require a sword worthy of the oath hall. My steward asked me to elaborate. I suggest you learn from his mistake.',
      'Make me a sword for the oath hall. A man on his knees sees the blade closer than I do.',
      'An oath sword. The last man to swear on mine kept his word for forty years. Your work must stand as long.',
    ],
  },
  {
    patronId: 'iven',
    client: 'Quartermaster Iven',
    title: 'Second Watch',
    finish: 0,
    brief: 'His relief tried the sword before the lad had his boots off. Now I’ve two men reaching for the same hilt. Make me its twin.',
  },
]
type Brief = ReturnType<typeof offer> & {
  due: number
  attempt?: number
  draft?: { parts: number[]; plan?: Plan; source?: string; treatment?: string; sketch?:number }
}
// Older v14 saves may already have letter-<count> on the bench.
function nextLetter(state) {
  return Math.max(state.letterSerial ?? 0, state.count + Number(!!state.active))
}

function storyCount(state) {
  return state.count - (state.shop?.apprentice?.lateKnives ?? 0)
}

// Use one client history across counters. Only work supplied by the smith counts.
export function served(state: Career, id: string) {
  return !!(state.customers?.buyers.some(b => b.id === id && b.sale) ||
    state.archive.some(p => p.patronId === id) ||
    state.shop?.shift?.deliveries?.some(o => o.patronId === id) ||
    state.setSales?.some(s => s.quote.buyer === id) ||
    (id === 'wren' && state.pairSale))
}

function firstApproach(state: Career, patronId: string, progress: number) {
  return state.shop?.independent ? !served(state,patronId) :
    storyCount(state) === progress
}

export function recommendedByMara(state: Career) {
  return firstApproach(state,'iven',2) && state.archive.some(
    p => p.patronId === 'mara' && p.title === 'Last Crossing' && p.referral === true,
  )
}

export function introductionFor(state: Career, index: number) {
  if (index === 2 && recommendedByMara(state)) return 'Recommended by Lady Mara'
  if (index === 1 && firstApproach(state,'mara',1) && state.archive.some(
    p => p.patronId === 'osric' && p.title === 'The working knife' && p.referral === true,
  )) return 'Recommended by Osric'
  return ''
}

function offer(state, index: number) {
  const base = briefs[index]
  const place = destinations.find((d) => d.patron === base.patronId)
  const regionId = index === 8 ? 'highcourt' : (place?.id ?? river)
  const type = index === 0 ? knifeType : index === 4 ? 3 : 0
  const focus =
    index === 0 || index === 7
      ? ['hammer']
      : index === 1
        ? ['hammer', 'quench']
        : index === 3 || index === 4 || index === 6
          ? ['grind']
          : stages
  const minimum = [0, 0, 40, 60, 55, 65, 75, 75, 90, 40][index]
  const original = index === secondWatch ? patrolSale(state) : undefined
  const tier = original?.parts ? Math.max(...original.parts.map(grade)) : index >= 6 ? 2 : 1
  const fee = [20, 30, 42, 48, 50, 65, 90, 100, 180, 48][index]
  const deposit = index === 0 ? 5 : index === 1 ? 6 : 0
  const proof = index === 8 ? courtProof(state).referral : undefined
  const readings = base.brief
  let brief = typeof readings === 'string' ? readings : readings[
    (openingLine(state.customers?.seed,base.title,readings.length) +
      state.archive.filter(p => p.title === base.title).length) % readings.length]
  const a = state.shop?.apprentice
  if (index === 0 && a?.sale)
    brief = a.lateKnives ? 'Another knife for the mill. Can I count on you to have this one ready in time?' :
      'A neighbour lent me a blade with your ' + names[a.sale.m] + ' mark. Cut a wet rope in one pull. I’d like one of my own for the mill.'
  if (index === 1 && (a?.sale || state.shop?.independent)) {
    if (introductionFor(state,1)) brief = 'Osric sent me. He says you understand a working edge. ' + brief
    else if (a?.sale) brief = 'I saw your mark on the knife at the mill. ' + brief
  }
  if (original && !state.patrol.win)
    brief = 'The scout carried that sword all the way home. When I offered him his pick of the rack, he asked for another like it.'
  if (proof) brief = 'I remember your work for ' + proof.client + ' on ' + proof.title + '. ' + brief
  if (index === 2 && recommendedByMara(state))
    brief = 'Lady Mara wrote to me about Last Crossing, the sword you made for her brother. ' + brief
  const diagrams:{slot:number; tier:number; part?:number}[] = []
  const known = state.shop?.parts?.[type]
  if (known && original?.parts) {
    original.parts.forEach((p,slot)=>{
      if (!knows(state.shop,type,slot,p)) diagrams.push({slot,tier:grade(p),part:p})
    })
  } else if (known && tier>1 && !known.some(row=>row.includes(tier))) {
    diagrams.push({slot:1,tier})
  }
  return {
    ...base,
    ...(diagrams.length && {diagrams}),
    ...(state.shop?.discovery && patronLots[index] && !state.shop.discovery.claimed['patron-'+index] &&
      {parcel:patronLots[index]}),
    ...(original?.parts && {
      matchParts:[...original.parts], originalId:original.id, cause:state.patrol.id, finish:original.f,
    }),
    ...(occasions[base.title] && { occasion: { ...occasions[base.title] } }),
    ...(index === 0 && a?.sale && { witnessId:a.sale.id, witnessType:a.sale.type ?? 3 }),
    request: requestFor(index),
    brief,
    index,
    regionId,
    type,
    focus,
    minimum,
    tier,
    fee,
    deposit,
    orderId: 'letter-' + nextLetter(state),
    days: index === 0 ? 5 : 3,
    material: index === 8 ? 5 : 4,
  }
}

export function courtProof(state) {
  const excellent = new Set(state.archive.filter((p) => p.excellent).map((p) => p.title)).size
  const referral = state.archive.find(
    (p) =>
      p.referral &&
      (state.trust?.[p.patronId] ?? 0) >= 4 &&
      reputation(state, p.regionId) >= 6 &&
      p.regionId !== river,
  )
  return {
    excellent,
    referral,
    ready: state.legacyCourt || (!!referral && excellent >= 3 && state.skill >= 15),
  }
}

export function acceptedBriefs(state): Brief[] {
  return state.active ? [state.active, ...(state.otherBriefs ?? [])] : []
}

// Show the actual qualification on the board. Never infer a recommendation
// from skill or standing, even if both would bring the same work.
export function swordWorkReason(state: Career, index: number) {
  if (!state.shop?.independent) return ''
  const standing = reputation(state,river)
  if (index === 1 || index === 2) {
    const required = index === 1 ? 1 : 2
    if (standing >= required) return 'River Gate renown · '+standing
    if (level(state.shop) >= 12) return 'Sword work · Smithing '+level(state.shop)
  }
  if (index === 3) {
    if (standing >= 2) return 'River Gate renown · '+standing
    if ((state.trust?.iven ?? 0)>0) return 'Iven trusts your work'
  }
  return ''
}

function unlocked(state) {
  // An optional delivery must not skip Tide Line in the opening sequence.
  if (state.shop && learning(state.shop)) {
    const invitation = state.shop.apprentice.invitation
    return typeof invitation === 'number' ? [offer(state,invitation)] : []
  }
  const open = state.shop?.independent
  const indices: number[] = []
  if (open) {
    // Osric needs a knife and Nell needs a dagger. A stock sale, local work or simply
    // learning the craft can bring sword work within reach.
    indices.push(0, 4)
    for (const i of [1,2,3]) if (swordWorkReason(state,i)) indices.push(i)
  } else {
    const progress = storyCount(state) - Number(!!state.patrol?.completed)
    if (progress < 4) return [offer(state, progress)]
    indices.push(2,3)
  }
  for (const i of open ? [5, 6, 7] : [4, 5, 6, 7]) {
    const d = destinations.find((d) => d.patron === briefs[i].patronId)!
    if (
      known(state, d) &&
      (state.archive.some((p) => p.patronId === 'iven' && p.referral) ||
        reputation(state, d.id) > 0 ||
        state.royal)
    )
      indices.push(i)
  }
  if (state.royal || courtProof(state).ready) indices.unshift(8)
  return indices.map((i) => offer(state, i))
}
export function offers(state): (ReturnType<typeof offer> & {due?:number})[] {
  const accepted = acceptedBriefs(state)
  return [...accepted, ...available(state).filter(j => !accepted.some(a => a.index === j.index))]
}

function available(state) {
  const letters = eligibleLetters(state)
  if (learning(state.shop)) return letters
  if (!state.mail) return []
  return letters.filter(j=>state.mail.letters.some(l=>l.index===j.index))
}

export function eligibleLetters(state) {
  const list = unlocked(state)
  if (state.patrol?.standing != null && !state.patrol.completed && patrolSale(state)?.parts?.length === 4)
    list.push(offer(state,secondWatch))
  const until = state.shop?.independent?.declinedUntil
  return list.filter(j => (j.index!==8 || !state.shop || nominal(level(state.shop),need(j.type,j.tier))>=3) &&
    (!until || (until[j.index] ?? 0) <= state.shop.day) &&
    (!state.shop || (level(state.shop) >= forgeLevel(state.shop,j.type,j.tier) && tierUnlocked(state,j.regionId,j.tier))))
}

// A refusal applies to one unaccepted brief. It never spends a letter ID,
// starts a deadline or releases an existing order by the same customer.
export const refusalDays = 3
export function declineOffer(state: Career, job: ReturnType<typeof offer>, day: number) {
  const shop = state.shop, open = shop?.independent
  if (!shop || !open || shop.day !== day || !offers(state).some(j =>
    !j.due && j.index === job.index && j.orderId === job.orderId)) return false
  if (state.mail) state.mail.letters = state.mail.letters.filter(l=>l.index!==job.index)
  open.declinedUntil ??= {}
  open.declinedUntil[job.index] = day + refusalDays
  return true
}

export function firstBriefReturn(state:Career, patronId:string) {
  const index = briefs.findIndex(j => j.patronId === patronId)
  return state.shop?.independent?.declinedUntil?.[index]
}

export function jobById(state, id?: string) {
  if (!id) return
  return acceptedBriefs(state).find(j => j.orderId === id) ??
    state.shop.shift?.orders.find(o => o.due && o.orderId === id)
}

export function forgeJob(state) {
  const id = state.shop.forgeOrder
  const job = id === undefined ? state.active : jobById(state, id)
  if (!job || !courier(state.shop,job.orderId)) return job
}

// An explicit null means ordinary stock. A missing choice keeps older
// careers working against their existing accepted brief.
export function selectJob(state, job, pieceId?: number) {
  if (job?.index != null && state.active !== job) {
    const accepted = acceptedBriefs(state)
    if (!accepted.includes(job)) throw Error('Unknown commission')
    state.otherBriefs = accepted.filter(j => j !== job)
    state.active = job
  }
  state.shop.forgeOrder = job?.orderId ?? null
  setBench(state.shop, job?.orderId, pieceId)
}

export function releaseBrief(state, job) {
  if (job.index < 2 || courier(state.shop,job.orderId) || !acceptedBriefs(state).includes(job) ||
      groups(state.shop).some(g => g[0].commission?.orderId === job.orderId)) return false
  closeLetter(state.shop,job.index,false,true)
  unlink(state.shop, job.orderId)
  const [next, ...others] = acceptedBriefs(state).filter(j => j !== job)
  state.active = next
  state.otherBriefs = others
  return true
}

export function commission(state) {
  return state.active ?? offers(state)[0]
}

export function acceptCommission(state, index = commission(state)?.index) {
  if (acceptedBriefs(state).some(j => j.index === index)) return false
  const job = available(state).find((j) => j.index === index)
  if (!job) return false
  if (state.mail) state.mail.letters = state.mail.letters.filter(l=>l.index!==index)
  for (const {slot,tier,part} of job.diagrams ?? [])
    learn(state.shop,job.type,slot,part ?? tier,job.client+' · '+job.title)
  const book=state.shop.discovery
  if (book && job.parcel) {
    book.claimed['patron-'+index]=state.shop.day
    book.supplies[job.parcel]=(book.supplies[job.parcel]??0)+1
  }
  state.letterSerial = nextLetter(state) + 1
  state.otherBriefs = acceptedBriefs(state)
  state.active = { ...job, due: state.shop.day + job.days - 1 }
  if (job.matchParts) state.active.draft = {parts:[...job.matchParts]}
  selectJob(state, state.active)
  post(state,'deposits',job.deposit,job.client+' · '+job.title+' deposit')
  takeLetter(state.shop,job.deposit,index)
  return true
}

// The deposit covers part of the fee. All attempts consume the smith's stock.
export function recordCommissionWork(state) {
  for (const job of acceptedBriefs(state)) {
    const pending = groups(state.shop).find(g => g[0].commission?.orderId === job.orderId)
    if (pending) job.attempt = pending[0].id
    else delete job.attempt
  }
}

export function evaluatePatron(job, item, day = 1) {
  const scores = stages.map((key) => item.results?.[key]?.score ?? 0)
  const lowest = Math.min(...scores)
  const checks = job.focus.map((key) => ({ key, score: item.results?.[key]?.score ?? 0 }))
  const weakest = checks.reduce((a, b) => (a.score <= b.score ? a : b))
  const late = day > job.due
  const reason =
    item.returnDeal ? 'This heirloom stays at River Gate.' :
    item.commission && item.commission.orderId !== job.orderId
      ? 'This piece belongs to another commission.'
      : !item.id || item.type !== job.type
      ? 'Bring a signed ' + types[job.type].toLowerCase() + '.'
      : job.matchParts && !job.matchParts.every((p,i) => p === item.parts?.[i])
        ? 'Match the original fittings. ' + fittings(job.matchParts)
      : item.tier < job.tier || (item.material ?? item.tier + 3) < job.material
        ? 'I need tier ' + job.tier + ' or better.'
        : weakest.score < job.minimum
          ? 'Try another piece. Your ' +
            weakest.key +
            ' score was ' +
            weakest.score +
            ' and I need ' +
            job.minimum +
            '.'
          : job.index === 8 && item.quality !== 'Masterwork'
            ? 'Bring a Masterwork for the oath hall.'
            : ''
  const accepted = !reason
  const strong = accepted && !late && weakest.score >= 75
  const bonus = accepted && !late && job.finish === item.f ? finishBonus : 0
  const paid = accepted ? job.fee - job.deposit + bonus + (item.value || 0) : 0
  const excellent = accepted && !late && lowest >= 90 && item.quality === 'Masterwork'

  // Use the same standing and referral flag for the promise and the transaction.
  const standing = accepted ? (strong && item.quality === 'Masterwork' ? 2 : 1) : 0
  const introduction = [
    'I’ll send Lady Mara to your forge.',
    'I’ll recommend you to Quartermaster Iven.',
    'I’ll recommend you to Guildmaster Roan and Nell the factor.',
    'I’ll vouch for you before the guild.',
    'I’ll recommend your forge to the estate steward.',
    'I’ll send my recommendation to court.',
    'I’ll recommend you to the king.',
    'I’ll put your name before the king.',
    'I’ll recommend your forge to the royal household.',
    'I’ll vouch for you before the watch.',
  ][job.index]
  const audience = [
    'the millers', 'my household', 'the watch', 'the other officers', 'the traders',
    'the guild', 'my household', 'the other stewards', 'my knights',
    'the watch',
  ][job.index]
  // Fit affects the introduction only. Never withhold the agreed fee,
  // standing or trust, or impose new terms on older stock.
  const match = suitability(job.request, item)
  const mismatch = match && (!match.parts ? 'Those aren’t the parts I asked for.' :
    !match.style ? (job.request.intent === 0 ? 'It’s slow to come back after a block.' :
      'The blade falls short of the reach I asked for.') : '')
  const referral = strong && !mismatch
  const praise = wordOfMouth(standing, referral ? introduction : '', audience)
  const detail = late
    ? 'You kept me waiting. I’ll take it, but the extra silver stays in my purse.'
    : strong
      ? { hammer: 'The shape is true.', quench: 'The steel took the quench well.', grind: 'That’s a clean finish.' }[weakest.key]
      : 'I’ll take it. Next time, ' + {
          hammer: 'keep the shape more even.',
          quench: 'take more care with the quench.',
          grind: 'give the edge a steadier finish.',
        }[weakest.key]
  // Iven can judge the blade now. His word to the watch depends on the patrol.
  const endorsement = job.index === 2 || !referral ? '' : ' ' + praise
  const verdict = reason || (mismatch || detail) + endorsement
  return { accepted, checks, late, strong, excellent, bonus, paid, standing, verdict, referral, praise, mismatch }
}

export function fitReport(job, item, day: number) {
  const { accepted, checks, late, verdict } = evaluatePatron(job,item,day)
  const scores = checks.map(c => c.key+' '+c.score).join(' · ')
  const standard = job.minimum ? 'minimum '+job.minimum+(checks.length>1?' each':'') : 'preferred, no minimum'
  const result = accepted ? 'Meets the brief' : verdict
  const timing = !job.due ? '' : late ? ' · Late, no premium or trust' : ' · On time'
  return job.title+' · '+scores+' · '+standard+' · '+result+timing
}

export function deliver(state: Career, trial: boolean, item: any) {
  const job = state.active
  if (!job || !state.shop || !state.signature || !state.shop.items.includes(item) || courier(state.shop,job.orderId) || reserved(state.shop,item.id))
    throw Error('No active delivery')
  const result = evaluatePatron(job, { ...item, f: state.finish }, state.shop.day)
  if (!result.accepted || !claimItem(state.shop, item.id)) throw Error(result.verdict)
  return recordDelivery(state, job, item, result, trial, state.finish)
}

// The caller has removed this ID from stock or the rider's load. Record
// the transfer at the buyer's clock. Only personal delivery pays here.
export function recordDelivery(state:Career, job:Brief, item, result:ReturnType<typeof evaluatePatron>,
  trial:boolean, finish:number, rider?:string) {
  const { paid, excellent, strong, verdict } = result
  const { orderId, patronId, regionId, title, client } = job
  const trustGain = result.late ? 0 : strong ? 2 : 1
  const trust = { ...state.trust, [patronId]: (state.trust?.[patronId] ?? 0) + trustGain }
  const standing = awardStanding(state, regionId, result.standing)
  publicWork(state,item,patronId,true,result.late)
  const repeated = state.archive.filter((p) => p.title === title).length
  const gain = repeated >= 2 && !excellent ? 0 : trial ? 2 : 1
  const dealSerial = (state.dealSerial ?? 0) + 1
  const { honor, reason } = naming(state, job, item)
  const piece = {
    ...transferRecord(item, 'deal-' + dealSerial, state.shop.day, job.occasion?.owner ?? client),
    ...(job.occasion && { occasion: { ...job.occasion } }),
    ...(honor && { honor }),
    ...(reason && { unnamed: reason }),
    orderId,
    patronId,
    regionId,
    title,
    client,
    f: finish,
    ...(rider && {rider}),
    paid,
    gain,
    trustGain,
    standing,
    verdict,
    excellent,
    referral: result.referral,
    ...(job.cause && { cause:job.cause }),
    ...(job.request && { request: structuredClone(job.request) }),
    ...((job.request || job.index === 2) && { promise: result.praise }),
    day: state.shop.day,
  }
  if (!result.late) welcomeClient(state,patronId)
  if (strong && job.index===1) admit(state,'Dunstanmere','Lady Mara · letter of patronage')
  if (excellent) {
    admit(state,'Eorlstan','A masterwork for '+client)
    if (patronDrawing(state.shop,item,client)) piece.verdict+=' A gift drawing is in your Blueprint archive.'
  }
  closeLetter(state.shop,job.index,result.late)
  unlink(state.shop, orderId)
  const patrol = job.index === secondWatch && state.patrol
    ? {...state.patrol, completed:orderId}
    : dispatchPatrol(state,piece)
  const incident = dispute(state,piece)
  const [active, ...otherBriefs] = acceptedBriefs(state).filter(j=>j!==job)
  const next = {...state}
  if (!rider) post(next,'sales',paid,client+' · '+title+' #'+item.id+' · '+(job.fee-job.deposit)+' fee + '+
    (item.value || 0)+' stock'+(result.bonus ? ' + '+result.bonus+' finish' : ''))
  return {
    ...next,
    ...(patrol && { patrol }),
    ...(incident && { incident }),
    dealSerial,
    active,
    otherBriefs,
    trust,
    royal: state.royal || job.index === 8,
    skill: state.skill + gain,
    count: state.count + 1,
    finish: rider ? state.finish : 0,
    archive: [piece, ...state.archive],
  }
}
