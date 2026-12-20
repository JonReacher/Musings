import { barsPerBillet } from './billets'
import { spread } from './journal'
import { forgeCost, materials, refiningCosts, skill, tiers, types, type Shop } from './smithy'
import { jobs } from './shift'
import './recipe-book.css'

export function recipeBook(shop: Shop, icon: (id: number) => string) {
  const material = (id: number, count?: number) =>
    `<span class="ingredient">${icon(id)}<span>${count ? count + ' ' : ''}${materials[id]}</span></span>`

  // Equal bar counts have the same stamina curve.
  const groups = new Map<number, number[]>()
  for (const type of types.keys()) {
    const {bars} = forgeCost(type,1)
    if (!groups.has(bars)) groups.set(bars, [])
    groups.get(bars)!.push(type)
  }
  const families = [...groups].sort(([a],[b]) => a-b)
  const weapons = `<table class="weaponCosts">
    <caption>Stamina per weapon</caption>
    <thead><tr><th scope="col">Tier &amp; metal</th>${families.map(([bars,group]) =>
      `<th scope="col">${group.map(t => types[t]).sort().join(' / ')}<strong>${bars} bars</strong></th>`
    ).join('')}</tr></thead>
    <tbody>${tiers.map((tier,i) => {
      const costs = families.map(([, [t]]) => forgeCost(t,i+1))
      return `<tr><th scope="row"><span class="tierMetal"><b>${tier}</b>${material(costs[0].mat)}</span></th>${
        costs.map(c => `<td>${c.energy}</td>`).join('')
      }</tr>`
    }).join('')}</tbody>
  </table>`
  const tools = `<table>
    <caption>Tools per batch</caption>
    <thead><tr><th scope="col">Output</th><th scope="col">Iron ore</th><th scope="col">Charcoal</th><th scope="col">Stamina</th></tr></thead>
    <tbody>${jobs.slice(0,2).map(j =>
      `<tr><th scope="row">${j.count} ${j.name.toLowerCase()}</th><td>${j.ore}</td><td>0</td><td>${j.energy}</td></tr>`
    ).join('')}</tbody>
  </table>`
  const recipes = refiningCosts(shop)
  const refining = `<table class="refineCosts">
    <caption>Materials per batch</caption>
    <thead><tr><th scope="col">Output</th><th scope="col">Input</th><th scope="col">Charcoal</th><th scope="col">Min. skill</th></tr></thead>
    <tbody>${recipes.map(({input:[a,n],output:[b,k],min,charcoal,crude}) =>
      `<tr><th scope="row">${material(b,k)}${crude ? `<small>+ ${crude} crude iron</small>` : ''}</th>
        <td>${n} ${materials[a].toLowerCase()}</td><td>${charcoal}</td><td>${min}</td></tr>`
    ).join('')}</tbody>
  </table>`
  return spread(
    ['Forging', `<p>Use <strong>${forgeCost(0,1).charcoal} charcoal</strong> and the metal of the highest-tier part.</p>
      ${weapons}<p class="recipeNote">One Tier I billet replaces ${barsPerBillet} wrought iron bars.</p>${tools}`],
    ['Refining', `<p>At Smithing ${skill(shop)}, each batch costs <strong>${recipes[0].energy} stamina</strong>.</p>
      ${refining}<p class="recipeNote">At Smithing 10, two hardwood yield four charcoal. Smithing 125 halves the stamina cost of refining.</p>`],
  )
}
