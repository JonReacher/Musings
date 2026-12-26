import { bequest, storyOf, underRepair } from './echo-witness'
import type { Career, Piece } from './career'
import type { Buyer } from './customers'
import { received } from './commission-slots'
import { supplyReceipt } from './contract-board'
import { contestFor, contestReport, courses, entryFee } from './contests'
import { goodScore } from './referrals'
import { detailName, requestFor } from './customer-trade'
import { arrangeResale, currentOwner, resaleBids, resaleFor, trackable } from './ownership'
import { confirmAction } from './pad-dialog'
import { returnPanel } from './return-ui'
import { buybackFor } from './sword-history'
import { dated } from './patrol'

// Keep the original inspection and render in place when a bid is confirmed.
export function ownershipPanel(panel:HTMLElement, state:Career, piece:Piece, changed:()=>boolean) {
  const invoice=supplyReceipt(state,piece)
  if (invoice) {
    const note=document.createElement('p')
    note.className='by supplyInvoice'
    note.textContent=invoice
    panel.querySelector('.originalClient')!.after(note)
  }
  const sword = trackable(state,piece)
  if (!sword && !storyOf(state,piece).length && !(state.customers && piece.dealId && state.setSales?.some(s=>s.dealId===piece.dealId))) return
  const home = document.createElement('section')
  home.className = 'returnOffer'
  home.setAttribute('aria-live','polite')
  const box = document.createElement('div')
  box.className = 'ownership'
  box.setAttribute('aria-live','polite')
  panel.querySelector('.originalClient')!.replaceWith(box,home)
  function line(text:string, tag = 'div') {
    const el = document.createElement(tag)
    el.textContent = text
    box.append(el)
  }
  function show(message = '', focus = '') {
    box.replaceChildren()
    const returned = buybackFor(state,piece)
    line(returned ? 'Your heirloom · #'+piece.id : 'Carried by '+currentOwner(state,piece),'strong')
    const heir=bequest(state,piece)
    if (heir) line('Day '+heir.day+' · Passed to '+heir.heir+' in '+heir.town+'.')
    if (underRepair(state,piece)) line('A letter awaits your reply in Echoes of the Forge.')
    if (sword && !invoice) line('Day '+piece.day+' · '+piece.client+' paid you '+piece.paid+' silver at handover.')
    const sale = resaleFor(state,piece)
    const c = contestFor(state,piece)
    const news = c && contestReport(c)
    if (c && !c.result) {
      line(courses[c.course].name+' · '+dated(c.due),'small')
      line(c.owner+' plans to compete in '+c.town+'. Entry costs '+entryFee+' silver.')
      if (!sale) line('A resale before the contest changes who can enter.')
    }
    if (sale) {
      line(dated(sale.minute)+' · '+sale.dealId,'small')
      line(sale.to+' paid '+sale.from+' '+sale.price+' silver for #'+sale.itemId+'.')
      const buyer = state.customers!.buyers.find(b => b.id === sale.toId)!
      const copy = [buyer.sale,...(buyer.repeats ?? [])].find(p =>
        p?.agreement?.terms.copy && p.agreement.terms.evidence?.dealId === sale.dealId)
      if (copy) line('Matching sword · #'+copy.id+' · '+copy.dealId)
      else if (buyer.copyOffer?.evidence?.dealId === sale.dealId) {
        line('Matching sword requested · Visit Trade → Commissions.')
      }
    } else if (sword && !returned && piece.day === state.shop!.day) {
      line('Check for resale bids here tomorrow.')
    } else if (sword && !returned && !heir && !underRepair(state,piece)) {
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
    if (c && news) {
      const course = courses[c.course]
      const {witness} = news
      const won = news.outcome === 'win'
      const measure = c.course === 'double' ? news.recovery+' ms recovery' : news.length+' cm blade'
      line(course.name+' · '+dated(c.due),'small')
      line(witness.name+' saw '+c.owner+(won ? ' win' : ' lose')+' in '+c.town+' with #'+c.itemId+'.')
      line(measure+' · '+c.stage+' '+news.score+' · '+news.spent+' silver entry paid by '+c.owner+'.')
      if (!won) line('Needed '+course.target+' and '+c.stage+' ≥ '+goodScore+'.')
      else {
        line(witness.name+' judged the '+witness.stage+' at '+witness.score+'.')
        const buyer = state.customers!.buyers.find(b => b.id === witness.id)
        const evidence = buyer?.sale ? buyer.sale.agreement?.terms.evidence : buyer && requestFor(state,buyer)?.evidence
        if (buyer && evidence?.contest && evidence.dealId === c.dealId) {
          if (buyer.sale) line(witness.name+' ordered #'+buyer.sale.id+' · '+buyer.sale.dealId)
          else if (received(buyer)) line(witness.name+' sent a request · Visit Trade → Commissions.')
          else line(witness.name+' noticed your mark. A request may follow.')
        }
      }
    }
    returnPanel(home,state,piece,success=>{
      show(!success ? 'The offer changed. Check the terms again.' : changed() ? '' : 'Session only · Storage unavailable.')
      panel.scrollTop = 0
    })
    if (message) line(message)
    if (document.body.matches('.usingPad,.usingKeys')) {
      const prior = focus && box.querySelector<HTMLButtonElement>('#'+focus)
      if (prior) prior.focus()
      else {
        const first = box.querySelector('button') ?? home.querySelector<HTMLButtonElement>('button:enabled')
        const target = first ?? panel.querySelector<HTMLButtonElement>('#back')
        target?.focus({preventScroll:true})
        panel.scrollTop = 0
      }
    }
  }
  show()
}
