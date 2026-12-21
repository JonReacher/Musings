import type { Career } from './career'
import { converse } from './conversation'
import { choosePlan, disputedSale, plans, type Incident, type Plan } from './incident'
import { names } from './marks'

const master = { speaker:'Master Blacksmith', portrait:'master' as const }
const story = {
  hammer: {
    heading:'The master’s hammer',
    message:'Take the short hammer off my peg. Mind the notch in the haft. My thumb’s had forty years to get used to it.',
  },
  tally: {
    heading:'Osric’s tallies',
    message:'Those sticks prove Osric paid his grain dues. Get them to his brother and Osric will hide you under the flour sacks himself.',
  },
  supplies: {
    heading:'Iron for one knife',
    message:'A small lump of ore and enough fuel to see it through three fires. You know how to turn that into supper now.',
  },
}

function terms(plan: Plan) {
  if (plan.choice === 'hammer') return 'Take the hammer on credit. Pay the master ' + plan.debt + ' silver after your first sale on the road.'
  if (plan.choice === 'tally') return 'Carry Osric’s tallies to his brother. He’ll hide you in his cart. No debt or forge supplies.'
  return 'Pack ' + plan.ore + ' ore and ' + plan.charcoal + ' charcoal from your stock. No debt or borrowed hammer.'
}

export const incidentLabel = (event: Incident) =>
  (event.decision ? 'Your plan' : 'The master’s warning') + ' · Dagger #' + event.itemId

export function readIncident(state: Career, returnTo: HTMLElement, save: () => void, stored: () => boolean) {
  const sale = disputedSale(state), event = state.incident
  if (!event || !sale) return
  const knife = 'Dagger #' + sale.id + ' · ' + names[sale.m] + ' mark' + (sale.initials ? ' · ' + sale.initials : '')
  const handover = 'Day ' + sale.day + ' · Osric paid ' + sale.paid + ' silver at handover.'
  const cause = { label:'Because of · #' + sale.id, choose:receipt }
  const recovery = 'The master will keep the rest of your stock at River Gate until you return.'
  const stay = 'You stay at River Gate. Nothing changes hands today.'
  const storage = () => stored() ? [] : ['Session only · Storage unavailable']

  function receipt() {
    converse({...master, place:'River Gate · Order book', heading:sale.title!,
      message:'The reeve says you armed the men who cut the ferry rope. But there’s Osric’s name against your mark. See the flour he left in the fold?',
      terms:[knife, handover, 'Order ' + sale.orderId + ' · ' + sale.dealId],
      action:event.decision ? 'Back to plan' : 'Back to warning', confirm:show, back:'Close',
    }, returnTo)
  }
  function compare() {
    converse({...master, place:'River Gate · The mill road', heading:'One bundle if you leave',
      message:'If you have to slip out by the mill road, you’ll want one hand free for the climb over the wall.',
      terms:[terms(plans.hammer), terms(plans.tally), terms(plans.supplies), stay],
      action:'Hammer', confirm:() => review(plans.hammer),
      option:{ label:'Help Osric', choose:() => review(plans.tally) },
      extra:{ label:'Supplies', choose:() => review(plans.supplies) }, back:'Later',
    }, returnTo)
  }
  function review(plan: Plan) {
    const decision = event.decision
    const stock = state.shop!.stock
    const supplies = plan.choice === 'supplies' ? ['In stock now · ' + stock[2] + ' ore and ' + stock[1] + ' charcoal'] : []
    converse({...master, ...story[plan.choice],
      place:decision ? 'River Gate · Agreed day ' + decision.day : 'River Gate · Choose once',
      terms:[knife, terms(plan), ...supplies, recovery, stay, ...storage()],
      action:decision ? 'Close' : 'Confirm plan',
      option:decision ? cause : { label:'Other choices', choose:compare },
      back:decision ? undefined : 'Later',
      confirm() {
        if (decision || !choosePlan(state,sale,plan)) return
        save()
        returnTo.textContent = incidentLabel(event)
        show()
      },
    }, returnTo)
  }
  function show() {
    if (event.decision) return review(event.decision)
    converse({...master, place:'River Gate · A warning', heading:'The disputed sale',
      message:'The reeve says you sold that knife to the men who cut the ferry rope. I watched Osric count out the silver on this anvil. Now the reeve wants you both.',
      terms:[knife, handover, 'You can make a plan now or return to the warning in your journal.', ...storage()],
      action:'Make a plan', confirm:compare, option:cause, back:'Later',
    }, returnTo)
  }
  show()
}
