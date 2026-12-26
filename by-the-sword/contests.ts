import { witnessedResult } from './identity'
import type { Career, Piece } from './career'
import type { Buyer } from './customers'
import { handling } from './encounters/commissions'
import { hasMeasurements } from './forge-specs'
import { goodScore, patrolmanHome } from './referrals'
import { recordedSword, resaleFunds, type Resale } from './sword-history'
import type { Stage } from './workpiece'

export const entryFee = 12
type Witness = { id:string; name:string; stage:Stage; score:number }
type Performance = {
  outcome:'win'|'loss'; spent:number; score:number; length:number; recovery:number; witness?:Witness
}
type Result = { outcome:'short'|'withdrawn'; spent:0 } | Performance

export type Contest = {
  itemId:number; originalDealId:string; dealId:string
  ownerId:string; owner:string; town:Buyer['town']; due:number
  course:'double'|'reach'; stage:Stage; budget:number; result?:Result
}

export const courseFor = (need:Buyer['need']) => need.slot >= 2 ? 'double' : 'reach'
export const courses = {
  double:{name:'Double cut',target:'recovery ≤ 372 ms',preset:'Counterattack'},
  reach:{name:'Far cut',target:'length ≥ 86 cm',preset:'Long reach'},
}

export function courseResult(course:Contest['course'], values:number[]) {
  const {nimble,long,recovery} = handling(false,values)
  return {recovery, suited:course === 'double' ? nimble : long,
    measurement:course === 'double' ? recovery+' ms' : values[0]+' cm'}
}

export function contestFor(state:Career, piece:Pick<Piece,'id'|'dealId'>) {
  return state.customers?.contests?.find(c => c.itemId === piece.id && c.originalDealId === piece.dealId)
}

// The buyer chooses an event from the purpose of this purchase, before
// their next need takes over. A transfer can replace a plan, never a result.
export function planContest(state:Career, buyer:Buyer, sale:Resale | {id:number; dealId:string},
    {need,budget,stage}:Pick<Buyer,'need'|'budget'|'stage'>) {
  if (!state.shop || !state.customers || need.type !== 0 || buyer.id === 'wren') return
  const {dealId} = sale
  const itemId = 'itemId' in sale ? sale.itemId : sale.id
  const originalDealId = 'originalDealId' in sale ? sale.originalDealId : dealId
  const previous = contestFor(state,{id:itemId,dealId:originalDealId})
  if (previous?.result) return
  const plan:Contest = {
    itemId,originalDealId,dealId,ownerId:buyer.id,owner:buyer.name,town:buyer.town,budget,
    due:state.shop.day * 1440 + 600,stage,course:courseFor(need),
  }
  const events = state.customers.contests ??= []
  if (previous) events.splice(events.indexOf(previous),1)
  events.push(plan)
}

function resolve(state:Career, c:Contest):Result {
  const world = state.customers!
  const owner = world.buyers.find(b => b.id === c.ownerId)
  const sword = recordedSword(state,c.itemId,c.originalDealId)
  const transfers = world.resales?.filter(r => r.itemId === c.itemId) ?? []
  const resale = transfers[0]
  const withdrawn = {outcome:'withdrawn',spent:0} as const
  if (!owner || owner.town !== c.town || !sword || !hasMeasurements(sword) ||
      transfers.length > 1 || (resale ?
        resale.originalDealId !== sword.dealId || resale.toId !== owner.id ||
        resale.dealId !== c.dealId || resale.minute >= c.due :
        sword.patronId !== owner.id || sword.firstOwner !== owner.name || sword.dealId !== c.dealId)) return withdrawn

  // New work has its own agreed allowance. A resale instead draws on the
  // buyer's live second-hand purse, which may have changed since purchase.
  const funds = resale ? resaleFunds(state,owner) : c.budget - (sword.merchant?.gross ?? sword.paid)
  if (!Number.isSafeInteger(funds) || funds < entryFee) return {outcome:'short',spent:0}
  const score = sword.results?.[c.stage]?.score
  if (score == null || !Number.isFinite(score) || score < 0 || score > 100) return withdrawn
  const values = sword.finished!.values
  const {recovery,suited} = courseResult(c.course,values)
  const outcome = suited && score >= goodScore ? 'win' : 'loss'

  // Only local contacts watch. Edge enthusiasts follow the two ropes,
  // while those interested in shaping gather at the distant target.
  const stage = c.course === 'double' ? 'grind' : 'hammer'
  const local = owner.contacts.map(id => world.buyers.find(b => b.id === id)).find(b =>
    b && b !== owner && b.id !== 'wren' && (b.id !== 'beorn' || patrolmanHome(state)) &&
    b.town === c.town && b.stage === stage)
  const mark = sword.results?.[stage]?.score
  const witness:Witness | undefined = local && mark != null && Number.isFinite(mark) && mark >= 0 && mark <= 100 ?
    {id:local.id,name:local.name,stage,score:mark} : undefined
  return {outcome,spent:entryFee,score,length:values[0],recovery,...(witness && {witness})}
}

export function settleContests(state:Career, through:number) {
  if (!state.shop || !state.customers?.contests) return
  const events = state.customers.contests
  const due = events.filter(c => !c.result && c.due <= through)
    .sort((a,b) => a.due - b.due || a.itemId - b.itemId)
  for (const c of due) {
    // Only one turn at the ropes per person, even after several purchases.
    const busy = events.some(other => other.due === c.due && other.ownerId === c.ownerId && other.result?.spent)
    c.result = busy ? {outcome:'withdrawn',spent:0} : resolve(state,c)
    const news=contestReport(c)
    if (news) witnessedResult(state,c.itemId,news.outcome==='win',courses[c.course].name)
  }
}

export function contestReport(c:Contest) {
  const result = c.result
  if (result && 'witness' in result && result.witness) return result as Performance & {witness:Witness}
}

// A witnessed victory can bring a first buyer directly to the forge.
// Keep the first qualifying observation stable across later contests.
export function witnessedWin(state:Career, buyer:Buyer) {
  return state.customers?.contests?.find(c => {
    const news = contestReport(c)
    return news?.outcome === 'win' && news.witness.id === buyer.id && news.witness.score >= goodScore
  })
}
