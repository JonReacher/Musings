import type { Career } from './career'
import { districts, type Buyer } from './customers'
import { access, acquaintance, customerQuotes, goodScore, partBonus, sellToCustomer, stageBonus, tasteSource } from './customer-trade'
import { need as skill } from './craft'
import { emblem } from './journal'
import { confirmAction } from './pad-dialog'
import { partName } from './partNames'
import { slots, types } from './smithy'
import './customer-book.css'

const portraits = new Set(['mara','iven','wren','nell','wulfric'])
const escape = (s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')

export function customerBook(state:Career, changed:()=>boolean) {
  const buyers = state.customers!.buyers
  const book = document.createElement('dialog')
  book.id = 'customerBook'
  book.setAttribute('aria-labelledby','customerTitle')
  document.body.append(book)
  book.onclose = () => {
    book.remove()
    document.getElementById('openCustomers')?.focus({preventScroll:true})
  }

  function show(b:Buyer, message = '') {
    const {stage, need, sale} = b
    const {type,slot,part} = need
    const area = districts.find(d => d.regionId === b.regionId)!
    const local = buyers.filter(p => p.regionId === b.regionId)
    const reason = access(state,b)
    const quotes = customerQuotes(state,b)
    const known = acquaintance(state,b)
    const source = reason && tasteSource(state,b)
    const name = escape(b.name)
    const family = types[type]
    const style = partName(type,slot,part)+' '+slots[type][slot].toLowerCase()
    const title = sale ? 'Sold · '+family : reason ? 'How to meet' : 'Buying · '+family
    const likeness = portraits.has(b.id) ? '<img alt="" src="textures/portraits/'+b.id+'.webp">' : ''
    const ties = known ? '<div class="ties">'+b.contacts.map((id,i) => {
      const other = buyers.find(p => p.id === id)!
      return '<button data-person="'+escape(id)+'"><span>'+['Local','Local','Trade','Further afield'][i]+
        '</span>'+escape(other.name)+'</button>'
    }).join('')+'</div>' : '<p>Deal with '+name+' to learn who they know.</p>'
    const stock = quotes.map((q,i) => {
      const details = [q.value+' silver', q.style+' '+slots[type][slot].toLowerCase()+(q.fitting ? ' (+'+partBonus+')' : ''),
        stage+' '+(q.score ?? '—')+(q.score >= goodScore ? ' (+'+stageBonus+')' : ''),
        q.bid > q.paid ? 'Budget limit' : ''].filter(Boolean)
      return '<div class="customerQuote"><span><b>#'+q.id+' · '+family+'</b><br>'+details.join(' · ')+'</span>'+
        (q.value > q.paid ? '<b>Over budget</b>' :
          '<button class="orderPrimary" data-quote="'+i+'">Sell · '+q.paid+' silver</button>')+'</div>'
    }).join('')
    const terms = sale ? '<p class="buyerNote">Day '+sale.day+' · Bought #'+sale.id+' for '+sale.paid+' silver. See Collection.</p>' :
      reason ? '<p class="buyerNote">'+reason+'</p>' +
        (source ? '<p class="taste"><b>From '+escape(source.name)+' · Day '+source.sale!.day+'</b><br>'+
          family+' · '+style+' · '+({hammer:'Even shaping',quench:'Sound quench',grind:'Clean finish'})[stage]+'</p>' : '') :
      '<div class="orderTerms"><b>Stock value plus bonuses · Up to '+b.budget+' silver total</b><br>'+
      '+'+partBonus+' for '+style.toLowerCase()+' · +'+stageBonus+' for '+stage+' ≥ '+goodScore+'</div>'+
      (stock || '<p>Forge '+(type === 1 ? 'an axe' : 'a '+family.toLowerCase())+' for stock at Smithing '+skill(type,1)+'. Bring a signed, unequipped piece of Common quality or better, free of orders and sets.</p>')

    book.innerHTML = `<div class="boardHead"><h2 id="customerTitle">Customers</h2>
      <span>Day ${state.shop!.day} · ${state.silver} silver</span>
      <button id="closeCustomers" aria-label="Back to commissions">×</button></div>
      <div class="districts" role="group" aria-label="Regions">${districts.map((d,i) =>
        '<button data-district="'+i+'" aria-pressed="'+(area === d)+'">'+d.name+' <span>· '+d.town+'</span></button>'
      ).join('')}</div>
      <div class="boardBody"><div class="orderList">${local.map(p => {
        const label = p.sale ? 'Sold' : !access(state,p) ? types[p.need.type] :
          tasteSource(state,p) ? 'Hint' : 'Find'
        return '<button data-buyer="'+escape(p.id)+'" aria-pressed="'+(p === b)+'"><b>'+escape(p.name)+'</b><em>'+label+'</em></button>'
      }).join('')}</div>
      <div class="orderDetail" aria-live="polite">
        <div class="buyerHeading"><div class="cameo">${emblem('market')}${likeness}</div>
          <div><small>${title}</small><h2>${name}</h2>${escape(b.role)} · ${escape(b.faction)}</div></div>
        ${reason || sale ? '' : '<p class="wish">“'+escape(need.line)+'”</p>'}
        ${message ? '<div role="status">'+message+'</div>' : ''}${terms}
        <div class="acquaintances"><small>Personal contacts</small>${ties}</div>
      </div></div>`
    const img = book.querySelector('img')
    if (img) img.onerror = () => img.remove()
    book.querySelector<HTMLButtonElement>('#closeCustomers')!.onclick = () => book.close()
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-buyer],[data-person]'))
      el.onclick = () => show(buyers.find(p => p.id === (el.dataset.buyer ?? el.dataset.person))!)
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-district]')) el.onclick = () => {
      const next = buyers.filter(p => p.regionId === districts[Number(el.dataset.district)].regionId)
      show(next.find(p => !p.sale && !access(state,p)) ?? next[0])
    }
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-quote]')) el.onclick = () => {
      const q = quotes[Number(el.dataset.quote)]
      const saleType = b.id === 'wren' ? 'Private sale.' : 'Public sale.'
      confirmAction('Sell #'+q.id+' to '+b.name+' for '+q.paid+' silver? '+saleType+' This fills one need and leaves commissions unchanged.', () => {
        const rep = state.shop!.shift.rep
        if (!sellToCustomer(state,q)) return show(b,'This offer changed. Review your stock.')
        const stored = changed()
        const news = state.shop!.shift.rep > rep ? '+1 River Gate renown for your first public dagger.' : ''
        show(b,stored ? news : 'Session only · Storage unavailable. '+news)
      })
    }
    if (!book.open) book.showModal()
    book.querySelector<HTMLButtonElement>('[data-buyer][aria-pressed=true]')!.focus({preventScroll:true})
    book.scrollTop = 0
  }
  show(buyers.find(p => !p.sale && !access(state,p)) ?? buyers[0])
}
