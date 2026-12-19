import { drawLength } from './forge-specs'
import { padHandlers } from './gamepad'
import { confirmAction } from './pad-dialog'
import { cue, hammer, inspect, pattern, recoveryMs, zones, type Trace } from './hammer'
import { ranks } from './craft'
import type { Workpiece } from './workpiece'
import './hammer.css'

export function anvil(piece: Workpiece, title: string, commit: (trace: Trace) => void, setAside: () => void) {
  const settings = piece.challenges.hammer
  const plan = pattern(settings, piece.type)
  const trace: Trace = { strikes: [] }
  const dialog = document.createElement('dialog')
  dialog.id = 'anvil'
  dialog.setAttribute('aria-labelledby', 'anvil-title')
  dialog.innerHTML = `
    <small>THE ANVIL · 1 OF 3</small>
    <h2 id="anvil-title"></h2>
    <p>Select a zone (1–3). Strike (Space) as the line crosses the bracket. Fill each zone to its target.</p>
    <div class="blank" aria-hidden="true"></div>
    <div class="zones">${zones.map((name,i)=>`
      <button><b>${i+1} · ${name}</b><span></span></button>`).join('')}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" autofocus>Strike</button>
    <button class="redo" hidden></button>
    <button class="accept" hidden></button>
    <button class="setAside">Set aside</button>`
  dialog.querySelector('h2')!.textContent = title
  const buttons = [...dialog.querySelectorAll<HTMLButtonElement>('.zones button')]
  const marker = dialog.querySelector('strong')!
  const beat = dialog.querySelector<HTMLElement>('.beat')!
  beat.querySelector('i')!.style.width = plan.tolerance * 200 + '%'
  const note = dialog.querySelector<HTMLElement>('[role=status]')!
  const strike = dialog.querySelector<HTMLButtonElement>('.primary')!
  const redo = dialog.querySelector<HTMLButtonElement>('.redo')!
  const accept = dialog.querySelector<HTMLButtonElement>('.accept')!
  let selected = 0, start = performance.now(), frame = 0
  let paused: number | undefined
  function select(index: number) {
    selected = index
    buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(i === selected)))
    strike.textContent = 'Strike · ' + zones[selected]
  }
  buttons.forEach((b,i) => b.onclick = () => select(i))
  function draw() {
    marker.style.left = cue(performance.now() - start, plan.sweep) * 100 + '%'
    frame = requestAnimationFrame(draw)
  }
  function visibility() {
    if (document.hidden) paused = performance.now()
    else if (paused !== undefined) {
      start += performance.now() - paused
      paused = undefined
    }
  }
  function render() {
    const { counts, timing } = inspect(plan, trace)
    const review = timing.length === plan.count
    buttons.forEach((b,i) => {
      const n = counts[i], goal = plan.targets[i]
      b.querySelector('span')!.textContent = n + '/' + goal + ' · ' +
        (n < goal ? 'Low' : n > goal ? 'High' : 'On target')
      b.disabled = review
    })
    strike.hidden = beat.hidden = review
    accept.hidden = !review
    redo.hidden = true
    if (!review) {
      const last = timing.at(-1)
      note.textContent = trace.replace !== undefined ? 'One replacement strike remaining.' :
        timing.length + ' / ' + plan.count + ' strikes' +
        (last === undefined ? '' : ' · ' + (last === 1 ? 'On beat' : last ? 'Near beat' : 'Off beat'))
      return
    }
    accept.focus()
    cancelAnimationFrame(frame)
    const result = hammer(piece, settings, trace)
    const verdict = result.disposition === 'scrap' ? 'Scrap' :
      'Max ' + ranks[Math.min(settings.ceiling, result.gradeCap ?? 3)]
    const feedback = result.reasons.map(reason => {
      if (reason === 'off-beat') return 'Off beat'
      if (reason === 'even') return 'Even and on beat'
      return reason[0].toUpperCase() + reason.slice(1).replace('-', ' ')
    })
    if (piece.plan && result.disposition !== 'scrap') {
      const length = drawLength(piece.type, piece.parts, piece.plan, result)
      feedback.push('Drawn to ' + length + ' cm of ' + piece.plan.values[0] + ' cm planned')
    }
    note.textContent = [result.score + '/100', verdict, ...feedback].join(' · ')
    accept.textContent = result.disposition === 'scrap' ? 'Scrap · materials lost' : 'Commit & continue to Quench'
    // Prefer the worst-timed surplus strike. If already even, fix rhythm.
    if (trace.replace !== undefined) return
    const surplus = counts.some((n,i) => n > plan.targets[i])
    let index = -1
    trace.strikes.forEach(({zone}, i) => {
      if (surplus && counts[zone] <= plan.targets[zone]) return
      if (index < 0 || timing[i] < timing[index]) index = i
    })
    if (surplus || timing[index] < 1) {
      const zone = trace.strikes[index].zone
      redo.hidden = false
      redo.textContent = 'Redo one ' + zones[zone] + ' strike'
      redo.onclick = () => {
        trace.replace = index
        select(surplus ? counts.findIndex((n,i) => n < plan.targets[i]) : zone)
        start = performance.now()
        render()
        draw()
        strike.focus()
      }
    }
  }
  function hit() {
    const now = performance.now(), elapsed = now - start
    if (paused !== undefined || strike.hidden || elapsed < recoveryMs) return
    trace.strikes.push({ zone: selected, elapsed })
    start = now
    render()
  }
  const aside = dialog.querySelector<HTMLButtonElement>('.setAside')!
  aside.onclick = () => confirmAction('Set the piece aside? Your next attempt starts at the first hammer strike.', () => {
    close()
    setAside()
  })
  padHandlers.set(dialog, input => {
    if (!input) return
    const {press, direction} = input
    if (press === 'b') return aside.click()
    if (strike.hidden) {
      if (press === 'x' && !redo.hidden) redo.click()
      if (press === 'a') {
        if (hammer(piece, settings, trace).disposition === 'scrap')
          confirmAction('Scrap this piece and lose the materials?', () => accept.click())
        else accept.click()
      }
    } else if (press === 'rt') hit()
    else if (direction) select((selected + Math.sign(direction) + buttons.length) % buttons.length)
  })
  strike.onclick = hit
  dialog.oncancel = e => e.preventDefault()
  dialog.onkeydown = e => {
    e.stopPropagation()
    if (e.repeat && [' ', 'Enter'].includes(e.key)) return e.preventDefault()
    if (strike.hidden || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key === ' ') {
      e.preventDefault()
      hit()
    } else if (/^[123]$/.test(e.key)) select(Number(e.key) - 1)
  }
  function close() {
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange', visibility)
    dialog.close()
    dialog.remove()
  }
  accept.onclick = () => {
    if (accept.hidden || !dialog.open) return
    close()
    commit(trace)
  }
  document.addEventListener('visibilitychange', visibility)
  document.body.append(dialog)
  select(0)
  render()
  dialog.showModal()
  draw()
}
