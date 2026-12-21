import { worker, type Assistant } from './assistants'
import { names, towns, type Kingdom } from './atlas/roads'
import { finishTime } from './shift'
import { dispatchTrip, horseLoad, lotLabel, marketOffers, selling, stable, tripQuote, wagonLoad } from './trade-trips'
import './trip-dialog.css'

export function planTrip(state, person: Assistant, sent: (message: string) => void) {
  const s = state.shop, w = worker(s,person), yard = stable(s)
  const dialog = document.createElement('dialog')
  dialog.id = 'tradeTrip'
  dialog.setAttribute('aria-labelledby','tripTitle')
  dialog.innerHTML = `
    <div class="rosterHead">
      <div><h2 id="tripTitle">Trade trip · ${person.name}</h2>
        <span>${w.energy} stamina · Horses free ${yard.freeHorses} · Wagons free ${yard.freeWagons}</span>
      </div>
      <span class="purse">${state.silver} silver</span>
      <button aria-label="Cancel trade trip">×</button>
    </div>
    <div class="waybill">
      <div class="tripRoute">
        <div class="tripTown" aria-hidden="true"></div>
        <label>Destination<select id="tripTarget" autofocus></select></label>
        <div class="tripTime"></div>
      </div>
      <div class="lotHeading"><span>Goods per lot</span><span>Lots</span><span>Silver</span></div>
      <div class="cargo"></div>
      <div class="tripTotals" aria-live="polite"></div>
    </div>
    <div class="tripFoot">
      <div><div class="tripLoad"></div><div role="status"></div></div>
      <button id="sendTrip" class="primary">Send ${person.name}</button>
    </div>`
  dialog.querySelector('button')!.onclick = () => dialog.close()
  dialog.onclose = () => dialog.remove()
  const target = dialog.querySelector<HTMLSelectElement>('#tripTarget')!
  const send = dialog.querySelector<HTMLButtonElement>('#sendTrip')!
  const cargo = dialog.querySelector<HTMLElement>('.cargo')!
  const status = dialog.querySelector('[role=status]')!
  const counts: Record<string,number> = {}
  let preview: ReturnType<typeof tripQuote>
  for (const town of [...names].sort()) target.add(new Option(town,town))
  target.value = 'Wulfhamstead'

  function market() {
    const town = target.value as Kingdom
    const cell = towns[town][4]
    dialog.querySelector<HTMLElement>('.tripTown')!.style.backgroundPosition =
      (cell % 4) * 100/3 + '% ' + Math.floor(cell / 4) * 50 + '%'
    const offers = marketOffers(state,town)
    const costs = new Map<string,HTMLElement>()
    // A public stall may have fewer lots left than the last destination.
    for (const id of Object.keys(counts)) {
      const offer = offers.find(o=>o.id === id)
      if (!offer || counts[id] > offer.limit) delete counts[id]
    }
    cargo.replaceChildren()
    for (const o of offers) {
      const row = document.createElement('label')
      const side = selling(o) ? 'Sell' : 'Buy'
      row.className = 'tripLot'
      row.innerHTML = '<b>' + side + '</b><div><span></span> <em></em></div><select></select><strong></strong>'
      const goods = lotLabel(o)
      row.querySelector('span')!.textContent = goods
      row.querySelector('em')!.textContent = o.note || ''
      const quantity = row.querySelector('select')!
      quantity.dataset.lot = o.id
      quantity.setAttribute('aria-label',side + ' ' + goods + ' · lots')
      for (let i = 0; i <= o.limit; i++) quantity.add(new Option(String(i),String(i)))
      quantity.value = String(counts[o.id] ?? 0)
      quantity.disabled = !o.limit
      quantity.onchange = () => {
        counts[o.id] = Number(quantity.value)
        refresh()
      }
      costs.set(o.id,row.querySelector('strong')!)
      cargo.append(row)
    }

    function refresh() {
      preview = tripQuote(state,person,town,counts)
      send.disabled = !preview || !!preview.reason
      if (!preview) {
        status.textContent = 'Stock changed. Reopen the trip to check availability.'
        return
      }
      const {lines,miles,minutes,energy,cost,income,out,back,wagon,reason} = preview
      for (const o of offers) {
        const line = lines.find(l => l.id === o.id)
        const price = costs.get(o.id)!
        const unit = o.tool != null ? ' base' : ' each'
        price.textContent = line ? (selling(o) ? '+' : '−') + line.total : o.limit ? o.price + unit : '—'
        price.parentElement!.classList.toggle('laden',!!line)
      }
      dialog.querySelector('.tripTime')!.textContent =
        (miles ? miles + ' miles each way' : 'Local market') + ' · ' + energy + ' stamina\n' +
        minutes + ' min · Home ' + finishTime(s,minutes,true)
      dialog.querySelector('.tripTotals')!.textContent =
        'Pay now · ' + cost + ' silver     |     Receive on return · ' + income + ' silver'
      dialog.querySelector('.tripLoad')!.textContent = 'Lots out ' + out + ' · Lots back ' + back + ' · ' +
        (wagon ? 'Horse and wagon' : 'Horse')
      status.textContent = reason || 'Horse · ' + horseLoad + ' lots or 3 weapons. Wagon · ' + wagonLoad + ' lots each way.'
    }
    refresh()
  }
  target.onchange = market
  send.onclick = () => {
    if (!dialog.open || !preview || send.disabled) return
    if (!dispatchTrip(state,preview)) {
      send.disabled = true
      status.textContent = 'Order changed. Reopen the trip to check availability.'
      return
    }
    dialog.close()
    sent(person.name + ' left for ' + preview.town + ' · Home ' + finishTime(s,preview.minutes,true))
  }
  market()
  document.body.append(dialog)
  dialog.showModal()
}
