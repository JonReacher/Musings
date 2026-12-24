import { converse } from './conversation'
import { askWren, buyLot, daggers, guardOf, ironMerchant, lotOffer, pairPremium, pairQuote, sellPair, showDraw, wharf, wrenReply } from './contacts'
import type { Career } from './career'

const day = (minute:number) => 1 + Math.floor(minute / 1440)
const receipt = sale => 'Day ' + day(sale.minute) + ' · Daggers #' + sale.ids.join(' and #') + ' · ' + sale.paid + ' silver paid'

export function wrenVisit(state: Career, action, commit) {
  const shown = state.demonstration
  const knife = daggers(state)[0]
  if (!shown && !knife) return ''
  const speaker = {speaker:'Wren', portrait:'wren' as const, place:'River Gate · Outlaw'}
  const button = () => document.getElementById('meetWren')!
  const sale = state.pairSale, quote = pairQuote(state)
  function finish(ok: boolean, message: string) {
    commit(ok ? message : 'The offer has changed. Check your stock.')
    button()?.focus()
  }
  function meet() {
    if (!shown) {
      const id = knife.id, guard = guardOf(knife)
      converse({...speaker, heading:'Dagger #' + id + ' · ' + guard + ' guard',
        message:'See this tear? My knife caught here. Woke the dog, then the whole yard. How would you draw that one?',
        terms:['Show Wren how to draw dagger #'+id+' here in private. Keep the dagger and earn 1 trust. No silver or deadline.'],
        action:wrenReply(knife), back:'Later',
        confirm:() => finish(showDraw(state,id,guard),'Wren tried the draw · +1 personal trust'),
      }, button())
      return
    }
    const memory = 'Day ' + day(shown.minute) + ' · Dagger #' + shown.itemId + ' · You said “' + shown.reply + '”'
    if (sale) {
      const known = !!state.supplier
      converse({...speaker, heading:'The matched pair',
        message:known ? 'One for my sister and one for me. She can keep her hands off mine for once.' :
          'That pale line below the guard. I know a man who sells iron like that at the wharf. Here, I’ve marked his stall for you.',
        terms:[receipt(sale), memory, known ? ironMerchant.name + ' · ' + wharf + ' wharf' : 'Mark an iron merchant on the regional map.'],
        action:known ? 'Back to journal' : 'Keep the directions', back:known ? undefined : 'Later',
        confirm() {
          if (!known) finish(askWren(state,sale.dealId),'Wren marked ' + ironMerchant.name + '’s stall in ' + wharf + '.')
        },
      }, button())
      return
    }
    const terms = [
      'Bring two loose daggers, Common or better, with the same blade and guard. Make them for stock at the Forge.',
      'Sell both here for their stock values plus '+pairPremium+' silver. No deadline.',
    ]
    if (quote) {
      terms.push(quote.blade + ' blade · ' + quote.guard + ' guard',
        quote.ids.map((id,i) => '#' + id + ' · ' + quote.prices[i] + ' silver').join('   /   ') +
        '   + ' + quote.premium + ' for the pair',
        'Both leave Stock.' + (quote.ids.includes(state.shop!.equipped) ? ' Your equipped dagger will be removed.' : ''))
    }
    terms.push(memory)
    converse({...speaker, heading:quote ? 'A matched pair' : 'A second knife',
      message:'Listen. Not a thread caught this time. Have you two alike? My sister always takes mine.',
      terms, action:quote ? 'Sell pair · ' + quote.paid + ' silver' : 'Back to journal',
      back:quote ? 'Later' : undefined,
      confirm() {
        if (quote && sellPair(state,quote)) {
          finish(true,'Wren took the pair · +' + quote.paid + ' silver')
          button().click()
        } else if (quote) finish(false,'')
      },
    }, button())
  }
  return action(!shown ? 'Speak to Wren' : 'Wren · ' + (sale ? 'Sale receipt' :
    quote ? 'Offer matched daggers' : 'Dagger #' + shown.itemId), meet, true, 'meetWren')
}

export function tradeNote(state: Career) {
  const source = state.supplier
  if (!source) return state.woolfordTrade
    ? '<p>Trade with Nell on another day for an introduction.</p>' : ''
  const evidence = source.by === 'wren' && state.pairSale ? receipt(state.pairSale) :
    'Nell’s charcoal trade · Day ' + day(source.minute)
  return '<p><b>' + ironMerchant.name + ' · ' + wharf + ' wharf</b><br>Introduced by ' +
    (source.by === 'wren' ? 'Wren' : 'Nell') + ' · ' + evidence +
    (state.ironPurchase == null ? '' : '<br>Day ' + day(state.ironPurchase) + ' · Bought two wrought iron for 6 silver') + '</p>'
}

export function meetWulfric(state: Career, returnTo: HTMLElement, leave: (changed?:boolean) => void) {
  const offer = lotOffer(state,ironMerchant.id)
  if (!offer) return
  const {minute, available, price, sold} = offer
  const name = state.supplier!.by === 'wren' ? 'Wren' : 'Nell'
  converse({
    speaker:ironMerchant.name, portrait:ironMerchant.id, place:wharf + ' · Iron merchant',
    heading:'Wrought iron · Two bars',
    message:sold ? 'You bought my last pair. Make the journey again another day.' :
      !available ? 'I paid the boatman in silver. He wouldn’t take a promise, and neither will I.' :
      name + ' sent you? Look at the cut ends. Both off the same bar. I kept them dry all the way upriver.',
    terms:[
      price + ' silver · One lot per day · ' + state.silver + ' in hand',
      state.shop!.stock[4] + ' wrought iron in stock · Two bars make a dagger. A sword needs four.',
      available ? 'Ready for the Forge. No refining needed.' : 'River Gate offers weekly Trade and refining.',
    ],
    action:available ? 'Buy two · ' + price + ' silver' : 'Back to map',
    back:available ? 'Later' : undefined,
    confirm:() => leave(available && buyLot(state,ironMerchant.id,minute)), dismiss:() => leave(),
  }, returnTo)
}
