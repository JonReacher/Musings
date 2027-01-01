import { storage } from './storage'

const levels = { off: 0, faint: .066, soft: .144, full: .282 }
type Level = keyof typeof levels

export let soundEnabled = true
export let musicLevel: Level = 'soft'
try {
  soundEnabled = storage.getItem('makers-sound') !== 'off'
  const level = storage.getItem('makers-music')
  if (level && Object.hasOwn(levels, level)) musicLevel = level as Level
} catch { /* Settings still work for this visit. */ }

// Both pieces share one stream so the browser can loop without another
// source change or play request at a song boundary.
let player: HTMLAudioElement | undefined
let pausedFor: HTMLDialogElement | undefined
let retry: ReturnType<typeof setTimeout> | undefined

function shouldPlay() {
  return soundEnabled && levels[musicLevel] > 0 && !document.hidden && !pausedFor
}

function createPlayer() {
  const audio = new Audio()
  audio.loop = true
  audio.onpause = () => {
    // Recover an interruption without waiting for the next menu gesture.
    // Recheck in case the smith muted or switched tracks during the delay.
    if (!audio.paused || audio.error || !shouldPlay() || retry !== undefined) return
    retry = setTimeout(() => {
      retry = undefined
      if (player === audio && audio.paused && shouldPlay()) playMusic()
    }, 250)
  }
  document.addEventListener('visibilitychange', playMusic)
  audio.src = 'audio/river-gate.mp3?v=027c0d2cb354'
  return audio
}

export function playMusic() {
  if (!shouldPlay()) {
    player?.pause()
    return
  }
  player ??= createPlayer()
  if (player.volume !== levels[musicLevel]) player.volume = levels[musicLevel]
  if (player.paused && !player.error) {
    // Browsers may require a click or key even after controller input.
    void player.play().catch(() => {})
  }
}

export function pauseMusicFor(dialog: HTMLDialogElement) {
  pausedFor = dialog
  player?.pause()
  function resume() {
    dialog.removeEventListener('close', resume)
    if (pausedFor !== dialog) return
    pausedFor = undefined
    if (player) playMusic()
  }
  dialog.addEventListener('close', resume)
  return resume
}

export function toggleSound() {
  soundEnabled = !soundEnabled
  playMusic()
  try { storage.setItem('makers-sound', soundEnabled ? 'on' : 'off') } catch {}
}

export function setMusicLevel(level: Level) {
  musicLevel = level
  playMusic()
  try { storage.setItem('makers-music', level) } catch {}
}

export function stopMusic() {
  if (!player) return
  document.removeEventListener('visibilitychange', playMusic)
  clearTimeout(retry)
  retry = undefined
  player.onpause = null
  player.pause()
  player.removeAttribute('src')
  player.load()
  player = undefined
}
