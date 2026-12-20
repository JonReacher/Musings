import { drawLength } from './forge-specs'
import { padHandlers } from './gamepad'
import { confirmAction } from './pad-dialog'
import { cue, hammer, inspect, pattern, recoveryMs, zones, type Trace } from './hammer'
import { ranks } from './craft'
import { soundEnabled } from './soundtrack'
import { coach, type Practice } from './station-lesson'
import type { Workpiece } from './workpiece'
import './hammer.css'

export function anvil(piece: Workpiece, title: string, commit: (trace: Trace) => void, setAside: () => void) {
  openAnvil({piece,commit}, title, setAside)
}

export function practiseHammer(lesson: Practice) {
  openAnvil({lesson}, lesson.title, lesson.leave)
}

type AnvilJob = {piece: Workpiece; commit: (trace: Trace) => void} | {lesson: Practice}

function openAnvil(job: AnvilJob, title: string, setAside: () => void) {
  const lesson = 'lesson' in job ? job.lesson : undefined
  const settings = 'piece' in job ? job.piece.challenges.hammer : job.lesson.settings
  const plan = pattern(settings, 'piece' in job ? job.piece.type : 3)
  const trace: Trace = { strikes: [] }
  const dialog = document.createElement('dialog')
  dialog.id = 'anvil'
  dialog.setAttribute('aria-labelledby', 'anvil-title')
  dialog.innerHTML = `
    <small>THE ANVIL · 1 OF 3</small>
    <h2 id="anvil-title"></h2>
    <p>Strike <span class="forgeKeys">with Space</span><span class="forgePad" data-pad="RT"></span> as the line crosses the bracket.<br>${lesson?'':'Zones advance automatically. '}<span class="forgeKeys">Use 1–3 to switch zones.</span><span class="forgePad" data-pad="LS">Change zone</span></p>
    <div class="work" aria-hidden="true">
      <div class="blank"></div>
      <div class="impact"></div>
      <svg class="smithHammer" viewBox="0 0 144 80">
        <defs>
          <linearGradient id="haft" x2="0" y2="1">
            <stop stop-color="#573018"/><stop offset=".27" stop-color="#e3aa5c"/>
            <stop offset=".48" stop-color="#a9612b"/><stop offset="1" stop-color="#341c13"/>
          </linearGradient>
          <linearGradient id="head" x2="1" y2=".15">
            <stop stop-color="#3d4145"/><stop offset=".13" stop-color="#acb5b6"/>
            <stop offset=".25" stop-color="#616164"/><stop offset=".7" stop-color="#42454a"/>
            <stop offset=".82" stop-color="#27272b"/><stop offset="1" stop-color="#90979a"/>
          </linearGradient>
        </defs>
        <path d="M2 32Q70 33 133 29Q143 29 141 47Q72 43 2 46Z" fill="url(#haft)" stroke="#341a12"/>
        <path d="M40 34L136 32M34 39L130 36M32 43L128 42" stroke="#562e18" opacity=".48"/>
        <path d="M100 32l4 13m4-13 4 13m4-13 4 13m4-13 4 13m4-13 4 13" stroke="#49291a" stroke-width="5"/>
        <path d="M7 14L10 6H36L40 14L37 27L40 31V48L36 52L41 68L37 75H6L2 68L7 52L4 48V31L8 27Z" fill="url(#head)" stroke="#181717" stroke-width="2"/>
        <path d="M7 14L10 6H36L40 14ZM4 31L8 27H37L40 31ZM7 52H36L40 48L4 48Z" fill="#adaca1" opacity=".7"/>
        <path d="M3 68H41L37 75H6Z" fill="#e89652"/><path d="M6 74H37M10 7H35" stroke="#ffdfab" stroke-width="2"/>
        <path d="M13 38l5-4 5 4-5 4Z" fill="#c89c55" stroke="#352f29"/>
      </svg>
    </div>
    <div class="zones">${zones.map((name,i)=>`
      <button><b><em class="forgeKeys">${i+1} · </em>${name}</b><span></span></button>`).join('')}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" data-pad="RT" autofocus>Strike</button>
    <button class="redo" data-pad="X" hidden></button>
    <button class="accept" data-pad="A" hidden></button>
    <button class="setAside" data-pad="B">Set aside</button>`
  dialog.querySelector('h2')!.textContent = title
  const buttons = [...dialog.querySelectorAll<HTMLButtonElement>('.zones button')]
  const marker = dialog.querySelector('strong')!
  const beat = dialog.querySelector<HTMLElement>('.beat')!
  beat.querySelector('i')!.style.width = plan.tolerance * 200 + '%'
  const note = dialog.querySelector<HTMLElement>('[role=status]')!
  const strike = dialog.querySelector<HTMLButtonElement>('.primary')!
  const redo = dialog.querySelector<HTMLButtonElement>('.redo')!
  const accept = dialog.querySelector<HTMLButtonElement>('.accept')!
  const tool = dialog.querySelector<SVGElement>('.smithHammer')!
  const flash = dialog.querySelector<HTMLElement>('.impact')!
  // Preload both takes so a swing never has to switch a player's source.
  const strikes = ['audio/hammer.wav?v=c4fe1e530d97', 'audio/hammer-molenbeek.wav?v=4bbd86d16dda'].map(src => {
    const audio = new Audio(src)
    audio.preload = 'auto'
    audio.preservesPitch = false
    return audio
  })
  let nextStrike = Math.random() < .5 ? 0 : 1
  const position = (zone: number) => (zone + .5) * 100 / 3 + '%'
  function swing(zone: number) {
    const left = position(zone)
    flash.style.left = left
    flash.animate([{opacity:0},{opacity:1,offset:.27},{opacity:0}], 200)
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tool.getAnimations().forEach(a => a.cancel())
      tool.animate([
        {left, transform:'rotate(34deg)'},
        {left, transform:'rotate(0deg)', offset:.24},
        {left, transform:'rotate(8deg)', offset:.42},
        {left:position(selected), transform:'rotate(34deg)'},
      ], {duration:240, easing:'linear'})
    }
    if (soundEnabled) {
      const take = strikes[nextStrike]
      nextStrike = 1 - nextStrike
      const clank = take.error ? strikes[nextStrike] : take
      clank.currentTime = 0
      clank.playbackRate = [.94, 1, 1.08][zone] * (.98 + Math.random() * .04)
      void clank.play().catch(() => {})
    }
  }
  let selected = 0, start = performance.now(), frame = 0
  let paused: number | undefined
  let finishing = false
  function select(index: number) {
    if (finishing) return
    selected = index
    tool.style.left = position(index)
    buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(i === selected)))
    strike.textContent = 'Strike · ' + zones[selected]
  }
  buttons.forEach((b,i) => b.onclick = () => select(i))
  function draw() {
    marker.style.transform = 'translateX(' + cue(performance.now() - start, plan.sweep) * 100 + '%)'
    frame = requestAnimationFrame(draw)
  }
  function visibility() {
    if (document.hidden) paused = performance.now()
    else if (paused !== undefined) {
      start += performance.now() - paused
      paused = undefined
    }
  }
  function render(advance = false) {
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
      if (advance && counts[selected] >= plan.targets[selected]) {
        const next = [1,2].map(n => (selected + n) % zones.length)
          .find(i => counts[i] < plan.targets[i])
        if (next !== undefined) select(next)
      }
      const last = timing.at(-1)
      if (lesson) {
        note.textContent = last === undefined ? 'Practice · One strike on the base' :
          selected !== 0 ? 'Strike on the ' + zones[selected].toLowerCase() :
          last === 1 ? 'On beat' : last ? 'Near beat' : 'Off beat'
        return last
      }
      note.textContent = trace.replace !== undefined ? 'One replacement strike remaining.' :
        timing.length + ' / ' + plan.count + ' strikes' +
        (last === undefined ? '' : ' · ' + (last === 1 ? 'On beat' : last ? 'Near beat' : 'Off beat'))
      return
    }
    if (!('piece' in job)) return
    const {piece} = job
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
  // Keyboard and pointer events carry the time of the action, even when
  // rendering delayed dispatch. A pad press is timed at the poll itself.
  function hit(now = performance.now()) {
    const elapsed = now - start
    if (finishing || paused !== undefined || strike.hidden || elapsed < recoveryMs) return
    const zone = selected
    trace.strikes.push({ zone, elapsed })
    start = now
    const timing = render(true)
    swing(zone)
    if (lesson) {
      // Leave the impact and the actual position visible through the rebound.
      finishing = true
      cancelAnimationFrame(frame)
      const position = cue(elapsed, plan.sweep)
      marker.style.transform = 'translateX(' + position * 100 + '%)'
      const onBeat = timing === 1
      const feedback = zone !== 0 ? 'That’s the ' + zones[zone].toLowerCase() + '. Select the base, by the guard. That’s where we need the iron thinned.' :
        onBeat ? 'There. Hear that ring? Next time, let it come back the same way.' :
        position < .5 ? 'Left of the bracket. Give the head time to rise before you bring it down.' :
        'Right of the bracket. You’re steering it all the way down. Let its weight do the work.'
      window.setTimeout(() => {
        close()
        lesson.finish(zone === 0 && onBeat, feedback)
      }, 250)
    }
  }
  const aside = dialog.querySelector<HTMLButtonElement>('.setAside')!
  if (lesson) {
    const say = coach(dialog, lesson, 'hammer')
    say('One blow on the base, by the guard. Let the hammer rise. Strike as the white line crosses the gold bracket.')
    aside.onclick = () => {
      if (finishing) return
      close()
      setAside()
    }
  } else aside.onclick = () => confirmAction('Set the piece aside? Your next attempt starts at the first hammer strike.', () => {
    close()
    setAside()
  })
  padHandlers.set(dialog, input => {
    if (!input) return
    const {press, direction} = input
    if (press === 'b') return aside.click()
    if (strike.hidden) {
      if (press === 'x' && !redo.hidden) redo.click()
      if (press === 'a' && 'piece' in job) {
        if (hammer(job.piece, settings, trace).disposition === 'scrap')
          confirmAction('Scrap this piece and lose the materials?', () => accept.click())
        else accept.click()
      }
    } else if (press === 'rt') hit()
    else if (direction) select((selected + Math.sign(direction) + buttons.length) % buttons.length)
  })
  strike.onclick = e => hit(e.timeStamp)
  dialog.oncancel = e => {
    e.preventDefault()
    if (lesson) aside.click()
  }
  dialog.onkeydown = e => {
    e.stopPropagation()
    if (e.repeat && [' ', 'Enter'].includes(e.key)) return e.preventDefault()
    if (strike.hidden || e.altKey || e.ctrlKey || e.metaKey) return
    if (e.key === ' ') {
      e.preventDefault()
      hit(e.timeStamp)
    } else if (/^[123]$/.test(e.key)) select(Number(e.key) - 1)
  }
  function close() {
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange', visibility)
    dialog.close()
    dialog.remove()
  }
  accept.onclick = () => {
    if (accept.hidden || !dialog.open || !('piece' in job)) return
    close()
    job.commit(trace)
  }
  document.addEventListener('visibilitychange', visibility)
  document.body.append(dialog)
  select(0)
  render()
  dialog.showModal()
  draw()
}
