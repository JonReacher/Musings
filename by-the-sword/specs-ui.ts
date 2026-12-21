import { titles, nameOf, value, steps, handling } from './encounters/commissions'
import { fitPlan, hasMeasurements, preset, ranges, temperNote, type Plan, type Request } from './forge-specs'
import { partName } from './partNames'
import './specs.css'

function label(type: number, plan: Plan) {
  const base = preset(type, plan.intent)
  const custom = plan.values.some((v, i) => v !== base.values[i])
  return titles[plan.intent] + (custom ? ' · Custom' : '')
}
const names = (type: number) => [0, 1, 2, 3].map(i => nameOf({ mace: type === 4 }, i))
const fittings = (request: Request) => request.parts.map((v, i) => partName(0, i, v)).join(' · ')

export function specButton(type: number, plan: Plan, request?: Request) {
  return `<button id="designSpecs" aria-haspopup="dialog">
    <span>Design specs</span><b>${label(type, plan)} ›</b>
    <span>${plan.values.map(value).join('  ·  ')}</span></button>` +
    (request ? `<div class="preferred">◆ Requested · ${fittings(request)}</div>` : '')
}

// Escape and Cancel discard the draft. Controller Back keeps a chosen preset.
export function editSpecs(type: number, parts: number[], plan: Plan, request: Request | undefined,
  apply: (draft: Plan) => void) {
  let draft = fitPlan(type, parts, plan)
  const mace = type === 4
  const panel = document.createElement('dialog')
  panel.id = 'specSheet'
  panel.setAttribute('aria-labelledby', 'specTitle')
  panel.innerHTML = `<small>${mace ? 'Mace' : 'Sword'} · Forge</small>
    <h2 id="specTitle">Design specs</h2>
    ${request ? `<div class="specNeed"><strong>Requested · ${titles[request.intent]}</strong>
      <div>${fittings(request)}</div>
      ${request.intent === 0 ? 'Return quickly after a block.' : 'Keep the attacker at a distance.'}
      Match the parts and handling for a referral.</div>` : ''}
    <div class="specPresets">${titles.map((title, i) =>
      `<button data-preset="${i}">${title}</button>`).join('')}</div>
    <div class="specHeading"><strong id="draftName"></strong><span>My plan</span>${request ? '<span>Target</span>' : ''}</div>
    ${names(type).slice(0, 3).map((name, i) => `<label for="spec${i}"><span>${name}</span><output for="spec${i}"></output>
      ${request ? `<span>${value(request.values[i], i)}</span>` : ''}
      <input id="spec${i}" type="range" step="${steps[i]}" aria-label="${name}"></label>`).join('')}
    <div class="specHeading"><span>Inertia · calculated</span><output id="specInertia" for="spec0 spec1 spec2"></output>
      ${request ? `<span>${value(request.values[3], 3)}</span>` : ''}</div>
    <div class="specFoot">Balance from the ${mace ? 'hand' : 'guard'} · Rotational inertia about the hand</div>
    <div id="specHint" role="status"></div>
    <div class="row"><button id="cancelSpecs">Cancel</button><button id="applySpecs" class="primary">Use plan</button></div>`
  const inputs = Array.from(panel.querySelectorAll('input'))
  const buttons = Array.from(panel.querySelectorAll<HTMLButtonElement>('[data-preset]'))
  function update() {
    const bounds = ranges(type, parts, draft.values)
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === draft.intent)))
    panel.querySelector('#draftName')!.textContent = label(type, draft)
    inputs.forEach((input, i) => {
      const [lo, hi] = bounds[i]
      input.min = String(lo)
      input.max = String(hi)
      input.value = String(draft.values[i])
      input.setAttribute('aria-valuetext', value(draft.values[i], i))
      input.parentElement!.querySelector('output')!.textContent = value(draft.values[i], i)
    })
    panel.querySelector('#specInertia')!.textContent = value(draft.values[3], 3)
    const h = handling(mace, draft.values)
    panel.querySelector('#specHint')!.textContent = [
      h.nimble ? 'Quick return after a block.' : 'Slow to return. Shorten the weapon or bring the balance closer.',
      h.long ? 'Long enough to fight at a distance.' : 'Add length to keep an opponent farther away.',
      h.heavy ? 'Weight up front helps move a shield.' : 'More weight up front helps move a shield.',
      h.quick ? 'Light enough to turn mid-cut.' : 'A lighter tip makes a change of direction easier.',
    ][draft.intent] + (mace ? '' : ' Recovery · '+h.recovery+' ms.')
  }
  buttons.forEach((button, i) => button.onclick = () => {
    panel.dataset.presetChosen = 'true'
    draft = fitPlan(type, parts, preset(type, i))
    update()
  })
  inputs.forEach((input, i) => input.oninput = () => {
    draft.values[i] = input.valueAsNumber
    draft = fitPlan(type, parts, draft)
    update()
  })
  panel.querySelector<HTMLButtonElement>('#cancelSpecs')!.onclick = () => panel.close()
  panel.querySelector<HTMLButtonElement>('#applySpecs')!.onclick = () => {
    panel.close()
    apply(draft)
  }
  panel.onclose = () => panel.remove()
  update()
  document.body.append(panel)
  panel.showModal()
  buttons[plan.intent].focus({ preventScroll: true })
}

export function comparison(item) {
  if (!hasMeasurements(item)) return ''
  const {type, plan, finished} = item
  const [l, w, , inertia] = finished.values
  const notes = []
  if (l !== plan.values[0]) notes.push(l < plan.values[0] ? 'The draw fell short.' : 'The tip drew out farther.')
  if (w !== plan.values[1]) notes.push(w > plan.values[1] ? 'Grinding left extra metal.' : 'Grinding took off extra metal.')
  else if (l === plan.values[0] && inertia !== plan.values[3]) notes.push('Grinding shifted the weight.')
  notes.push(temperNote(finished.temper) + '.')
  if (type === 0) notes.push('Recovery · '+handling(false,finished.values).recovery+' ms.')
  return `<div class="measurements"><strong>${label(type, plan)}</strong>
    <table><thead><tr><th>Measure</th><th>Planned</th><th>Finished</th></tr></thead>
    <tbody>${names(type).map((name, i) =>
      `<tr><th>${name}</th><td>${value(plan.values[i], i)}</td><td${finished.values[i] !== plan.values[i] ? ' class="changed"' : ''}>${value(finished.values[i], i)}</td></tr>`).join('')}</tbody></table>
    <div>${notes.join(' ')}</div></div>`
}
