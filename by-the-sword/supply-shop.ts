import type { Career } from './career'
import { ironToll, marketHeadline, townCondition } from './commerce'
import { buyMarket, marketGoods, marketQuote } from './market'
import { buyBillet, buySupply, forecast, localQuote, type LocalGood } from './shift'
import { type nellOrder, supplyQuantity, weeklyStock } from './supplies'
import './supply-shop.css'

// Acworth opens on one selected product. A trip allows one mixed basket.
// Only this dialog owns the draft. Closing or reloading discards it.
type Counter = { local?: LocalGood; order?: ReturnType<typeof nellOrder> }
export function supplyShop(state: Career, parent: HTMLElement, paid: (receipt:string)=>void, {local,order}: Counter) {
  const goods = local ? [local] : marketGoods(state).filter(g=>!order ||
    (g.id==='ore' && order.ore) || (g.id==='charcoal' && order.charcoal))
  if (!goods.length) return
  const town = local ? 'Acworth' : state.travel!.destinations.at(-1)!
  const news=townCondition(state.shop!,town)
  const toll=ironToll(state.shop!,town)
  const panel = document.createElement('dialog')
  panel.className = 'market'
  panel.setAttribute('aria-label',town+' market')
  panel.innerHTML = `<div class="marketHead"><h2>${town} · Supplies</h2>
    <button data-back>${local ? 'Cancel' : 'Back to map'}</button></div>
    <div class="marketRows">
      ${!local && news ? '<p>'+marketHeadline(news)+'.'+(toll?' Ore and worn daggers include 1 silver road toll per lot.':'')+'</p>' : ''}
      ${!local && goods.some(g=>g.id==='blackfen') ? '<p><b>Bastards Reach</b> · Bring home one Blackfen billet on your weekly rights. The price includes carriage past the embargo.</p>' : ''}
      ${goods.map(g => `<div class="marketRow">
        <div><b>${supplyQuantity(g,1)}</b><br>${g.price} silver per lot</div>
        <button data-remove="${g.id}" aria-label="Remove ${supplyQuantity(g,1)}">−</button>
        <input data-count="${g.id}" inputmode="numeric" autocomplete="off" aria-label="Lots of ${supplyQuantity(g,1)}" value="${local ? 1 : 0}">
        <button data-add="${g.id}" aria-label="Add ${supplyQuantity(g,1)}">+</button>
        <span class="linePrice"></span></div>`).join('')}
      ${state.shop!.independent && weeklyStock(state.shop!,town) && local?.id!=='blackfen' ? '<p>Final metal lot of the week · 1 extra silver in the total.</p>' : ''}
      ${local || order ? '' : `<p>For two wrought bars, refine ore with two charcoal or smelt a worn dagger with one. ${town==='Wulfhamstead'?'A billet replaces both bars at the Forge.':''}</p>`}
    </div>
    <div role="status">
      ${order ? '<div class="marketCoach"><b>Nell</b> <span></span></div>' : ''}
      <div class="marketTotals"><strong></strong><b></b><b></b><span></span></div>
      <div class="marketStock"></div><div class="marketError"></div>
    </div>
    <button data-buy></button>`

  const rows = Array.from(panel.querySelectorAll<HTMLElement>('.marketRow')).map((row,i) => ({
    good:goods[i], input:row.querySelector('input')!,
    plus:row.querySelector<HTMLButtonElement>('[data-add]')!,
    minus:row.querySelector<HTMLButtonElement>('[data-remove]')!,
    price:row.querySelector<HTMLElement>('.linePrice')!,
  }))
  const buy = panel.querySelector<HTMLButtonElement>('[data-buy]')!
  const [funds,due,left,finish] = panel.querySelectorAll('.marketTotals > *')
  const coach = panel.querySelector('.marketCoach span')
  const stock = panel.querySelector('.marketStock')!
  const error = panel.querySelector('.marketError')!

  function quote(counts: Record<string,number>) {
    if (local) {
      const count = counts[local.id]
      const q = localQuote(state,local,count)
      return {...q, fits:count <= q.available, detail:q.available+(q.available === 1 ? ' lot' : ' lots')+' available'}
    }
    const q = marketQuote(state,counts)
    if (!q) return
    const {stock,allowance} = q
    const remaining = stock && q.fits ? (stock.metal-allowance.metal)+' metal lots and '+
      (stock.fuel-allowance.fuel)+' fuel left · Restock day '+((stock.week+1)*7+1)+' · ' : ''
    return {...q, detail:remaining+'One purchase per visit'}
  }

  function update() {
    const counts: Record<string,number> = {}
    let invalid = false
    for (const {input,good,price} of rows) {
      const n = Number(input.value)
      const valid = /^\d+$/.test(input.value) && Number.isSafeInteger(n * good.price)
      input.setAttribute('aria-invalid',String(!valid))
      invalid ||= !valid
      counts[good.id] = valid ? n : 0
      price.textContent = valid ? n * good.price+' silver' : '—'
    }
    const q = quote(counts)
    if (!q) return panel.close()
    for (const {good,input,plus,minus} of rows) {
      const n = counts[good.id]
      minus.disabled = n === 0 && input.value === '0'
      plus.disabled = !quote({...counts,[good.id]:n+1})?.allowed
    }
    invalid ||= !Number.isSafeInteger(q.price)
    const balance = state.silver-q.price
    funds.textContent = state.silver+' silver in hand'
    due.textContent = (invalid ? '—' : q.price)+' due'
    left.textContent = invalid ? '— left' : balance < 0 ? -balance+' short' : balance+' left'
    finish.textContent = forecast(state.shop,q.minutes)
    stock.textContent = q.detail
    const missing = order && (order.ore > (counts.ore ?? 0) ? order.ore+' iron ore' :
      order.charcoal > (counts.charcoal ?? 0) ? order.charcoal+' charcoal' : '')
    if (coach) {
      coach.textContent = invalid || balance<0 ? 'Check your quantity against the silver in hand below.' :
        missing ? 'Check your silver in hand below. Choose '+missing+' with + or the D-pad, or type the quantity.' :
        'That covers the blade. Check the total due and the silver left, then choose Buy once.'
    }
    error.textContent = invalid ? 'Enter whole numbers of lots.' :
      (counts.blackfen ?? 0)>1 ? 'One Blackfen billet per week.' :
      !q.fits ? 'There is not enough stock for this order.' :
      balance < 0 ? 'Reduce the quantity to fit your purse.' :
      !q.price && !order ? 'Choose at least one lot.' : ''
    const items = local && !invalid && q.price ? supplyQuantity(local,counts[local.id]) : 'supplies'
    buy.textContent = 'Buy '+items+(invalid ? '' : ' · '+q.price+' silver')
    buy.disabled = invalid || !!missing || !q.allowed
    buy.onclick = () => {
      if (!panel.open || buy.disabled) return
      const ok = local ? ('minutes' in local ? buyBillet : buySupply)(state,local.id,counts[local.id],q.minute)
        : buyMarket(state,counts,q.minute)
      if (!ok) return update()
      panel.close()
      paid('Bought '+items+' · −'+q.price+' silver')
    }
  }

  for (const {input,plus,minus} of rows) {
    input.oninput = update
    input.onfocus = () => input.select()
    function change(step:number) {
      const n = input.getAttribute('aria-invalid') === 'true' ? 0 : Number(input.value)
      input.value = String(Math.max(0,n+step))
      update()
      if ((step > 0 ? plus : minus).disabled) input.focus()
    }
    plus.onclick = () => change(1)
    minus.onclick = () => change(-1)
  }
  panel.querySelector<HTMLButtonElement>('[data-back]')!.onclick = () => panel.close()
  panel.addEventListener('close',()=>panel.remove())
  parent.append(panel)
  update()
  panel.showModal()
  rows[0].input.focus()
  return panel
}
