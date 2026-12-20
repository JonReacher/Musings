import type { Career } from './career'
import { converse } from './conversation'
import { dated, fittings, patrolSale } from './patrol'

export const causeLabel = 'Because of · Blackthorn Wood duel'

// The journal, board and Collection all read the same dated event and handover.
export function readPatrol(state: Career, returnTo: HTMLElement) {
  const report = state.patrol, sale = patrolSale(state)
  if (!report || !sale?.parts || report.standing == null) return
  const speaker = { speaker:'Quartermaster Iven', portrait:'iven' as const }
  const blade = 'First Light · Sword #' + report.itemId
  const description = fittings(sale.parts)
  const gain = report.standing
  const receipt = () => {
    converse({...speaker, place:'River Gate · ' + dated(report.sold),
      heading:blade, message:sale.verdict!,
      terms:[description, 'Order ' + report.orderId + ' · ' + sale.paid + ' silver paid',
        '+' + sale.trustGain + ' personal trust · +' + sale.standing + ' standing at delivery'],
      action:'Back to report', back:'Close', confirm:show,
    }, returnTo)
  }
  const show = () => {
    converse({...speaker, place:'Patrol report · ' + dated(report.due),
      heading:'Duel at Blackthorn Wood',
      message:report.win ? report.action + ' He’s home. I’ve just taken his name off the missing roll.' :
        'The scout brought back the sword. These were his words. ‘' + report.action + '’',
      terms:[blade, description, (gain > 0 ? '+' : '') + gain + ' standing at River Gate · ' +
        (report.completed ? 'Second Watch delivered' : 'Second Watch · Optional commission')],
      action:'Because of · First Light', back:'Close', confirm:receipt,
    },returnTo)
  }
  show()
}
