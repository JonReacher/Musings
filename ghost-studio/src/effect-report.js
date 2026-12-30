import {esc} from '../../ridgeline/src/ui.js'
import {effectCost,effectLoad} from './effect-cost.js'
import {effectById} from '../../ridgeline/src/studio-effects.js'

export function effectReport(map){
  if(!map.studioEffects?.cues.length&&!map.battlefield)return ''
  const {label,peak,pools,warnings,global}=effectLoad(map)
  const battle=map.battlefield
  return `<section class="fx-report">
    <h3>Effects and warfare</h3>
    <p>${esc(label)}${global?' · '+global+' at the listener':''}</p>
    ${peak?`<p>Busiest ${peak.radius} m radius near X ${peak.x}, Z ${peak.z} · ${peak.instances} instances</p>`:''}
    ${battle?`<p>Up to ${8*battle.squads} troops · ${battle.vehicles?.length??0} support routes · ${battle.barrages?.length??0} batteries · ${battle.events?.length??0} incident rules</p>`:''}
    ${warnings.map(w=>`<p class="orange">${esc(w)}</p>`).join('')}
    <details><summary>Source and pool estimates</summary>
      <p>${pools.map(p=>esc(p.pool)+' '+p.active+' / '+p.limit).join(' · ')}</p>
      ${(map.studioEffects?.cues??[]).map((c,i)=>`<div>${i+1} · ${esc(effectById(c.id).name)} <span>${c.disabled?'Off':esc(effectCost(c).label)}</span></div>`).join('')}
      <small>Overlap assumes eligible cues can coincide. Distance, time of day, AI activity and device speed affect the result. Stagger start times, lengthen repeats or reduce instance counts. Use Playtest to measure the full battle.</small>
    </details>
  </section>`
}
