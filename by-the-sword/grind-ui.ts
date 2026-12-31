import { finishTime, forecast } from './shift'
import { measure } from './forge-specs'
import { prepareGrind, stopForgeSound } from './forge-audio'
import { confirmAction } from './pad-dialog'
import { padHandlers } from './gamepad'
import {
  alignment, drift, grind, improvementLimit, inspectPass, wheelBands, onTarget, reworkOffer, stockPass, reworkStock,
  sections, step, sweepMs, timing, type Pass, type Trace,
} from './grind'
import { coach, type Practice } from './station-lesson'
import type { Shop } from './smithy'
import type { StageResult } from './workpiece'
import type { Piece } from './career'
import { bevelDegrees, grindScene } from './grind-scene'
import './grind.css'

function diagnosis(reasons: string[], section: string) {
  const has = (code: string) => reasons.includes(section.toLowerCase() + '-' + code)
  return [
    has('angle-low') && has('angle-high') ? 'angle unsteady' :
      has('angle-low') ? 'angle low' : has('angle-high') ? 'angle high' : '',
    has('early') ? 'ended early' : has('late') ? 'ended late' : '',
  ].filter(Boolean).join(', ') || 'steady'
}

function summary(result: StageResult, includeSections = true) {
  const { score, reasons } = result
  const grade = score >= 90 ? 'Excellent' : score >= 75 ? 'Good' : score >= 50 ? 'Fair' : 'Rough'
  const lines = ['Edge ' + score + '/100', grade]
  if (includeSections) lines.push(...sections.map(name => name + ' ' + diagnosis(reasons, name)))
  if (reasons.includes('uneven')) lines.push('Uneven edge')
  const redo = sections.find(name => reasons.includes('reworked-' + name.toLowerCase()))
  if (redo) {
    const original = reasons.filter(r => r.startsWith('first-')).map(r => r.slice(6))
    lines.push(redo + ' reworked (was ' + diagnosis(original, redo) + ')')
    if (reasons.includes('limited')) lines.push('Gain capped at +' + improvementLimit)
  }
  return lines.join(' · ')
}

export function edgeAppraisal(result?: StageResult) {
  return result?.reasons && !result.reasons.includes('automatic') ?
    '<p class="edge-report">' + summary(result) + '</p>' : ''
}

export function edgeReply(result?: StageResult) {
  if (!result?.reasons || result.reasons.includes('automatic')) return ''
  if (result.score >= 90) return ' The edge is even from base to tip.'
  const name = sections.find(s => diagnosis(result.reasons, s) !== 'steady')
  if (!name) return ' I can still see where the edge was reworked.'
  const has = (fault: string) => result.reasons.includes(name.toLowerCase() + '-' + fault)
  const where = ' at the ' + name.toLowerCase()
  return has('early') ? ' The edge looks rushed' + where + '.' :
    has('late') ? ' You lingered too long' + where + '.' :
    ' The angle wanders' + where + '.'
}

// Round away from the band outside it so the readout never says “55 · Late”.
const readout = (n: number, half = 5) =>
  onTarget(n, half) ? Math.round(n) : n < 50 ? Math.floor(n) : Math.ceil(n)

const gauge = (key: string, label: string) => `
  <div class="readout">${label}<span class="${key}-text"></span></div>
  <div class="gauge"><b class="${key}"></b></div>`

export function returnToWheel(state, item, changed: (message:string)=>void) {
  const offer = stockPass(state.shop,item)
  if (!offer?.eligible) return
  wheel(state.shop,offer.text,trace=>{
    if (trace.rework && reworkStock(state,item,trace.rework))
      changed('#'+item.id+' · '+item.quality+' · Edge '+item.results.grind.score+'/100 · Extra pass used')
  },()=>{},{...offer,piece:item})
}

type SinglePass = Pick<NonNullable<ReturnType<typeof stockPass>>, 'settings'|'passes'|'section'> & {piece:Piece; restoring?:true}

export function wheel(shop: Shop, title: string, commit: (trace: Trace) => void, setAside: () => void,
  retry?: SinglePass) {
  openWheel({shop,commit,retry}, title, setAside)
}

export function practiseWheel(lesson: Practice) {
  openWheel({lesson}, lesson.title, lesson.leave)
}

type WheelJob = {shop: Shop; commit: (trace: Trace) => void; retry?: SinglePass} | {lesson: Practice}

function openWheel(job: WheelJob, title: string, setAside: () => void) {
  const lesson = 'lesson' in job ? job.lesson : undefined
  const retry = 'shop' in job ? job.retry : undefined
  const settings = 'shop' in job ? retry?.settings ?? job.shop.pending[0].challenges.grind : job.lesson.settings
  const sweep = sweepMs(settings), bands = wheelBands(settings)
  const {angle:angleHalf, lift:liftHalf, bronzeAngle, bronzeLift} = bands
  const range = bevelDegrees(50-angleHalf) + '–' + bevelDegrees(50+angleHalf) + '°'
  const trace: Trace = { passes: retry?.passes ?? [] }
  const dialog = document.createElement('dialog')
  dialog.id = 'grind'
  dialog.setAttribute('aria-labelledby', 'wheel-title')
  dialog.innerHTML = `
    <small>Grinding wheel · 3 of 3</small>
    <h2 id="wheel-title"></h2>
    <div class="passes">${sections.map(s => '<div>' + s + '<span></span></div>').join('')}</div>
    <div class="scene forgeView"></div>
    <div class="play">
      ${gauge('angle', 'Bevel · ' + range)}${gauge('time', 'Lift')}
      <p><span class="forgeKeys">Use ← / →</span><span class="forgePad" data-pad="LS">Use</span> to steer. Hold <span class="forgeKeys">Space or Contact</span><span class="forgePad" data-pad="RT"></span> and release at 50 on Lift. Aim for gold.</p>
      <div class="keys">
        <button data-pad="LS" aria-label="Lower angle">←</button>
        <button class="primary" data-pad="RT" autofocus>Contact</button>
        <button data-pad="LS" aria-label="Raise angle">→</button>
      </div>
    </div>
    <p role="status"></p>
    <button class="redo" data-pad="X" hidden></button>
    <button class="accept primary" data-pad="A" hidden>Finish &amp; stock</button>
    <button class="setAside" data-pad="B">Set aside</button>`
  const find = (selector: string) => dialog.querySelector<HTMLElement>(selector)!
  find('h2').textContent = title
  const rows = [...dialog.querySelectorAll<HTMLElement>('.passes div')]
  const play = find('.play'), note = find('[role=status]')
  const angleBar = find('.angle'), timer = find('.time')
  const piece = 'shop' in job ? retry?.piece ?? job.shop.pending[0] : 'scrap'
  const view = grindScene(find('.scene'), bands, piece)
  const grindSound = prepareGrind()
  function paintBands(bar:HTMLElement, gold:number, bronze:number) {
    bar.parentElement!.style.setProperty('--inset', (50 - gold) + '%')
    bar.parentElement!.style.setProperty('--bronze', (50 - bronze) + '%')
  }
  paintBands(angleBar,angleHalf,bronzeAngle)
  paintBands(timer,liftHalf,bronzeLift)
  const angleText = find('.angle-text'), timeText = find('.time-text')
  const [left, contact, right, redo, accept] = dialog.querySelectorAll('button')
  let section = 0, angle = 0, start = 0, frame = 0
  let holding: number | 'space' | 'pad' | undefined
  let pass: Pass
  const teacher = lesson && coach(dialog,lesson,'grind',close)
  function guide() {
    if (!teacher) return
    const aligned = onTarget(angle,bronzeAngle)
    contact.disabled = !aligned
    const direction = drift(section)
    const aim = direction > 0 ? '18°' : '22°'
    const start = 50 - direction * step
    teacher.say(aligned ?
      (angle === start ? 'Hold Contact here. Let the bevel drift and let go when Lift reaches 50.' :
        'For a clean edge, start at ' + aim + ' and let go when Lift reaches 50. Bronze will do, but it costs quality.') :
      (angle < 45 ? 'Raise' : 'Lower') + ' the spine until the angle sits in gold. Aim for ' + aim + ' on this pass.')
    note.textContent = sections[section] + (aligned ? ' · Grind and lift' : ' · Set the bevel to ' + range)
  }

  function draw(elapsed: number) {
    const position = timing(elapsed, sweep)
    const value = Math.max(0, Math.min(100, alignment(angle, section, position)))
    angleBar.style.transform = 'translateX(' + value + '%)'
    timer.style.transform = 'translateX(' + position + '%)'
    view.draw(section, value, holding !== undefined, elapsed, position)
    const degrees = bevelDegrees(value)
    const gold = onTarget(value,angleHalf)
    const shown = gold ? Math.round(degrees) : value < 50 ? Math.floor(degrees) : Math.ceil(degrees)
    const bevel = shown + '° · ' + (gold ? 'Aligned' : onTarget(value,bronzeAngle) ? 'Bronze' :
      value < 50 ? 'Raise →' : '← Lower')
    const time = readout(position, liftHalf) + ' · ' +
      (holding === undefined ? 'Ready' : onTarget(position, liftHalf) ? 'Lift now' :
        onTarget(position,bronzeLift) ? 'Bronze' : position < 50 ? 'Hold' : 'Late')
    if (angleText.textContent !== bevel) angleText.textContent = bevel
    if (timeText.textContent !== time) timeText.textContent = time
  }

  function prepare(index: number) {
    section = index
    angle = [30, 70, 25][section]
    play.hidden = false
    play.classList.remove('reviewing')
    redo.hidden = accept.hidden = true
    rows.forEach((row, i) => row.classList.toggle('current', i === section))
    rows[section].querySelector('span')!.textContent = drift(section) > 0 ? 'Drifts →' : '← Drifts'
    note.textContent = (trace.passes.length === sections.length ? 'Rework · ' : '') +
      sections[section] + ' pass · Adjust even while holding.'
    if (retry) note.textContent += retry.restoring ? ' Lift sends the work back to its owner.' : ' Lift commits this pass, even if worse.'
    guide()
    if (contact.disabled) (angle < 45 ? right : left).focus()
    else contact.focus()
    draw(0)
  }

  function review() {
    if (!('shop' in job)) return
    const {shop} = job, piece = shop.pending[0]
    draw(0)
    play.hidden = true
    rows[section].classList.remove('current')
    const result = grind(piece, settings, trace)
    note.textContent = summary(result, false)
    if (piece.plan) {
      const {values} = measure(piece.type, piece.parts, piece.material, piece.plan,
        {hammer: piece.results.hammer!, quench: piece.results.quench!, grind: result})
      note.textContent += ' · ' + values[1].toFixed(2) + ' kg · Balance ' + values[2] +
        ' cm from the ' + (piece.type === 4 ? 'hand' : 'guard')
    }
    accept.hidden = false
    accept.focus()
    const minutes = shop.pending.reduce((sum,p)=>sum+p.challenges.grind.minutes,0)
    accept.textContent = 'Finish & stock · '+forecast(shop,minutes+(trace.rework ? Math.ceil(minutes/2) : 0))
    if (trace.rework || result.score >= 90) return
    const offer = reworkOffer(shop, trace.passes)
    redo.hidden = false
    redo.disabled = !offer.eligible
    redo.textContent = 'Rework ' + sections[offer.section] + ' · +' + offer.minutes +
      ' min · ' + offer.stamina + ' stamina · Finish ' + finishTime(shop,minutes+offer.minutes)
    note.textContent += offer.eligible ?
      '. One retry replaces this pass, even if worse. Gain up to ' + improvementLimit + ' points.' :
      '. Too little stamina for rework.'
    redo.onclick = () => {
      if (!redo.hidden && !redo.disabled && !trace.rework) prepare(offer.section)
    }
  }

  function tick() {
    const elapsed = Math.max(0, performance.now() - start)
    draw(elapsed)
    frame = requestAnimationFrame(tick)
  }
  function begin(source: number | 'space' | 'pad', stamp: number) {
    if (play.hidden || teacher?.reviewing() || holding !== undefined || document.hidden || contact.disabled) return
    holding = source
    void grindSound()
    start = stamp
    pass = { angle, turns: [], lift: 0 }
    dialog.classList.add('holding')
    contact.textContent = 'Grinding'
    tick()
  }
  function turn(delta: number, stamp: number) {
    if (play.hidden || teacher?.reviewing() || document.hidden || angle + delta < 0 || angle + delta > 100) return
    const at = holding === undefined ? 0 : Math.max(0, stamp - start)
    if (at >= sweep) return
    angle += delta
    if (holding !== undefined) pass.turns.push({ at, delta })
    else guide()
    draw(at)
  }
  function stop() {
    stopForgeSound()
    holding = undefined
    cancelAnimationFrame(frame)
    dialog.classList.remove('holding')
    contact.textContent = 'Contact'
  }
  function interrupt() {
    if (holding === undefined) return
    stop()
    draw(0)
    guide()
    if (!contact.disabled) note.textContent = 'Contact interrupted. Hold again to restart this pass.'
  }
  function lift(source: number | 'space' | 'pad', stamp: number) {
    if (holding !== source) return
    if (document.hidden) return interrupt()
    stop()
    pass.lift = Math.max(0, stamp - start)
    if (retry && 'shop' in job) {
      close()
      job.commit({ passes:trace.passes, rework:pass })
      return
    }
    const result = inspectPass(pass, section, settings)
    if (teacher) {
      draw(pass.lift)
      play.classList.add('reviewing')
      const success = result.acceptable
      const grade = result.score === 100 ? 'Great' : 'Bronze'
      const position = timing(pass.lift,sweep)
      const liftGrade = onTarget(position,liftHalf) ? 'On target' : onTarget(position,bronzeLift) ? 'Bronze' :
        position < 50 ? 'Early' : 'Late'
      timeText.textContent = readout(position,liftHalf) + ' · ' + liftGrade
      const feedback = liftGrade === 'Early' ? 'A little early. Give it another breath. Wait for the lower line to reach gold.' :
        liftGrade === 'Late' ? 'Too late. You’ve taken too much off. Good thing it was my scrap.' :
        !success ? 'The spine slipped outside bronze during contact. Keep the bevel inside the bands for the whole pass.' :
        grade === 'Bronze' ? 'That’ll do. You passed in bronze. Keep both lines in gold for a finer edge.' :
        section === 0 ? 'Clean away. Mind the center now. The stone will pull the other way.' :
        section === 1 ? 'A steady hand. One more pass, right at the tip.' :
        'There’s the edge. One clean line from guard to point. You’ve earned your place at this bench.'
      rows[section].classList.toggle('passed',success)
      rows[section].querySelector('span')!.textContent = success ? grade : diagnosis(result.reasons,sections[section])
      const next = sections[section+1]
      note.textContent = sections[section] + (success ? ' · ' + grade + (next ? ' · ' + (section+1) + ' of 3' : ' · Lesson complete') : ' · Stay inside bronze or gold')
      teacher.review(section,success,feedback,()=>prepare(section+Number(success)),next && 'Next section · '+next)
      return
    }
    rows[section].querySelector('span')!.textContent = diagnosis(result.reasons, sections[section])
    if (trace.passes.length === sections.length) trace.rework = pass
    else trace.passes.push(pass)
    if (trace.passes.length < sections.length) prepare(trace.passes.length)
    else review()
  }

  const aside = find('.setAside')
  if (!lesson) aside.onclick = () => {
    interrupt()
    if (retry) {
      close()
      if (retry.restoring) setAside()
      return
    }
    confirmAction('Set the piece aside? Your next attempt starts at the first grinding pass.', () => {
      close()
      setAside()
    })
  }
  padHandlers.set(dialog, input => {
    if (!input) {
      if (holding === 'pad') interrupt()
      return
    }
    const {press, direction, lift: released} = input
    if (teacher?.handle(press)) return
    if (press === 'b') return aside.click()
    if (play.hidden) {
      if (press === 'x' && !redo.hidden) redo.click()
      if (press === 'a') accept.click()
      return
    }
    const now = performance.now()
    if (released) return lift('pad', now)
    if (Math.abs(direction) === 1) turn(direction * step, now)
    if (press === 'rt') begin('pad', now)
  })

  // Pointer capture keeps a lift outside the button, and a second finger can steer.
  contact.onpointerdown = e => {
    if (e.button !== 0 || holding !== undefined) return
    contact.setPointerCapture(e.pointerId)
    begin(e.pointerId, e.timeStamp)
  }
  contact.oncontextmenu = e => e.preventDefault()
  contact.onpointerup = e => lift(e.pointerId, e.timeStamp)
  contact.onlostpointercapture = e => { if (holding === e.pointerId) interrupt() }
  for (const button of [left, right]) {
    const delta = button === left ? -step : step
    button.onpointerdown = e => { if (e.button === 0) turn(delta, e.timeStamp) }
    button.onclick = e => { if (!e.detail) turn(delta, e.timeStamp) }
  }
  dialog.oncancel = e => {
    e.preventDefault()
    if (lesson || retry?.restoring) aside.click()
  }
  dialog.onkeydown = e => {
    e.stopPropagation()
    if (e.repeat && (e.key === ' ' || e.key === 'Enter')) return e.preventDefault()
    if (play.hidden || teacher?.reviewing() || e.altKey || e.ctrlKey || e.metaKey) return
    if (!['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) return
    e.preventDefault()
    if (e.key === ' ') begin('space', e.timeStamp)
    else turn(e.key === 'ArrowLeft' ? -step : step, e.timeStamp)
  }
  dialog.onkeyup = e => {
    if (e.key === ' ' && holding === 'space') {
      e.preventDefault()
      lift('space', e.timeStamp)
    }
  }
  window.addEventListener('blur', interrupt)
  document.addEventListener('visibilitychange', interrupt)
  function close() {
    view.dispose()
    stop()
    window.removeEventListener('blur', interrupt)
    document.removeEventListener('visibilitychange', interrupt)
    dialog.close()
    dialog.remove()
  }
  accept.onclick = () => {
    if (!dialog.open || accept.hidden || !('shop' in job)) return
    close()
    job.commit(trace)
  }
  document.body.append(dialog)
  dialog.showModal()
  if (retry) {
    find('small').textContent = retry.restoring ? 'Restoration · One pass' : 'Grinding wheel · One extra pass'
    aside.textContent = retry.restoring ? 'Return to letter' : 'Cancel rework'
    rows.forEach((row,i)=>row.querySelector('span')!.textContent = 'Kept')
  }
  if (lesson) rows.slice(0,lesson.start).forEach(row=>{
    row.classList.add('passed')
    row.querySelector('span')!.textContent = 'Passed'
  })
  prepare(lesson?.start ?? retry?.section ?? 0)
}
