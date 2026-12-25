import { hasTrade } from './discovery'
import { employed } from './assistants'
import { journeyMinutes, journeyState, routeBetween, towns, type Kingdom } from './atlas/roads'
import type { Career } from './career'
import { askingPrice, cashOut, collectListing, collectionMinutes, commission, consign, courierQuote, district,
  merchantSales, prices, repairFee, repairs, reprice, restoreEdge, stallLimit, stallQuote, stalls, stallStock,
  type Ask, type Visit } from './consignment'
import { toolBatches } from './craft'
import { cashBid, toolBid } from './merchant'
import { sellGoods } from './toolGoods'
import { sellStock } from './apprenticeship'
import { customerBook, receivedRequests } from './customer-book'
import { customerQuotes } from './customer-trade'
import { districts } from './roster'
import { confirmAction } from './pad-dialog'
import { dated } from './patrol'
import { reserved } from './sets'
import { finishTime } from './shift'
import { tiers, types } from './smithy'
import './consignment-book.css'

export function stallNote(state:Career) {
  const sale = merchantSales(state)[0]
  const due = repairs(state).length
  const count = stalls(state).length
  return (due ? due+' repair'+(due===1?'':'s')+' waiting · ' : '')+
    (sale ? 'Day '+sale.day+' · '+sale.client+' bought #'+sale.id+' · +'+sale.paid+' silver' :
      count ? 'Check offers, change prices or collect your work' : 'Sell now, leave work with a merchant or meet a buyer')
}

type Page = 'Tools'|'Stock'|'Stalls'|'Receipts'
const label = item => (item.id ? '#'+item.id+' · ' : '')+item.name+(item.tier ? ' · Tier '+tiers[item.tier-1] : '')

export function consignmentBook(state:Career, changed:()=>boolean, start?:Visit,
    travel?:(visit:Visit)=>void, initial?:Page) {
  const shop = state.shop!
  const {current} = journeyState(state.travel)
  const dialog = document.createElement('dialog')
  dialog.id = 'consignmentBook'
  dialog.setAttribute('aria-labelledby','stallTitle')
  document.body.append(dialog)
  const get = <T extends HTMLElement = HTMLButtonElement>(id:string) => dialog.querySelector<T>('#'+id)!
  const stock = () => shop.items.filter(i=>!i.returnDeal && !reserved(shop,i.id))
  let page:Page = initial ?? (stock().length ? 'Stock' : 'Stalls')
  let selected = (start && stock().find(i=>i.id===start.id)) ?? stock()[0]
  let town = start?.town ?? current
  let ask:Ask = page==='Stalls' ? stalls(state)[0]?.ask ?? 'Fair' : start && prices.includes(start.ask) ? start.ask : 'Fair'
  let rider = ''
  function finish(ok:boolean, message:string, to:Page) {
    if (!ok) return render('Terms changed. Check the item and try again.')
    const stored = changed()
    page = to
    if (page==='Stalls' && !stalls(state).some(l=>l.item===selected)) ask = stalls(state)[0]?.ask ?? 'Fair'
    if (page==='Stock') {
      town = current
      ask = 'Fair'
    }
    render((stored ? '' : 'Session only · Storage unavailable. ')+message)
  }
  function render(message='', focus='') {
    const held = stalls(state)
    const sales = merchantSales(state)
    const due = repairs(state)
    const items = stock()
    if (page==='Stock' && !items.includes(selected)) selected = items[0]
    const listings = page==='Stalls'
    const listing = held.find(l=>l.item===selected) ?? held[0]
    if (listings && listing) {
      selected = listing.item
      town = listing.town
    }
    const tabs = {Stock:'Sell a weapon',...(!travel && {Tools:'Sell tools'}),Stalls:'On consignment · '+held.length+' / '+stallLimit,
      Receipts:'Receipts'+(due.length?' · '+due.length+' repairs':'')}
    dialog.innerHTML = '<div class="boardHead"><h2 id="stallTitle">Merchant ledger</h2><span>Day '+shop.day+
      ' · '+state.silver+' silver</span><button id="closeStalls" aria-label="Close merchant ledger">×</button></div>'+
      '<div class="stallTabs">'+Object.entries(tabs).map(([key,title])=>
        '<button id="tab'+key+'" aria-pressed="'+(page===key)+'">'+title+'</button>').join('')+
      '</div><div role="status"></div><div id="stallBody"></div>'
    dialog.querySelector('[role=status]')!.textContent = message
    get('closeStalls').onclick = ()=>dialog.close()
    for (const key of Object.keys(tabs) as Page[]) get('tab'+key).onclick = ()=>{
      if (page===key) return
      page = key
      selected = key==='Stalls' ? held[0]?.item : items[0]
      town = current
      ask = key==='Stalls' ? held[0]?.ask ?? 'Fair' : 'Fair'
      render()
    }
    const body = get('stallBody')
    if (page==='Tools') {
      body.innerHTML = '<p>'+current+' · Each market buys one more batch per day, up to its limit.</p>'
      toolBatches.forEach((tool,i)=>{
        const {remaining,sale} = toolBid(shop,i,1,district(current).regionId)
        const row = document.createElement('div')
        row.className = 'stallReceipt'
        row.innerHTML = '<div><b>'+tool.name+' × '+shop.shift!.goods[i]+'</b><br>'+remaining+' batches wanted</div>'+
          '<button data-sell-tool="'+i+'" '+(sale?'':'disabled')+'>'+(sale?'Sell '+tool.count+' · '+sale+' silver':
            remaining?'No full batch':'Market full')+'</button>'
        row.querySelector('button')!.onclick=()=>{
          const result = sellGoods(state,i,1)
          finish(!!result,result,'Tools')
        }
        body.append(row)
      })
    } else if (page==='Receipts') {
      const receipts = [...due,...sales.filter(p=>!due.includes(p))]
      body.innerHTML = receipts.length ? receipts.map(p=>{
        const m = p.merchant
        return '<div class="stallReceipt"><div><b>'+p.client+' · #'+p.id+' '+types[p.type!]+'</b>'+
          '<br>Day '+p.day+' · '+district(m.town).name+' · '+m.ask+' · '+m.gross+' less '+m.fee+' commission'+
          (p.standing!=null ? ' · +'+p.standing+(m.regionId==='river-gate'?' renown':' standing') : '')+
          (m.serviced ? '<br>Edge restored on day '+m.serviced : '')+'</div><strong>+'+p.paid+' silver</strong>'+
          (due.includes(p) ? current==='Acworth' ? '<button data-repair="'+p.id+'">Restore edge · 30 min · +'+repairFee+
            ' silver</button>' : '<span>Repair waiting at home</span>' : '')+'</div>'
      }).join('') : '<p>When a merchant sells your work, the silver goes straight into your purse. Look here for buyers and repairs.</p>'
      for (const b of body.querySelectorAll<HTMLButtonElement>('[data-repair]')) b.onclick = ()=>{
        const id = Number(b.dataset.repair)
        confirmAction('Spend 30 minutes restoring the edge of #'+id+' for '+repairFee+' silver and 1 trust?',
          ()=>finish(restoreEdge(state,id),'Restored #'+id+' · +'+repairFee+' silver · +1 personal trust','Receipts'))
      }
    } else if (listings ? !listing : !selected) {
      body.innerHTML = '<p>'+(listings ? 'No work on consignment. Choose Sell a weapon to leave a piece with a merchant.' :
        'No loose stock. Forge a weapon for stock or collect one from On consignment.')+'</p>'
    } else {
      const item = selected
      const eligible = listings || stallStock(state).includes(item)
      const pick = listings ? held.map(l=>l.item) : items
      body.innerHTML = '<div class="stallChoice"><select id="stallItem" aria-label="Weapon"></select>'+
        '<b>Appraisal · '+(item.value || 5)+' silver</b></div><div class="stallGrid">'+
        '<div class="orderDetail" id="stallOffer"></div><div id="stallAside"></div></div>'
      const select = get<HTMLSelectElement>('stallItem')
      pick.forEach((p,i)=>select.add(new Option(label(p)+(listings ? ' · '+held[i].town : ''),String(i),false,p===item)))
      select.onchange = ()=>{
        selected = pick[select.selectedIndex]
        ask = listings ? held[select.selectedIndex].ask : 'Fair'
        render('','stallItem')
      }
      const aside = get('stallAside')
      if (listings) {
        const {report,arrives,day} = listing
        const minutes = collectionMinutes(state,listing)
        const price = askingPrice(item,town,listing.ask)
        const cash = cashBid(state,item,district(town).regionId).price
        aside.innerHTML = '<div><small>'+ (arrives ? 'On the road' : 'Merchant’s report')+'</small><p>'+
          (arrives ? 'Due '+dated(arrives) : 'Listed day '+day+' · '+listing.ask+' · '+price.gross+' silver')+'</p>'+
          (report ? '<p>Day '+report.day+' · '+report.ask+'<br>'+report.text+'</p>' :
            '<p>First report on day '+listing.next.day+'.</p>')+'</div>'+
          '<div><small>Return to stock</small><p>'+(arrives ? 'Wait for delivery to collect.' :
            (current===town ? 'At this stall' : 'Round trip to '+town)+' · '+minutes+' min · Back at '+finishTime(shop,minutes,true))+
          '</p><button id="collectListing" '+(arrives?'disabled':'')+'>Collect #'+item.id+'</button>'+
          (travel && !arrives ? (cash ? '<button id="takeCash">Sell now · '+cash+' silver</button>' : 'Market full') : '')+'</div>'
        if (travel && !arrives && cash) get('takeCash').onclick = ()=>confirmAction('End consignment and take '+cash+
          ' silver now for #'+item.id+'? The merchant buys it outright.',()=>{
            const result = cashOut(state,item.id)
            finish(!!result,result,'Stalls')
          })
        get('collectListing').onclick = ()=>confirmAction('Withdraw #'+item.id+' and spend '+minutes+' minutes collecting it? No commission.',
          ()=>finish(collectListing(state,item.id),'Collected #'+item.id+' · No fee','Stock'))
      } else if (travel) {
        const bids = eligible ? receivedRequests(state).flatMap(b=>customerQuotes(state,b)
          .filter(q=>q.id===item.id && q.paid>=q.value).map(q=>({b,paid:q.paid}))).sort((a,b)=>b.paid-a.paid) : []
        const cash = cashBid(state,item)
        aside.innerHTML = '<div><small>Cash now</small><p>'+(cash.price ? cash.rate+'% of appraisal · '+cash.remaining+
          ' more wanted</p>Sell in Inventory for '+cash.price+' silver' : 'Local market full · Try tomorrow</p>')+'</div>'+
          '<div><small>Received stock bids</small><p>'+(bids.length ? 'Keep the full bid and earn 1 personal trust.' :
            'No stock bids for this piece. Check Commissions.')+'</p>'+
          (bids.length ? '<select id="directBid" aria-label="Buyer"></select>' : '')+
          (bids.length?'<button id="findBuyer">Review bid →</button>':'')+'</div>'
        const direct = get<HTMLSelectElement>('directBid')
        bids.forEach(({b,paid},i)=>direct.add(new Option(b.name+' · '+paid+' silver',String(i))))
        if (bids.length) get('findBuyer').onclick = ()=>{
          const book = customerBook(state,changed,bids[direct?.selectedIndex]?.b,item.id)
          book.addEventListener('close',()=>render())
        }
      } else {
        const cash = cashBid(state,item,district(current).regionId)
        aside.innerHTML = '<div><small>At the market</small><p>Leave work here and return to Acworth. Your merchant will send the silver when it sells.</p></div>'+
          '<div><small>Cash now · '+cash.remaining+' more wanted</small><p>'+(cash.price ?
          '<button id="sellHere">Sell now · '+cash.price+' silver</button>' : 'Market full · Try tomorrow')+'</p></div>'
        if (cash.price) get('sellHere').onclick=()=>{
          const result = sellStock(state,shop.items.indexOf(item))
          finish(!!result,result,'Stock')
        }
      }
      const offer = get('stallOffer')
      if (!eligible) {
        offer.innerHTML = '<h3>Consignment</h3><p>Bring a signed weapon of Common quality or better. Unequip it and keep it free of orders and sets.</p>'
      } else {
        const cell = towns[town][4]
        const quotes = prices.map(a=>stallQuote(state,item,town,a))
        const q = quotes[prices.indexOf(ask)]
        const full = held.length>=stallLimit
        const remote = town!==current
        const minutes = journeyMinutes(routeBetween(current,town).miles)
        const crew = employed(shop)
        const person = crew.find(p=>p.id===rider) ?? crew[0]
        const trip = remote && person && !listings && courierQuote(state,item,town,person)
        const market = district(town)
        offer.innerHTML = '<div class="marketHeading"><div class="tripTown" aria-hidden="true" style="background-position:'+
          cell%4*100/3+'% '+Math.floor(cell/4)*50+'%"></div><div><small>Merchant · '+town+'</small>'+
          (travel && !listings ? '<select id="stallTown" aria-label="Merchant"></select>' : '<h3>'+market.name+'</h3>')+'</div></div>'+
          '<div class="stallDemand">'+q.taste+(q.suited?' · Good fit':'')+'<br>'+
          (q.remaining?'':'Market full · ')+(q.levy?'War levy · ':'')+q.sold+' similar sales in 7 days'+
          (q.recovery?' · Eases day '+q.recovery:'')+'</div>'+
          '<div class="stallPrices">'+quotes.map(p=>'<button data-ask="'+p.ask+'" aria-pressed="'+(ask===p.ask)+'">'+
            p.ask+'<b>'+p.gross+' silver</b><span>'+p.chance+'% daily</span></button>').join('')+'</div>'+
          '<div class="stallNet"><b>You keep '+q.net+' silver</b><br>'+commission+'% commission · '+q.fee+' silver only on sale</div>'+
          (!q.chance ? '<div class="stallWarning">No sale possible today. Try a lower price or another piece.</div>' : '')+
          (listings ? '<button class="orderPrimary" id="reprice" '+(ask===listing.ask?'disabled':'')+'>Change price to '+q.gross+' silver</button>' :
            full ? '<div class="stallWarning">All three spaces are taken. Collect a piece or sell for cash.</div>' :
            '<button class="orderPrimary" id="leavePiece">'+(remote ? 'Travel to '+town+' · '+minutes+' min' : 'Consign #'+item.id+' · '+ask)+'</button>'+
            (remote ? trip ? '<div class="stallSend"><select id="stallRider" aria-label="Assistant"></select>'+
              '<button id="sendPiece" '+(trip.reason?'disabled':'')+'>Send assistant</button></div>'+
              '<div class="riderNote">'+(trip.reason || trip.energy+' stamina · Arrives '+finishTime(shop,minutes,true)+' · Home '+finishTime(shop,trip.minutes,true))+'</div>' :
              '<div class="riderNote">Or hire an assistant and buy a horse to send it.</div>' : ''))
        const merchant = get<HTMLSelectElement>('stallTown')
        if (merchant) {
          for (const d of districts) if (hasTrade(state,d.town)) merchant.add(new Option(d.name+(d.town===d.name?'':' · '+d.town),d.town,false,d.town===town))
          merchant.onchange = ()=>{ town = merchant.value as Kingdom; render('','stallTown') }
        }
        for (const b of offer.querySelectorAll<HTMLButtonElement>('[data-ask]')) b.onclick = ()=>{
          ask = b.dataset.ask as Ask
          render('','[data-ask='+ask+']')
        }
        const choice = {id:item.id,town,ask}
        if (listings) get('reprice').onclick = ()=>finish(reprice(state,item.id,ask),'New asking price · '+q.gross+' silver','Stalls')
        else if (!full) {
          const submit = (by?:string)=>confirmAction('Consign #'+item.id+' at '+market.name+' for '+q.gross+
            ' silver? You receive '+q.net+' on sale.'+(by?' '+person.name+' will take a horse.':''),()=>
            finish(consign(state,choice,by),'#'+item.id+(by?' dispatched to ':' listed at ')+market.name+' · '+ask,'Stalls'))
          get('leavePiece').onclick = ()=>{
            if (!remote) return submit()
            dialog.close()
            travel!(choice)
          }
          if (trip) {
            const select = get<HTMLSelectElement>('stallRider')
            for (const a of crew) select.add(new Option(a.name,a.id,false,person===a))
            select.onchange = ()=>{ rider=select.value; render('','stallRider') }
            get('sendPiece').onclick = ()=>submit(person.id)
          }
        }
      }
    }
    if (!dialog.open) dialog.showModal()
    const preferred = focus.startsWith('[') ? dialog.querySelector<HTMLElement>(focus) : get(focus || 'stallItem')
    ;(preferred ?? get('tab'+page)).focus({preventScroll:true})
    dialog.scrollTop = 0
  }
  dialog.onclose = ()=>dialog.remove()
  render()
  return dialog
}
