import { padHandlers } from './gamepad'
import { ranks } from './craft'
import { prepareQuench } from './forge-audio'
import { forgiveness, type Challenge, type Scorer } from './workpiece'
import './heat.css'

export const durationMs = 4400
const k = 3.3
const extent = Math.expm1(k)
export function progress(ms:number) {
  const t = Math.min(1, Math.max(0, ms / durationMs))
  return 100 * (Math.expm1(k * t) / extent)
}

function timeAt(position:number) {
  return durationMs * Math.log1p(position / 100 * extent) / k
}

type HeatSettings = Pick<Challenge, 'ceiling' | 'timing'>

function bands({ceiling, timing}: HeatSettings) {
  if (timing) {
    // The arrow accelerates. Centre the interval in time at the 60% mark.
    const center = timeAt(60), half = 167 * timing.fraction / 2
    // Keep the opening bronze band even when the smith earns a higher ceiling.
    return { low:progress(center-half), high:progress(center+half), safeLow:27, safeHigh:93 }
  }
  const step = Math.max(0, ceiling - 1)
  const half = 8 - 2 * step, tolerance = 25 - 2 * step
  return { low:60-half, high:60+half, safeLow:60-half-tolerance, safeHigh:60+half+tolerance }
}

export function score(position:number, settings:HeatSettings) {
  const {low, high, safeLow, safeHigh} = bands(settings)
  const miss = Math.max(low - position, position - high) / forgiveness(settings.timing)
  const reason = position >= 100 ? 'timeout' : position < low ? 'early' : position > high ? 'late' : 'ideal'
  const band = miss <= 0 ? 0 : miss <= 7 ? 1 : miss <= 15 ? 2 : position >= safeLow && position <= safeHigh ? 3 : 4
  return {
    reason,
    label: ['Excellent','Good','Fair','Poor','Critical failure'][band],
    grade: Math.max(0, settings.ceiling - [0,0,1,2,3][band]),
    factor: [1,.92,.85,.6,0][band],
  }
}

export function treatment(stage:HTMLElement, title:string, type:number, settings:HeatSettings, tone, commit, leave, setAside) {
  const plunge = prepareQuench(type)
  const {low, high, safeLow, safeHigh} = bands(settings)
  const dialog = document.createElement('dialog')
  dialog.id = 'heat'
  dialog.onkeydown = e => {
    if(e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault()
  }
  dialog.oncancel = e => e.preventDefault()
  dialog.innerHTML = `
    <small>HEAT TREATMENT</small>
    <h2>${title} · Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><em></em><i></i><strong>▲</strong></div>
    <p role="status"><span class="forgeKeys">Drag</span><span class="forgePad" data-pad="RS">Turn</span> to inspect · Max ${ranks[settings.ceiling]}<br>Aim for gold. Outside the bronze band, the piece is lost.</p>
    <button class="primary" data-pad="A" autofocus>Heat Treat</button>
    <button class="setAside" data-pad="B">Set aside</button>`
  const view = dialog.querySelector<HTMLElement>('.metalView')
  const marker = dialog.querySelector('strong')
  const button = dialog.querySelector('button')
  const note = dialog.querySelector('p')
  const heading = dialog.querySelector('h2')
  const parent = stage.parentElement
  view.append(stage)
  stage.style.visibility = 'visible'
  dialog.style.setProperty('--ideal',low+'%')
  dialog.style.setProperty('--span',high-low+'%')
  dialog.style.setProperty('--safe',safeLow+'%')
  dialog.style.setProperty('--safe-span',safeHigh-safeLow+'%')
  document.body.append(dialog)
  dialog.showModal()
  let start:number, pausedAt:number | undefined, frame:number
  let resolved = false
  function close() {
    parent.prepend(stage)
    dialog.close()
    dialog.remove()
  }
  const aside = dialog.querySelector<HTMLButtonElement>('.setAside')!
  aside.onclick = () => {
    if (start !== undefined) return
    close()
    setAside()
  }
  padHandlers.set(dialog, input => {
    if (input?.press === 'b' && start === undefined) return aside.click()
    if (input?.press === (start !== undefined && !resolved ? 'rt' : 'a')) button.click()
  })
  function draw(position:number) {
    marker.style.left = position+'%'
    view.style.setProperty('--heat',String(position/100))
    dialog.classList.toggle('approaching', !resolved && position >= safeLow && position < low)
  }
  function finish(position:number) {
    if(resolved) return
    resolved = true
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange', visibility)
    draw(position)
    const result = score(position, settings)
    const early = result.reason === 'early'
    const distance = Math.abs(timeAt(position) - timeAt(early ? low : high))
    const feedback = result.reason === 'timeout' ? 'Time ran out' :
      result.reason === 'ideal' ? 'Right on target' :
      (early ? 'Early' : 'Late') + ' by ' + Math.ceil(distance) + ' ms'
    heading.textContent = result.label + (result.factor ? ' · '+ranks[result.grade] : ' · Piece lost')
    note.textContent = feedback + ' · ' + commit(position)
    view.classList.add('cooled')
    if (result.reason === 'timeout') {
      tone(110)
      setTimeout(() => tone(82.5), 130)
    } else void plunge()
    button.textContent = result.factor ? 'Continue to Grind' : 'Return to Design'
    button.dataset.pad = 'A'
    button.onclick = event => {
      if(event.detail > 1) return
      close()
      leave()
    }
  }
  function tick() {
    if(resolved || pausedAt !== undefined) return
    const position = progress(performance.now()-start)
    if (position >= 100) return finish(100)
    draw(position)
    frame = requestAnimationFrame(tick)
  }
  function visibility() {
    if(document.hidden && pausedAt === undefined) {
      pausedAt = performance.now()
      cancelAnimationFrame(frame)
    } else if(!document.hidden && pausedAt !== undefined) {
      start += performance.now() - pausedAt
      pausedAt = undefined
      tick()
    }
  }
  button.onclick = event => {
    aside.hidden = true
    start = event.timeStamp
    heading.textContent = title+' · Heating'
    note.innerHTML = 'The arrow speeds up. Watch for the glow.<br>Quench inside the gold band.'
    button.textContent = 'Quench'
    button.dataset.pad = 'RT'
    tone(196)
    // DOM timestamps share the performance clock, even when rendering delays dispatch.
    button.onclick = input => {
      if(pausedAt === undefined && input.detail < 2) finish(progress(input.timeStamp-start))
    }
    document.addEventListener('visibilitychange', visibility)
    visibility()
    tick()
  }
}

export const quench:Scorer<number> = (_,settings,position) => {
  const result=score(position,settings)
  return {
    score:Math.round(result.factor*100),
    reasons:[result.reason],
    disposition:result.factor?'continue':'scrap',
    gradeCap:result.grade,valueFactor:result.factor
  }
}
