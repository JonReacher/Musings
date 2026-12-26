import { knows } from './discovery'
import { marketHeadline, townCondition } from './commerce'
import { cashBid } from './merchant'
import { embargo, seasonName } from './seasons'
import { seasonNews } from './season-news'
import { towns, type Kingdom } from './atlas/roads'
import type { Career } from './career'
import { familyOrder, value } from './craft'
import { demandDays, fallPerSale } from './demand'
import { confirmAction } from './pad-dialog'
import { partName } from './partNames'
import { markets, marketMinutes, marketPrice, marketStock, regionalQuote, sellAtMarket } from './regional-markets'
import { forecast } from './shift'
import { slots, types, level, grade, forgeLevel } from './smithy'
import { weeklyStock } from './supplies'
import './market-book.css'

export function marketBook(state:Career, changed:()=>boolean) {
  const s = state.shop!
  const dialog = document.createElement('dialog')
  dialog.id = 'marketBook'
  dialog.setAttribute('aria-labelledby','marketTitle')
  document.body.append(dialog)
  dialog.onclose = () => {
    dialog.remove()
    document.getElementById('openMarkets')?.focus({preventScroll:true})
  }

  function show(message = '') {
    const stock = marketStock(state)
    const usable=(type:number,p:number)=>knows(s,type,0,p) && level(s)>=forgeLevel(s,type,grade(p))
    const families=familyOrder.filter(t=>usable(t,1))
    const preferred=embargo(s)?.weapon ?? 3
    const sample = usable(preferred,1) ? preferred : families[0]
    const finish = forecast(s,marketMinutes)
    dialog.innerHTML = `<div class="boardHead">
      <h2 id="marketTitle">Regional markets</h2><span>Day ${s.day} · ${state.silver} silver</span>
      <button id="closeMarkets" aria-label="Back to Inventory">×</button></div>
      <div class="seasonReport"><b>${seasonName(s.day)}</b> · ${seasonNews(s)}</div>
      <div class="marketChoice"></div><div role="status"></div>
      <div class="marketBids" aria-live="polite"></div>
      <div class="marketChoice"><label for="sampleFamily">Plan a design</label>
        <select id="sampleFamily"></select><select id="samplePart" aria-label="Design"></select></div>
      <div class="marketPlan" aria-live="polite"></div>
      <div class="marketHelp">Wholesale · 40% plus demand, up to 80% · ${finish} · No export wagon on day ${Math.ceil(s.day/7)*7}<br>
      Each public sale of this design cuts the local bonus by ${fallPerSale} for ${demandDays} days. Agreed prices hold.</div>`
    dialog.querySelector('[role=status]')!.textContent = message
    const back = dialog.querySelector<HTMLButtonElement>('#closeMarkets')!
    back.onclick = () => dialog.close()
    const choice = dialog.querySelector<HTMLElement>('.marketChoice')!
    const bids = dialog.querySelector<HTMLElement>('.marketBids')!
    const select = document.createElement('select')
    select.id = 'marketItem'
    if (stock.length) {
      choice.innerHTML = '<label for="marketItem">From stock</label>'
      for (const item of stock) select.add(new Option('#'+item.id+' · '+item.quality+' '+
        partName(item.type,0,item.parts[0])+' '+types[item.type]+' · '+item.value+' silver',String(item.id)))
      choice.append(select)
      select.onchange = compare
    } else if(!families.length) {
      choice.textContent='Forge your first weapon to compare designs.'
      dialog.querySelectorAll('.marketChoice')[1].remove()
      if(!dialog.open) dialog.showModal()
      return
    } else {
      choice.textContent = 'Sample · '+partName(sample,0,1)+' '+types[sample].toLowerCase()+
        '. Bring a signed, unequipped piece of Common quality or better, free of orders and sets.'
    }
    function compare() {
      const item = stock[select.selectedIndex]
      const type = item?.type ?? sample, part = item?.parts[0] ?? 1, base = item?.value ?? value(sample,1,1)
      const other = part > 5 ? part-5 : part+5
      const shape = (p:number) => partName(type,0,p)+' '+slots[type][0].toLowerCase()
      bids.replaceChildren()
      for (const market of markets) {
        const stockLevel = weeklyStock(s,market.kingdom)!
        const quote = item && regionalQuote(state,item.id,market.id)
        const price = quote ?? marketPrice(state,market.id,type,part,base)
        const alt = marketPrice(state,market.id,type,other,base)
        const cell = towns[market.kingdom as Kingdom][4]
        const section = document.createElement('section')
        section.className = 'orderDetail'
        section.dataset.market = market.id
        const {paid,bonus,count,premium,recovery,closed,fee} = price
        const report=townCondition(s,market.kingdom as Kingdom)
        const direct=item && report?.kind===type && cashBid(state,item,market.id)
        const reason = !price.remaining ? 'Market full · Check tomorrow' : closed ? 'Wagon closed · Reopens day '+(s.day+1) :
          paid < price.base ? 'Freight exceeds the bonus' : ''
        const verb = fee ? 'Export' : 'Sell locally'
        section.innerHTML = `<div class="marketHeading">
          <div class="tripTown" style="background-position:${cell%4*100/3}% ${Math.floor(cell/4)*50}%" aria-hidden="true"></div>
          <div><small>${market.kingdom}</small><h3>${market.name}</h3></div></div>
          <div class="marketSum"><b>${price.remaining ? paid+' silver' : 'No bid'}</b>
            <span>${price.base} wholesale + ${bonus} demand${fee ? ' − '+fee+' freight' : ''}${price.base+bonus-fee>paid ? ' · capped at 80%' : ''}</span></div>
          <div class="marketDemand"><b>${shape(part)}</b> · ${count} sold here · ${price.remaining} more wanted in this family<br>
            Bonus +${bonus} of ${premium}${price.muster ? ' (war levy)' : ''} · ${recovery ? 'Next recovery day '+recovery : 'Full shape bonus'}<br>
            ${usable(type,other)?shape(other)+' at the same value · <b>'+(alt.remaining ? alt.paid+' silver' : 'No bid')+'</b>':''}</div>
          <button class="orderPrimary" ${reason || !item ? 'disabled' : ''}>${reason || (item ? verb+' · #'+item.id : 'Sample quote')}</button>
          <div class="marketSupply"><small>Supplies · Restock day ${(stockLevel.week+1)*7+1}</small><br>
          ${stockLevel.metal} metal ${stockLevel.metal===1?'lot':'lots'} · ${stockLevel.fuel} fuel</div>
          ${report?'<div class="marketBulletin">'+marketHeadline(report)+
            (direct && direct.price?' · At the stall today <b>'+direct.price+' silver</b>':'')+'</div>':''}`
        const button = section.querySelector('button')!
        if (quote && !button.disabled) button.onclick = () => {
          confirmAction('Sell #'+item.id+' to '+market.name+' traders for '+paid+' silver'+
            (fee ? ' after '+fee+' freight' : '')+'? Public sale · '+finish+'.',() => {
            const before = s.shift!.rep
            if (!sellAtMarket(state,quote)) return show('The offer changed. Check your stock and prices.')
            const news = s.shift!.rep > before ? ' · +1 River Gate renown' : ''
            show((changed() ? '' : 'Session only · Storage unavailable. ')+
              market.name+' bought #'+item.id+' · +'+paid+' silver'+news+' · See Collection')
          })
        }
        bids.append(section)
      }
    }
    // Compare unmade designs without a sale target or a route to crafting.
    const family=dialog.querySelector<HTMLSelectElement>('#sampleFamily')!
    const design=dialog.querySelector<HTMLSelectElement>('#samplePart')!
    for(const type of families)family.add(new Option(types[type],String(type)))
    family.value=String(sample)
    function plan(){
      const type=Number(family.value), part=Number(design.value)
      const detail=partName(type,0,part)+' '+slots[type][0].toLowerCase()
      dialog.querySelector('.marketPlan')!.textContent=detail+' · '+markets.map(m=>{
        const q=marketPrice(state,m.id,type,part,0)
        return m.name+' '+(!q.remaining?'market full':q.closed?'wagon closed':q.paid<0?'below value':'+'+q.paid+(q.fee?' after freight':'')+(q.muster?' (war levy)':''))
      }).join(' · ')
    }
    function variants(){
      design.replaceChildren()
      for(let p=1;p<=10;p++)if(usable(Number(family.value),p))design.add(new Option(partName(Number(family.value),0,p),String(p)))
      plan()
    }
    design.onchange=plan
    family.onchange=variants
    variants()
    compare()
    if (!dialog.open) dialog.showModal()
    const first = stock.length ? select : back
    first.focus({preventScroll:true})
    dialog.scrollTop = 0
  }
  show()
}
