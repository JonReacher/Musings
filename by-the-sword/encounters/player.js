import { shot, timeMarks } from './poses.js'
import { clamp } from './math.js'
import { loadScene } from './models.js'
import { setupGPU } from './webgl.js'
import { setupSoft } from './software.js'
import { effects } from './effects.js'

export const duration = 4.04
// One instance owns one canvas. Playback knows nothing about rewards or saves.
export function createPlayer(
  stage,
  {
    base = 'assets/',
    sets = [0, 1, 2],
    weapon,
    onFrame = () => {},
    onEnd = () => {},
    sound = true,
    low = false,
  } = {},
) {
  const off = document.createElement('canvas'),
    view = stage.getContext('2d', { alpha: false })
  off.width = stage.width = 896
  off.height = stage.height = 504
  let scene,
    renderer,
    soft,
    film,
    clock = 0,
    playing = false,
    raf,
    closed = false,
    rate = 1
  let context, source, volume, origin
  const scores = []
  const assets = loadScene(base, sets, weapon)
  // Fetch only the cues for the requested venues. An unavailable audio device
  // or missing sound file should never prevent the player seeing the exchange.
  for (const id of new Set(sets.map((x) => Number(x !== 0)))) {
    const file = id ? 'combat.mp3' : 'tournament.mp3'
    scores[id] = fetch(base + file)
      .then((r) => r.arrayBuffer())
      .then(async (b) => {
        const decoder = new OfflineAudioContext(1, 1024, 44100)
        return decoder.decodeAudioData(b)
      })
      .catch(() => null)
  }
  const ready = assets.then((data) => {
    if (closed) return
    scene = { ...data, off, stage, view }
    if (!low)
      try {
        renderer = setupGPU(scene)
      } catch (e) {
        console.warn('Using software rendering', e)
      }
    if (!renderer) soft = setupSoft(scene)
  })
  function render(still = false) {
    if (closed || !film || !scene) return
    const frame = shot(film, clock, still)
    if (!renderer || !renderer(frame)) {
      renderer = null
      soft ??= setupSoft(scene)
      soft(frame, playing)
    }
    effects(stage, view, film, frame, clock)
    onFrame(clock, playing)
  }
  function silence() {
    if (source) {
      // Seeking or closing while decode is pending must also cancel a source
      // that has never started. Web Audio rejects stop() on such a node.
      if (origin) source.stop()
      source.disconnect()
    }
    source = volume = origin = null
  }
  async function audio() {
    try {
      context ??= new AudioContext({ latencyHint: 'interactive' })
      const node = (source = context.createBufferSource())
      const [buffer] = await Promise.all([scores[film.set ? 1 : 0], context.resume()])
      if (!buffer || node !== source || !playing || clock >= duration) return
      const fx = context.createGain()
      volume = context.createGain()
      volume.gain.value = sound ? 1 : 0
      node.connect(fx).connect(volume).connect(context.destination)
      const now = context.currentTime
      node.buffer = buffer
      node.playbackRate.value = rate
      // In these finishes the second swing draws a block or falls short.
      if (film.set && ['feint', 'reach'].includes(film.tech)) {
        for (const [t, v] of [
          [2.267, 1],
          [2.308, 0.09],
          [2.477, 0.09],
          [2.563, 1],
        ]) {
          if (clock >= t) fx.gain.value = v
          else fx.gain.linearRampToValueAtTime(v, now + (t - clock) / rate)
        }
      }
      node.start(now, clock)
      origin = { now, offset: clock }
    } catch {
      if (!closed) origin = null
    }
  }
  function pause() {
    playing = false
    cancelAnimationFrame(raf)
    silence()
  }
  function select(next, t = 0, still = false) {
    film = next
    seek(t, still)
  }
  function seek(t, still = false) {
    pause()
    clock = clamp(t, 0, duration)
    render(still)
  }
  function play() {
    if (!film || !scene || closed || playing) return
    if (clock >= duration) clock = 0
    playing = true
    rate = clamp(1 + (450 - film.recovery) * 0.00032, 0.968, 1.047)
    if (sound) audio()
    const initial = clock,
      started = performance.now()
    function frame() {
      if (!playing || closed) return
      let next = initial + (performance.now() - started) * 0.001 * rate
      if (origin && context.state === 'running') {
        const synced =
          origin.offset +
          (context.currentTime - origin.now - Math.min(0.06, context.outputLatency || 0.01)) * rate
        if (synced >= 0 && Math.abs(synced - next) < 0.6) next = synced + (renderer ? 0.006 : 0.016)
      }
      // Show contact once even if a slow frame would jump over it. Return
      // to the sound clock on the next frame without accumulating delays.
      for (const t of timeMarks)
        if (clock < t && next >= t - 0.005 && next < t + 0.103) {
          next = t + 0.005
          break
        }
      clock = clamp(next, clock, duration)
      if (clock >= duration) {
        pause()
        render()
        onEnd()
        return
      }
      render()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
  }
  function setSound(on) {
    sound = on
    if (volume) volume.gain.setTargetAtTime(on ? 1 : 0, context.currentTime, 0.005)
    else if (on && playing) {
      silence()
      audio()
    }
  }
  function dispose() {
    closed = true
    pause()
    context?.close().catch(() => {})
    if (!low) off.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
    renderer = soft = scene = null
  }
  return {
    ready,
    select,
    play,
    pause,
    seek,
    setSound,
    dispose,
    get playing() {
      return playing
    },
    get time() {
      return clock
    },
  }
}
