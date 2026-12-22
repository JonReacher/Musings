import { allowsToolBatch } from './opening'
import { post } from './cashbook'
import { firstWeapon, toolDay, toolTask } from './apprenticeship'
import { level, spend } from './smithy'
import { jobs, init, duration, minutesPerSecond, visitors, forecast, finishTime } from './shift'
import { lots, quoteLot, record, roll, tally } from './craft'

export const goodsIcon = (i: number) =>
  `<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${i}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${i})" stroke="#393229" stroke-width="1.4">${i === 0 ? [0, 1, 2].map((k) => `<g transform="translate(${48 + k * 36} 15) rotate(${12 - k * 13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join('') : `<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0, 1].map((k) => [0, 1, 2].map((j) => `<circle fill="#211d18" cx="${90 + (k ? 1 : -1) * [32, 36, 32][j]}" cy="${41 + 21 * j}" r="3.8"/>`).join('')).join('')}`}</g></svg>`

export function toolQuote(s, i, n) {
  const j = jobs[i],
    x = init(s),
    qty = n * j.count,
    energy = n * j.energy,
    ore = n * j.ore
  const make =
    allowsToolBatch(s,i,n) &&
    Number.isInteger(n) &&
    n >= 1 &&
    n <= 10 &&
    s.stamina >= energy &&
    s.stock[2] >= ore
  const order = x.orders.find((o) => o.id === i && o.due)
  return {
    j,
    qty,
    energy,
    ore,
    minutes: n * j.seconds * minutesPerSecond,
    make,
    seconds: n * duration(s, j.seconds),
    stock: x.goods[i],
    sale: x.goods[i] >= qty ? quoteLot(s, 9 + i, qty, j.price / j.count) : 0,
    order: order
      ? visitors[i][0] +
        ' · ' +
        x.goods[i] +
        ' / ' +
        visitors[i][3] +
        ' · Due day ' +
        (order.due - 1)
      : '',
  }
}
export function produce(s, i, n) {
  const { make, j, ore, energy, qty } = toolQuote(s, i, n)
  if (!make) return ''
  const grades = Array.from({ length: n }, () =>
    roll(level(s), i * 5).q,
  )
  const msg = spend(s, energy, n * j.xp, true, j.mastery)
  if (!msg) return ''
  s.stock[2] -= ore
  for (const q of grades) {
    s.shift.goods[i] += j.count
    record(s, i + 9, j.count, q)
  }
  if (!i) s.practice += n
  toolDay(s,i)
  if (s.apprentice?.morning === 'forge') s.apprentice.morning = 'pay'
  return msg + ' · ' + tally(grades) + ' · Added ' + qty + ' ' + j.name
}
export function sellGoods(user, i, n) {
  const s = user.shop,
    { qty, sale } = toolQuote(s, i, n)
  if (!sale || !Number.isInteger(n) || n < 1) return ''
  s.shift.goods[i] -= qty
  lots(s)
  post(user,'sales',sale,jobs[i].name+' × '+qty)
  const paid = 'Sold ' + qty + ' · +' + sale + ' silver'
  if (user.customers && !user.customers.toolDays?.[i]) {
    const days = user.customers.toolDays ??= {}
    days[i] = s.day
    const lead = user.customers.buyers.find(b => b.id === (i ? 'ulf' : 'cenric'))
    if (lead && !lead.sale && !user.travel?.destinations.includes(lead.town))
      return paid + ' · Commissions → Customers → ' + (i ? 'Ulf' : 'Cenric')
  }
  return paid
}
// Keep tools in their graded production lots. Weapons have individual IDs.
export function inventoryCount(s) {
  return s.items.length + s.shift.goods[0] + s.shift.goods[1]
}

export function toolStock(s) {
  return jobs.slice(0,2).flatMap((j,i) => {
    const { stock, sale } = toolQuote(s,i,1)
    return stock ? [{ i, stock, sale, name:j.name, count:j.count, grades:tally(lots(s)[9+i]) }] : []
  })
}

export function toolView(s, i, n, canWork, msg) {
  const { j, qty, energy, ore, make, minutes, stock, sale, order } = toolQuote(
    s,
    i,
    n,
  )
  const mill = s.apprentice?.morning === 'forge'
  const last = s.apprentice?.training === 'nails'
  const task = s.apprentice?.training === 'tools' ? 'Make ' + toolTask(s) + '.' : ''
  const hint = !canWork
      ? 'Visit the Forge to make tools.'
      : !allowsToolBatch(s,i,n) ? 'Keep enough ore and stamina for the master’s next task.'
      : !make ? 'Check your ore and stamina.'
      : task || 'Finished goods stay in stock for orders.'
  return {
    drawing: '<div id="drawing" class="toolArt">' + goodsIcon(i) + '</div>',
    list: `<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${jobs
      .slice(0, 2)
      .map(
        (a, k) =>
          `<button data-good="${k}" class="${i === k ? 'lit' : ''}" ${(mill || last) && k ? 'disabled' : ''}>${goodsIcon(k)}${a.name} · ${s.shift.goods[k]}</button>`,
      )
      .join('')}</div>
 ${mill ? `<p class="toolAdvice"><b>Master Blacksmith</b> · One batch gives Osric all ${qty} nails. Check the cost below. You’ll spend ${ore} iron ore and ${energy} stamina. Choose <b>Make</b> to finish at ${finishTime(s,minutes)}.</p>` : `<p>${order || hint}</p>`}
 ${firstWeapon(s) ? '<p class="toolAdvice">Master Blacksmith · Work on three days. Nails stop giving XP at 10. Horseshoes train to 25. Dagger at 10, sword at 12.</p>' : ''} <p>${qty} ${j.name.toLowerCase()} · ${ore} iron ore · ${energy} stamina<br>${level(s) >= j.mastery ? 'No XP past Smithing ' + j.mastery : 'Trains to Smithing ' + j.mastery} · Common sale · ${j.price * n} silver</p>
 <div class="eyebrow">Stock · ${stock}</div><p>${tally(lots(s)[9 + i]) || 'None yet'}</p>
 <div class="sale"><button id="sellTools" ${sale ? '' : 'disabled'}>Sell ${qty}${sale ? ' · ' + sale + ' silver' : ''}</button></div>`,
    purchase: `<div role="status">${msg || (!canWork || !make ? hint : ore + ' iron ore · ' + energy + ' stamina' + (mill ? '' : ' · ~' + j.price * n + ' silver'))}</div><button id="makeTools" ${canWork && make ? '' : 'disabled'}>Make ${qty} ${j.name} · ${forecast(s,minutes)}</button>`,
    ore,
  }
}
