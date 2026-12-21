import { served, type Career } from './career'
import { districts, type Buyer } from './customers'
import { access, acquaintance, customerQuotes, partBonus, sellToCustomer, stageBonus, tasteSource } from './customer-trade'
import { declineInvitation, distantScore, goodScore, introduce, invitation, invited, propose, spokenToday } from './referrals'
import { need as skill } from './craft'
import { emblem } from './journal'
import { confirmAction } from './pad-dialog'
import { partName } from './partNames'
import { dated } from './patrol'
import { slots, types } from './smithy'
import './customer-book.css'

const portraits = new Set(['mara','iven','wren','nell','wulfric'])
const escape = (s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')

// The journal and the book open on the same outstanding invitation.
function pending(state:Career) {
  return state.customers?.invitations?.filter(i => invited(state,i.target)) ?? []
}

export function invitationNote(state:Career) {
  const letters = pending(state)
  const latest = letters.at(-1)
  if (!latest) return ''
  const name = (id:string) => escape(state.customers!.buyers.find(b => b.id === id)!.name)
  const word = latest.voices[0]
  return '<div class="by">Customers · '+name(word.source)+' recommended you to '+name(latest.target)+
    ' for your '+word.stage+' on #'+word.itemId+'.'+(letters.length>1?' '+letters.length+' invitations open.':'')+'</div>'
}

const thresholds = 'Score '+goodScore+' in both buyers’ chosen stages. A distant contact needs '+distantScore+' in theirs.'

export function customerBook(state:Career, changed:()=>boolean) {
  const buyers = state.customers!.buyers
  const person = (id:string) => buyers.find(p => p.id === id)!
  const openLetter = (p:Buyer) => invited(state,p.id)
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
    const letter = invitation(state,b.id)
    const open = openLetter(b)
    const asks = buyers.flatMap(p => {
      const word = propose(state,p.id,b.id)
      return word ? [word] : []
    })
    const name = escape(b.name)
    const family = types[type]
    const style = partName(type,slot,part)+' '+slots[type][slot].toLowerCase()
    const title = sale ? 'Sold · '+family : reason ? 'How to meet' : 'Buying · '+family
    const likeness = portraits.has(b.id) ? '<img alt="" src="textures/portraits/'+b.id+'.webp">' : ''
    const willing = known ? b.contacts.filter(id => propose(state,b.id,id)) : []
    const advice = b.id === 'wren' ? 'Wren keeps your dealings private.' :
      spokenToday(state,b.id) ? name+' spoke for you today. Ask again tomorrow.' :
      willing.length ? 'Choose a contact to ask for one introduction today.' :
      'No introduction available. Try a previous customer or visit a market.'
    const ties = known ? '<div class="acquaintances"><small>Personal contacts</small><div class="ties">'+b.contacts.map((id,i) => {
      const other = person(id)
      const cue = openLetter(other) ? 'Invited' : willing.includes(id) ? 'Ask' : ''
      return '<button data-person="'+escape(id)+'"><span>'+['Local','Local','Trade','Further afield'][i]+
        (cue ? ' · <b>'+cue+'</b>' : '')+'</span>'+escape(other.name)+'</button>'
    }).join('')+'</div><div class="tieNote">'+advice+'</div></div>' :
      letter || asks.length ? '' : '<div class="acquaintances"><small>Personal contacts</small>'+
      '<div class="tieNote">Deal with '+name+' to learn who they know.'+
      (!reason ? ' '+thresholds : '')+'</div></div>'
    const history = letter ? '<div class="invitation"><div class="wordHead"><small>'+
      (open ? 'Recommended by' : letter.declinedAt != null ? 'Declined · '+dated(letter.declinedAt) :
        served(state,b.id) ? 'Introduced · Served' : 'Introduction on hold')+'</small>'+
      (open ? '<button id="passInvitation">Decline invitation</button>' : '')+'</div>'+
      letter.voices.map(v => '<div class="wordLine"><span><b>'+escape(person(v.source).name)+'</b> · '+v.stage+
        ' '+v.score+' on #'+v.itemId+' · '+escape(v.dealId)+'</span><time>'+dated(v.minute)+'</time></div>').join('')+'</div>' : ''
    const requests = asks.length ? '<div class="askAround"><small>'+(open ? 'Another word of support' : 'Ask for an introduction')+'</small>'+
      asks.map((v,i) => '<div class="askRow"><button class="orderPrimary" data-ask="'+i+'">Ask '+escape(person(v.source).name)+
        '</button><span>#'+v.itemId+' · '+v.stage+' '+v.score+' · '+escape(v.dealId)+'</span></div>').join('')+'</div>' : ''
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
        return '<button data-buyer="'+escape(p.id)+'" aria-pressed="'+(p === b)+'"><b>'+escape(p.name)+'</b><em>'+(openLetter(p) ? 'Invited' : label)+'</em></button>'
      }).join('')}</div>
      <div class="orderDetail" aria-live="polite">
        <div class="buyerHeading"><div class="cameo">${emblem('market')}${likeness}</div>
          <div><small>${title}</small><h2>${name}</h2>${escape(b.role)} · ${escape(b.faction)}</div></div>
        ${reason || sale ? '' : '<p class="wish">“'+escape(need.line)+'”</p>'}
        ${message ? '<div role="status">'+message+'</div>' : ''}${history}${terms}${requests}
        ${ties}
      </div></div>`
    const img = book.querySelector('img')
    if (img) img.onerror = () => img.remove()
    book.querySelector<HTMLButtonElement>('#closeCustomers')!.onclick = () => book.close()
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-buyer],[data-person]'))
      el.onclick = () => show(person((el.dataset.buyer ?? el.dataset.person)!))
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-district]')) el.onclick = () => {
      const next = buyers.filter(p => p.regionId === districts[Number(el.dataset.district)].regionId)
      show(next.find(openLetter) ?? next.find(p => !p.sale && !access(state,p)) ?? next[0])
    }
    function update(result:boolean) {
      if (!result) return show(b,'This introduction has changed. Check the book again.')
      show(b,changed() ? '' : 'Session only · Storage unavailable.')
    }
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-ask]')) el.onclick = () => {
      const word = asks[Number(el.dataset.ask)]
      const speaker = person(word.source)
      const effect = open ? 'This adds support to the same invitation. The price stays the same.' :
        !reason ? 'You can already trade here. The price stays the same.' :
        'You can offer loose stock now, with no deadline or deposit.'
      confirmAction('Ask '+speaker.name+' to recommend you to '+b.name+'? '+effect+
        ' Each customer can speak once a day.',() => update(introduce(state,word)))
    }
    const pass = book.querySelector<HTMLButtonElement>('#passInvitation')
    if (pass && letter) pass.onclick = () => confirmAction('Decline this introduction to '+b.name+
      '? You can still trade through the usual routes. Nobody else will send this invitation.',
      () => update(declineInvitation(state,letter)))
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
  const latest = pending(state).at(-1)
  show(latest ? person(latest.target) : buyers.find(p => !p.sale && !access(state,p)) ?? buyers[0])
}
