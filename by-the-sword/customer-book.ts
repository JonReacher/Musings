import { knows } from './discovery'
import { drawingName } from './exchange'
import { blueprint } from './exchange-book'
import { treatment } from './rare-stock'
import { barterRequest, barterStock } from './customer-trade'
import { received } from './commission-slots'
import { fenRoute } from './season-news'
import { refusalDays, type Career } from './career'
import { contestFor, contestReport, courseFor, courses, entryFee } from './contests'
import { customerLine } from './customer-dialogue'
import { earnedThisWeek, reputation, river } from './transactions'
import { standingLimit, weeklyLimit } from './progression'
import { districts } from './roster'
import { buyerPortrait, loadBuyerPortraits } from './buyer-portraits'
import { contrastPurchase, latestPurchase, type Buyer, type CustomerRequest } from './customers'
import { access, acceptRequest, customerQuotes, declineRequest, deliverRequest, detailName,
  fenOffer, masterworkOffer, partBonus, requestFits, requestFor, requestPrice, requestTier, requirements, returnDay, sellToCustomer, stageBonus, styleName, tierOptions } from './customer-trade'
import { distantScore, goodScore } from './referrals'
import { need as skill } from './craft'
import { audiences, grievance, serviceTerms } from './influence'
import { previewAudience, promiseText, servicePanel, witnessPicker } from './influence-ui'
import { emblem } from './journal'
import { confirmAction } from './pad-dialog'
import { dated } from './patrol'
import { forgeLevel, tiers, types } from './smithy'
import { resaleBids, resaleFor } from './ownership'
import './customer-book.css'

const escape = (s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')

// Project only received business. Access, a trip, and a referral in the simulation
// are not correspondence. Existing agreements are authoritative even on old saves.
export function receivedRequests(state:Career) {
  return state.customers?.buyers.filter(b=>received(b) && requestFor(state,b)) ?? []
}

export function customerNote(state:Career) {
  const sale = state.customers?.resales?.at(-1)
  const news = sale ? '<div class="by">'+dated(sale.minute)+' · '+escape(sale.to)+' bought #'+sale.itemId+' from '+
    escape(sale.from)+'.</div>' : ''
  const c = state.customers?.contests?.findLast(c => contestReport(c))
  const result = c && contestReport(c)
  const contest = c && result ? '<div class="by contestNews">'+dated(c.due)+' · '+escape(result.witness.name)+
    ' saw '+escape(c.owner)+(result.outcome === 'win' ? ' win' : ' lose')+' the '+courses[c.course].name+
    ' with sword #'+c.itemId+'. See Collection.</div>' : ''
  return news+contest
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
  const gift=treatment(terms.visit?.gift)
  const bonus=terms.visit && !terms.masterwork && !terms.service ?
    price-requestPrice(terms.need.type,requestTier(terms),minimum,terms.budget) : 0
  const rewards=(bonus>0 ? '<div class="requestWhy">Includes '+bonus+' extra silver for your mark.</div>' : '')+
    (gift ? '<div class="requestWhy">Also on delivery · One lot of '+gift.name+'</div>' : '')
  const history = [cause || sighting || previous,change,why].filter(Boolean).join('<br>')
  const heading = b.accepted ? 'Accepted · Day '+b.accepted.day : terms.masterwork ? 'Masterwork request' :
    terms.copy ? 'Matching sword' : last ? 'Repeat request' : 'Personal request'
  const tier = requestTier(terms)
  const next = !b.accepted && !terms.copy && !terms.masterwork &&
    tierOptions(state,b,terms).find(option => option.tier > tier && option.learned)
  const prospect = next ? '<div class="requestWhy">Next price · '+next.price+' silver for Tier '+tiers[next.tier-1]+
    ' at Smithing '+next.smithing+' and '+next.standing+' standing here or at River Gate.</div>' : ''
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
    '<div>Forge → Make for stock (Smithing '+forgeLevel(state.shop!,terms.need.type,tier)+'). Deliver here at River Gate. No deadline.</div>'+
    '<div class="requestWhy">Unequipped, outside sets and orders · '+price+' silver or less.</div>'+
    rewards+(history ? '<div class="requestWhy">'+history+'</div>' : '')+
    (terms.source ? '<div class="requestWhy">'+fenRoute(state.shop!)+' At the Forge choose the Blackfen billet and two wrought iron bars.</div>' : '')+
    (terms.masterwork && !inspection ? '<div class="requestWhy">Forge a signed sword for stock. Aim for 90 or more at all three stations.</div>' : '')+
    (b.accepted ? picker : '')+inspection+
    '<div class="orderActions">'+(b.accepted ? '' : '<button id="acceptRequest" class="orderPrimary">Accept request</button>')+
    '<button id="declineRequest">'+(b.accepted ? 'Release request' : 'Decline request')+'</button></div>'+prospect+'</section>'
}

// A single received request, also used by Collection and the heir’s letter.
export function customerBook(state:Career, changed:()=>boolean, start:Buyer, preferredItem?:number) {
  const book = document.createElement('dialog')
  book.id = 'customerBook'
  book.setAttribute('aria-labelledby','customerTitle')
  document.body.append(book)
  book.onclose = () => book.remove()
  if (!start || !receivedRequests(state).includes(start)) {
    book.innerHTML='<h2 id="customerTitle">No open request</h2><button>Close</button>'
    book.querySelector('button')!.onclick=()=>book.close()
    book.showModal()
    return book
  }

  function show(b:Buyer, message = '', premium = false, fen = false, sourceDeal?:string) {
    const ordinary = requestFor(state,b)
    const service = preferredItem==null?serviceTerms(state,b,ordinary):undefined
    const masterwork = preferredItem==null?masterworkOffer(state,b,ordinary):undefined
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
    const reason = access(state,b)
    const wish = reason || (sale && !request) ? '' : request?.need.line ?? customerLine(state.customers!.seed,b,need)
    const quotes = preferredItem==null?[]:customerQuotes(state,b).filter(q=>q.id===preferredItem)
    const handover = quotes.some(q=>q.paid>=q.value) || (b.accepted && fits.some(f=>!f.reason))
    const lesson=b.visit?.lesson
    const exchange=lesson && !knows(s,lesson.type,lesson.slot,lesson.part) && request && !premium && preferredItem==null ?
      '<section class="customerRequest collectorLesson"><div><b>Instead of payment · '+drawingName(lesson.type,lesson.slot,lesson.part)+'</b>'+
      '<div>Give up one signed '+types[lesson.type].toLowerCase()+' Masterwork of your own. This closes the request.</div>'+
      (barterStock(state,b).map(item=>'<button data-barter="'+item.id+'">Trade #'+item.id+' · '+item.value+' silver value</button>').join('') ||
        '<div class="requestWhy">Bring a free, unequipped piece. You can still take the paid job.</div>')+'</div></section>' : ''
    const choices = handover ? audiences(state,b) : []
    const witness = handover ? witnessPicker(state,b,choices) : ''
    const name = escape(b.name)
    const visit=request?.visit
    const funds=visit?.funds ?? b.budget
    const family = types[type]
    const style = detailName(type,need)
    const title = reason ? (sale ? 'Next request' : 'How to meet') : sale && !request ? 'Sold · '+types[sale.type!] :
      (b.accepted ? 'Requested · ' : 'Buying · ')+family
    const course = courses[courseFor(need)]
    const preview = type === 0 && !reason && (request || !sale) ?
      '<div class="contestPreview"><b>'+course.name+' · '+escape(b.town)+'</b> · Entry '+entryFee+' silver'+
      '<br>Try '+course.preset+' · '+course.target+' · '+stage+' ≥ '+goodScore+' to win'+
      (request && request.budget-request.price < entryFee ? '<br>The '+request.price+'-silver request leaves too little for entry.' : '')+'</div>' : ''
    const stock = quotes.map((q,i) => {
      const details = [q.value+' silver', styleName(type,slot,q.style)+(q.fitting ? ' (+'+partBonus+')' : ''),
        stage+' '+(q.score ?? '—')+(q.score >= goodScore ? ' (+'+stageBonus+')' : ''),
        q.discount ? 'Local demand −'+q.discount+' · Recovers from day '+q.recovery : '',
        visit?.premium ? 'Mark and patron +'+visit.premium : '',
        q.bid > q.paid ? 'Budget limit' : '',
        type === 0 && q.paid >= q.value ? (funds-q.paid >= entryFee ? (funds-q.paid)+' silver left to enter' : 'Too little left for entry') : ''].filter(Boolean)
      return '<div class="customerQuote"><span><b>#'+q.id+' · '+family+'</b><br>'+details.join(' · ')+'</span>'+
        (q.value > q.paid ? '<b>Over budget</b>' :
          '<button class="orderPrimary" data-quote="'+i+'">Sell · '+q.paid+' silver</button>')+'</div>'
    }).join('')
    const stockOffer = preferredItem==null || b.accepted || request?.copy || (sale && request) ? '' :
      sale ? '<p class="buyerNote">Day '+sale.day+' · Bought #'+sale.id+' for '+(sale.merchant?.gross ?? sale.paid)+' silver. See Collection.'+
        (reason ? '<br>'+reason : '')+'</p>' :
      reason ? '' :
      '<div class="orderTerms"><b>'+(request ? 'Sell from stock' : 'Stock sale')+' · Up to '+funds+' silver total</b><br>'+
      'Sell one signed '+family.toLowerCase()+' here, Common or better. Gain 1 personal trust. No deadline.<br>'+
      'Stock value · Optional +'+partBonus+' for '+style.toLowerCase()+' · +'+stageBonus+' for '+stage+' ≥ '+goodScore+
      (b.id === 'wren' ? '' : '. Local demand can reduce these bonuses.')+'</div>'+
      witness+(stock || '<p>Forge → Make for stock at Smithing '+skill(type,1)+'. Unequip the piece and keep it free of orders and sets.</p>')

    book.innerHTML = `<div class="boardHead"><h2 id="customerTitle">Personal commission</h2>
      <button id="closeCustomers" aria-label="Back to commissions">×</button></div>
      <div class="orderDetail" aria-live="polite">
        <div class="buyerHeading"><div class="cameo">${emblem('market')}${buyerPortrait(b.id)}</div>
          <div><small>${title}</small><h2>${name}</h2>${escape(b.role)} · ${escape(b.faction)} · ${escape(b.town)}
          <br>${area.name} ${b.regionId===river?'renown':'standing'} ${reputation(state,b.regionId)}/${standingLimit(s.handForged,s.priorStanding)} · +${earnedThisWeek(s,b.regionId)}/${weeklyLimit} this week</div></div>
        ${preferredItem==null?servicePanel(state,b,service,sourceDeal):''}
        <div class="requestWhy">Trust ${state.trust?.[b.id] ?? 0}${visit?' · '+escape(visit.reason)+' · Purse '+funds+' silver':''}${b.met?' · First approached on day '+b.met.day:''}</div>
        ${wish && visit?.line ? '<div class="patronWord">“'+escape(visit.line)+'”</div>' : ''}
        ${wish ? '<p class="wish">“'+escape(wish)+'”</p>' : ''}
        ${exchange}
        ${request && preferredItem==null ? requestPanel(state,b,request,fits,witness) : stockOffer}
        ${message ? '<div role="status">'+message+'</div>' : ''}
        ${masterwork && alternative ? '<button id="compareRequest">'+
          (premium ? 'View regular request' : 'Compare Masterwork')+' · Tier '+tiers[requestTier(alternative)-1]+
          ' · '+alternative.price+' silver</button>' : ''}
        ${special && masterwork ? '<button id="compareIron">'+
          (fen ? 'Masterwork · '+masterwork.price : 'Blackfen Masterwork · '+special.price)+' silver</button>' : ''}
        ${preview}
        ${upcoming ? '<div class="requestWhy">'+upcoming+'</div>' : ''}
        ${trail ? '<div class="requestWhy">'+trail+'</div>' : ''}
        ${!request && !reason && returnDay(b) > state.shop!.day ?
          '<p class="requestWhy">Next request on day '+returnDay(b)+'.</p>' : ''}
      </div>`
    if (exchange && lesson) {
      const title=drawingName(lesson.type,lesson.slot,lesson.part)
      book.querySelector('.collectorLesson')!.prepend(blueprint(lesson,title,'Offered by '+b.name+' in exchange for a Masterwork'))
    }
    loadBuyerPortraits(book)
    book.querySelector<HTMLButtonElement>('#closeCustomers')!.onclick = () => book.close()
    for (const button of book.querySelectorAll<HTMLButtonElement>('[data-barter]')) button.onclick=()=>{
      const id=Number(button.dataset.barter)
      confirmAction('Give #'+id+' to '+b.name+' for the drawing? This closes the request without pay.',
        ()=>update(barterRequest(state,ordinary!,id)))
    }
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
    function update(result:boolean) {
      if (!result) return show(b,'The offer changed. Check the book again.')
      const stored=changed()
      if(!receivedRequests(state).includes(b))return book.close()
      show(b,stored ? '' : 'Session only · Storage unavailable.')
    }
    if (service) {
      book.querySelector<HTMLButtonElement>('#takeService')!.onclick = () => confirmAction(
        'Pledge one '+family.toLowerCase()+' to '+b.name+' for '+service.price+' silver? '+requirements(service)+
        '. '+promiseText(state,b)+' Payment on delivery, no deadline.',()=>update(acceptRequest(state,service)))
      book.querySelector<HTMLButtonElement>('#passService')!.onclick = () => confirmAction(
        'Decline service with '+b.name+'? Ordinary work stays open.',()=>update(declineRequest(state,service)))
    }
    const picker = book.querySelector<HTMLSelectElement>('#witness')
    const audience = () => picker?.value ? choices[Number(picker.value)] : undefined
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
      book.querySelector('.orderDetail')!.textContent=(stored?'':'Session only · Storage unavailable. ')+
        'Delivered to '+b.name+' · '+(receipt?.paid ?? 0)+' silver. '+news+
        (receipt?.agreement?.terms.visit?.gift?' Received '+treatment(receipt.agreement.terms.visit.gift)!.name+'.':'')
      book.querySelector<HTMLButtonElement>('#closeCustomers')!.focus()
    }
    if (request && preferredItem==null) {
      const gift=treatment(request.visit?.gift)
      const price=request.price+' silver'+(gift?' and one lot of '+gift.name:'')
      const accept = book.querySelector<HTMLButtonElement>('#acceptRequest')
      if (accept) accept.onclick = () => confirmAction('Accept '+b.name+'’s request for '+price+'? '+
        family+' · '+requirements(request)+'. Make for stock. Payment on delivery, no deadline.'+
        (sale || request.copy ? '' : ' This replaces the stock offer.'), () => update(acceptRequest(state,request)))
      book.querySelector<HTMLButtonElement>('#declineRequest')!.onclick = () => confirmAction(
        request.copy ? 'Pass on this matching sword for good? The resale stands. Other work stays open.' :
          (b.accepted ? 'Release' : 'Decline')+(special ? ' all three prices' : masterwork ? ' both prices' : ' this request')+' until day '+(state.shop!.day+refusalDays)+
          '? You keep your stock and other work.', () => update(declineRequest(state,request)))
      for (const el of book.querySelectorAll<HTMLButtonElement>('[data-deliver]')) el.onclick = () => {
        const fit = fits[Number(el.dataset.deliver)], guest = audience()
        confirmAction('Deliver #'+fit.id+' to '+b.name+' for '+price+'? '+saleType(guest),
          () => sell(() => deliverRequest(state,fit,guest)))
      }
    }
    for (const el of book.querySelectorAll<HTMLButtonElement>('[data-quote]')) el.onclick = () => {
      const q = quotes[Number(el.dataset.quote)], guest = audience()
      confirmAction('Sell #'+q.id+' to '+b.name+' for '+q.paid+' silver? '+saleType(guest)+' This fills the buyer’s current need and closes the offer.',
        () => sell(() => sellToCustomer(state,q,guest)))
    }
    if (!book.open) book.showModal()
    book.scrollTop = 0
    book.querySelector<HTMLButtonElement>('#closeCustomers')!.focus({preventScroll:true})
  }
  show(start)
  return book
}
