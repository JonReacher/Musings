import type { Kingdom } from './atlas/roads'
import { exchangeBook } from './exchange-book'
import { rumour } from './exchange'
import './regional-map.css'
import { consignmentBook } from './consignment-book'
import type { Visit } from './consignment'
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
  namedContact,
  nextCourier,
  place,
  sendGift,
  settleGifts,
  stock,
} from './gifts'
import { calendarMinute, earnedThisWeek, reputation } from './transactions'
import { types } from './smithy'
import { weeklyLimit } from './progression'
import { orderCount, visitors } from './shift'
import { nellOrder } from './supplies'
import { supplyShop } from './supply-shop'

// Original receipts predate the saved amount.
const legacyVillageStanding = [2,3,4,8]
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
  // A supply lot has one archive entry per piece, but earns standing and trust once.
  const seen = new Set<string>()
  const commissions = []
  for (const p of state.archive) {
    if (p.regionId !== region || (p.dealId && seen.has(p.dealId))) continue
    if (p.dealId) seen.add(p.dealId)
    commissions.push(p)
    if (commissions.length === 3) break
  }
  return (
    local
      .map((o) => {
        const visitor = visitors[o.id]
        return visitor
          ? `<p>Day ${o.day} · ${visitor[0]} received ${o.items?.length ? o.items.map(label).join(', ') : orderCount(o) + (o.id === 0 ? ' nails' : ' horseshoes')}.
      +${o.standing ?? legacyVillageStanding[o.id]} standing · +1 trust (now ${state.shop.shift.relations[o.id]})</p>`
          : ''
      })
      .join('') +
    pairs.map(sale=>'<p>Day '+sale.day+' · '+sale.client+' · '+escape(sale.quote.name)+
      ' · '+sale.quote.price+' silver · +'+(sale.standing ?? 1)+' standing</p>').join('')+
    commissions
      .map(
        (p) => `<p>${escape(p.client || p.patronId)} ·
    ${escape(p.title || p.orderId)} delivered here${
      p.standing != null
        ? ' · +' + p.standing + ' standing' + (p.trustGain == null ? '' : ' · +' + p.trustGain + ' personal trust')
        : ''
    }</p>`,
      )
      .join('')
  )
}

export function openMap(state, save: () => boolean | void, refresh: () => void, localTrade: () => void, stallVisit?:Visit, visitForge?:(town:Kingdom,back?:()=>void)=>void) {
  const dialog = document.createElement('dialog')
  dialog.className = 'county'
  // A browser close request can be non-cancelable. The atlas owns Escape.
  dialog.setAttribute('closedby', 'none')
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
    dialog,
    post,
    stallVisit,
    exchange(returnTo,target) {
      const back=()=>{
        host.dispatchEvent(new Event('marketclose'))
        returnTo.focus({preventScroll:true})
      }
      const sheet=exchangeBook(state,save,target,visitForge && (town=>visitForge(town,back)))
      sheet?.addEventListener('close',back)
    },
    openStalls(returnTo,visit) {
      const book = consignmentBook(state,()=>save()!==false,visit)
      book.addEventListener('close',()=>{
        host.dispatchEvent(new Event('marketclose'))
        returnTo.focus({preventScroll:true})
      })
    },
    buySupplies:pin=>market(pin, state.travel.destinations.at(-1)==='Wulfhamstead' ? nellOrder(state) : undefined),
    localTrade:()=>dialog.close('trade'),
    visitWulfric:(returnTo,leave) => meetWulfric(state,returnTo,leave),
    visitNell(stop, returnTo, leave, showLetters) {
      const checkedOut = state.marketVisit === state.travel.destinations.length
      const order = nellOrder(state)
      if (!order || checkedOut) return stall()
      const short = order.price - state.silver
      converse({
        speaker:stop.contact, portrait:'nell', place:stop.name+' market · '+stop.kingdom,
        message:'I’ll weigh the iron. You count the coins. I once sold a smith so much ore he had to come back and beg me for charcoal.',
        heading:'Supplies for your first blade',
        terms:[
          state.silver+' silver in hand · You need '+order.list+' for '+order.price+' silver.',
          short>0 ? 'You’re '+short+' silver short. Head home to Acworth and sell a spare batch in Inventory.' :
            'Choose Buy supplies. Set the quantity and check the total before you pay.',
        ],
        action:short>0?'Back to map':'Buy supplies',
        confirm() { leave(); if (short<=0) market(returnTo,order) },
        option:{label:'Other business',choose:stall},
        back:short>0?undefined:'Back to map', dismiss:leave,
      },returnTo)

      function stall() {
        const available = stock(state).length
        const knife = daggers(state)[0]
        const lot = lotOffer(state,'nell')!
        const trade = lot.sold ? 'Charcoal sold · Return on another day.' :
          'Two charcoal · ' + lot.price + ' silver · ' + state.silver + ' in hand'
        converse({
          speaker: stop.contact, portrait: 'nell', place: stop.name + ' market · ' + stop.kingdom,
          heading: 'At the knife stall',
          message: knife
            ? 'That ' + guardOf(knife).toLowerCase() + ' guard on number ' + knife.id + '? I’d set it by the door. The sun hits it just as they come out of church.'
            : 'See how the light catches this edge? A clean finish sells a knife here. Send me a sample and I’ll show it to my customers.',
          terms: [
            ...(rumour(state,'Wulfhamstead') ? [rumour(state,'Wulfhamstead')] : []),
            'Send one spare dagger through Gifts & letters for local standing. No pay or deadline.',
            'Aim for ' + stop.taste + ' · ' + stop.stage + ' 70+ when recorded.',
            'You pay the courier ' + stop.fee + ' silver · ' + stop.minutes / 60 + ' hours',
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
      }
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
    document.getElementById('walkCanvas')?.focus({preventScroll:true})
  }
  function market(returnTo: HTMLElement, order?: ReturnType<typeof nellOrder>) {
    const panel = supplyShop(state,dialog,save,{order})
    if (!panel) return
    panel.onclose = () => {
      if (!dialog.open) return
      host.dispatchEvent(new Event('marketclose'))
      returnTo.focus({preventScroll:true})
    }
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
    const contact=namedContact(state,d) ?? 'the '+d.name+' office'
    const history = addressed
      .map(
        (
          g,
        ) => `<p><b>${label(g.item)} → ${escape(g.patronId === d.patron ? contact : g.patronId)}</b>
      · ${g.fee} silver<br>${
        g.status === 'answered'
          ? date(g.arrival) +
            ' · “' +
            escape(g.reply) +
            '”' +
            (g.recognition != null ? ' +' + g.recognition + ' standing here.' : '') +
            (g.introduction ? ' +'+(g.linkedStanding ?? 1)+' standing in ' + place(g.introduction)?.name + '.' : '')
          : 'En route · Due ' + date(g.arrival)
      }</p>`,
      )
      .join('')
    const referrals = mail
      .filter((g) => g.introduction === d.id)
      .map(
        (g) =>
          `<p>${date(g.arrival)} · +${g.linkedStanding ?? 1} standing from ${place(g.regionId)?.contact}’s recommendation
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
      <h3>${d.name}, ${d.kingdom}</h3><p>${d.kind} · ${reputation(state, d.id)} standing · +${earnedThisWeek(state.shop,d.id)}/${weeklyLimit} this week</p>
      ${
        available
          ? `<p><b>${contact}</b> · Trust ${state.trust?.[d.patron] ?? 0} · Seeks a ${types[d.type].toLowerCase()} with ${d.taste}
        (${d.stage} 70+ when recorded). ${addressed.some((g) => g.displayed || g.recognition) ? 'Recognises your mark.' : ''}</p>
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
            <button data-send ${blocked ? 'disabled' : ''}>Confirm gift #${item.id} to ${contact} · Pay ${d.fee} silver</button>`
              : ''
          }`
            : '<p>No uncommitted finished pieces in stock.</p>'
        }
        <p>${blocked}</p>`
          : `<p>A well-received gift at ${place(d.via!)?.name} may open this address.</p>`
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
            ? 'Dispatched to ' + contact + ' · Due ' + date(sent.arrival)
            : 'Dispatch unavailable. Check stock and funds.',
        )
        post.querySelector<HTMLButtonElement>('[aria-pressed=true]')!.focus()
      }
  }
}
