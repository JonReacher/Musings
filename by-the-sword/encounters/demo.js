import { createPlayer, duration } from './player.js'
import {
  types,
  places,
  titles,
  jobs,
  presets,
  inertia,
  steps,
  roundN,
  value,
  weap,
  nameOf,
  limits,
  clean,
  forgeResult,
  simulate as simulateOrder,
  describe,
} from './commissions.js'
import { clamp, mix, pi, cos, round, abs, min, max, sqrt } from './math.js'
const root = document.getElementById('blackthorn3d'),
  $ = (s) => root.querySelector(s),
  $$ = (s) => [...root.querySelectorAll(s)]
let orderId = 0,
  intent = 2,
  plan = presets[1][2].slice(),
  flags = [],
  page = 'order',
  manual = false,
  sound = true,
  finished = null,
  rep = 0,
  refs = 0,
  claimed = false,
  from = ''
const job = () => jobs[orderId],
  target = () => presets[job().mace][job().request]
function chooseOrder(n, ref = '') {
  stop()
  orderId = (n + jobs.length) % jobs.length
  intent = job().request
  plan = target().slice()
  flags = []
  finished = null
  claimed = false
  from = ref
  film = simulate()
  page = 'order'
  render()
  save()
}

const simulate = () => simulateOrder(orderId, plan, finished)
const make = () => forgeResult(job(), plan, flags)
const verdict = () => describe(orderId, intent, film)
let film,
  loaded = false
function stop() {
  clearTimeout(anim)
  player.pause()
}
function watch() {
  if (!loaded) return
  stop()
  page = 'fight'
  render()
  player.play()
  save()
}
function award() {
  stop()
  if (!claimed) {
    rep += film.reward
    refs += Number(film.referral)
    claimed = true
  }
  page = 'report'
  render()
  save()
}
function onFrame(t, playing) {
  if (page !== 'fight') return
  $('#movie').value = Math.round(t * 1000)
  const button = $('[data-a=play]')
  const label = playing ? 'Pause' : t >= duration ? 'Replay' : 'Resume'
  if (button.textContent !== label) button.textContent = label
}
let ac = null
function noise(kind = 'metal') {
  if (!sound) return
  try {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    if (!ac) ac = new Audio()
    if (ac.state === 'suspended') ac.resume().catch(() => {})
    const t = ac.currentTime
    let set =
      kind === 'metal'
        ? [212, 541, 1128, 2472, 3736]
        : kind === 'wood'
          ? [96, 156, 289, 463, 1260]
          : kind === 'bell'
            ? [343, 515, 690, 1018]
            : [118, 279, 623, 1080, 2320]
    if (kind !== 'water')
      set.forEach((f, i) => {
        const osc = ac.createOscillator(),
          vol = ac.createGain()
        osc.frequency.value = f
        const len =
          (kind === 'bell' ? 0.94 : kind === 'metal' ? 0.4 : kind === 'wood' ? 0.086 : 0.17) * (1 + i * 0.12)
        vol.gain.setValueAtTime(0.086 / (1 + i * 0.45), t)
        vol.gain.exponentialRampToValueAtTime(0.0001, t + len)
        osc.connect(vol)
        vol.connect(ac.destination)
        osc.start(t)
        osc.stop(t + len)
      })
    const len = kind === 'water' ? 0.52 : kind === 'wood' ? 0.097 : 0.045
    const a = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate),
      b = a.getChannelData(0)
    for (let i = 0; i < b.length; i++) b[i] = (Math.random() - 0.5) * 0.18 * (1 - i / b.length) ** 3
    const n = ac.createBufferSource()
    n.buffer = a
    n.connect(ac.destination)
    n.start()
  } catch {}
}
let c,
  seed = 1
const rnd = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
function path(col, pts, stroke = '', width = 1) {
  c.beginPath()
  c.moveTo(pts[0], pts[1])
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1])
  c.closePath()
  if (col) {
    c.fillStyle = col
    c.fill()
  }
  if (stroke) {
    c.strokeStyle = stroke
    c.lineWidth = width
    c.stroke()
  }
}
function line(col, width, ...pts) {
  c.beginPath()
  c.moveTo(pts[0], pts[1])
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1])
  c.lineWidth = width
  c.strokeStyle = col
  c.stroke()
}
function circle(x, y, r, col, ry = r) {
  c.beginPath()
  c.ellipse(x, y, r, ry, 0, 0, 2 * pi)
  c.fillStyle = col
  c.fill()
}
function rect(x, y, w, h, col) {
  c.fillStyle = col
  c.fillRect(x, y, w, h)
}
function grad(x, y, u, v, ...colors) {
  const g = c.createLinearGradient(x, y, u, v)
  colors.forEach((a, i) => g.addColorStop(i / (colors.length - 1), a))
  return g
}
function glow(x, y, w, a, b) {
  const g = c.createRadialGradient(x, y, 0, x, y, w)
  g.addColorStop(0, a)
  g.addColorStop(1, b)
  circle(x, y, w, g)
}
function textAt(v, x, y, size, color = '#ecd7b4', align = 'center', family = 'system-ui') {
  c.fillStyle = color
  c.font = `${size}px ${family}`
  c.textAlign = align
  c.textBaseline = 'middle'
  c.fillText(v, x, y)
}
function prep(sel) {
  const el = $(sel),
    d = el.getBoundingClientRect(),
    px = Math.min(window.devicePixelRatio || 1.5, 2.5)
  const w = Math.max(1, d.width),
    h = Math.max(1, d.height)
  if (el.width !== Math.round(w * px) || el.height !== Math.round(h * px)) {
    el.width = Math.round(w * px)
    el.height = Math.round(h * px)
  }
  c = el.getContext('2d')
  c.setTransform(el.width / w, 0, 0, el.height / h, 0, 0)
  c.lineJoin = 'round'
  c.lineCap = 'round'
  return [w, h]
}
function sword(p, grip, other = false, detail = false) {
  const [L, M, B, J] = p,
    b = 2.53 * (M / 1.21) ** 0.53 * (81 / L) ** 0.28,
    tip = b * clamp(0.32 + J * 0.98 + (B - 9) * 0.018, 0.29, 0.73),
    R = clamp(3.18 + (9 - B) * 0.105 + (M - 1.18) * 1.6, 2.4, 4.3)
  const trim = other
      ? ['#42464b', '#d5dbd5', '#878d8d', '#525663']
      : ['#744717', '#ffe5a1', '#c08b3e', '#6e421a'],
    edge = '#171713'
  const hilt = grad(-15, -2, -13, 2, ...trim)
  path(
    grad(0, 0, L, 0, '#b3bec0', '#f9f7e9', '#b8c7cd', '#fffbf2', '#a8b5bb'),
    [0, -b, L * 0.84, -tip, L, 0, L * 0.84, tip, 0, b],
    edge,
    detail ? 0.24 : 0.84,
  )
  path(grad(0, 0, L * 0.75, 0, '#576169', '#879496', '#48525b', '#99a3a7'), [
    0,
    b * 0.05,
    L,
    0,
    L * 0.84,
    tip * 0.78,
    0.1,
    b * 0.86,
  ])
  path(grad(3, -b * 0.5, 3, b * 0.4, '#566069', '#a8b5b6', '#708189', '#cdd2ce'), [
    1,
    -b * 0.52,
    L * 0.655,
    -0.51,
    L * 0.735,
    0,
    L * 0.655,
    0.51,
    1,
    b * 0.52,
  ])
  line('#fff9e8', 0.37, 1, -b + 0.22, L * 0.84, -tip + 0.15, L, 0)
  line('#eae5d6', 0.22, 2, b * 0.88, L * 0.84, tip * 0.86, L - 0.1, 0)
  if (detail) {
    for (let j = 0; j < 90; j++) {
      const x = 1 + rnd() * L * 0.85,
        y = (rnd() * 2 - 1) * mix(b, tip, x / L)
      line('#27292824', 0.05, x, y, x + rnd() * 3, y + 0.07)
    }
    path('#413b33', [2.8, -0.8, 4, 0, 5.1, -0.8, 4.4, 0.38, 4, 1.24, 3.57, 0.38])
  }
  line(edge, 3.5, -15, 0, -0.1, 0)
  line(grad(0, -1.5, 0, 1.5, '#241b16', '#28684b', '#28684b', '#140f0d'), 3.1, -14.9, 0, 0, 0)
  for (let j = -13; j < -0.8; j += 1.06) {
    line('#181412c9', 0.18, j - 1, -1.39, j + 0.12, 1.42)
    line('#f5d2a54d', 0.13, j - 1.25, -1.39, j - 0.11, 1.42)
  }
  for (let x of [-14, -13.21, -1.67, -1.1]) rect(x, -1.74, 0.51, 3.48, hilt)
  circle(-16, 0, R + 0.24, edge)
  circle(-16, 0, R, grad(-17, -R, -15, R, ...trim))
  circle(-16, 0, R * 0.73, '#61411e')
  circle(-16, 0, R * 0.65, hilt)
  circle(-16, 0, R * 0.39, '#28684b')
  circle(-16, 0, R * 0.165, '#f2cd80')
  const q = other ? 0.1 : 0.98
  path(
    grad(-1.3, 0, 1.2, 0, ...trim),
    [
      q,
      -11.1,
      q + 1.06,
      -10.56,
      1,
      -3,
      1.15,
      0,
      1,
      3,
      q + 1.06,
      10.56,
      q,
      11.1,
      q - 1.13,
      10,
      -1.22,
      1,
      -1.22,
      -1,
      q - 1.13,
      -10,
    ],
    edge,
    0.39,
  )
  for (let a of [-1, 1]) {
    line('#452f1d', 0.39, -0.51, a * 8.9, 1.42, a * 9)
    line('#efcf8f', 0.28, 0, a * 10, 0.1, a * 9)
  }
  circle(0, 0, 1.64, hilt)
  circle(0, 0, 0.91, '#28684b')
  circle(-0.24, -0.27, 0.28, '#fff7da')
}
function showWeapon(p) {
  if (!$('#blade')) return
  const [w, h] = prep('#blade'),
    m = job().mace
  seed = 93
  rect(0, 0, w, h, grad(0, 0, w, h, '#1a1712', '#4f3b2d', '#261e18'))
  for (let j = 0; j < 420; j++) {
    let z = rnd() * h
    line(j % 2 ? '#12080329' : '#ffdc950e', rnd() * 1.8, 0, z, w * 0.48, z + rnd() * 5, w, z + 1)
  }
  glow(w * 0.46, h * 0.51, h * 1.8, '#ffd8921c', '#5f3b0000')
  const k = min((w - 45) / (m ? 85 : 116), (h - 17) / (m ? 22 : 23))
  const L = p[0],
    x = (w - (m ? L : L + 20) * k) * 0.5 + (m ? 0 : 20 * k),
    y = h * 0.5
  c.save()
  c.translate(x, y)
  c.scale(k, k)
  c.shadowColor = '#090502c4'
  c.shadowBlur = 6
  c.shadowOffsetY = 6
  if (!m) sword(p, 0, false, true)
  else {
    const mg = grad(0, -2, 0, 2, '#704323', '#d3a463', '#85502a', '#352218'),
      brass = grad(0, -3, 0, 3, '#483417', '#ffe89f', '#997439', '#402611')
    const S = clamp(sqrt(p[1] / 1.23) * (1 + (p[2] - 29) * 0.009), 0.83, 1.21)
    const stop = L - S * 9.5
    rect(0, -1.98, stop, 3.96, mg)
    rect(0.6, -2.39, 19.8, 4.78, grad(0, -2.4, 0, 2.4, '#072b1c', '#33865a', '#0c3b26', '#171616'))
    for (let j = 1; j < 20; j += 1.05) {
      line('#0d1e13', 0.225, j, -2.32, j + 0.6, 2.29)
      line('#ffffff45', 0.15, j + 0.2, -2.32, j + 0.78, 2.29)
    }
    for (let d of [0.8, 20, stop - 12]) rect(d - 1, -2.67, 2, 5.34, brass)
    rect(stop - 10, -2.25, 11, 4.5, grad(0, -2.25, 0, 2.25, '#393b3a', '#d9e5e6', '#707578', '#252522'))
    c.translate(stop, 0)
    c.scale(S, S)
    const steel = grad(0, -5, 0, 5, '#555858', '#fcf6df', '#82888d', '#3c4448', '#adb0b4')
    circle(0, 0, 9.4, steel, 3.72)
    rect(6.81, -3.53, 1.16, 7.06, brass)
    for (let s of [-1, 1]) {
      path(
        grad(0, s * 2, 0, s * 9, '#19242a', '#7c8a91', '#cacdc5', '#4e565c'),
        [-5.4, s * 2, -4.4, s * 6.57, 2.4, s * 8.71, 4.39, s * 8.51, 7, s * 3.4, 5.1, s * 2],
        '#25221e',
        0.31,
      )
      line('#f6edce', 0.37, -4.4, s * 6.57, 2.4, s * 8.71, 4.39, s * 8.51)
    }
    path(steel, [-6, -1, -3.4, -2, 4.7, -1.64, 7.1, 0, 4.7, 1.64, -3.4, 2, -6, 1], '#202521', 0.24)
    line('#f2f4e9', 0.4, -5, 0, 6, 0)
  }
  c.restore()
}
let anim,
  station = 0,
  current = 0.05,
  phase = 0.5,
  started = 0
const goals = [0.57, 0.36, 0.66, 0.6, 0.46],
  rank = (x) => round((1 - abs(x)) * 100)
function projection() {
  let f = flags
  flags = f.concat(Array(5 - f.length).fill(0))
  let p = make().p
  flags = f
  const j = job(),
    k = f.length >= 3 ? 1 : 0
  return (
    (f.length ? 'Projected ' : 'Target ') +
    nameOf(j, k).toLowerCase() +
    ' · ' +
    value(p[k], k) +
    (f.length ? ' / ' + value(plan[k], k) + ' planned' : '')
  )
}
function forge() {
  const j = job(),
    n = flags.length
  station = n < 3 ? 0 : n - 2
  phase = goals[n]
  started = performance.now()
  current = 0.05
  const heads = j.mace
    ? ['Shape the flanges', 'Harden the head', 'Balance the mace']
    : ['Draw out the blade', 'Harden the steel', 'Grind the blade']
  const hint = [
    'Strike when the marker crosses gold.',
    'Quench as the steel cools through gold.',
    'Stop on gold to keep the right weight.',
  ]
  topBox.innerHTML = compactHead('At the forge')
  bottom.innerHTML = `<div class="dark"><div class="station"><div class="cap">${['Hammer · Blow ' + (n + 1) + ' of 3', 'Quench', 'Finish'][station]}</div><h2>${heads[station]}</h2><p class="note">${hint[station]}</p></div>
 <canvas id="iron" role="img" aria-label="Aim for the gold band"></canvas>
 <div class="tools cluster">${manual ? '<input type="range" min="0" max="100" value="5" id="manual" class="manual" aria-label="Tool position">' : ''}${button('hit', ['Strike', 'Quench', 'Stop grinding'][station] + (manual ? '' : ' · Space'), 'major') + button('mode', manual ? 'Use timing' : 'Untimed')}</div></div>
 <div class="pad"><div class="line"><span class="cap">${titles[intent]}</span><span class="score" role="status">${n ? 'Last action · ' + rank(flags[n - 1]) + '% precision' : '5 actions'}</span></div><div class="note" style="margin-top:6px">${projection()}</div></div>
 <div class="bar">${button('restart', 'Back to order', 'clear') + button('auto', 'Finish for me')}</div>`
  if (manual)
    $('#manual').oninput = (e) => {
      current = e.target.valueAsNumber / 100
      paintWork()
    }
  function tick() {
    if (page !== 'forge') return
    const t = (performance.now() - started) / 1000
    if (!manual) current = station === 1 ? (t / 2.6) % 1 : 0.5 - 0.49 * cos(t * (station === 0 ? 3.0 : 2.57))
    paintWork()
    if (!manual) anim = setTimeout(tick, 20)
  }
  tick()
}
function strike() {
  if (page !== 'forge' || (!manual && performance.now() - started < 125)) return
  clearTimeout(anim)
  noise(['metal', 'water', 'wood'][station])
  flags.push(roundN(clamp((current - phase) * (station === 2 ? -2.35 : 2.35), -1, 1), 3))
  if (flags.length === 5) complete()
  else {
    forge()
    $('[data-a=hit]').focus({ preventScroll: true })
    save()
  }
}
function complete() {
  clearTimeout(anim)
  finished = make()
  film = simulate()
  page = 'ready'
  noise('bell')
  render()
  save()
}
function paintWork() {
  const [w, h] = prep('#iron'),
    y = h * 0.42,
    heat = station === 1 ? 1 - current : station === 0 ? 0.84 : 0.08
  seed = 63
  rect(0, 0, w, h, grad(0, 0, 0, h, '#22201c', '#382721', '#151719', '#22201c'))
  glow(w * 0.51, y, h * 1.26, station === 2 ? '#7b8b9836' : '#e5621337', '#22190000')
  const rail = w * 0.82,
    x = w * 0.09,
    u = x + current * rail,
    aim = x + phase * rail
  if (station !== 1) {
    path(
      grad(0, y + 10, 0, y + 58, '#b1a89b', '#605e5c', '#2d302f', '#171715'),
      [
        x,
        y + 10,
        w - x,
        y + 10,
        w - x - 9,
        y + 29,
        w * 0.67,
        y + 39,
        w * 0.64,
        y + 65,
        w * 0.3,
        y + 65,
        w * 0.26,
        y + 34,
        x + 37,
        y + 27,
      ],
      '#191616',
      2,
    )
    line('#dfc69e', 1.2, x, y + 11, w - x, y + 11)
  }
  if (station === 1) {
    rect(
      x - 5,
      y + 6,
      rail + 10,
      h * 0.26,
      grad(0, y, 0, y + h * 0.25, '#c8bda4', '#325460', '#1c292c', '#17191b'),
    )
    for (let k = 0; k < 74; k++) rect(x + rnd() * rail, y + 9 + rnd() * h * 0.2, 8, rnd() * 2, '#b0dcde46')
    for (let j = 0; j < 30; j++)
      glow(x + rnd() * rail, y - rnd() * h * 0.34, 8 + rnd() * 31, '#cbc2af2b', '#e8e3c900')
  }
  if (heat > 0.28) glow(w * 0.45, y, w * 0.35, '#f0731f44', '#f28d1d00')
  const hot = grad(0, y - 12, 0, y + 10, '#ffcd86', '#ff8436', '#ffd777', '#fff4af', '#e56212')
  const cool = grad(0, y - 12, 0, y + 10, '#dde0e2', '#708086', '#86949e', '#f9f6ef', '#b4b8b3')
  const shape = job().mace
    ? [
        x - 8,
        y - 6,
        w * 0.28,
        y - 8,
        w * 0.34,
        y - 22,
        w * 0.61,
        y - 22,
        w * 0.66,
        y - 14,
        w - x + 7,
        y - 10,
        w - x + 7,
        y + 9,
        x - 8,
        y + 9,
      ]
    : [x - 10, y - 11, w - x - 18, y - 7, w - x + 10, y, w - x - 18, y + 6, x - 10, y + 9]
  path(cool, shape, '#241b14')
  c.globalAlpha = heat
  path(hot, shape)
  c.globalAlpha = 1
  for (let i = 0; i < 85; i++)
    rect(x + rnd() * (rail - 4), y - 5 + rnd() * 10, 1 + rnd() * 5, 0.85, '#4e28194a')
  if (station === 0) {
    rect(aim - rail * 0.052, y - 10, rail * 0.104, 19, '#fffbd27a')
    c.save()
    c.translate(u, y - 17 - 20 * Math.abs(current - phase))
    c.rotate(-0.08)
    line('#241c17', 16, -6, -14, 99, -38)
    line('#81543a', 12, -6, -14, 99, -38)
    line('#b47a45', 3, 6, -21, 99, -44)
    path(
      grad(-18, -10, 18, -10, '#807769', '#c5bca8', '#6a6b6b', '#3d4246', '#929085'),
      [-17, 1, -14, -32, -10, -37, 13, -37, 15, -27, 17, 1, 14, 4, -15, 4],
      '#231c17',
      1.5,
    )
    line('#f4d8b4', 1, -14, 1, 16, 1)
    c.restore()
  } else if (station === 2) {
    circle(u, y - 35, 32, '#191b1b')
    circle(u, y - 35, 30, grad(u - 30, y - 51, u + 32, y - 20, '#dfcfae', '#90897c', '#3f4345'))
    circle(u, y - 35, 9, '#443a30')
    circle(u, y - 35, 5, '#b39c73')
    for (let j = 0; j < 22; j++) {
      let d = rnd() * 67
      line('#ffc575', 0.8, u - d * 0.87, y - 4 - d * rnd() * 0.6, u - d, y - 5 - d * 0.22)
    }
  }
  const v = h * 0.8
  rect(x, v - 5, rail, 10, '#827264')
  rect(aim - rail * 0.064, v - 7, rail * 0.128, 14, '#a3762f')
  rect(aim - rail * 0.023, v - 7, rail * 0.046, 14, '#ffda76')
  line('#ffe5af', 1.7, aim, v - 11, aim, v + 10)
  path('#fff5dc', [u - 7, v - 19, u + 7, v - 19, u, v - 9])
  line('#fff9da', 3, u, v - 12, u, v + 8)
  textAt(['Short', 'Hot', 'Heavy'][station], x, v + 21, 11, '#f1ddba', 'left')
  textAt(['Long', 'Cool', 'Light'][station], w - x, v + 21, 11, '#f1ddba', 'right')
  textAt(manual ? `${round(current * 100)} / ${round(phase * 100)}` : 'Aim here', aim, v + 21, 11, '#eac37a')
}
const topBox = $('#h-top'),
  bottom = $('#h-bottom'),
  arena = $('#arena'),
  controls = $('#controls')
const button = (key, label, cls = '', attr = '') =>
  `<button type="button" data-a="${key}" class="${cls}" ${attr}>${label}</button>`
function compactHead(tag) {
  const j = job()
  return `<div class="line pad"><div><div class="cap">${tag}</div><h2>${j.name}</h2></div><span class="note">${types[j.role]} · ${weap(j.mace, j.set)}</span></div>`
}
function roster() {
  const j = job()
  return `<div class="duo"><div><div class="name">${j.name}</div><div class="note">${types[j.role]} · ${weap(j.mace, j.set)}</div></div><div class="place"><div class="cap">${places[j.set]}</div><div class="note">${j.set ? 'Fight to the death' : 'Tournament final'}</div></div><div><div class="name">${j.opp}</div><div class="note">${types[j.foe]} · ${weap(j.other, j.set)}</div></div></div>`
}
function chooser() {
  return `<div class="chooser"><label><span class="cap" style="margin-right:12px">Commission</span><select id="client" aria-label="Choose a commission">${jobs.map((j, i) => `<option value="${i}" ${i === orderId ? 'selected' : ''}>${j.name} · ${j.mace ? 'Mace' : 'Sword'}</option>`).join('')}</select></label>${button('prev', '‹', '', 'aria-label="Previous commission"') + button('next', '›', '', 'aria-label="Next commission"')}</div>`
}
function orderPage() {
  const j = job()
  topBox.innerHTML = chooser() + roster()
  $('#client').onchange = (e) => chooseOrder(+e.target.value)
  bottom.innerHTML = `<div class="pad ordertext"><div class="cap">${j.name} · ${from ? 'Referred by ' + from : 'Your customer'}</div>
 <blockquote>“${j.quote}”</blockquote></div><div class="bar"><div>${button('spec', 'Design specs')} <span class="note" style="margin-left:6px">${titles[intent]}${edited() ? ' · Custom' : ''}</span></div><div class="cluster">${button('auto', 'Quick forge') + button('smith', 'Forge by hand →', 'major')}</div></div>`
}
function edited() {
  return plan.some((v, k) => v !== presets[job().mace][intent][k])
}
let draft
function design() {
  const j = job()
  topBox.innerHTML = compactHead('Design specs')
  bottom.innerHTML = `<canvas id="blade" class="measure" role="img" aria-label="Planned ${weap(j.mace, j.set).toLowerCase()} in profile"></canvas>
 <div class="pad pale"><blockquote>“${j.quote}”</blockquote></div>
 <div class="pad"><div class="line"><span class="cap" id="di">Design intent</span><span class="note">Requested · ${titles[j.request]}</span></div><div class="intent">${titles.map((name, i) => button('choose', name, '', 'data-i="' + i + '"')).join('')}</div>
 <div class="custom">${plan.slice(0, 3).map((x, i) => `<label><div class="line"><span>${nameOf(j, i)}</span><output id="v${i}" for="input${i}"></output></div><input type="range" aria-label="${nameOf(j, i)}" data-slider="${i}" id="input${i}" step="${steps[i]}"></label>`).join('')}</div>
 <div class="note" style="margin-top:10px">Balance from the ${j.mace ? 'hand' : 'guard'} · Calculated inertia <output id="v3"></output></div></div>
 <div class="bar">${button('cancel', 'Cancel', 'clear') + button('apply', 'Use these specs', 'major')}</div>`
  $$('[data-slider]').forEach(
    (el, k) =>
      (el.oninput = () => {
        plan[k] = el.valueAsNumber
        plan = clean(j.mace, plan)
        updateSpecs()
      }),
  )
  updateSpecs()
}
function updateSpecs() {
  plan[3] = inertia(job().mace, plan)
  $('#v3').textContent = value(plan[3], 3)
  const l = limits(job().mace, plan)
  $('#di').textContent = edited() ? 'Custom design' : 'Design intent'
  $$('[data-slider]').forEach((el, i) => {
    el.min = l[i][0]
    el.max = l[i][1]
    if (el.valueAsNumber !== plan[i]) el.value = plan[i]
    el.setAttribute('aria-valuetext', value(plan[i], i))
    $('#v' + i).textContent = value(plan[i], i)
  })
  $$('[data-i]').forEach((el, i) => {
    el.setAttribute('aria-pressed', i === intent)
    el.textContent = titles[i]
  })
  showWeapon(plan)
}
function ready() {
  const j = job()
  topBox.innerHTML = roster()
  bottom.innerHTML = `<div class="pad line"><div><div class="cap">${j.set ? 'News from ' + places[j.set] : 'The final is starting'}</div><h2 style="margin:4px 0">${j.set ? j.name + ' is in danger' : 'The knights take the field'}</h2><div class="note">${titles[intent]} · ${value(finished.p[1], 1)} ${j.mace ? 'flanged mace' : j.set ? 'sword' : 'blunt sword'}</div></div>
 <div class="cluster">${button('restart', 'Forge', 'clear') + button('sound', sound ? 'Sound on' : 'Muted') + button('watch', j.set ? 'Watch fight →' : 'Watch final →', 'major')}</div></div>
 <details><summary>Finished ${j.mace ? 'mace' : 'sword'} · Measurements</summary>
 <table><thead><tr><th>Measure</th><th>Planned</th><th>Forged</th></tr></thead><tbody>${plan.map((x, i) => `<tr><td>${nameOf(j, i)}</td><td>${value(x, i)}</td><td>${value(finished.p[i], i)}</td></tr>`).join('')}</tbody></table>
 <div style="text-align:right">${button('skip', 'Read report', 'clear')}</div></details>`
}
function transport() {
  controls.innerHTML = `<div class="transport dark">${button('play', 'Pause', 'major')}<input type="range" min="0" max="${round(duration * 1000)}" step="1" value="0" id="movie" aria-label="Fight timeline">${button('sound', sound ? 'Sound on' : 'Muted') + button('skip', 'Report')}</div>`
  $('#movie').oninput = (e) => {
    player.seek(e.target.valueAsNumber / 1000)
  }
  $('#movie').onchange = () => {
    if (player.time >= duration - 0.001) award()
  }
}
function report() {
  const j = job(),
    a = film,
    v = verdict()
  const result = j.set
    ? a.win
      ? 'Survived · ' + j.opp + ' was killed'
      : j.name + ' was killed by ' + j.opp
    : a.win
      ? 'Won the final 2–1'
      : 'Lost the final 1–2'
  topBox.innerHTML = roster()
  bottom.innerHTML = `<div role="status"><div class="fame line"><div class="award">${a.reward ? '+' + a.reward + ' reputation' : 'Reputation unchanged'}</div><div class="note">${a.referral ? 'New referral · ' + jobs[j.next].name : 'Forge reputation · ' + rep}</div></div>
 <div class="pad ordertext"><div class="cap">${v.speaker} · ${result}</div><blockquote>“${v.report}”</blockquote></div></div>
 <div class="stats">${v.stats.map(([k, val, ok]) => `<div><div class="statname">${k}</div><strong class="${ok ? 'yes' : 'no'}">${val}</strong></div>`).join('')}</div>
 <div class="bar"><span class="note">${titles[intent]} · ${a.craft}% workmanship</span><div class="cluster">${button('watch', 'Replay') + button('next', a.referral ? 'Meet ' + jobs[j.next].name + ' →' : 'Next order →', 'major')}</div></div>`
}
function render() {
  clearTimeout(anim)
  controls.innerHTML = ''
  bottom.innerHTML = ''
  topBox.innerHTML = ''
  $('#standing').textContent = rep
  arena.hidden = page === 'forge' || page === 'spec'
  if (page === 'spec') {
    design()
    return
  }
  if (page === 'forge') {
    forge()
    return
  }
  if (page === 'order') {
    orderPage()
    player.select(film, 0, true)
  }
  if (page === 'ready') {
    ready()
    player.select(film, 0, true)
  }
  if (page === 'fight') {
    topBox.innerHTML = roster()
    transport()
    player.select(film)
  }
  if (page === 'report') {
    report()
    player.select(film, duration)
  }
  $$('[data-a=watch]').forEach((b) => (b.disabled = !loaded))
}
function save() {
  const state = {
    v: 5,
    orderId,
    intent,
    plan: (draft && page === 'spec' ? draft[1] : plan).slice(),
    flags: flags.slice(),
    page: page === 'spec' ? 'order' : page === 'fight' ? 'ready' : page,
    rep,
    refs,
    claimed,
    sound,
    manual,
    from,
  }
  if (page === 'spec') state.intent = draft[0]
  try {
    sessionStorage.setItem('bts-encounter-demo', JSON.stringify(state))
  } catch {}
}
function restore() {
  let s
  try {
    s = JSON.parse(sessionStorage.getItem('bts-encounter-demo'))
  } catch {}
  if (
    s?.v === 5 &&
    Number.isInteger(s.orderId) &&
    jobs[s.orderId] &&
    Number.isInteger(s.intent) &&
    titles[s.intent] &&
    Array.isArray(s.plan) &&
    s.plan.length === 4 &&
    s.plan.every(Number.isFinite) &&
    Array.isArray(s.flags) &&
    s.flags.length <= 5 &&
    s.flags.every((x) => Number.isFinite(x) && abs(x) <= 1)
  ) {
    orderId = s.orderId
    intent = s.intent
    plan = clean(job().mace, s.plan)
    flags = s.flags.slice()
    if (Number.isSafeInteger(s.rep) && s.rep >= 0) rep = s.rep
    if (Number.isSafeInteger(s.refs) && s.refs >= 0) refs = s.refs
    claimed = !!s.claimed
    manual = !!s.manual
    sound = s.sound !== false
    from = jobs.some((x) => x.name === s.from || x.witness === s.from) ? s.from : ''
    finished = flags.length === 5 ? make() : null
    page = finished
      ? s.page === 'report' && claimed
        ? 'report'
        : 'ready'
      : s.page === 'forge'
        ? 'forge'
        : 'order'
  }
  film = simulate()
}
root.addEventListener('click', (e) => {
  const el = e.target.closest('button[data-a]')
  if (!el || el.disabled) return

  switch (el.dataset.a) {
    case 'prev':
      chooseOrder(orderId - 1)
      return
    case 'next': {
      const j = job()
      if (page === 'report' && film.referral) chooseOrder(j.next, verdict().speaker)
      else chooseOrder(orderId + 1)
      return
    }
    case 'spec':
      draft = [intent, plan.slice()]
      page = 'spec'
      render()
      return
    case 'cancel':
      ;[intent, plan] = draft
      draft = null
      page = 'order'
      film = simulate()
      break
    case 'choose':
      intent = +el.dataset.i
      plan = presets[job().mace][intent].slice()
      updateSpecs()
      return
    case 'apply':
      draft = null
      page = 'order'
      film = simulate()
      break
    case 'smith':
      page = 'forge'
      flags = []
      break
    case 'mode':
      clearTimeout(anim)
      manual = !manual
      forge()
      save()
      return
    case 'hit':
      strike()
      return
    case 'auto': {
      while (flags.length < 5) flags.push([0.14, -0.19, 0.11, -0.21, 0.105][flags.length])
      complete()
      return
    }
    case 'watch':
      watch()
      return
    case 'restart':
      stop()
      page = 'order'
      flags = []
      finished = null
      claimed = false
      film = simulate()
      break
    case 'play':
      if (player.playing) player.seek(player.time)
      else player.play()
      return
    case 'sound':
      sound = !sound
      player.setSound(sound)
      el.textContent = sound ? 'Sound on' : 'Muted'
      save()
      return
    case 'skip':
      award()
      return
  }
  render()
  save()
})
document.addEventListener('keydown', (e) => {
  if (
    e.code !== 'Space' ||
    e.repeat ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.target.matches('input,select,button:not([data-a=hit])')
  )
    return
  if (page === 'forge') {
    e.preventDefault()
    strike()
  }
})
let lastW = -1
new ResizeObserver((entries) => {
  const w = entries[0].contentRect.width
  if (!w || lastW === w) return
  lastW = w
  if (page === 'spec') showWeapon(plan)
  if (page === 'forge' && manual) paintWork()
}).observe(root)

// Reopen the approved mace example on a fresh tab. Keep experiments separate
// from the workshop save and never write to the career archive here.
flags = [0.14, -0.19, 0.11, -0.21, 0.105]
finished = make()
page = 'ready'
restore()
document.addEventListener('visibilitychange', () => {
  if (document.hidden && player.playing) player.seek(player.time)
})
const player = createPlayer($('#h-field'), { onFrame, onEnd: award, sound })
render()
player.ready
  .then(() => {
    loaded = true
    $('#busy').hidden = true
    render()
  })
  .catch((e) => {
    $('#busy').textContent = 'Could not load the encounter. Check the asset files and reload.'
    console.error(e)
  })
