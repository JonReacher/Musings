import { shortBlade } from './craft'
import { soundEnabled } from './soundtrack'

let context: AudioContext | undefined
export function effectContext() {
  return context ??= new AudioContext()
}

const recordings = new Map<string, Promise<AudioBuffer | undefined>>()
function load(src: string) {
  if (!recordings.has(src)) {
    recordings.set(src, fetch(src).then(async response => {
      if (!response.ok) throw new Error(src)
      return effectContext().decodeAudioData(await response.arrayBuffer())
    }).catch(() => {
      // Let the next pass retry a failed download without delaying the smith.
      recordings.delete(src)
      return undefined
    }))
  }
  return recordings.get(src)!
}

// A new contact replaces any remaining quench tail. Invalidate pending starts
// too, so lifting before the first decode finishes cannot leave a loop running.
let generation = 0
let active: { source: AudioBufferSourceNode, gain: GainNode } | undefined
export function stopForgeSound() {
  generation++
  if (!active) return
  const { source, gain } = active
  active = undefined
  const now = source.context.currentTime
  gain.gain.setValueAtTime(1, now)
  gain.gain.linearRampToValueAtTime(0, now + .008)
  source.stop(now + .008)
}

function prepare(src: string, loopStart?: number) {
  if (soundEnabled && window.AudioContext) void load(src)
  return async () => {
    stopForgeSound()
    if (!soundEnabled || !window.AudioContext || document.hidden) return
    const turn = generation
    const ctx = effectContext()
    const [buffer] = await Promise.all([load(src), ctx.resume().catch(() => {})])
    if (!buffer || turn !== generation || !soundEnabled || document.hidden || ctx.state !== 'running') return
    const source = ctx.createBufferSource(), gain = ctx.createGain()
    source.buffer = buffer
    if (loopStart !== undefined) {
      source.loop = true
      source.loopStart = loopStart
    }
    source.connect(gain).connect(ctx.destination)
    active = { source, gain }
    source.onended = () => {
      if (active?.source === source) active = undefined
      gain.disconnect()
    }
    source.start()
  }
}

export function prepareQuench(type: number) {
  // The current polearm designs are leaf and winged spears.
  return prepare(type === 2 || shortBlade(type)
    ? 'audio/quench-knife.wav?v=3ccf6843f8ed'
    : 'audio/quench-metal.wav?v=df4c37a7cac3')
}

// Play the contact once, then loop the crossfaded wet stone until lift.
export const prepareGrind = () => prepare('audio/grindstone.wav?v=63cc736494be', .85)
