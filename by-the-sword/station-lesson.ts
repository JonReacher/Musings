import type { Challenge, Stage } from './workpiece'
import { loadPortrait } from './conversation'
import './apprentice.css'

// Practice borrows the paid station's controls and scoring, never its workpiece.
export type Practice = {
  title: string
  portrait: 'master-teaching' | 'master-edge'
  settings: Challenge
  before: number
  after: number
  start: number
  replay: boolean
  guided: boolean
  leave: () => void
  pass: (section: number) => void
}

export function coach(dialog: HTMLDialogElement, lesson: Practice, stage: Stage, close: () => void) {
  const station = {hammer:'1 of 3 · Forging',quench:'2 of 3 · Heat treatment',grind:'3 of 3 · Grinding'}[stage]
  const action = {hammer:'Strike',quench:'Quench',grind:'Lift'}[stage]
  dialog.classList.add('training')
  dialog.querySelector('small')!.textContent = 'Lesson ' + station + ' · Scrap'
  const aside = dialog.querySelector<HTMLButtonElement>('.setAside')!
  aside.hidden = aside.disabled = !lesson.replay
  aside.textContent = 'Back to work'
  function leave() {
    if (!dialog.open) return
    close()
    lesson.leave()
  }
  aside.onclick = leave
  const panel = document.createElement('div')
  panel.className = 'coach'
  panel.innerHTML = `<div class="likeness"><img alt=""></div>
    <div class="guidance"><div class="teacherName">Master Blacksmith</div>
      <blockquote id="lessonTip" aria-live="polite"></blockquote>
      <div class="bands">${action} window · ${lesson.before} ms → ${lesson.after} ms</div></div>`
  const advance = document.createElement('button')
  advance.className = 'lessonAction'
  advance.dataset.pad = 'A'
  advance.hidden = true
  dialog.insertBefore(advance,aside)
  loadPortrait(panel, lesson.portrait)
  dialog.append(panel)
  dialog.setAttribute('aria-describedby','lessonTip')
  const quote = panel.querySelector('blockquote')!
  let retry = false
  function say(message: string) {
    const next = '“' + message + '”'
    if (quote.textContent !== next) quote.textContent = next
  }

  // Leave the marker and feedback in place until the player acknowledges it.
  // Save each good section before the button appears, including the last one.
  function review(index: number, success: boolean, message: string, resume: () => void, next?: string) {
    if (!advance.hidden) return
    if (success) lesson.pass(index)
    say(message)
    loadPortrait(panel,stage === 'hammer' ? (success?'master-proud':'master-wry') :
      (success?'master-edge-proud':'master-edge-wry'))
    const done = success && !next
    retry = !success
    if (done) aside.hidden = true
    advance.textContent = !success ? 'Try again' : next ?? (!lesson.guided ? 'Back to work' :
      {hammer:'Finish lesson · Back to the workshop',quench:'Next lesson · Grinding',grind:'Finish forging lessons'}[stage])
    advance.hidden = false
    advance.focus()
    advance.onclick = event => {
      if (!dialog.open || advance.hidden || event.detail > 1) return
      if (done) return leave()
      advance.hidden = true
      loadPortrait(panel,lesson.portrait)
      resume()
    }
  }
  function handle(press?: string) {
    if (press === 'b') {
      aside.click()
      return true
    }
    if (advance.hidden) return false
    if (press === 'a' || (press === 'x' && retry)) advance.click()
    return true
  }
  return {say, review, handle, reviewing:()=>!advance.hidden}
}
