import './regional-map.css'
import { mountAtlas } from './atlas/map'
import { converse } from './conversation'
import { buyLot, daggers, guardOf, ironMerchant, lotOffer, wharf } from './contacts'
import { meetWulfric } from './contact-ui'
import { pauseMusicFor } from './soundtrack'
import {
  destinations,
  fit,
  known,
  letters,
  nextCourier,
  place,
  sendGift,
  settleGifts,
  stock,
} from './gifts'
import { calendarMinute, reputation } from './transactions'
import { types } from './smithy'
import { visitors, forecast } from './shift'
import { marketGoods, marketQuote, buyMarket, type Basket } from './market'
import { wroughtCost } from './supplies'

const escape = (value: unknown) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const date = (minutes: number) =>
  'Day ' +
  (1 + Math.floor(minutes / 1440)) +
  ' · ' +
  [Math.floor(minutes / 60) % 24, Math.floor(minutes % 60)]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
const label = (item) => '#' + item.id + ' ' + escape(item.name)

function deliveries(state, region: string) {
  const local = (state.shop.shift.deliveries ?? [])
    .filter((o) => o.regionId === region)
    .slice(-3)
    .reverse()
  const pairs = (state.setSales ?? []).filter(sale=>sale.regionId===region).slice(0,3)
  const commissions = state.archive.filter((p) => p.regionId === region).slice(0, 3)
  return (
    local
      .map((o) => {
        const visitor = visitors[o.id]
        return visitor
          ? `<p>Day ${o.day} · ${visitor[0]} received ${o.items?.length ? o.items.map(label).join(', ') : visitor[3] + (o.id === 0 ? ' nails' : ' horseshoes')}.
      +${visitor[5]} standing · +1 trust (now ${state.shop.shift.relations[o.id]})</p>`
          : ''
      })
      .join('') +
    pairs.map(sale=>'<p>Day '+sale.day+' · '+sale.client+' · '+escape(sale.quote.name)+
      ' · '+sale.quote.price+' silver · +1 standing</p>').join('')+
    commissions
      .map(
        (p) => `<p>${escape(p.client || p.patronId)} ·
    ${escape(p.title || p.orderId)} delivered here${
      p.standing != null
        ? ' · +' + p.standing + ' standing · +' + p.trustGain + ' personal trust'
        : ''
    }</p>`,
      )
      .join('')
  )
}

// Journal landing action. Refresh the desk after a stock change.
export function mapEntry(state, action, save: () => void, refresh: () => void, localTrade: () => void) {
  return action('Regional map & gifts', () => openMap(state, save, refresh, localTrade), true, 'regionalMap')
}

export function openMap(state, save: () => void, refresh: () => void, localTrade: () => void) {
  const dialog = document.createElement('dialog')
  dialog.className = 'county'
  dialog.setAttribute('aria-label', 'Regional map and gifts')
  // The top layer suspends first-person controls and isolates the whole viewport.
  const host = document.createElement('div')
  const post = document.createElement('dialog')
  post.className = 'couriers'
  post.setAttribute('aria-label', 'Gifts and correspondence')
  const fonts = document.createElement('link')
  fonts.rel = 'stylesheet'
  fonts.href = 'textures/kingdoms/fonts.css'
  dialog.append(fonts, host, post)
  document.body.append(dialog)
  if (settleGifts(state)) save()
  dialog.showModal()
  pauseMusicFor(dialog)
  let selected = destinations[0],
    itemId = 0
  const unmount = mountAtlas(host, {
    state,
    save,
    close: () => dialog.close(),
    post,
    buySupplies:market,
    localTrade:()=>dialog.close('trade'),
    visitWulfric:(returnTo,leave) => meetWulfric(state,returnTo,leave),
    visitNell(stop, returnTo, leave, showLetters) {
      const available = stock(state).length
      const knife = daggers(state)[0]
      const lot = lotOffer(state,'nell')!
      const checkedOut = state.marketVisit === state.travel.destinations.length
      const trade = lot.sold ? 'Charcoal sold · Return on another day.' :
        'Two charcoal · ' + lot.price + ' silver · ' + state.silver + ' in hand'
      converse({
        speaker: stop.contact, portrait: 'nell', place: stop.name + ' market · ' + stop.kingdom,
        heading: 'At the knife stall',
        message: knife
          ? 'That ' + guardOf(knife).toLowerCase() + ' guard on number ' + knife.id + '? I’d set it by the door. The sun hits it just as they come out of church.'
          : 'See how the light catches this edge? A clean finish sells a knife here. Send me a sample and I’ll show it to my customers.',
        terms: [
          'Dagger · ' + stop.taste + ' · ' + stop.stage + ' 70+ when recorded',
          'Gift by courier · ' + stop.fee + ' silver · ' + stop.minutes / 60 + ' hours',
          reputation(state, stop.id) + ' local standing · ' + available + (available === 1 ? ' piece' : ' pieces') + ' available to send',
          trade,
          ...(checkedOut ? ['Supplies collected. Make another trip to restock.'] : []),
          state.supplier ? 'Iron merchant · ' + ironMerchant.name + ' in ' + wharf :
            'Buy charcoal on two days to meet my iron merchant · ' + (state.woolfordTrade ? '1/2' : '0/2'),
        ],
        option: lot.available ? {
          label:'Buy charcoal · ' + lot.price + ' silver',
          choose:() => leave(buyLot(state,'nell',lot.minute)),
        } : undefined,
        extra: checkedOut ? undefined : { label:'Buy supplies', choose() { leave(); market(returnTo) } },
        action: 'Gifts & letters', back: 'Back to map',
        confirm() { leave(); showLetters() },
        dismiss: leave,
      }, returnTo)
    },
    openPost(stop) {
      selected = stop
      itemId = 0
      render()
      post.showModal()
      post.scrollTop = 0
    },
  })
  dialog.onclose = () => {
    unmount()
    dialog.remove()
    refresh()
    if (dialog.returnValue==='trade') return localTrade()
    document.getElementById('regionalMap')?.focus({ preventScroll: true })
  }
  function market(returnTo: HTMLElement) {
    const goods=marketGoods(state)
    if (!goods.length) return
    const town=state.travel.destinations.at(-1)
    const basket: Basket = {}
    const panel = document.createElement('dialog')
    panel.className = 'couriers market'
    panel.setAttribute('aria-label',town+' market')
    panel.innerHTML = `<div class="countyHead"><h2>${escape(town)}</h2><button data-back>Back to map</button></div>
      <p>Supplies for River Gate · ${state.silver} silver in hand</p>
      <p>Two wrought iron cost ${wroughtCost} silver. Refine ore with two charcoal or smelt a worn dagger with one. ${town==='Wulfhamstead'?'A billet replaces both bars at the Forge.':''}</p>
      ${goods.map(g => `<div class="marketRow"><span>${g.display}<br>${g.price} silver</span>
        <button data-remove="${g.id}" aria-label="Remove ${g.display}">−</button>
        <b data-count="${g.id}">0</b>
        <button data-add="${g.id}" aria-label="Add ${g.display}">+</button></div>`).join('')}
      <p role="status"></p><button data-buy>Buy supplies</button>`
    const buy = panel.querySelector<HTMLButtonElement>('[data-buy]')!
    function update() {
      const quote = marketQuote(state,basket)!
      const {stock,allowance} = quote
      const left = stock ? (stock.metal-allowance.metal)+' metal lots and '+(stock.fuel-allowance.fuel)+
        ' fuel left · Restock day '+((stock.week+1)*7+1)+' · ' : ''
      panel.querySelector('[role=status]')!.textContent = left + 'One purchase per visit · ' + forecast(state.shop,quote.minutes)
      buy.textContent = 'Buy supplies · ' + quote.price + ' silver'
      buy.disabled = !quote.allowed
      buy.onclick = () => {
        if (panel.open && buyMarket(state,basket,quote.minute)) {
          save()
          panel.close()
        }
      }
      for (const {id,price} of goods) {
        const count = basket[id] ?? 0
        panel.querySelector('[data-count="' + id + '"]')!.textContent = String(count)
        const add = panel.querySelector<HTMLButtonElement>('[data-add="' + id + '"]')!
        const remove = panel.querySelector<HTMLButtonElement>('[data-remove="' + id + '"]')!
        add.disabled = quote.price + price > state.silver || !marketQuote(state,{...basket,[id]:count+1})?.fits
        remove.disabled = !count
        add.onclick = () => { basket[id] = count + 1; update(); if (add.disabled) remove.focus() }
        remove.onclick = () => { basket[id] = count - 1; update(); if (remove.disabled) add.focus() }
      }
    }
    panel.querySelector<HTMLButtonElement>('[data-back]')!.onclick = () => panel.close()
    panel.onclose = () => {
      panel.remove()
      if (!dialog.open) return
      host.dispatchEvent(new Event('marketclose'))
      returnTo.focus({preventScroll:true})
    }
    dialog.append(panel)
    update()
    panel.showModal()
  }
  function render(message = '') {
    if (settleGifts(state)) save()
    const d = selected,
      now = calendarMinute(state.shop),
      mail = letters(state).slice().reverse()
    const items = stock(state),
      item = items.find((a) => a.id === itemId)
    const available = known(state, d),
      next = nextCourier(state, d)
    const blocked =
      next > now
        ? 'Next courier accepted ' + date(next)
        : state.silver < d.fee
          ? 'Insufficient silver for this courier.'
          : ''
    const addressed = mail.filter((g) => g.regionId === d.id)
    const history = addressed
      .map(
        (
          g,
        ) => `<p><b>${label(g.item)} → ${escape(g.patronId === d.patron ? d.contact : g.patronId)}</b>
      · ${g.fee} silver<br>${
        g.status === 'answered'
          ? date(g.arrival) +
            ' · “' +
            escape(g.reply) +
            '”' +
            (g.recognition != null ? ' +' + g.recognition + ' standing here.' : '') +
            (g.introduction ? ' +1 standing in ' + place(g.introduction)?.name + '.' : '')
          : 'En route · Due ' + date(g.arrival)
      }</p>`,
      )
      .join('')
    const referrals = mail
      .filter((g) => g.introduction === d.id)
      .map(
        (g) =>
          `<p>${date(g.arrival)} · +1 standing from ${place(g.regionId)?.contact}’s recommendation
      after receiving ${label(g.item)}.</p>`,
      )
      .join('')
    const verdict = item && fit(item, d)
    post.innerHTML = `<div class="countyHead"><h2>Gifts &amp; letters</h2><button data-back>Back to map</button></div>
      <div role="group" aria-label="Destinations">${destinations
        .map((stop) => {
          const sentHere = mail.filter((g) => g.regionId === stop.id)
          const pending = sentHere.filter((g) => g.status !== 'answered').length
          return `<button data-region="${stop.id}" aria-pressed="${stop === d}"><b>${stop.name}</b> · ${stop.kingdom}
          <span>${reputation(state, stop.id)} standing${pending ? ' · ' + pending + ' en route' : sentHere.length ? ' · ' + sentHere.length + ' answered' : ''}</span></button>`
        })
        .join('')}</div>
      <div role="status">${message}</div>
      <h3>${d.name}, ${d.kingdom}</h3><p>${d.kind} · ${reputation(state, d.id)} standing</p>
      ${
        available
          ? `<p><b>${d.contact}</b> · Trust ${state.trust?.[d.patron] ?? 0} · Seeks a ${types[d.type].toLowerCase()} with ${d.taste}
        (${d.stage} 70+ when recorded). ${addressed.some((g) => g.recognition) ? 'Recognises your mark.' : ''}</p>
        <p>${date(now)} · ${state.silver} silver in hand · Courier ${d.fee} silver · Due ${date(now + d.minutes)}</p>
        ${
          items.length
            ? `<label>Send from stock <select><option value="">Choose a piece</option>
          ${items.map((a) => `<option value="${a.id}" ${a === item ? 'selected' : ''}>${label(a)} · ${a.value || 5} silver</option>`).join('')}</select></label>
          ${
            item
              ? `<p>${verdict.good ? 'Likely welcome' : 'Poor fit'} · “${verdict.reason}”
            <br>Give up ${item.value || 5} silver in sale value${state.shop.equipped === item.id ? ' and unequip this piece' : ''}.
            Gifts leave stock permanently. No order is promised.</p>
            <button data-send ${blocked ? 'disabled' : ''}>Confirm gift #${item.id} to ${d.contact} · Pay ${d.fee} silver</button>`
              : ''
          }`
            : '<p>No uncommitted finished pieces in stock.</p>'
        }
        <p>${blocked}</p>`
          : `<p>Seek an introduction from ${place(d.via!)?.contact} in ${place(d.via!)?.name}.</p>`
      }
      <h3>Correspondence & deliveries</h3>
      ${referrals + history + deliveries(state, d.id) || '<p>No letters or deliveries here yet.</p>'}`
    post.querySelector<HTMLButtonElement>('[data-back]')!.onclick = () => post.close()
    post.querySelectorAll<HTMLElement>('[data-region]').forEach((button) => {
      button.onclick = () => {
        selected = place(button.dataset.region!)!
        render()
        post.querySelector<HTMLButtonElement>('[aria-pressed=true]')!.focus()
      }
    })
    const select = post.querySelector('select')
    if (select)
      select.onchange = () => {
        itemId = Number(select.value)
        render()
        post.querySelector('select')?.focus()
      }
    const send = post.querySelector<HTMLButtonElement>('[data-send]')
    if (send)
      send.onclick = () => {
        const sent = sendGift(state, item.id, d.id, save)
        itemId = 0
        render(
          sent
            ? 'Dispatched to ' + d.contact + ' · Due ' + date(sent.arrival)
            : 'Dispatch unavailable. Check stock and funds.',
        )
        post.querySelector<HTMLButtonElement>('[aria-pressed=true]')!.focus()
      }
  }
}
