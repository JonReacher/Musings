import { advanceBranches } from './branches'
import { advanceWorks } from './works'
import { advanceStaff } from './guild-staff'
import { advanceGuild } from './proving'
import { advanceVisitors } from './visitors'
import { advanceEchoes } from './echoes'
import { advanceContracts } from './contracts'
import { advanceCommerce } from './commerce'
import { learn } from './discovery'
import { arrivals } from './commission-arrivals'
import { cancelCopy, finishSpecialist } from './specialists'
import { post } from './cashbook'
import { spareStock } from './opening'
import { learning, nextTool } from './apprenticeship'
import { assistants, dailyWage, onNotice, worker, type Assistant } from './assistants'
import { finishTrip, visitBuyer } from './trade-trips'
import { billet, billets, bundles, concessionPrice, fenIron } from './billets'
import { scarcity, supplies, supplyOffer, supplyQuantity, fenUnclaimed, localStock, reserveLocal, receive, refundPickup, forageOffer, forageMinutes, type Supply } from './supplies'
import { reserved } from './sets'
import { settleGifts } from './gifts'
import {brokenPromise,publicWork,utilityTrade} from './identity'
import {river,transferItem,awardStanding,orderReward,calendarMinute} from './transactions'
import { changeSeason, embargo } from './seasons'
import { settleStalls } from './consignment'
import { settleContests } from './contests'
import { settlePatrol } from './patrol'
import { unlink } from './commission-work'
function identifyOrders(x) {
  for(const o of x.orders) {
    o.patronId ??= ['osric','edwin','matthias','agnes'][o.id]
    o.regionId ??= river
    o.orderId ??= 'village-'+(x.orderSerial=(x.orderSerial??0)+1)
  }
}
import { emblem, knifeType, roll, ranks, record, lots, toolBatches, charcoalBatch } from './craft'
import { forgeLevel, level, materials, recipes } from './smithy'
export const minutesPerSecond = 15
export const toolJobs = [
  {
    ...toolBatches[0],
    activity: 'Making nails',
    mastery: 10,
    seconds: 3,
    xp: 18,
  },
  {
    ...toolBatches[1],
    activity: 'Making horseshoes',
    mastery: 25,
    seconds: 4,
    xp: 22,
  },
] as const
export const jobs = [
  ...toolJobs,
  {
    name: 'Charcoal',
    activity: 'Making charcoal',
    count: 3,
    ore: charcoalBatch.wood,
    energy: charcoalBatch.energy,
    seconds: 2.5,
    price: 0,
    xp: 10,
  },
  {
    name: 'Gather hardwood',
    activity: 'Gathering hardwood',
    count: 2,
    ore: 0,
    energy: 18,
    seconds: 6,
    price: 0,
    xp: 6,
  },
] as const
export function availability(w) {
  if (!w.hired) return 'Available for hire'
  if (w.debt) return 'Wages overdue'
  return w.energy < jobs[0].energy ? 'Resting until morning' : 'Available for work'
}

export const payments = [35, 51, 96, 210]
export const visitors = [
  [
    'Osric',
    'Village carpenter',
    [
      'The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?',
      'A hundred nails for the mill roof. Half go in the boards and half go between them, if my lads are anything to go by.',
      'A hundred nails, please. The mill wheel shakes the boards loose faster than I can hammer them down.',
    ],
    100,
    3,
  ],
  [
    'Edwin',
    'Stablemaster',
    [
      'Six horses still stand barefoot. The south road is all flint.',
      'Twenty-four shoes. I’ve a string of horses due on the drove road and not a sound hoof between them.',
      'Six mounts for the muster. Twenty-four shoes. I’ve counted twice and I’m afraid that’s still the number.',
    ],
    24,
    2,
  ],
  [
    'Matthias',
    'Travelling merchant',
    [
      'Three marked daggers for the river fair. My buyers know good work.',
      'Three daggers for the wool fair. If one’s finer than the others, I’ll show that one last.',
      'Three marked daggers. My carters will squabble all the way to Eorlstan over who gets first pick.',
    ],
    3,
    2,
  ],
  [
    'Agnes',
    'Household steward',
    [
      'His lordship wants a ceremonial sword with a Swept guard for the oath taking.',
      'My lord’s son takes his oath beside his cousin. He’ll wear a sword with a swept guard, like his father’s.',
      'A swept guard on the hall sword. My lady chose it and I have every intention of staying in her good graces.',
    ],
    1,
    4,
  ],
] as const
// Small jobs use the same order book and receipts as the later bulk orders.
// Osric can vouch for the smith at the stable even when renown is capped.
function startingOut(s) {
  const a = s.apprentice
  return (s.independent || (a && !a.morning && !a.training && a.lessonCredit)) &&
    level(s) < forgeLevel(s,3,1)
}

export function visitorChoices(s) {
  if (startingOut(s)) {
    const choices = [{id:0,batches:3}]
    if (s.shift.deliveries?.some(o=>o.batches && o.id===0) &&
        s.apprentice?.invitation!=='shoes' && s.apprentice?.edwin!=='accepted')
      choices.push({id:1,batches:1})
    return choices
  }
  return visitors.flatMap((_,id)=>eligible(s,id) ? [{id,batches:undefined}] : [])
}

export function addVisit(s, order) {
  s.shift.orders.push(order)
  identifyOrders(s.shift)
}

export function orderCount(order) {
  return order.batches ? jobs[order.id].count * order.batches : visitors[order.id][3]
}

export function init(s) {
  s.assistant = false
  lots(s)
  const x = (s.shift ??= {
    minute: 420,
    rep: 0,
    relations: [0, 0, 0, 0],
    goods: [0, 0],
    queue: [],
    orders: [],
    message: '',
    tools: false,
    debt: 0,
  })
  if (x.queueUnit !== 'minutes') {
    for (const job of x.queue) job.left *= minutesPerSecond
    x.queueUnit = 'minutes'
  }
  identifyOrders(x)
  return x
}
export const renownNeeded = [0, 2, 5, 10]
export function eligible(s, id) {
  return (
    !learning(s) && level(s) >= 30 &&
    s.shift.rep >= renownNeeded[id] &&
    (id !== 2 || level(s) >= forgeLevel(s,3,1)) &&
    // Agnes insists on the Swept guard (design 2), so a plain sword won't do.
    (id !== 3 || (s.shift.relations[2] > 0 && level(s) >= forgeLevel(s,0,2)))
  )
}
function canAccept(s, order) {
  return order.batches ? startingOut(s) : eligible(s,order.id)
}
export const offers = (s) =>
  s.shift.orders.filter((o) => o.due || canAccept(s,o))
export function villagePay(s, id: number, batches?: number) {
  if (batches) return jobs[id].price * batches + 1
  return payments[id] + Math.max(0, s.shift.relations[id]) * 2
}
export function acceptOrder(s, order) {
  const x = init(s), i = order.id
  if (!x.orders.includes(order) || order.due || !canAccept(s,order)) return false
  if (i===3) learn(s,0,1,2,'Agnes · hall sword')
  order.due = s.day + visitors[i][4]
  order.pay = villagePay(s,i,order.batches)
  return true
}
export function declineOrder(s, order) {
  const x = s.shift, index = x.orders.indexOf(order)
  if (index<0 || order.due) return false
  x.orders.splice(index,1)
  x.relations[order.id]--
  return true
}

export function nextVisitor(s) {
  if (startingOut(s)) return 'Small tool orders · Bulk orders at Smithing 30'
  if (learning(s)) return 'Village orders follow First Light.'
  if (level(s) < 30) return 'First visitors at Smithing 30'
  const id = renownNeeded.findIndex((n, i) => i > 0 && !eligible(s, i))
  if (id < 0) return 'All visitor ranks unlocked'
  return (
    visitors[id][1] +
    ' · ' +
    renownNeeded[id] +
    ' renown' +
    (id === 3 && s.shift.relations[2] <= 0 ? ' and merchant trust' : '') +
    (id === 3 && level(s) < forgeLevel(s,0,2) ? ' and Smithing '+forgeLevel(s,0,2) : '')
  )
}
export const snacks = [
  { name: 'Black coffee', gain: 8, price: 1 },
  { name: 'Bread & cheese', gain: 15, price: 2 },
]
export function refreshment(state, i) {
  const s = state.shop,
    x = init(s),
    food = snacks[i]
  if (
    !food ||
    s.stamina >= 120 ||
    state.silver < food.price ||
    x.meals?.[i] === s.day
  )
    return ''
  const gain = Math.min(food.gain, 120 - s.stamina)
  post(state,'expenses',-food.price,food.name)
  s.stamina += gain
  ;(x.meals ??= [])[i] = s.day
  return food.name + ' · +' + gain + ' stamina'
}
export function goal(s) {
  const l = level(s)
  const milestones: [number,string][] = [
    [5, 'Choose your mark'],
    [forgeLevel(s,knifeType,1), 'First knife'],
    [10, 'First dagger'],
    [12, 'First sword'],
    [30, 'Visiting customers and axes'],
    [40, 'Fine steel'],
    [50, 'Maces and Tier II designs'],
    [70, 'Polearms and Tier III designs'],
    [75, 'More discoveries'],
    [80, 'Tier IV designs'],
    [100, 'Tier V designs'],
    [122, 'Masterwork Tier V swords'],
    [125, 'Lower refining costs'],
  ]
  const next = milestones.find(([n]) => l < n)
  if (l >= 25 + s.end * 25) return 'Raise Endurance in Perks to keep learning'
  return next
    ? next[1] + ' at Smithing ' + next[0]
    : s.shift.rep >= 100 ? 'Full renown at River Gate' : 'Next goal · Earn ' + (s.shift.rep + 1) + ' renown'
}
export function clock(s) {
  const m = Math.floor(init(s).minute),
    h = Math.floor(m / 60)
  return (
    [h, m % 60].map((x) => String(x).padStart(2, '0')).join(':') +
    ' · ' +
    (h < 6
      ? 'Night'
      : h < 12
        ? 'Morning'
        : h < 17
          ? 'Afternoon'
          : h < 21
            ? 'Evening'
            : 'Night')
  )
}
export function restBlock(s) {
  if (s.shift?.justWoke) return 'You just woke up. Work or travel before resting again.'
  const a = s.apprentice
  if (!a?.morning && !a?.training) return ''
  // Earlier careers may have spent the last of their stamina on the rack.
  const job = a.training === 'tools' ? nextTool(s) :
    a.training === 'fuel' || a.training === 'charcoal' || a.training === 'sleepFuel' ? 2 : 0
  if (s.stamina < jobs[job].energy) return ''
  return 'Finish the master’s lessons and make ten more nails before resting.'
}

// Recheck at blackout, including stale activations of the cot.
export function rest(state) {
  if (restBlock(state.shop)) return false
  const s = state.shop,
    x = init(s)
  const minutes = x.minute < 420 ? 420 - x.minute : 1860 - x.minute
  advanceMinutes(state, minutes)
  x.minute = 420
  x.justWoke = true
  for (const person of assistants) worker(s, person).energy = 100
  s.stamina = 120
  return true
}
export function duration(s, n, helper = false) {
  return (
    Math.round(
      n *
        10 *
        (s.shift?.tools ? 0.9 : 1) *
        (1 - Math.min(0.2, (helper ? s.helperXP / 10 : level(s)) * 0.002)),
    ) / 10
  )
}
// Compatibility for saved queues and callers using the original production units.
export function advance(state, seconds) {
  advanceMinutes(state, seconds * minutesPerSecond)
}
export function advanceMinutes(state, minutes) {
  if (!Number.isFinite(minutes) || minutes <= 0) return
  const s = state.shop,
    x = init(s)
  delete x.justWoke
  const crew = assistants.map(person => ({person, w: worker(s, person)}))
  // Resolve a gift before a later patrol or visitor can use its standing.
  // A midnight buyer still sees the new date and the books after payroll.
  while (minutes>0) {
    const now = calendarMinute(s)
    let stop = Math.min(...crew.map(({w})=>w.queue[0]?.trade?.handover ?? Infinity))
    for (const gift of state.shipments ?? [])
      if (gift.status==='sent' && gift.arrival>now) stop = Math.min(stop,gift.arrival)
    const step = Math.min(minutes,Math.max(0,stop-now))
    if (step) advanceInterval(state,crew,step)
    minutes -= step
    for (const {person,w} of crew) {
      const q = w.queue[0]
      if (q?.trade?.handover!==undefined) visitBuyer(state,person,q)
    }
  }
}

function advanceInterval(state, crew, minutes) {
  const s = state.shop, x = s.shift
  while (x.minute + minutes >= 1440) {
    // A sale returned by midnight can pay these wages. A later one cannot.
    const untilMidnight = 1440 - x.minute
    advanceQueues(state, crew, untilMidnight)
    minutes -= untilMidnight
    // Resolve news through midnight before the next day's visitor eligibility.
    settlePatrol(state, s.day * 1440 - 1)
    settleContests(state, s.day * 1440)
    x.minute = 0
    s.day++
    settlePatrol(state, calendarMinute(s))
    settleGifts(state)
    changeSeason(state)
    advanceCommerce(state)
    for (const {person, w} of crew) {
      w.energy = 100
      if (!w.hired) continue
      w.debt += dailyWage(s,person)
      const paid = Math.min(w.debt, state.silver)
      post(state,'wages',-paid,person.name+' · wages')
      w.debt -= paid
      x.message = person.name + ' received ' + paid + ' silver. Balance due ' + w.debt
    }
    advanceStaff(state)
    advanceWorks(state)
    advanceBranches(state)
    const expired = new Set<number>()
    x.orders = x.orders.filter((o) => {
      if (o.due && o.due <= s.day) {
        unlink(s, o.orderId)
        expired.add(o.id)
        x.rep = Math.max(0, x.rep - 1)
        x.relations[o.id]--
        brokenPromise(state,visitors[o.id][0]+' · missed deadline')
        x.message = visitors[o.id][0] + ' left disappointed. −1 renown'
        return false
      }
      return true
    })
    settleStalls(state)
    advanceContracts(state)
    advanceEchoes(state)
    advanceVisitors(state)
    advanceGuild(state)
    arrivals(state,expired)
  }
  x.minute += minutes
  identifyOrders(x)
  settlePatrol(state, calendarMinute(s))
  settleGifts(state)
  settleContests(state, calendarMinute(s))
  advanceQueues(state, crew, minutes)
}

function advanceQueues(state, crew, minutes) {
  const s = state.shop, x = s.shift
  // Run the queues together so graded stock enters the shop in finish order,
  // even when a single sleep covers several jobs per assistant.
  const working = crew.filter(({w}) => w.hired && w.queue.length)
  while (minutes > 0 && working.some(({w}) => w.queue.length)) {
    const dt = Math.min(minutes, ...working.map(({w}) => w.queue[0]?.left ?? Infinity))
    minutes -= dt
    for (const {person, w} of working) {
      const q = w.queue[0]
      if (!q) continue
      q.left -= dt
      if (q.left > 0) continue
      w.queue.shift()
      if (q.lesson || q.copyId) {
        finishSpecialist(s, person, q)
        continue
      }
      if (q.trade) {
        finishTrip(state, person, q.trade)
        continue
      }
      if (q.purchase) {
        const {id, count} = q.purchase
        receive(s, supplies.find(g => g.id === id)!, count)
        w.xp += q.xp
        x.message = person.name + ' finished ' + q.name
        continue
      }
      if (q.outputs) {
        for (const [index, count] of q.outputs) s.stock[index] += count
        lots(s)
        w.xp += q.xp
        x.message = person.name + ' finished ' + q.name
        continue
      }
      const j = jobs[q.id]
      if (q.id === 3) s.stock[0] += q.output
      else if (q.id === 2) s.stock[1] += q.output
      else x.goods[q.id] += q.output
      const quality = roll(Math.floor(w.xp / 10), [0, 5, 0, 0][q.id]).q
      record(s, [9, 10, 1, 0][q.id], q.output, quality)
      w.xp += j.xp
      x.message = person.name + ' finished ' + ranks[quality] + ' · ' +
        q.output + ' ' + j.name + ' · +' + j.xp + ' XP'
    }
  }
}
export function delegate(s, id, n, person: Assistant = assistants[0]) {
  init(s)
  const w = worker(s, person),
    j = jobs[id],
    a = id === 2 ? 0 : 2
  if (
    !j || id === 3 || // Legacy woodlot jobs can finish. New pickups use paid stock.
    !w.hired || onNotice(s,person) ||
    w.debt ||
    !Number.isInteger(n) ||
    n < 1 ||
    n > 10 ||
    w.energy < n * j.energy ||
    spareStock(s,a) < n * j.ore
  )
    return false
  w.energy -= n * j.energy
  s.stock[a] -= n * j.ore
  for (let i = 0; i < n; i++)
    w.queue.push({
      id,
      left: [45, 60, 30, 30][id],
      day: s.day,
      output: id === 2 && w.xp >= 100 ? 4 : j.count,
    })
  lots(s)
  return true
}
export function matching(s, id) {
  const order = s.shift.orders.find(o => o.id === id && o.due)
  return s.items
    .filter(
      (a) =>
        a.id && !a.returnDeal && !reserved(s,a.id) && (!a.commission || a.commission.orderId === order?.orderId) &&
        a.quality &&
        a.quality !== 'Rough' &&
        (id === 2 ? a.type === 3 : a.type === 0 && a.parts?.[1] === 2),
    )
    .sort((a, b) => Number(!!b.commission) - Number(!!a.commission) || a.value - b.value)
}
export function deliver(state, o) {
  const s = state.shop,
    x = init(s),
    i = o.id,
    [name] = visitors[i], n = orderCount(o)
  if (!x.orders.includes(o) || !(o.due > s.day)) return ''
  const items = []
  let grade:number|undefined
  if (i < 2) {
    if (x.goods[i] < n) return ''
    const grades=lots(s)[9+i].slice(0,n)
    grade=Math.round(grades.reduce((total,q)=>total+q,0)/n)
    x.goods[i] -= n
    lots(s)
  } else {
    const pieces = matching(s, i).slice(0, n)
    if (pieces.length < n) return ''
    for(const piece of pieces) transferItem(s,piece.id,items)
  }
  unlink(s, o.orderId)
  post(state,'sales',o.pay,name+' · village order')
  x.deliveries ??= []
  const rep = awardStanding(state,o.regionId,orderReward(items))
  if (i<2) utilityTrade(state,1,true)
  else for (const item of items) publicWork(state,item,o.patronId,true)
  x.deliveries.push({...o,items,day:s.day,standing:rep,...(grade!=null && {grade})})
  x.relations[i]++
  x.orders.splice(x.orders.indexOf(o), 1)
  if (o.batches) {
    // The carter restocks Trade. Buying the replacement ore still costs silver and time.
    const stock = localStock(s)
    s.market = {...stock, metal:stock.metal + jobs[i].ore * o.batches}
  }
  return name + ' paid ' + o.pay + ' silver · +' + rep + ' renown'
}
export let busy: any = null
export function work(s, label, seconds, tone, finish, interactive = false) {
  if (busy) return
  busy = s
  const d = document.createElement('dialog')
  d.id = 'working'
  d.oncancel = (e) => e.preventDefault()
  d.innerHTML =
    '<small>RIVER GATE · AT WORK</small><h2></h2><progress max="1"></progress><p></p>'
  d.querySelector('h2').textContent = label
  d.querySelector('h2').insertAdjacentHTML(
    'afterend',
    emblem(label) + '<div id="temper"></div>',
  )
  document.body.append(d)
  d.showModal()
  const start = performance.now()
  d.querySelector('p').textContent = seconds.toFixed(1) + ' seconds remaining'
  d.querySelector('progress').value = 0
  let beat = -1
  const timer = setInterval(() => {
    const elapsed = (performance.now() - start) / 1000
    if (Math.floor(elapsed * 1.6) !== beat) {
      beat = Math.floor(elapsed * 1.6)
      tone(
        /Refining|Salvage/i.test(label)
          ? 85 + Math.random() * 45
          : beat % 2
            ? 460
            : 290,
      )
    }
    d.querySelector('progress').value = elapsed / seconds
    d.querySelector('p').textContent =
      Math.max(0, seconds - elapsed).toFixed(1) + ' seconds remaining'
    if (elapsed < seconds) return
    clearInterval(timer)
    d.close()
    d.remove()
    if (interactive) {
      finish(() => { busy = null })
      return
    }
    busy = null
    const before = [...s.stock],
      xp = s.xp,
      serial = s.serial
    finish()
    const delta = s.stock
      .map((v, i) =>
        v === before[i]
          ? ''
          : (v > before[i] ? '+' : '') + (v - before[i]) + ' ' + materials[i],
      )
      .filter(Boolean)
    const toast = document.createElement('div')
    toast.className = 'receipt'
    toast.textContent = [
      s.serial !== serial ? s.items[0].name : label,
      ...delta,
      '+' + (s.xp - xp) + ' XP',
    ].join(' · ')
    document.body.append(toast)
    setTimeout(() => toast.remove(), 3200)
    tone(730)
  }, 80)
}

// One action may cross closing. Skip the closed hours on the same calendar
// as sleep, but only explicit rest replenishes the smith's stamina.
function elapsedWork(start, minutes) {
  if (start < 420) return 420 - start + minutes
  if (start >= 1320) return 1860 - start + minutes
  return minutes + (start + minutes > 1320 ? 540 : 0)
}
export function advanceWork(state, minutes) {
  const start = init(state.shop).minute
  advanceMinutes(state, elapsedWork(start, minutes))
}
export function finishTime(s, minutes, staff=false) {
  const end = s.shift.minute + (staff ? minutes : elapsedWork(s.shift.minute, Math.ceil(minutes)))
  const time = [Math.floor(end / 60) % 24, Math.floor(end % 60)]
    .map(n => String(n).padStart(2, '0')).join(':')
  return (end >= 1440 ? 'D' + (s.day + Math.floor(end / 1440)) + ' ' : '') + time
}
export function forecast(s, minutes, staff=false) {
  return minutes + ' min → ' + finishTime(s,minutes,staff)
}

export function forage(state) {
  const {iron,coal,allowed} = forageOffer(state)
  if (!allowed) return false
  advanceWork(state,forageMinutes)
  state.shop.stock[2] += iron
  state.shop.stock[1] += coal
  lots(state.shop)
  return true
}

export type LocalGood = Supply | typeof billets[0] | typeof fenIron

export function fenAvailable(s) {
  return fenUnclaimed(s) && !embargo(s)
}

// One collection advances the clock once. Staff pickups keep their own per-lot costs.
export function localQuote(state, good: LocalGood, count: number) {
  const minute = calendarMinute(state.shop)
  if (!('minutes' in good)) return { ...supplyOffer(state,good,count), minute, minutes:15 }
  const available = good.id === 'blackfen' ? Number(fenAvailable(state.shop)) : localStock(state.shop).metal
  const price = count * good.price + (good.id==='blackfen' ? 0 : scarcity(state.shop,'Acworth',count))
  const allowed = Number.isSafeInteger(count) && count > 0 && count <= available && state.silver >= price
  return { price, available, allowed, minute, minutes:good.minutes }
}

export function buySupply(state, id: string, count = 1, minute = calendarMinute(state.shop)) {
  const good = supplies.find(g => g.id === id)
  if (!good) return false
  const quote = localQuote(state,good,count)
  if (!quote.allowed || quote.minute !== minute || !reserveLocal(state.shop,good,count)) return false
  post(state,'supplies',-quote.price,'Trade · '+supplyQuantity(good,count))
  advanceWork(state,quote.minutes)
  receive(state.shop,good,count)
  return true
}

// The concession reserves a separate weekly delivery. Missed weeks lapse.
export function secureIron(state) {
  const s = state.shop
  if (s.blackfen || !(state.silver >= concessionPrice)) return false
  post(state,'investments',-concessionPrice,'Blackfen iron rights')
  s.blackfen = {day:s.day}
  return true
}

export function buyBillet(state, id: string, count = 1, minute = calendarMinute(state.shop)) {
  const b = billet(id)
  if (!b || b.id === 'wulfhamstead') return false
  const quote = localQuote(state,b,count)
  if (!quote.allowed || quote.minute !== minute) return false
  const s = state.shop
  if (b === fenIron) {
    s.blackfen.collectedWeek = localStock(s).week
  } else if (!reserveLocal(s, { metal:1, fuel:0 }, count)) return false
  post(state,'supplies',-quote.price,'Trade · '+supplyQuantity(b,count))
  s.billets ??= {}
  s.billets[id] = bundles(s,id) + count
  advanceWork(state,quote.minutes)
  return true
}

export function assignments(s) {
  const options = recipes(s).slice(1).map(([[a,n],[b,k],min], i) => ({
    name: 'Refine ' + materials[b], inputs: [[a,n],[1,1]], outputs: i === 6 ? [[b,k],[3,1]] : [[b,k]],
    energy: 10, minutes: 30, min, xp: 12 + i*2, item: null,
  }))
  // Staff can process unmarked salvage only. Finished stock stays with the smith.
  for (const item of s.items) if (!item.id)
    options.push({name:'Smelt ' + item.name, inputs:[[1,1]], outputs:[[Math.max(4,item.tier+2),2]],
      energy:16, minutes:45, min:0, xp:14 + item.tier*4, item})
  return options
}
export function assign(s, task, person: Assistant = assistants[0]) {
  init(s)
  const w = worker(s, person)
  if (!w.hired || w.debt || onNotice(s,person) || !task || w.xp < task.min*10 || w.energy < task.energy ||
      task.inputs.some(([i,n]) => spareStock(s,i) < n) ||
      (task.item && (task.item.id || !s.items.includes(task.item)))) return false
  if (task.item) s.items.splice(s.items.indexOf(task.item),1)
  for (const [i,n] of task.inputs) s.stock[i] -= n
  w.energy -= task.energy
  lots(s)
  w.queue.push({...task, day:s.day, left:task.minutes})
  return true
}
export function cancelAssignment(state,index, person: Assistant = assistants[0]) {
  const s = state.shop
  init(s)
  const w = worker(s, person)
  if (!Number.isInteger(index) || index < 0 || index >= w.queue.length) return false
  if (w.queue[index].copyId) return cancelCopy(s,w.queue[index].copyId)
  if (!index) return false
  const [q] = w.queue.splice(index,1)
  const j = jobs[q.id]
  if (q.purchase) refundPickup(state,q.purchase)
  else for (const [i,n] of q.inputs ?? [[q.id === 2 ? 0 : 2,j.ore]]) s.stock[i] += n
  if (q.item) s.items.push(q.item)
  if (q.day === s.day) w.energy = Math.min(100,w.energy + (q.energy ?? j.energy))
  lots(s)
  return true
}
