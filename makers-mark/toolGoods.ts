import { level, spend } from './smithy'
import { jobs, init, duration, visitors } from './shift'
import { lots, quoteLot, record, roll, tally } from './craft'

export const goodsIcon = (i: number) =>
  `<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${i}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${i})" stroke="#393229" stroke-width="1.4">${i === 0 ? [0, 1, 2].map((k) => `<g transform="translate(${48 + k * 36} 15) rotate(${12 - k * 13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join('') : `<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0, 1].map((k) => [0, 1, 2].map((j) => `<circle fill="#211d18" cx="${90 + (k ? 1 : -1) * [32, 36, 32][j]}" cy="${41 + 21 * j}" r="3.8"/>`).join('')).join('')}`}</g></svg>`

export function stockCount(s) {
  return s.items.length + (s.shift?.goods || []).reduce((a, b) => a + b, 0)
}

export function toolQuote(s, i, n) {
  const j = jobs[i],
    x = init(s),
    qty = n * j.count,
    energy = n * j.energy,
    ore = n * j.ore
  const make =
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
export function produce(s, i, n, training = false) {
  const { make, j, ore, energy, qty } = toolQuote(s, i, n)
  if (!make) return ''
  const grades = Array.from({ length: n }, () =>
    training ? 1 : roll(level(s), i * 5).q,
  )
  const msg = spend(s, energy, n * j.xp, true, j.mastery)
  if (!msg) return ''
  s.stock[2] -= ore
  for (const q of grades) {
    s.shift.goods[i] += j.count
    record(s, i + 9, j.count, q)
  }
  if (!i) s.practice += n
  return msg + ' · ' + tally(grades) + ' · Added ' + qty + ' ' + j.name
}
export function sellGoods(user, i, n) {
  const s = user.shop,
    { qty, sale } = toolQuote(s, i, n)
  if (!sale || !Number.isInteger(n) || n < 1) return ''
  s.shift.goods[i] -= qty
  lots(s)
  user.silver += sale
  return 'Sold ' + qty + ' · +' + sale + ' silver'
}
export function toolView(s, i, n, canWork, lesson, msg) {
  const { j, qty, energy, ore, make, seconds, stock, sale, order } = toolQuote(
    s,
    i,
    n,
  )
  const drawing = '<div id="drawing" class="toolArt">' + goodsIcon(i) + '</div>'
  if (lesson) {
    const hint = sale
      ? 'Sell the batch below or open Inventory to sell it there.'
      : 'Make ten nails, then sell the batch for 3 silver.'
    return {
      drawing,
      list: `<h2>${sale ? 'Batch complete' : 'One batch'}</h2>
        <p>${hint}</p><div class="batchStock">${goodsIcon(i)}<div>${stock} nails in stock
        <div class="by">${sale ? 'Common · 3 silver' : '1 iron ore · 8 stamina'}</div></div></div>`,
      purchase:
        `<div role="status">${msg || (sale ? 'Ready to sell' : 'One batch · ' + seconds.toFixed(1) + 's')}</div>` +
        (sale
          ? `<button id="sellTools">Sell ${qty} nails · ${sale} silver</button>`
          : `<button id="makeTools" ${canWork && make ? '' : 'disabled'}>Make ${qty} nails</button>`),
      ore: sale ? 0 : ore,
    }
  }
  const hint = !canWork
    ? 'Visit the Forge to make tools.'
    : !make
      ? 'Check your ore and stamina.'
      : 'Finished goods stay in stock for orders.'
  return {
    drawing,
    list: `<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${jobs
      .slice(0, 2)
      .map(
        (a, k) =>
          `<button data-good="${k}" class="${i === k ? 'lit' : ''}">${goodsIcon(k)}${a.name} · ${s.shift.goods[k]}</button>`,
      )
      .join('')}</div>
 <p>${order || hint}</p><div class="eyebrow">Batches <span>${j.count} per batch</span></div><div class="toolBatch">${Array.from({ length: 10 }, (_, k) => `<button data-batches="${k + 1}" class="${n === k + 1 ? 'lit' : ''}">${k + 1}</button>`).join('')}</div>
 <p>${qty} ${j.name.toLowerCase()} · ${ore} iron ore · ${energy} stamina<br>Trains to Smithing ${j.mastery} · Common sale · ${j.price * n} silver</p>
 <div class="eyebrow">Stock · ${stock}</div><p>${tally(lots(s)[9 + i]) || 'None yet'}</p>
 `,
    purchase: `<div role="status">${msg || (!canWork || !make ? hint : ore + ' iron ore · ' + energy + ' stamina · ~' + j.price * n + ' silver')}</div>
      <div class="sale"><button id="makeTools" ${canWork && make ? '' : 'disabled'}>Make ${qty} ${j.name} · ${seconds.toFixed(1)}s</button>
      ${sale ? '<button id="sellTools">Sell ' + qty + ' · ' + sale + ' silver</button>' : ''}</div>`,
    ore,
  }
}
