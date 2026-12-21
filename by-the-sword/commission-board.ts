import { post } from './cashbook'
import { learning } from './apprenticeship'
import { acceptCommission, declineOffer, refusalDays, swordWorkReason, evaluatePatron, fitReport, forgeJob, offers as briefs, introductionFor, selectJob } from './career'
import { reserved } from './sets'
import { groups } from './commission-work'
import { patronPortrait } from './conversation'
import { matchTerms } from './patrol'
import { causeLabel, readPatrol } from './patrol-ui'
import { acceptOrder, deliver, matching, offers as orders, payments, visitors } from './shift'
import { contacts, testLabel } from './assessment'
import { claimItem } from './transactions'
import { abandon, remainingEnergy } from './workpiece'
import { types } from './smithy'
import { need } from './craft'
import { place } from './gifts'
import { confirmAction } from './pad-dialog'
import { emblem } from './journal'
import { sellGoods, toolQuote } from './toolGoods'
import './commission-board.css'
import { customerBook } from './customer-book'

const villageTitles = ['Nails', 'Horseshoes', 'Marked daggers', 'Swept guard sword']
export const family = job => job?.type ?? (job?.id === 2 ? 3 : job?.id === 3 ? 0 : undefined)
export const title = job => job.title ?? villageTitles[job.id]
export const client = job => job.client ?? visitors[job.id][0]

export function commissionBoard(state, { atForge, start, test, inspect, changed, meetPatron, showSets }) {
  const s = state.shop
  const board = document.createElement('dialog')
  board.id = 'commissionBoard'
  board.setAttribute('aria-labelledby', 'boardTitle')
  document.body.append(board)
  board.onclose = () => board.remove()
  const actions = new Map<string, () => void>()
  function button(label, run, id = '', primary = false, enabled = true) {
    const key = String(actions.size)
    actions.set(key, run)
    return `<button data-task="${key}" ${id ? 'id="' + id + '"' : ''} class="${primary ? 'orderPrimary' : ''}" ${enabled ? '' : 'disabled'}>${label}</button>`
  }
  function pending(job) {
    return groups(s).find(group => group[0].commission?.orderId === job.orderId)
  }
  const pieces = job => s.items.filter(item => !reserved(s,item.id) && item.commission?.orderId === job.orderId)
  function status(job) {
    if (!job.due) return swordWorkReason(state,job.index) || 'Available'
    const work = pending(job)?.[0]
    if (work) return 'Resume · ' + work.stage
    if (job.id != null) {
      const have = job.id < 2 ? s.shift.goods[job.id] : matching(s, job.id).length
      return have >= visitors[job.id][3] ? 'Ready to deliver' : have + ' / ' + visitors[job.id][3] + ' in stock'
    }
    const stock = pieces(job)
    if (stock.length) return stock.some(item => evaluatePatron(job,item,s.day).accepted) ? 'Ready to deliver' : 'Review work'
    return job.draft ? 'Design in progress' : 'Accepted'
  }
  function begin(job, resume = false, groupId?: number) {
    selectJob(state, job, groupId)
    board.close()
    changed()
    start(job, resume)
  }
  function restart(job) {
    if (job) delete job.draft
    begin(job)
  }
  function stockActions(job, item) {
    const quote = job.index != null ? evaluatePatron(job, item, s.day) : null
    const sale = item.value || 5
    const handOver = quote?.accepted ? button('Deliver · Review finish', () => {
      if (!s.items.includes(item)) return
      selectJob(state, job)
      board.close()
      changed()
      inspect(item)
    }, '', true) : ''
    const practice = test && item.parts ? button((contacts(item) === 3 ? 'Practice' : 'Test') + ' at straw knight', () => {
      board.close()
      test(item.id)
    }) : ''
    const sell = button('Sell · ' + sale + ' silver', () => confirmAction(
      'Sell #' + item.id + ' for ' + sale + ' silver? The commission stays open.', () => {
        if (!claimItem(s, item.id)) return
        post(state,'sales',sale,'Stock · #'+item.id)
        changed()
        render(job, 'Sold #' + item.id + ' · +' + sale + ' silver')
      }))
    const scrap = button('Scrap & restart', () => confirmAction(
      'Scrap #' + item.id + ' and restart this commission? Materials are spent.', () => {
        if (claimItem(s, item.id)) restart(job)
      }))
    return `<div class="orderPiece"><strong>${item.name} · #${item.id}</strong> · ${testLabel(item)}
      ${quote ? '<p>' + fitReport(job,item,s.day) + '</p>' : ''}
      <div class="orderActions">${handOver + practice + sell + scrap}</div></div>`
  }
  function detail(job) {
    const day = s.day
    const decline = s.independent && job.index != null && !job.due ? {
      label: 'Decline for ' + refusalDays + ' days',
      choose() {
        if (!declineOffer(state, job, day)) return render(null, 'The offer has changed. Review the current terms.')
        changed()
        render(null, title(job)+' declined until day '+(day+refusalDays)+'. Your silver and standing are unchanged.')
      },
    } : undefined
    const cause = job.cause ? button(causeLabel, () => readPatrol(state,board.querySelector('#boardCause')!), 'boardCause') : ''
    if (patronPortrait(job.index) && !job.due) {
      const id = job.cause ? 'meetWatch' : job.index === 1 ? 'meetMara' : 'meetIven'
      const referral = introductionFor(state, job.index)
      return '<small>' + client(job) + '</small><h2>' + title(job) + '</h2>' + (referral ? '<p>'+referral+'</p>' : '') +
        cause + button('Speak to ' + client(job), () => meetPatron(job, board.querySelector('#'+id),
          () => begin(state.active), message => render(null, message), decline), id, true)
    }
    const village = job.id != null
    const days = village ? visitors[job.id][4] : job.days
    const due = job.due ? job.due - Number(village) : null
    const fee = village ? job.pay ?? payments[job.id] + Math.max(0,s.shift.relations[job.id]) * 2 : job.fee
    const market = !village && s.independent && place(job.regionId)
    const terms = village ? visitors[job.id][3] + ' × ' + title(job) + (job.id > 1 ? ' · Common or better' : '') :
      types[job.type] + ' · Tier ' + job.tier + '+ · ' +
      (s.independent ? 'Smithing '+need(job.type,job.tier)+' · ' : '') + job.focus.join(', ') + (job.minimum ? ' ≥ ' + job.minimum : ' preferred') +
      (job.index === 8 ? ' · Masterwork' : '')
    let html = `<small>${client(job)} · ${due ? (due < s.day ? 'Late' : 'Due day ' + due) : days + ' days'}</small>
      <h2>${title(job)}</h2>${cause}<p>“${village ? visitors[job.id][2] : job.brief}”</p>
      ${job.matchParts ? '<p>' + matchTerms(job) + '</p>' : ''}
      ${job.witnessId ? '<p>Recognized your mark on dagger #'+job.witnessId+'</p>' : ''}
      <div class="orderTerms">${terms}<br>${fee} silver${village ? '' : ' + stock value' + (job.deposit ? ' · ' + job.deposit + ' deposit included' : '')}
      ${decline ? '<br>Due day '+(day+job.days-1)+' if accepted today · Bring your own materials' : ''}
      ${market ? '<br>Delivery earns standing in '+market.name : ''}</div>`
    if (!job.due) {
      return html + button('Accept & start', () => {
        if (village ? acceptOrder(s, job) : acceptCommission(state, job.index)) begin(village ? job : state.active)
      }, 'startOrder', true) + (decline ? button(decline.label, decline.choose, 'declineOffer') : '')
    }
    const group = pending(job)
    const stock = pieces(job)
    if (group) {
      const piece = group[0]
      const enough = s.stamina >= remainingEnergy({...s, pending:group})
      html += `<p>#${piece.id} · Materials reserved${enough ? '' : ' · Rest before continuing'}</p>`
      html += '<div class="orderActions">' + button('Resume ' + piece.stage, () => begin(job, true), 'resumeOrder', true, enough) +
        button('Scrap & restart', () => confirmAction('Discard the unfinished work and restart? Committed materials are spent.', () => {
          selectJob(state, job)
          if (abandon(s, piece.id, () => {})) restart(job)
        }), 'scrapOrder') + '</div>'
    } else {
      if (job.draft) {
        const done = job.draft.parts.filter(Boolean).length
        html += '<p>Design saved · ' + done + ' / ' + job.draft.parts.length + ' parts selected</p>'
      }
      html += button(job.draft ? 'Resume design' : stock.length ? 'Start another piece' : 'Start work',
        () => begin(job), 'startOrder', !stock.length)
      if (job.draft) html += button('Restart design', () => confirmAction(
        'Clear the selected parts and plan? No materials have been spent on this design.', () => restart(job)))
    }
    if (village) {
      const i = job.id
      const have = i < 2 ? s.shift.goods[i] : matching(s,i).length
      html += '<div class="orderActions">' + button('Deliver from stock · ' + have + ' / ' + visitors[i][3], () => {
        const note = deliver(state, job)
        if (note) { changed(); render(null, note) }
      }, 'sendOrder', true, have >= visitors[i][3])
      if (i < 2 && toolQuote(s,i,1).sale) html += button('Sell one batch', () => {
        const note = sellGoods(state,i,1)
        changed()
        render(job,note)
      })
      html += '</div>'
    }
    html += stock.map(item => stockActions(job,item)).join('')
    return html
  }
  function render(selected: any = null, message = '') {
    actions.clear()
    const all = [...briefs(state), ...orders(s)]
    const current = forgeJob(state)
    const list = (active: boolean) => all.filter(job => !!job.due === active).map(job => {
      const key = String(actions.size)
      actions.set(key, () => render(job))
      return `<button data-task="${key}" data-brief="${job.index ?? job.orderId}" aria-expanded="${job.index != null ? job.index === selected?.index : job === selected}">
        ${emblem(job === current ? 'forge' : 'poster')}<span><b>${title(job)}</b>
        ${client(job)}<br><em>${job === current ? 'Selected · ' : ''}${status(job)}</em></span></button>`
    }).join('')
    const active = list(true), available = list(false)
    const quiet = s.independent && !all.length
    const loose = groups(s).filter(g => !g[0].commission)
    const free = loose.map(group => button('Resume stock #' + group[0].id, () => begin(null,true,group[0].id))).join('') +
      (atForge && !loose.length ? button('Make for stock', () => begin(null), 'freeDesign') : '')
    board.innerHTML = `<div class="boardHead"><h2 id="boardTitle">Commissions</h2>
      ${s.independent && state.customers ? button('Customers', () => customerBook(state, () => {
        const stored = changed()
        render(selected)
        return stored
      }), 'openCustomers') : ''}
      <span>Day ${s.day} · ${state.silver} silver</span><button id="closeBoard" aria-label="Close commissions">×</button></div>
      <div class="boardBody"><div class="orderList">${active ? '<small>Active</small>' + active : ''}
      ${available ? '<small>Available</small>' + available : ''}${free}
      ${button(learning(s)?'Matched sets':state.pairOrder?'Aldith · Accepted pair':'Matched sets · Pair commission',()=>{board.close();showSets()},'pairCommission')}</div>
      ${selected ? '<button id="allOrders">‹ All commissions</button>' : ''}
      <div class="orderDetail">${message ? '<div role="status">' + message + '</div>' : ''}
      ${selected ? detail(selected) : quiet ?
        '<div class="boardIntro">'+emblem('forge')+'<h2>Open bench</h2><p>Sell tools or signed weapons from Inventory. You can also take a pair commission.</p></div>' :
        learning(s)&&!all.length ?
        '<div class="boardIntro">'+emblem('forge')+'<h2>No commissions</h2><p>Check the journal for the master’s work. You can make and sell stock between visits.</p></div>' :
        '<div class="boardIntro">' + emblem('poster') + '<h2>Choose a commission</h2><p>Review the brief, work in progress and finished pieces.</p></div>'}
      ${selected && !atForge ? '<div class="orderHint">Select your work here, then walk to the Forge to make it.</div>' : ''}</div></div>`
    board.querySelector<HTMLButtonElement>('#closeBoard')!.onclick = () => board.close()
    board.querySelectorAll<HTMLButtonElement>('[data-task]').forEach(b => b.onclick = actions.get(b.dataset.task!)!)
    const back = board.querySelector<HTMLButtonElement>('#allOrders')
    if (back) back.onclick = () => render()
    const focus = board.querySelector<HTMLButtonElement>('.orderDetail .orderPrimary:enabled') ??
      board.querySelector<HTMLButtonElement>(selected ? '.orderDetail button:enabled' : '[data-brief],#freeDesign,#pairCommission')
    focus?.focus({preventScroll:true})
    if (selected) board.querySelector('.orderDetail')!.scrollIntoView({block:'nearest'})
  }
  render()
  board.showModal()
  board.querySelector<HTMLButtonElement>('[data-brief]')?.focus({preventScroll:true})
}
