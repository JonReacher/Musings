import { fenRoute } from './season-news'
import { refusalDays, served, type Career } from './career'
import { contestFor, contestReport, courseFor, courses, entryFee } from './contests'
import { customerLine } from './customer-dialogue'
import { earnedThisWeek, reputation, river } from './transactions'
import { standingLimit, weeklyLimit } from './progression'
import { districts } from './roster'
import { buyerPortrait, loadBuyerPortraits } from './buyer-portraits'
import { contrastPurchase, latestPurchase, type Buyer, type CustomerRequest } from './customers'
import { access, acquaintance, acceptRequest, customerQuotes, declineRequest, deliverRequest, detailName,
  fenOffer, masterworkOffer, partBonus, requestFits, requestFor, requestTier, requirements, returnDay, sellToCustomer, stageBonus, styleName, tasteSource, tierOptions } from './customer-trade'
import { declineInvitation, distantScore, goodScore, introduce, invitation, invited, propose, spokenToday } from './referrals'
import { need as skill } from './craft'
import { approach, audiences, grievance, serviceTerms } from './influence'
import { previewAudience, promiseText, servicePanel, showingNote, witnessPicker } from './influence-ui'
import { emblem } from './journal'
import { confirmAction } from './pad-dialog'
import { dated } from './patrol'
import { forgeLevel, tiers, types } from './smithy'
import { resaleBids, resaleFor } from './ownership'
import './customer-book.css'

const escape = (s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')

// The journal and the book point to the same work.
function returning(state:Career) {
  return state.customers?.buyers.find(b => b.sale && requestFor(state,b))
}

function pending(state:Career) {
  return state.customers?.invitations?.filter(i => invited(state,i.target)) ?? []
}

export function customerNote(state:Career) {
  const match = state.customers?.buyers.find(b => b.copyOffer)
  const sale = state.customers?.resales?.find(r => r.dealId === match?.copyOffer?.evidence?.dealId)
  const news = match && sale ? '<div class="by">'+escape(sale.to)+' bought #'+sale.itemId+' from '+
    escape(sale.from)+' and wants a matching sword. See Customers.</div>' : ''
  const c = state.customers?.contests?.findLast(c => contestReport(c))
  const result = c && contestReport(c)
  const contest = c && result ? '<div class="by contestNews">'+dated(c.due)+' · '+escape(result.witness.name)+
    ' saw '+escape(c.owner)+(result.outcome === 'win' ? ' win' : ' lose')+' the '+courses[c.course].name+
    ' with sword #'+c.itemId+'. See Collection.</div>' : ''
  return showingNote(state)+news+contest+workNote(state)
}

function workNote(state:Career) {
  const jobs = state.customers?.buyers.filter(b => b.accepted) ?? []
  if (jobs.length) {
    const b = jobs[0], terms = b.accepted!.terms
    return '<div class="by">Customers · '+jobs.length+' accepted<br>'+escape(b.name)+' · '+
      requestItem(terms)+' · '+requirements(terms)+'<br>Deliver in Commissions → Customers for '+terms.price+' silver. No deadline.</div>'
  }
  const letters = pending(state)
  const latest = letters.at(-1)
  if (!latest) {
    const next = returning(state)
    return next ? '<div class="by">Customers · '+escape(next.name)+' has more work for you.</div>' : ''
  }
  const name = (id:string) => escape(state.customers!.buyers.find(b => b.id === id)!.name)
  const word = latest.voices[0]
  return '<div class="by">Customers · '+name(word.source)+' recommended you to '+name(latest.target)+
    ' for your '+word.stage+' on #'+word.itemId+'.'+(letters.length>1?' '+letters.length+' invitations open.':'')+'</div>'
}

function requestItem(terms:CustomerRequest) {
  return 'One signed '+types[terms.need.type].toLowerCase()+(terms.masterwork ? '' : ' · Common or better')
}

function requestPanel(state:Career, b:Buyer, terms:CustomerRequest, fits:ReturnType<typeof requestFits>, picker:string) {
  const {evidence,contrast,price,minimum,stage} = terms
  const sale = terms.copy && state.customers?.resales?.find(r => r.dealId === evidence?.dealId)
  const cause = sale ? dated(sale.minute)+' · '+escape(sale.dealId)+'<br>'+escape(sale.to)+' bought '+
    escape(terms.copy!.name ?? 'sword')+' #'+sale.itemId+' from '+escape(sale.from)+' for '+sale.price+' silver.' : ''
  const contest = evidence?.contest && state.customers?.contests?.find(c => c.dealId === evidence.dealId)
  const sighting = contest ? 'I saw '+escape(contest.owner)+' win the '+courses[contest.course].name+
    ' with #'+contest.itemId+' in '+escape(contest.town)+'.<br>'+dated(contest.due)+' · '+escape(contest.dealId) : ''
  const last = latestPurchase(b)
  const why = evidence && !terms.service && minimum === distantScore ?
    (evidence.itemId === last?.id ? 'Its '+stage+' score set the minimum at '+minimum+'.' : 'The '+stage+' on #'+evidence.itemId+' set the standard for this job.') : ''
  const previous = last ? 'Last purchase · #'+last.id+' · '+escape(last.dealId ?? '')+' · Day '+last.day : ''
  const prior = contrast && contrastPurchase(b,contrast)
  const change = contrast && prior?.parts && prior.type === terms.need.type ?
    'From #'+prior.id+' · '+detailName(prior.type,{slot:contrast.slot,part:prior.parts[contrast.slot]})+
    ' → '+detailName(prior.type,contrast) : ''
  const history = [cause || sighting || previous,change,why].filter(Boolean).join('<br>')
  const heading = b.accepted ? 'Accepted · Day '+b.accepted.day : terms.masterwork ? 'Masterwork request' :
    terms.copy ? 'Matching sword' : last ? 'Repeat request' : 'Personal request'
  const tier = requestTier(terms)
  const next = !b.accepted && !terms.copy && !terms.masterwork &&
    tierOptions(state,b,terms).find(option => option.tier > tier)
  const prospect = next ? '<div class="requestWhy">Next price · '+next.price+' silver for Tier '+tiers[next.tier-1]+
    ' at Smithing '+next.smithing+' and '+next.standing+' standing here or at River Gate.'+
    (next.learned ? '' : ' Learn a Tier '+tiers[next.tier-1]+' part for a free slot at Smelt.')+'</div>' : ''
  const inspection = fits.map((f,i) => {
    const verdict = f.reason || stage+' '+f.score+' · Meets the request'
    return '<div class="customerQuote">'+
      (b.accepted && !f.reason ? '<button class="orderPrimary" data-deliver="'+i+'">Deliver #'+f.id+'</button>' : '')+
      '<span><b>#'+f.id+(tier > 1 ? ' · Tier '+tiers[f.tier-1] : '')+' · '+f.value+' silver</b> · '+
        (f.measurement ? f.measurement+' · ' : '')+verdict+'</span></div>'
  }).join('')
  return '<section class="customerRequest"><div class="wordHead"><small>'+heading+'</small>'+
    '<b>'+price+' silver on delivery</b></div>'+
    '<strong>'+requestItem(terms)+'<br>'+requirements(terms)+'</strong>'+
    '<div>Forge → Make for stock (Smithing '+forgeLevel(state.shop!,terms.need.type,tier)+'). Deliver here in Customers. No deadline.</div>'+
    '<div class="requestWhy">Unequipped, outside sets and orders · '+price+' silver or less.</div>'+
    (history ? '<div class="requestWhy">'+history+'</div>' : '')+
    (terms.source ? '<div class="requestWhy">'+fenRoute(state.shop!)+' At the Forge choose the Blackfen billet and two wrought iron bars.</div>' : '')+
    (terms.masterwork && !inspection ? '<div class="requestWhy">Forge a signed sword for stock. Aim for 90 or more at all three stations.</div>' : '')+
    (b.accepted ? picker : '')+inspection+
    '<div class="orderActions">'+(b.accepted ? '' : '<button id="acceptRequest" class="orderPrimary">Accept request</button>')+
    '<button id="declineRequest">'+(b.accepted ? 'Release request' : 'Decline request')+'</button></div>'+prospect+'</section>'
}

const thresholds = 'Score '+goodScore+' in both buyers’ chosen stages. A distant contact needs '+distantScore+' in theirs.'

export function customerBook(state:Career, changed:()=>boolean, start?:Buyer, preferredItem?:number) {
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

  function show(b:Buyer, message = '', premium = false, fen = false, sourceDeal?:string) {
    const ordinary = requestFor(state,b)
    const service = serviceTerms(state,b,ordinary)
    const masterwork = masterworkOffer(state,b,ordinary)
    const special = fenOffer(state,masterwork)
    const request = fen && special ? special : premium && masterwork ? masterwork : ordinary
    const alternative = premium ? ordinary : masterwork
    const fits = request ? requestFits(state,request) : []
    const {stage,need} = request ?? b
    const sale = latestPurchase(b)
    const resale = sale && resaleFor(state,sale)
    const bid = sale && !resale && resaleBids(state,sale)[0]
    const plan = sale && contestFor(state,sale)
    const upcoming = plan && !plan.result ? escape(plan.owner)+' plans to enter the '+courses[plan.course].name+
      ' with #'+plan.itemId+' · '+dated(plan.due)+'. See Collection.' : ''
    const trail = resale ? 'Sold #'+resale.itemId+' to '+escape(resale.to)+' for '+resale.price+' silver. See Collection.' :
      bid ? escape(bid.to)+' is bidding for #'+bid.itemId+'. Review the sale in Collection.' : ''
    const {type,slot} = need
    const s = state.shop!
    const area = districts.find(d => d.regionId === b.regionId)!
    const local = buyers.filter(p => p.regionId === b.regionId)
    const reason = access(state,b)
    const wish = reason || (sale && !request) ? '' : request?.need.line ?? customerLine(state.customers!.seed,b,need)
    const quotes = customerQuotes(state,b)
    if (preferredItem) quotes.sort((a,b)=>Number(b.id===preferredItem)-Number(a.id===preferredItem))
    const handover = quotes.some(q=>q.paid>=q.value) || (b.accepted && fits.some(f=>!f.reason))
    const choices = handover ? audiences(state,b) : []
    const witness = handover ? witnessPicker(state,b,choices) : ''
    const known = acquaintance(state,b)
    const source = reason && tasteSource(state,b)
    const letter = invitation(state,b.id)
    const open = openLetter(b)
    const asks = served(state,b.id) ? [] : buyers.flatMap(p => {
      if (!p.contacts.includes(b.id)) return []
      const word = propose(state,p.id,b.id)
      return word ? [word] : []
    })
    const name = escape(b.name)
    const family = types[type]
    const style = detailName(type,need)
    const title = reason ? (sale ? 'Next request' : 'How to meet') : sale && !request ? 'Sold · '+types[sale.type!] :
      (b.accepted ? 'Requested · ' : 'Buying · ')+family
    const willing = known ? b.contacts.filter(id => propose(state,b.id,id)) : []
    const advice = b.id === 'wren' ? 'Wren keeps silent. A guest you invite can still talk.' :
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
      '<div class="tieNote">Deal with '+name+' to see their personal ties.'+
      (!reason ? ' '+thresholds : '')+'</div></div>'
    const history = letter ? '<div class="invitation"><div class="wordHead"><small>'+
      (open ? 'Recommended by' : letter.declinedAt != null ? 'Declined · '+dated(letter.declinedAt) :
        served(state,b.id) ? 'Introduced · Served' : b.accepted ? 'Introduced' : 'Introduction on hold')+'</small>'+
      (open ? '<button id="passInvitation">Decline invitation</button>' : '')+'</div>'+
      letter.voices.map(v => '<div class="wordLine"><span><b>'+escape(person(v.source).name)+'</b> · '+v.stage+
        ' '+v.score+' on #'+v.itemId+' · '+escape(v.dealId)+'</span><time>'+dated(v.minute)+'</time></div>').join('')+'</div>' : ''
    const requests = asks.length ? '<div class="askAround"><small>'+(open ? 'Another word of support' : 'Ask for an introduction')+'</small>'+
      asks.map((v,i) => '<div class="askRow"><button class="orderPrimary" data-ask="'+i+'">Ask '+escape(person(v.source).name)+
        '</button><span>#'+v.itemId+' · '+v.stage+' '+v.score+' · '+escape(v.dealId)+'</span></div>').join('')+'</div>' : ''
    const course = courses[courseFor(need)]
    const preview = type === 0 && !reason && (request || !sale) ?
      '<div class="contestPreview"><b>'+course.name+' · '+escape(b.town)+'</b> · Entry '+entryFee+' silver'+
      '<br>Try '+course.preset+' · '+course.target+' · '+stage+' ≥ '+goodScore+' to win'+
      (request && request.budget-request.price < entryFee ? '<br>The '+request.price+'-silver request leaves too little for entry.' : '')+'</div>' : ''
    const stock = quotes.map((q,i) => {
      const details = [q.value+' silver', styleName(type,slot,q.style)+(q.fitting ? ' (+'+partBonus+')' : ''),
        stage+' '+(q.score ?? '—')+(q.score >= goodScore ? ' (+'+stageBonus+')' : ''),
        q.discount ? 'Local demand −'+q.discount+' · Recovers from day '+q.recovery : '',
        q.bid > q.paid ? 'Budget limit' : '',
        type === 0 && q.paid >= q.value ? (b.budget-q.paid >= entryFee ? (b.budget-q.paid)+' silver left to enter' : 'Too little left for entry') : ''].filter(Boolean)
      return '<div class="customerQuote"><span><b>#'+q.id+' · '+family+'</b><br>'+details.join(' · ')+'</span>'+
        (q.value > q.paid ? '<b>Over budget</b>' :
          '<button class="orderPrimary" data-quote="'+i+'">Sell · '+q.paid+' silver</button>')+'</div>'
    }).join('')
    const stockOffer = b.accepted || request?.copy || (sale && request) ? '' :
      sale ? '<p class="buyerNote">Day '+sale.day+' · Bought #'+sale.id+' for '+(sale.merchant?.gross ?? sale.paid)+' silver. See Collection.'+
        (reason ? '<br>'+reason : '')+'</p>' :
      reason ? '<p class="buyerNote">'+reason+'</p>' +
        (source ? '<p class="taste"><b>From '+escape(source.name)+' · Day '+source.sale!.day+'</b><br>'+
          family+' · '+style+' · '+({hammer:'Even shaping',quench:'Sound quench',grind:'Clean finish'})[stage]+'</p>' : '') :
      '<div class="orderTerms"><b>'+(request ? 'Or sell from stock' : 'Stock sale')+' · Up to '+b.budget+' silver total</b><br>'+
      'Sell one signed '+family.toLowerCase()+' here, Common or better. Gain 1 personal trust. No deadline.<br>'+
      'Stock value · Optional +'+partBonus+' for '+style.toLowerCase()+' · +'+stageBonus+' for '+stage+' ≥ '+goodScore+
      (b.id === 'wren' ? '' : '. Local demand can reduce these bonuses.')+'</div>'+
      witness+(stock || '<p>Forge → Make for stock at Smithing '+skill(type,1)+'. Unequip the piece and keep it free of orders and sets.</p>')

    book.innerHTML = `<div class="boardHead"><h2 id="customerTitle">Customers</h2>
      <span>Day ${state.shop!.day} · ${state.silver} silver</span>
      <button id="closeCustomers" aria-label="Back to commissions">×</button></div>
      <div class="districts" role="group" aria-label="Regions">${districts.map((d,i) =>
        '<button data-district="'+i+'" aria-pressed="'+(area === d)+'">'+d.name+'</button>'
      ).join('')}</div>
      <div class="boardBody"><div class="orderList">${local.map(p => {
        const job = p === b ? ordinary : requestFor(state,p)
        const extra = p === b ? masterwork : job && masterworkOffer(state,p,job)
        const highest = fenOffer(state,extra)
        const label = grievance(state,p.id) ? 'Mend trust' : p.accepted?.terms.service ? 'Pledged' :
          p.accepted ? 'Accepted' : p.copyOffer ? 'Match' : approach(state,p.id) ? 'Service' :
          extra ? 'Masterwork' : p.sale ? job ? 'Repeat' : 'Sold' :
          job?.evidence?.contest ? 'Witness' : !access(state,p) ? types[p.need.type] : tasteSource(state,p) ? 'Hint' : 'Find'
        const tier = job ? requestTier(job) : 1
        const status = openLetter(p) ? 'Invited' : label
        const weapon = job && types[job.need.type]
        const otherPrices = highest ? ' / '+extra!.price+' / '+highest.price : extra ? ' or '+extra.price : ''
        const quote = job && (p.sale || p.accepted || tier > 1) ?
          (status === weapon ? '' : weapon+' · ')+(tier > 1 ? 'Tier '+tiers[tier-1]+' · '+job.price : job.price+otherPrices)+' silver' : ''
        return '<button data-buyer="'+escape(p.id)+'" aria-pressed="'+(p === b)+'"><span><b>'+escape(p.name)+'</b>'+
          quote+'</span><em>'+status+'</em></button>'
      }).join('')}</div>
      <div class="orderDetail" aria-live="polite">
        <div class="buyerHeading"><div class="cameo">${emblem('market')}${buyerPortrait(b.id)}</div>
          <div><small>${title}</small><h2>${name}</h2>${escape(b.role)} · ${escape(b.faction)} · ${escape(b.town)}
          <br>${area.name} ${b.regionId===river?'renown':'standing'} ${reputation(state,b.regionId)}/${standingLimit(s.handForged,s.priorStanding)} · +${earnedThisWeek(s,b.regionId)}/${weeklyLimit} this week</div></div>
        ${servicePanel(state,b,service,sourceDeal)}
        ${wish ? '<p class="wish">“'+escape(wish)+'”</p>' : ''}
        ${request ? requestPanel(state,b,request,fits,witness) : stockOffer}
        ${message ? '<div role="status">'+message+'</div>' : ''}
        ${masterwork && alternative ? '<button id="compareRequest">'+
          (premium ? 'View regular request' : 'Compare Masterwork')+' · Tier '+tiers[requestTier(alternative)-1]+
          ' · '+alternative.price+' silver</button>' : ''}
        ${special && masterwork ? '<button id="compareIron">'+
          (fen ? 'Masterwork · '+masterwork.price : 'Blackfen Masterwork · '+special.price)+' silver</button>' : ''}
        ${request ? stockOffer : ''}
        ${preview}
        ${upcoming ? '<div class="requestWhy">'+upcoming+'</div>' : ''}
        ${trail ? '<div class="requestWhy">'+trail+'</div>' : ''}
        ${!request && !reason && returnDay(b) > state.shop!.day ?
          '<p class="requestWhy">Next request on day '+returnDay(b)+'.</p>' : ''}
        ${history}${requests}
        ${ties}
      </div></div>`
    loadBuyerPortraits(book)
    book.querySelector<HTMLButtonElement>('#closeCustomers')!.onclick = () => book.close()
    const iron = book.querySelector<HTMLButtonElement>('#compareIron')
    if (iron) iron.onclick = () => {
      show(b,'',true,!fen)
      book.querySelector<HTMLButtonElement>('#compareIron')?.focus()
    }
    const compare = book.querySelector<HTMLButtonElement>('#compareRequest')
    if (compare) compare.onclick = () => {
      show(b,'',!premium)
      book.querySelector<HTMLButtonElement>('#compareRequest')?.focus()
    }
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-buyer],[data-person]'))
      el.onclick = () => show(person((el.dataset.buyer ?? el.dataset.person)!),'',false,false,el.dataset.showing)
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-district]')) el.onclick = () => {
      const next = buyers.filter(p => p.regionId === districts[Number(el.dataset.district)].regionId)
      show(next.find(p => p.accepted) ?? next.find(p => p.copyOffer) ?? next.find(openLetter) ?? next.find(p => !p.sale && !access(state,p)) ??
        next.find(p => requestFor(state,p)) ?? next[0])
    }
    function update(result:boolean) {
      if (!result) return show(b,'The offer changed. Check the book again.')
      show(b,changed() ? '' : 'Session only · Storage unavailable.')
    }
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-ask]')) el.onclick = () => {
      const word = asks[Number(el.dataset.ask)]
      const speaker = person(word.source)
      const effect = open ? 'This adds support to the same invitation. Stock prices stay the same.' :
        !reason ? 'You can already trade here. Stock prices stay the same.' :
        'You can offer loose stock now, with no deadline or deposit.'
      confirmAction('Ask '+speaker.name+' to recommend you to '+b.name+'? '+effect+
        ' Each customer can speak once a day.',() => update(introduce(state,word)))
    }
    const pass = book.querySelector<HTMLButtonElement>('#passInvitation')
    if (pass && letter) pass.onclick = () => confirmAction('Decline this introduction to '+b.name+
      '? You can still trade through the usual routes. Nobody else will send this invitation.',
      () => update(declineInvitation(state,letter)))
    if (service) {
      book.querySelector<HTMLButtonElement>('#takeService')!.onclick = () => confirmAction(
        'Pledge one '+family.toLowerCase()+' to '+b.name+' for '+service.price+' silver? '+requirements(service)+
        '. '+promiseText(state,b)+' Payment on delivery, no deadline.',()=>update(acceptRequest(state,service)))
      book.querySelector<HTMLButtonElement>('#passService')!.onclick = () => confirmAction(
        'Decline service with '+b.name+'? Ordinary work stays open.',()=>update(declineRequest(state,service)))
    }
    const picker = book.querySelector<HTMLSelectElement>('#witness')
    const audience = () => choices.find(a=>a.key===picker?.value)
    if (picker) {
      const preview = () => { book.querySelector('#audienceNote')!.textContent = previewAudience(state,b,audience()) }
      picker.onchange = preview
      preview()
    }
    function saleType(guest:ReturnType<typeof audience>) {
      return guest ? previewAudience(state,b,guest) : b.id === 'wren' ? 'Private sale.' : 'Public sale.'
    }
    function sell(action:()=>boolean) {
      const hurt = grievance(state,b.id)
      const rep = state.shop!.shift.rep
      if (!action()) return show(b,'This offer changed. Review your stock.')
      const stored = changed()
      const receipt = latestPurchase(b)
      const news = hurt?.report.repairedBy ? b.faction+' trust restored. A new showing can lead to service again.' :
        [state.shop!.shift.rep > rep && '+'+(state.shop!.shift.rep-rep)+' River Gate renown.',
          receipt?.standing && receipt.regionId !== river && '+'+receipt.standing+' standing in '+b.town+'.'
        ].filter(Boolean).join(' ')
      show(b,stored ? news : 'Session only · Storage unavailable. '+news)
    }
    if (request) {
      const accept = book.querySelector<HTMLButtonElement>('#acceptRequest')
      if (accept) accept.onclick = () => confirmAction('Accept '+b.name+'’s request for '+request.price+' silver? '+
        family+' · '+requirements(request)+'. Make for stock. Payment on delivery, no deadline.'+
        (sale || request.copy ? '' : ' This replaces the stock offer.'), () => update(acceptRequest(state,request)))
      book.querySelector<HTMLButtonElement>('#declineRequest')!.onclick = () => confirmAction(
        request.copy ? 'Pass on this matching sword for good? The resale stands. Other work stays open.' :
          (b.accepted ? 'Release' : 'Decline')+(special ? ' all three prices' : masterwork ? ' both prices' : ' this request')+' until day '+(state.shop!.day+refusalDays)+
          '? You keep your stock and other work.', () => update(declineRequest(state,request)))
      for (const el of book.querySelectorAll<HTMLButtonElement>('[data-deliver]')) el.onclick = () => {
        const fit = fits[Number(el.dataset.deliver)], guest = audience()
        confirmAction('Deliver #'+fit.id+' to '+b.name+' for '+request.price+' silver? '+saleType(guest),
          () => sell(() => deliverRequest(state,fit,guest)))
      }
    }
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-quote]')) el.onclick = () => {
      const q = quotes[Number(el.dataset.quote)], guest = audience()
      confirmAction('Sell #'+q.id+' to '+b.name+' for '+q.paid+' silver? '+saleType(guest)+' This fills one need and leaves commissions unchanged.',
        () => sell(() => sellToCustomer(state,q,guest)))
    }
    if (!book.open) book.showModal()
    const selected = book.querySelector<HTMLButtonElement>('[data-buyer][aria-pressed=true]')!
    selected.focus({preventScroll:true})
    book.scrollTop = 0
    selected.scrollIntoView({block:'nearest'})
  }
  const latest = pending(state).at(-1)
  show(start ?? buyers.find(b => b.accepted) ?? buyers.find(b => b.copyOffer) ?? (latest && person(latest.target)) ?? returning(state) ??
    buyers.find(p => !p.sale && !access(state,p)) ?? buyers[0])
  return book
}
