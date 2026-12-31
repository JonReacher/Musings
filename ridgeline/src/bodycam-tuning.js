import {$,btn,ico} from './ui.js'
import {defaultTuning} from './bodycam.js'

const axes=[
  ['inertia','Weapon inertia','How long the weapon takes to settle after a turn.'],
  ['follow','Camera follow','Higher values bring the camera around sooner.'],
  ['recoil','Recoil','Weapon kick and camera movement on each shot.'],
  ['momentum','Movement momentum','How far you coast after releasing movement.'],
  ['drift','Drift','Off-center aim and idle sway at the hip.']
]

export function loadTuning(saved){
  return Object.fromEntries(axes.map(([key])=>{
    const value=saved?.[key]
    return [key,Number.isFinite(value)&&value>=0&&value<=2?Math.round(value*20)/20:defaultTuning[key]]
  }))
}

export function tuningPanel(app){
  return `<dialog id="camera-movement" class="bc-tuning" aria-labelledby="bc-title" closedby="any">
    <header class="row between">
      <h2 id="bc-title" class="row">${ico('sliders',25)} Bodycam tuning</h2>
      <button id="bc-reset" class="btn slim" aria-label="Reset bodycam settings">${ico('rotate',16)} Reset</button>
    </header>
    <p>${app.sim?.coop?'Recoil and movement momentum apply in solo missions.':
      app.sim?'Changes apply when you resume.':'Changes save automatically for your next mission.'}</p>
    ${axes.map(([key,label,detail])=>`
      <div class="bc-axis">
        <div class="row between">
          <label for="bc-${key}">${label}</label>
          <output for="bc-${key}"></output>
        </div>
        <input id="bc-${key}" data-tune="${key}" type="range" min="0" max="200" step="5"
          aria-describedby="bc-${key}-info" ${key==='inertia'?'autofocus':''}>
        <small id="bc-${key}-info">${detail}</small>
      </div>`).join('')}
    <footer class="row between">
      <label class="row"><input type="checkbox" id="bc-enabled" ${app.settings.bodycam?'checked':''}>Enable bodycam</label>
      ${btn('Done','back','check','primary slim')}
    </footer>
  </dialog>`
}

export function bindTuning(app){
  const panel=$('#camera-movement'),enabled=$('#bc-enabled'),s=app.settings
  const sliders=panel.querySelectorAll('[data-tune]')
  function paint(el){
    const key=el.dataset.tune,value=Math.round(s.cameraMovement[key]*100)
    el.disabled=!s.bodycam||!!app.sim?.coop&&(key==='recoil'||key==='momentum')
    el.value=value
    el.style.setProperty('--amount',value/2+'%')
    el.setAttribute('aria-valuetext',value+'%')
    el.parentElement.querySelector('output').value=value+'%'
  }
  for(const el of sliders){
    paint(el)
    el.oninput=()=>{
      s.cameraMovement={...s.cameraMovement,[el.dataset.tune]:el.valueAsNumber/100}
      paint(el)
      app.persist('cameraMovement')
    }
  }
  enabled.oninput=()=>{
    s.bodycam=enabled.checked
    sliders.forEach(paint)
    app.persist('bodycam')
  }
  $('#bc-reset').onclick=()=>{
    s.cameraMovement=defaultTuning
    s.bodycam=enabled.checked=true
    sliders.forEach(paint)
    app.persist('cameraMovement')
  }
  // Keep the controller highlight aligned with keyboard focus after Tab.
  panel.addEventListener('focusin',e=>{
    panel.querySelector('.nav')?.classList.remove('nav')
    if(app.pad)e.target.classList.add('nav')
  })
  panel.onclose=()=>$('[data-do=camera-movement]')?.focus({preventScroll:true})
}
