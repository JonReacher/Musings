import type { Challenge, Stage } from './workpiece'
import { loadPortrait } from './conversation'
import './apprentice.css'

// A practice run supplies the challenge and a reply, never a paid workpiece.
export type Practice = {
  title: string
  portrait: 'master-teaching' | 'master-edge'
  settings: Challenge
  before: number
  after: number
  leave: () => void
  finish: (success: boolean, message: string) => void
}

export type QuenchPractice = Omit<Practice,'finish'> & {
  learn: () => boolean
  retry: () => void
}

export function coach(dialog: HTMLDialogElement, lesson: Practice | QuenchPractice, stage: Stage) {
  const station = {hammer:'The anvil',quench:'Heat treatment',grind:'Grinding wheel'}[stage]
  const action = {hammer:'Strike',quench:'Quench',grind:'Lift'}[stage]
  dialog.classList.add('training')
  dialog.querySelector('small')!.textContent = station + ' · Practice on scrap'
  dialog.querySelector('.setAside')!.textContent = 'Later'
  const panel = document.createElement('div')
  panel.className = 'coach'
  panel.innerHTML = `<div class="likeness"><img alt=""></div>
    <div class="guidance"><div class="teacherName">Master Blacksmith</div>
      <blockquote id="lessonTip" aria-live="polite"></blockquote>
      <div class="bands">${action} window · ${lesson.before} ms → ${lesson.after} ms</div></div>`
  loadPortrait(panel, lesson.portrait)
  dialog.append(panel)
  dialog.setAttribute('aria-describedby','lessonTip')
  const quote = panel.querySelector('blockquote')!
  return (message: string, expression?: 'master-edge-proud' | 'master-edge-wry') => {
    if (expression) loadPortrait(panel, expression)
    const next = '“' + message + '”'
    if (quote.textContent !== next) quote.textContent = next
  }
}
