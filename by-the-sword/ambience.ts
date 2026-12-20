// Soft heel contact followed by a quieter sole settling. No looping footstep sample.
function footfall(ctx: AudioContext) {
  const buf = ctx.createBuffer(
    1,
    Math.ceil(ctx.sampleRate * 0.32),
    ctx.sampleRate,
  )
  const data = buf.getChannelData(0)
  const toe = 0.075 + Math.random() * 0.035
  let warm = 0,
    deep = 0,
    mid = 0,
    leather = 0,
    peak = 0
  const filter = (hz: number) =>
    1 - Math.exp((-Math.PI * 2 * hz) / ctx.sampleRate)
  const sole = filter(174 + Math.random() * 68),
    body = filter(126),
    upper = filter(470 + Math.random() * 100)
  for (let i = 0; i < data.length; i++) {
    const t = i / ctx.sampleRate,
      noise = Math.random() * 2 - 1
    warm += (noise - warm) * sole
    deep += (warm - deep) * body
    mid += (noise - mid) * upper
    leather += (mid - leather) * upper
    const press = (1 - Math.exp(-t * 74)) * Math.exp(-t * 17)
    const slide = Math.exp(-(((t - toe) / 0.054) ** 2))
    const gate = Math.min(
      1,
      t / 0.01,
      (data.length - i - 1) / (0.045 * ctx.sampleRate),
    )
    data[i] =
      gate *
      (deep * (press * 2.5 + 0.48 * slide) +
        (leather - warm) * (0.19 * slide + 0.34 * press))
    peak = Math.max(peak, Math.abs(data[i]))
  }
  const gain = (0.0285 + Math.random() * 0.006) / peak
  for (let i = 0; i < data.length; i++) data[i] *= gain
  return buf
}
export function ambience(
  enabled: () => boolean,
  sounds: import('./room').WorkshopDefinition['sounds'],
  signal: AbortSignal,
) {
  let ctx: AudioContext,
    bed: GainNode,
    rumble: GainNode,
    next = 0,
    index = 0
  let hearth: StereoPannerNode,
    street: StereoPannerNode,
    wind: GainNode,
    birds: GainNode | undefined,
    nextBell = 18,
    nextCreak = 9
  const steps: AudioBuffer[] = []
  let field: GainNode,
    snort: AudioBuffer,
    nextCall = 6
  function start() {
    if (!enabled() || !window.AudioContext) return
    if (ctx) {
      if (ctx.state === 'suspended') void ctx.resume()
      return
    }
    ctx = new AudioContext()
    const loop = ctx.createBuffer(1, ctx.sampleRate * 7, ctx.sampleRate),
      samples = loop.getChannelData(0)
    const bass = ctx.createBuffer(1, loop.length, ctx.sampleRate),
      coals = bass.getChannelData(0)
    let low = 0,
      pop = 0
    for (let k = 0; k < samples.length; k++) {
      const white = Math.random() * 2 - 1
      if (Math.random() < 0.000069) pop = 0.25 + Math.random() * 0.62
      pop *= 0.993
      low = low * 0.975 + white * 0.025
      coals[k] = low
      samples[k] = white * (0.011 + pop)
    }
    hearth = ctx.createStereoPanner()
    hearth.connect(ctx.destination)
    street = ctx.createStereoPanner()
    street.connect(ctx.destination)
    function play(buffer: AudioBuffer, out: AudioNode = hearth) {
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.loop = true
      const bus = ctx.createGain()
      bus.gain.value = 0
      source.connect(bus)
      bus.connect(out)
      source.start()
      return bus
    }
    bed = play(loop)
    rumble = play(bass)
    // Keep the stereo field recording separate from the distant market.
    // A slow or missing file must never hold up the other workshop sounds.
    async function loadBirds() {
      try {
        const response = await fetch('audio/birds.mp3', { signal })
        if (!response.ok) return
        const buffer = await ctx.decodeAudioData(await response.arrayBuffer())
        if (!signal.aborted) birds = play(buffer, ctx.destination)
      } catch { /* The room may have closed or the decoder may be unavailable. */ }
    }
    void loadBirds()
    const breeze = ctx.createBiquadFilter()
    breeze.type = 'lowpass'
    breeze.frequency.value = 510
    breeze.Q.value = 1.4
    breeze.connect(street)
    wind = play(bass, breeze)
    for (let i = 0; i < 10; i++) steps.push(footfall(ctx))
    // A pair of distant, breathy grunts beyond the paddock.
    field = ctx.createGain()
    field.gain.value = 0
    field.connect(street)
    snort = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const calls = snort.getChannelData(0)
    let phase = 0,
      breath = 0
    for (let i = 0; i < calls.length; i++) {
      const seconds = i / ctx.sampleRate,
        t = seconds < 0.49 ? seconds : seconds - 0.49
      const f =
        (seconds < 0.49 ? 107 : 91) +
        32 * Math.sin(t * 10) -
        48 * t +
        3 * Math.sin(94 * t)
      phase += (Math.PI * 2 * f) / ctx.sampleRate
      breath = 0.81 * breath + 0.19 * (Math.random() * 2 - 1)
      const contour = Math.sin(Math.PI * Math.min(1, t / 0.34)) ** 2
      const nasal =
        0.13 * Math.sin(phase * 2) +
        0.21 * Math.sin(phase * 4) +
        0.08 * Math.sin(phase * 5)
      calls[i] =
        contour *
        (nasal * (0.36 + 0.64 * Math.max(0, Math.sin(phase))) + breath * 0.34)
    }
  }
  function volume(value = 0, low = 0, birdsong = 0) {
    if (birds) {
      const level = enabled() && !document.hidden ? birdsong : 0
      birds.gain.setTargetAtTime(level, ctx.currentTime, level ? .35 : .04)
    }
    if (ctx && (!value || !enabled() || document.hidden))
      wind.gain.setTargetAtTime(0, ctx.currentTime, 0.08)
    if (ctx)
      rumble.gain.setTargetAtTime(
        enabled() && !document.hidden ? low : 0,
        ctx.currentTime,
        0.11,
      )
    if (ctx && (!value || !enabled() || document.hidden))
      field.gain.setTargetAtTime(0, ctx.currentTime, 0.04)
    if (ctx)
      bed.gain.setTargetAtTime(
        enabled() && !document.hidden ? value : 0,
        ctx.currentTime,
        0.065,
      )
  }
  document.addEventListener('visibilitychange', () => volume(), { signal })
  signal.addEventListener('abort', () => { void ctx?.close() }, { once: true })
  function update(contact, x, z, yaw) {
    if (!ctx) return
    const [hx, hz] = sounds.hearth, [sx, sz] = sounds.street
    const distance = Math.hypot(hx - x, hz - z)
    // Crackle carries across the shed. Low frequencies fade just beyond the hearth.
    volume(
      0.045 + 0.38 / (1 + distance),
      0.064 * Math.max(0, Math.min(1, (3.4 - distance) / 1.8)) ** 2,
      // The open yard carries more birdsong than the sheltered benches.
      .042 + .078 * Math.max(0, Math.min(1, (distance - 3) / 7)),
    )
    if (!enabled() || document.hidden) return
    const now = ctx.currentTime
    function pan(source: StereoPannerNode, dx: number, dz: number) {
      source.pan.setTargetAtTime(
        (0.81 * (dx * Math.cos(yaw) - dz * Math.sin(yaw))) /
          Math.max(1, Math.hypot(dx, dz)),
        now,
        0.12,
      )
    }
    pan(hearth, hx - x, hz - z)
    pan(street, sx - x, sz - z)
    wind.gain.setTargetAtTime(
      (0.016 + 0.008 * Math.sin(now * 0.48) + 0.005 * Math.sin(now * 0.79)) /
        (1 + 0.13 * Math.hypot(sx - x, sz - z)),
      now,
      0.32,
    )
    // A bell beyond the market. Upper partials decay faster than the hum.
    if (now > nextBell) {
      for (const [hz, level, decay] of [[246, .18, 3], [493, .14, 2.3], [589, .073, 1.6], [1011, .045, .7]]) {
        const partial = ctx.createOscillator(), envelope = ctx.createGain()
        partial.frequency.value = hz
        envelope.gain.setValueAtTime(0, now)
        envelope.gain.linearRampToValueAtTime(level, now + .022)
        envelope.gain.exponentialRampToValueAtTime(.0001, now + decay)
        partial.connect(envelope)
        envelope.connect(field)
        partial.start(now)
        partial.stop(now + decay)
      }
      nextBell = now + 62 + Math.random() * 48
    }
    if (now > nextCreak) {
      const wood = ctx.createOscillator(),
        envelope = ctx.createGain()
      wood.type = 'triangle'
      wood.frequency.setValueAtTime(172, now)
      wood.frequency.exponentialRampToValueAtTime(
        99 + Math.random() * 28,
        now + 0.41,
      )
      envelope.gain.setValueAtTime(0, now)
      envelope.gain.linearRampToValueAtTime(0.045, now + 0.11)
      envelope.gain.linearRampToValueAtTime(0, now + 0.49)
      wood.connect(envelope)
      envelope.connect(bed)
      wood.start()
      wood.stop(now + 0.51)
      nextCreak = now + 15 + Math.random() * 27
    }
    field.gain.setTargetAtTime(
      Math.max(0.004, Math.min(0.051, (distance - 4) * 0.006)),
      ctx.currentTime,
      0.16,
    )
    if (ctx.currentTime >= nextCall && distance > 7.5) {
      const call = ctx.createBufferSource()
      call.buffer = snort
      call.playbackRate.value = 0.79 + Math.random() * 0.29
      call.connect(field)
      call.start()
      nextCall = ctx.currentTime + 23 + Math.random() * 26
    }
    if (!contact || now < next) return
    const f = ctx.createBufferSource()
    const panStep = ctx.createStereoPanner()
    panStep.pan.value = index % 2 ? 0.11 : -0.11
    f.buffer = steps[index++ % steps.length]
    f.playbackRate.value = 0.94 + 0.1 * Math.random()
    f.connect(panStep).connect(ctx.destination)
    f.start()
    next = now + 0.2
  }
  function trial(impact:boolean,index:number,completed=false){
    start()
    if(!ctx||!enabled())return
    const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.35),ctx.sampleRate)
    const samples=buffer.getChannelData(0)
    let noise=0
    for(let i=0;i<samples.length;i++){
      const t=i/ctx.sampleRate
      noise+=.23*(Math.random()*2-1-noise)
      const thump=Math.sin((104-index*11)*6.28*t+3*(1-Math.exp(-80*t)))
      samples[i]=impact?(thump*.22+noise*.45)*Math.exp(-21*t):noise*.18*Math.sin(t*9)**2
    }
    const source=ctx.createBufferSource()
    source.buffer=buffer
    source.playbackRate.value=1.1-index*.1
    source.connect(ctx.destination)
    source.start()
    if(completed){
      // A single resolving chord on the transition to Tested.
      for(const [i,hz] of [392,493.88,587.33].entries()){
        const note=ctx.createOscillator(),gain=ctx.createGain()
        const at=ctx.currentTime+.09+i*.08
        note.frequency.value=hz
        gain.gain.setValueAtTime(0,at)
        gain.gain.linearRampToValueAtTime(.042,at+.012)
        gain.gain.exponentialRampToValueAtTime(.0001,at+.7)
        note.connect(gain).connect(ctx.destination)
        note.start(at)
        note.stop(at+.71)
      }
    }
  }
  return { start, volume, update, trial }
}
