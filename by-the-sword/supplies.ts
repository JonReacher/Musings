import { metalChange } from './seasons'
import { publicStock } from './commerce'
import type { Kingdom } from './atlas/roads'
import { post } from './cashbook'
import { firstWeapon } from './apprenticeship'
import type { Career } from './career'
import { assistants, onNotice, worker, type Assistant } from './assistants'
import { lots } from './craft'
import { forgeCost, level, refiningCosts, type Shop } from './smithy'
import { billets, bundles } from './billets'

// One ore makes two crude bars, then two wrought bars. Each step burns one
// charcoal. A worn dagger skips the first firing but still needs the second.
const ore = 1, charcoal = 1
export const wroughtCost = ore + 2 * charcoal
export const supplies = [
  { id:'ore', label:'iron ore', material:2, count:1, price:ore, metal:1, fuel:0 },
  { id:'dagger', label:'Worn dagger', material:null, count:1, price:wroughtCost - charcoal, metal:1, fuel:0 },
  { id:'wood', label:'hardwood', material:0, count:2, price:2, metal:0, fuel:3 },
  { id:'charcoal', label:'charcoal', material:1, count:1, price:charcoal, metal:0, fuel:1 },
] as const
export type Supply = typeof supplies[number]
export type WeeklyStock = { week:number; metal:number; fuel:number }

// Count raw inputs before perks. A billet and a dagger each replace a
// refining batch, so other forms of metal cannot expand the local supply.
function rawInputs(s: Shop, type: number, count: number) {
  const blade = forgeCost(type,1)
  const [,crude,wrought] = refiningCosts(s)
  const batches = Math.ceil(blade.bars * count / wrought.output[1])
  const smelts = Math.ceil(batches * wrought.input[1] / crude.output[1])
  return {
    metal:smelts * crude.input[1],
    fuel:smelts * crude.charcoal + batches * wrought.charcoal + blade.charcoal * count,
  }
}

// Days 1–7, 8–14, … . Looking at the stock never mutates a save.
export function localStock(s: Shop): WeeklyStock {
  const week = Math.floor((s.day - 1) / 7)
  if (s.market?.week === week) return s.market
  const {metal,fuel} = rawInputs(s,0,2)
  return {week,metal:metal+metalChange(s,'Acworth'),fuel}
}

// Trade and the Haven counter draw against the same right, even on a
// checkout that finishes after midnight in the next week.
export function fenUnclaimed(s:Shop) {
  return !!s.blackfen && s.blackfen.collectedWeek !== localStock(s).week
}

// The cloth town has more fuel for the dye houses and less metal than
// Acworth. Its public stalls and Nell’s own daily lot are separate.
export function weeklyStock(s:Shop, town:string) {
  if (town === 'Acworth') return localStock(s)
  if (town !== 'Wulfhamstead') return publicStock(s,town as Kingdom)
  if (!s.independent) return
  const week = Math.floor((s.day - 1) / 7)
  return s.woolfordStock?.week === week ? s.woolfordStock : {week,metal:3+metalChange(s,town),fuel:18}
}

export function reserveWeekly(s:Shop, town:string, order:Pick<WeeklyStock,'metal'|'fuel'>) {
  if (![order.metal,order.fuel].every(n=>Number.isSafeInteger(n) && n>=0)) return false
  const stock = weeklyStock(s,town)
  if (!stock || (!order.metal && !order.fuel)) return true
  if (order.metal > stock.metal || order.fuel > stock.fuel) return false
  const remaining={week:stock.week,metal:stock.metal-order.metal,fuel:stock.fuel-order.fuel}
  if (town==='Acworth') s.market=remaining
  else if (town==='Wulfhamstead') s.woolfordStock=remaining
  else {
    const book=s.commerce??={}
    ;(book.stock??={})[town as Kingdom]=remaining
  }
  return true
}

// Emergency work for a smith who cannot afford the missing ingredients.
// Top up just one dagger, including the fuel to refine and forge it.
export const forageMinutes = 360
export function daggerShortfall(s: Shop) {
  const {metal,fuel} = rawInputs(s,3,1)
  const blade = forgeCost(3,1)
  const ready = s.stock[blade.mat] >= blade.bars || billets.some(b => bundles(s,b.id)>0)
  const [burn,smelt,wrought] = refiningCosts(s)
  const halfDone = s.stock[3] >= wrought.input[1] || s.items.some(item => !item.id && item.tier <= 2)
  const iron = ready || halfDone ? 0 : Math.max(0,metal-s.stock[2])
  const needed = ready ? blade.charcoal : halfDone ? fuel-smelt.charcoal : fuel
  const wood = Math.floor(s.stock[0]/burn.input[1]) * burn.output[1]
  return {iron, coal:Math.max(0,needed-s.stock[1]-wood)}
}

export function forageOffer(state) {
  const s = state.shop
  // A penniless apprentice with all their iron in bars can still make
  // and sell nails to pay Nell. The extra ore is never part of her quote.
  const needsTools = ((s.independent || firstWeapon(s)) && level(s) < 10) ||
    (s.apprentice?.nellVisit === 0 && !state.silver && !s.shift.goods.some(Boolean))
  const missing = daggerShortfall(s)
  const iron = needsTools && !s.stock[2] ? 1 : missing.iron
  const coal = missing.coal
  return { iron, coal, allowed:state.silver < iron*ore + coal*charcoal + scarcity(s,'Acworth',iron) }
}

// Use the same recipes and substitutes as foraging. A pickup can change
// the shopping list on the road, so work it out again at the stall.
export function nellOrder(state: Career) {
  const s = state.shop!
  if (s.apprentice?.nellVisit !== 0 || !firstWeapon(s) || s.pending.length || state.active) return
  const {iron,coal} = daggerShortfall(s)
  if (!iron && !coal) {
    // Use local ore first. With the blade covered, one spare fuel lot
    // teaches checkout without asking the smith to buy the ore twice.
    if (s.stock[4] < 2 && !billets.some(b=>bundles(s,b.id)) &&
        state.travel?.destinations.at(-1) !== 'Wulfhamstead') return
    return {ore:0, charcoal:1, list:'1 spare charcoal', price:charcoal, spare:true}
  }
  const list = [iron && iron+' iron ore',coal && coal+' charcoal'].filter(Boolean).join(' and ')
  return {ore:iron, charcoal:coal, list, price:iron*ore + coal*charcoal}
}

export function remaining(s: Shop, good: Supply, stock = localStock(s)) {
  return good.metal ? stock.metal : Math.floor(stock.fuel / good.fuel)
}

export function reserveLocal(s: Shop, good: Pick<Supply,'metal'|'fuel'>, count: number) {
  return reserveWeekly(s,'Acworth',{metal:good.metal*count,fuel:good.fuel*count})
}

export function receive(s: Shop, good: Supply, count: number) {
  if (good.material === null) {
    // Unmarked salvage cannot fill a commission or turn a profit on resale.
    for (let i = 0; i < count; i++)
      s.items.push({ type:3, tier:1, name:good.label, quality:'Rough', value:1 })
  } else {
    s.stock[good.material] += good.count * count
    lots(s)
  }
}

export function supplyQuantity(good: Supply | Pick<typeof billets[number],'id'|'name'|'minutes'>, count: number) {
  if ('minutes' in good) return count + ' ' + good.name + (count === 1 ? ' billet' : ' billets')
  const amount = count * good.count
  const name = good.id === 'dagger' ? 'worn dagger' + (amount === 1 ? '' : 's') : good.label
  return amount + ' ' + name
}

export const pickupMinutes = 30, pickupEnergy = 18

// The last public metal lot of the week costs one extra silver. Charge
// once per basket, even when the smith buys all remaining lots at once.
export function scarcity(s:Shop, town:string, metal:number) {
  return s.independent && metal>0 && weeklyStock(s,town)?.metal===metal ? 1 : 0
}

export function supplyOffer(state, good: Supply, count = 1, person?: Assistant) {
  const s = state.shop
  const price = good.price * count + scarcity(s,'Acworth',count*good.metal)
  const w = person && worker(s,person)
  const energy = w ? pickupEnergy * count : 0
  const available = remaining(s, good)
  const allowed = Number.isSafeInteger(count) && count > 0 && count <= available &&
    state.silver >= price && (!w || (w.hired && !w.debt && !onNotice(s,person!) && w.energy >= energy))
  return { price, energy, available, allowed }
}

export function collect(state, id: string, count: number, person: Assistant = assistants[0]) {
  const s = state.shop
  const good = supplies.find(g => g.id === id)
  if (!good) return false
  const { price, energy, allowed } = supplyOffer(state, good, count, person)
  if (!allowed || !reserveLocal(s, good, count)) return false
  post(state,'supplies',-price,person.name+' · '+supplyQuantity(good,count))
  const w = worker(s,person)
  w.energy -= energy
  w.queue.push({
    name:'Collect ' + supplyQuantity(good,count),
    left:pickupMinutes * count, energy, day:s.day, xp:6 * count,
    purchase:{ id, count, price, week:s.market.week },
  })
  return true
}

export function refundPickup(state, purchase) {
  const { id, count, price, week } = purchase
  post(state,'refunds',price,'Cancelled pickup · '+id)
  const s = state.shop
  const stock = localStock(s)
  if (stock.week !== week) return
  const good = supplies.find(g => g.id === id)!
  stock.metal += count * good.metal
  stock.fuel += count * good.fuel
}
