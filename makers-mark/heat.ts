import { ranks } from './craft'
import './heat.css'

export const durationMs = 4400
const low = 52, high = 68
export function progress(ms:number) {
  const t = Math.min(1, Math.max(0, ms / durationMs))
  return 100 * t * (.3 + .7 * t)
}

export function score(position:number, ceiling:number) {
  const miss = Math.max(low - position, position - high)
  const band = miss <= 0 ? 0 : miss <= 7 ? 1 : miss <= 15 ? 2 : miss <= 25 ? 3 : 4
  return {
    label: ['Excellent','Good','Fair','Poor','Critical failure'][band],
    grade: Math.max(0, ceiling - [0,0,1,2,3][band]),
    factor: [1,.92,.85,.6,0][band],
    pitch: [784,587,440,262,110][band],
  }
}

export function treatment(stage:HTMLElement, title:string, ceiling:number, tone, commit, leave, practice=false) {
  const dialog = document.createElement('dialog')
  dialog.id = 'heat'
  dialog.onkeydown = e => { if(e.repeat && e.key === 'Enter') e.preventDefault() }
  dialog.oncancel = e => e.preventDefault()
  dialog.innerHTML = `
    <small>HEAT TREATMENT</small>
    <h2>${title} · Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><i></i><strong>▲</strong></div>
    <p role="status">Drag to inspect · Max ${ranks[ceiling]}<br>Select Heat Treat, then Quench in the gold band. ${practice?'You can retry for free.':'A wide miss loses the batch.'}</p>
    <button class="primary" autofocus>Heat Treat</button>`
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
  document.body.append(dialog)
  dialog.showModal()
  let start:number, frame:number
  function draw(position:number) {
    marker.style.left = position+'%'
    view.style.setProperty('--heat',String(position/100))
  }
  function begin() {
    heading.textContent = title+' · Heating'
    note.innerHTML = 'The arrow speeds up.<br>Quench inside the gold band.'
    button.textContent = 'Quench'
    tone(196)
    start = performance.now()
    button.onclick = () => finish(progress(performance.now()-start))
    tick()
  }
  function finish(position:number) {
    cancelAnimationFrame(frame)
    draw(position)
    const result = score(position, ceiling)
    const early = position < low
    if (practice && !result.factor) {
      heading.textContent = position >= 100 ? 'Time ran out' : early ? 'Too early' : 'Too late'
      note.textContent = 'Your practice materials are safe. Try again and select Quench when the arrow reaches gold.'
      button.textContent = 'Try again'
      button.onclick = begin
      return
    }
    heading.textContent = result.label + (result.factor ? ' · '+ranks[result.grade] : ' · Batch lost')
    note.textContent = (position >= 100 ? 'Time ran out' : position < low || position > high ?
      (early ? 'Too early' : 'Too late') : 'Right on target') + ' · ' + commit(result)
    view.classList.add('cooled')
    tone(result.pitch)
    setTimeout(()=>tone(result.pitch * (result.factor ? 1.5 : .75)),130)
    button.textContent = result.factor ? 'View Stock' : 'Return to Design'
    button.onclick = () => {
      parent.prepend(stage)
      dialog.close()
      dialog.remove()
      leave()
    }
  }
  function tick() {
    const p = progress(performance.now()-start)
    if (p >= 100) return finish(100)
    draw(p)
    frame = requestAnimationFrame(tick)
  }
  button.onclick = begin
}
