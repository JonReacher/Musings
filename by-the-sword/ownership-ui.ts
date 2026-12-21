import type { Career, Piece } from './career'
import { customerBook } from './customer-book'
import { detailName } from './customer-trade'
import { arrangeResale, currentOwner, resaleBids, resaleFor, trackable } from './ownership'
import { confirmAction } from './pad-dialog'
import { dated } from './patrol'

// Keep the original inspection and render in place when a bid is confirmed.
export function ownershipPanel(panel:HTMLElement, state:Career, piece:Piece, changed:()=>boolean) {
  if (!trackable(state,piece)) return
  const box = document.createElement('div')
  box.className = 'ownership'
  box.setAttribute('aria-live','polite')
  panel.querySelector('.originalClient')!.replaceWith(box)
  function line(text:string, tag = 'div') {
    const el = document.createElement(tag)
    el.textContent = text
    box.append(el)
  }
  function show(message = '') {
    box.replaceChildren()
    line('Carried by '+currentOwner(state,piece),'strong')
    line('Day '+piece.day+' · '+piece.client+' paid you '+piece.paid+' silver at handover.')
    const sale = resaleFor(state,piece)
    if (sale) {
      line(dated(sale.minute)+' · '+sale.dealId,'small')
      line(sale.to+' paid '+sale.from+' '+sale.price+' silver for #'+sale.itemId+'.')
      const buyer = state.customers!.buyers.find(b => b.id === sale.toId)!
      const copy = [buyer.sale,...(buyer.repeats ?? [])].find(p =>
        p?.agreement?.terms.copy && p.agreement.terms.evidence?.dealId === sale.dealId)
      if (copy) line('Matching sword · #'+copy.id+' · '+copy.dealId)
      else if (buyer.copyOffer?.evidence?.dealId === sale.dealId) {
        const button = document.createElement('button')
        button.id = 'matchingRequest'
        button.textContent = 'View matching sword request'
        button.onclick = () => {
          const book = customerBook(state,changed,buyer)
          book.addEventListener('close',() => show(),{once:true})
        }
        box.append(button)
      }
    } else if (piece.day === state.shop!.day) {
      line('Check for resale bids here tomorrow.')
    } else {
      const bids = resaleBids(state,piece)
      if (bids.length) line('Resale bids','small')
      else line('No bids today.')
      for (const bid of bids) {
        const job = bid.request
        line(bid.to+' wants the '+detailName(0,job.need).toLowerCase()+' and will offer you '+job.price+' silver for a matching sword.')
        const button = document.createElement('button')
        button.textContent = 'Arrange sale · '+bid.price+' silver'
        button.setAttribute('aria-label','Arrange sale to '+bid.to+' for '+bid.price+' silver')
        button.onclick = () => confirmAction(bid.to+' will pay '+bid.from+' '+bid.price+
          ' silver for #'+bid.itemId+'. You earn nothing on this sale. '+bid.to+
          ' will offer you '+job.price+' silver for a matching sword. Arrange the sale?',() => {
          if (!arrangeResale(state,bid)) return show('The bid changed. Check the offers again.')
          show(changed() ? '' : 'Session only · Storage unavailable.')
        })
        box.append(button)
      }
      if (bids.length) line(piece.firstOwner+' keeps the resale payment.')
    }
    if (message) line(message)
    if (document.body.matches('.usingPad,.usingKeys')) {
      box.querySelector('button')?.focus({preventScroll:true})
      panel.scrollTop = 0
    }
  }
  show()
}
