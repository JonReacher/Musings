import { pauseMusicFor } from '../soundtrack'

export function mapMusic(button, label, dialog) {
  // Original, softly plucked strings. No audio context is created before a click.
  let audio,
    master,
    playing = false,
    melodyTimer,
    resumeScore
  function pluck(freq, delay, volume = 0.13, length = 1.7) {
    if (!playing) return
    const t = audio.currentTime + delay
    ;[1, 2, 3, 4].forEach((ratio, i) => {
      const osc = audio.createOscillator(),
        gain = audio.createGain()
      osc.frequency.value = freq * ratio
      osc.type = 'sine'
      gain.gain.setValueAtTime(0.00001, t)
      gain.gain.exponentialRampToValueAtTime(volume / [1, 3, 5, 12][i], t + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.00001, t + length / (i * 0.7 + 1))
      osc.connect(gain)
      gain.connect(master)
      osc.start(t)
      osc.stop(t + length + 0.06)
    })
  }
  function playDeparture() {
    ;[293.66, 440].forEach((f, i) => pluck(f, i * 0.14))
  }
  function playArrival() {
    ;[392, 493.88, 587.33, 784].forEach((f, i) => pluck(f, i * 0.14))
  }
  let bar = 0
  const air = [
    [146.83, 293.66, 440, 392, 329.63, 293.66, 220, 246.94],
    [130.81, 261.63, 329.63, 392, 523.25, 392, 329.63, 261.63],
    [98, 196, 293.66, 392, 493.88, 392, 293.66, 246.94],
    [110, 220, 329.63, 440, 392, 329.63, 293.66, 220],
    [146.83, 293.66, 440, 587.33, 659.26, 587.33, 493.88, 440],
    [130.81, 261.63, 392, 523.25, 493.88, 392, 329.63, 261.63],
    [110, 220, 329.63, 392, 440, 329.63, 261.63, 246.94],
    [146.83, 220, 293.66, 369.99, 440, 293.66, 0, 0],
  ]
  function playMusic() {
    air[bar++ % air.length].forEach((f, i) => {
      if (f) pluck(f, i * 0.51, i === 0 ? 0.125 : 0.075, i === 0 ? 3.6 : 2.1)
    })
    melodyTimer = setTimeout(playMusic, 4080)
  }
  button.onclick = async () => {
    if (!audio) {
      audio = new AudioContext()
      master = audio.createGain()
      master.connect(audio.destination)
    }
    await audio.resume()
    if (!button.isConnected || !dialog.open) return
    playing = !playing
    master.gain.setTargetAtTime(playing ? 0.75 : 0, audio.currentTime, 0.045)
    // Only the optional map tune takes over from the workshop score.
    if (playing) {
      resumeScore = pauseMusicFor(dialog)
      playMusic()
    } else {
      clearTimeout(melodyTimer)
      resumeScore()
    }
    label(button, playing ? 'Mute map music' : 'Play map music', playing ? 'sound' : 'muted')
    button.setAttribute('aria-pressed', String(playing))
  }

  return {
    playDeparture,
    playArrival,
    close() {
      clearTimeout(melodyTimer)
      audio?.close()
    },
  }
}
