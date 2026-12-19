import { storage } from './storage'

const tracks = ['audio/bards-tale.mp3', 'audio/exploration.mp3']
const levels = { off: 0, faint: .11, soft: .24, full: .47 }
type Level = keyof typeof levels

export let soundEnabled = true
export let musicLevel: Level = 'soft'
try {
  soundEnabled = storage.getItem('makers-sound') !== 'off'
  const level = storage.getItem('makers-music')
  if (level && Object.hasOwn(levels, level)) musicLevel = level as Level
} catch { /* Settings still work for this visit. */ }

// Stream one recording at a time. The same player stays with the smith
// through the journal, Forge, timed stages and weapon inspection.
let player: HTMLAudioElement | undefined
let pausedFor: HTMLDialogElement | undefined

function createPlayer() {
  const audio = new Audio()
  let track = 0, failures = 0
  function nextTrack() {
    track = (track + 1) % tracks.length
    audio.src = tracks[track]
    playMusic()
  }
  audio.onended = nextTrack
  audio.onplaying = () => { failures = 0 }
  audio.onerror = () => {
    // Skip a missing recording, but don't keep requesting a broken playlist.
    if (++failures < tracks.length) nextTrack()
  }
  document.addEventListener('visibilitychange', playMusic)
  audio.src = tracks[track]
  return audio
}

export function playMusic() {
  if (!soundEnabled || !levels[musicLevel] || document.hidden || pausedFor) {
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
  dialog.addEventListener('close', () => {
    if (pausedFor !== dialog) return
    pausedFor = undefined
    if (player) playMusic()
  }, { once: true })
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
  player.onerror = player.onended = player.onplaying = null
  player.pause()
  player.removeAttribute('src')
  player.load()
  player = undefined
}
