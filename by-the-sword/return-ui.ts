import { bequest } from './echo-witness'
import type { Career, Piece } from './career'
import { entryFee } from './contests'
import { confirmAction } from './pad-dialog'
import { dated } from './patrol'
import { buyBack, creditFee, creditTerms, declineReturn, outstanding, returnOffer } from './returns'
import { buybackFor, resaleFor } from './sword-history'

export function returnPanel(box:HTMLElement, state:Career, piece:Piece, refresh:(success:boolean)=>void) {
  box.replaceChildren()
  const receipt = buybackFor(state,piece)
  const offer = returnOffer(state,piece)
  const heir=bequest(state,piece)
  const ownerDeal = heir?'heir-'+piece.id+'-'+heir.day:resaleFor(state,piece)?.dealId ?? piece.dealId
  const passed = state.passedReturns?.some(r=>r.itemId===piece.id && r.ownerDealId===ownerDeal)
  const pair = state.setSales?.find(s=>s.dealId===piece.dealId)
  box.hidden = !offer && !receipt && !passed && !pair
  if (box.hidden) return
  function line(text:string, tag='div') {
    const el = document.createElement(tag)
    el.textContent = text
    box.append(el)
  }
  if (receipt) {
    line('Back at River Gate · '+receipt.dealId,'strong')
    line(dated(receipt.minute)+' · You paid '+receipt.from+' '+receipt.paid+' silver for #'+piece.id+'.')
    if (outstanding(receipt)) line('Owed to '+receipt.from+' · '+receipt.balance+' silver. Repay in Workshop → Accounts.')
    if (receipt.settled!=null) line(dated(receipt.settled)+' · Balance paid · '+receipt.balance+' silver.')
    if (state.succession?.buyback===receipt.dealId) line(dated(state.succession.minute)+' · '+state.succession.dealId+' · Eadric inherited #'+piece.id+' with the master’s hammer.')
    else if (!state.succession && piece.type===0) line('Pass this sword to an heir in Workshop → Accounts.')
    line('Equip this heirloom or pair it in Inventory → Matched sets.')
    return
  }
  if (passed) return line('You declined this owner’s offer. #'+piece.id+' stays with them.')
  if (!offer) return line(pair?.day===state.shop!.day ? 'Check back tomorrow to buy either piece separately.' : 'No return offer.')
  const {itemId,price,from,reason} = offer
  const {paid,balance} = creditTerms(price)
  line('Bring #'+itemId+' home · '+state.silver+' silver in hand','strong')
  line(reason==='story' ? from+' asks '+price+' silver. The price includes the history of this piece.' :
    reason==='pair' ? from+' will part with this piece at its individual value.' :
    reason==='win' ? from+' asks '+(price-entryFee)+' silver plus '+entryFee+' for the win.' :
    from+' asks '+price+' silver for '+(piece.honor?.name ?? 'the sword')+'.')
  line('Keep it to equip or pair. Heirlooms cannot be sold or smelted.')
  function choice(id:string, text:string, question:string, cost:number, accept:()=>boolean) {
    const button = document.createElement('button')
    button.id = id
    button.textContent = text+(cost>state.silver ? ' · Short '+(cost-state.silver) : '')
    button.disabled = cost>state.silver
    button.onclick = ()=>confirmAction(question,()=>refresh(accept()))
    box.append(button)
  }
  choice('buyBack','Buy back · '+price+' silver','Pay '+from+' '+price+' silver for #'+itemId+
    '? You will have '+(state.silver-price)+' left.',price,()=>buyBack(state,offer,'cash'))
  choice('buyCredit','Credit · '+paid+' now, '+balance+' later','Pay '+from+' '+paid+' silver for #'+itemId+
    ' now? You will owe '+balance+' including a '+creditFee+' silver fee. Pay in Accounts. No deadline.',paid,
    ()=>buyBack(state,offer,'credit'))
  line('Credit costs '+creditFee+' extra. Repay in Accounts at any time.')
  choice('passReturn','Decline this offer','Leave #'+itemId+' with '+from+'? This closes their offer for good.',0,
    ()=>declineReturn(state,offer))
}
