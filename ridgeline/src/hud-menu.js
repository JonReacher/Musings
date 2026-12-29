import {$,$$,key} from './ui.js'
import {hudGroups,hudLevels,hudModes,changeHudPart} from './hud-settings.js'
import {slots,codeName} from './bindings.js'

const title=id=>id[0].toUpperCase()+id.slice(1)
const summary={
  full:'All field panels and prompts. Performance and radio captions follow Settings.',
  simple:'Short readouts and small markers. Most details appear only when needed.',
  off:'Keep weapon sights, lenses and physical effects. The map and order wheel still open on demand.',
  custom:'Your saved mix. Change any component below to adjust it.'
}

function component(id,[name,description]){
  return `<div class="hud-part" role="group" aria-label="${name}">
    <span><b>${name}</b><small>${description}</small></span>
    <div class="hud-switch">${hudModes.slice(0,3).map(mode=>
      `<button data-part="${id}" data-level="${mode}" aria-label="${name} · ${title(mode)}">${title(mode)}</button>`
    ).join('')}</div>
  </div>`
}
export function revealHint(s){
  const hint=pad=>{
    const binding=slots(s,'hud',pad).find(Boolean)
    if(!binding)return 'Assign Show full HUD in Bindings'
    return (binding.trigger==='toggle'?'Toggle ':'Hold ')+key(codeName(binding.code))+' for Full'
  }
  return `<span class="keyboard-key">${hint(false)}</span><span class="pad-key">${hint(true)}</span>`
}
export function hudMenu(app){
  return `<div class="hud-settings stack enters">
    <section class="hud-profiles" aria-label="Field HUD">
      ${hudModes.map(mode=>`<button data-hud="${mode}"><strong>${title(mode)}</strong><span>${summary[mode]}</span></button>`).join('')}
    </section>
    <div class="hud-tip row wrap between"><p>Changing a component saves the current layout as <b>Custom</b>. Small text describes Simple mode.</p>
      <span class="hint">${revealHint(app.settings)}</span></div>
    <div class="hud-groups">${Object.entries(hudGroups).map(([label,items])=>
      `<section class="pane"><h3 class="eyebrow">${label}</h3>${Object.entries(items).map(([id,values])=>component(id,values)).join('')}</section>`
    ).join('')}</div>
  </div>`
}
export function bindHudMenu(app){
  const s=app.settings
  function refresh(){
    const levels=hudLevels(s)
    for(const b of $$('[data-hud]'))b.setAttribute('aria-pressed',b.dataset.hud===s.hudMode)
    for(const b of $$('[data-part]'))b.setAttribute('aria-pressed',b.dataset.level===(levels[b.dataset.part]||'off'))
  }
  if(!$('.hud-settings'))return
  for(const b of $$('[data-hud]'))b.onclick=()=>{
    s.hudMode=b.dataset.hud
    app.persist('hudMode');refresh()
  }
  for(const b of $$('[data-part]'))b.onclick=()=>{
    changeHudPart(s,b.dataset.part,b.dataset.level)
    app.persist('hudParts');refresh()
  }
  refresh()
}
