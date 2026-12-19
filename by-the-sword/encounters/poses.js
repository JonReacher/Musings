import { trackA, trackB, feetSteps } from './tracks.js'
import {
  clamp,
  mix,
  smooth,
  lerp,
  pi,
  D,
  sin,
  cos,
  min,
  max,
  sqrt,
  sub,
  add,
  mul,
  dot,
  cross,
  tr,
  sc,
  rx,
  ry,
  rz,
  prod,
  chain,
  at,
  between,
  hinge,
  camera,
  proj,
} from './math.js'
function curve(rows, t) {
  let i = 0
  while (i < rows.length - 2 && t > rows[i + 1][0]) i++
  const a = rows[i],
    b = rows[i + 1],
    p = rows[max(0, i - 1)],
    q = rows[min(i + 2, rows.length - 1)],
    dt = b[0] - a[0],
    u = clamp((t - a[0]) / dt)
  return a.slice(1).map((x, k) => {
    let j = k + 1,
      y = b[j],
      s = y - x,
      f = (2 * (x - p[j]) * dt) / (a[0] - p[0] || 1),
      g = (2 * (q[j] - y) * dt) / (q[0] - b[0] || 1)
    let d = s * f <= 0 ? 0 : (f * s) / (s + f * 0.5),
      e = s * g <= 0 ? 0 : (g * s) / (s + g * 0.5)
    return x + s * u * u * (3 - 2 * u) + u * (1 - u) * ((1 - u) * d - u * e)
  })
}
function foot(i, j, t) {
  let [x, steps] = feetSteps[i][j],
    lift = 0,
    tilt = 0
  for (const [a, b, q] of steps) {
    if (t <= a) break
    const m = clamp((t - a) / (b - a))
    x = mix(x, q, 0.5 - 0.5 * cos(pi * m))
    lift = 0.086 * sin(pi * m)
    tilt = 17 * sin(pi * m)
  }
  return [x, lift, tilt]
}
const toward = (v, b, w) => v.map((x, i) => mix(x, b[i], w))

const pulse = (t, a, b, c, d) => lerp(t, a, b) * (1 - lerp(t, c, d))
const timeMarks = [0.29, 0.72, 1.51, 1.9, 2.32, 2.79, 3.37]
const postB = [
  [2.79, 1.244, 0.824, 14, -11, -3, 0.292, -0.428, 1.246, 44, -5, 0.247, 0.419, 0.982, 51],
  [2.865, 1.309, 0.773, 2, -15, 9, 0.215, -0.436, 1.24, 56, -18, 0.196, 0.436, 0.847, 66],
  [3.056, 1.538, 0.707, -9, -28, 7, 0.173, -0.461, 1.038, 49, -29, 0.302, 0.383, 0.92, 56],
  [3.258, 1.527, 0.79, 2, -19, 3, 0.188, -0.371, 0.935, 6, -16, 0.412, 0.292, 0.966, 31],
  [3.526, 1.492, 0.859, 12, -7, 6, 0.235, -0.394, 0.922, -19, -29, 0.366, 0.353, 0.968, 32],
  [4.04, 1.488, 0.855, 11, -9, 4, 0.23, -0.372, 0.953, -16, -18, 0.364, 0.35, 1.005, 29],
]
// A and B are winner and defender tracks. Colour and weapon stay with
// fighter index i, so a loss swaps choreography without swapping equipment.
function pose(i, t, film) {
  const man = film.men[i],
    r = i === (film.win ? 0 : 1) ? 0 : 1,
    mode = film.tech,
    real = !!film.set
  const active = film.men[film.win ? 0 : 1],
    other = film.men[film.win ? 1 : 0]
  const data = curve(r ? (real || t <= 2.79 ? trackB : postB) : trackA, t)
  let [d, z, lean, twist, roll] = data,
    hand = data.slice(5, 10),
    guard = data.slice(10, 14),
    fall = r && real ? lerp(t, 3.03, 3.389) : 0
  const high = pulse(t, 0.04, 0.26, 0.34, 0.64),
    turn = pulse(t, 0.455, 0.68, 0.772, 1.07),
    parry = pulse(t, 1.29, 1.485, 1.579, 1.71)
  const bash = pulse(t, 1.696, 1.89, 1.98, 2.23),
    beat = pulse(t, 2.14, 2.3, 2.394, 2.595),
    end = pulse(t, 2.55, 2.78, 2.845, 3.189)
  let tilt = 0,
    flinch = 0
  let distA = (active.arm - 0.56) * (active.mace ? 1 : 0.79),
    distB = other.arm - 0.924
  if (!r) {
    d += high * distA * 0.79
    hand[2] -= high * (distA * 0.15 + (active.mace ? 0 : 0.065))
    hand[0] -= high * distA * 0.15
    if (!man.mace && t < 0.6) hand[4] -= 10 * pulse(t, 0.3, 0.4, 0.46, 0.6)
    const kick = real ? 1 : 0.54
    flinch = -24 * pulse(t, 0.72, 0.769, 0.791, 0.967) * kick
    if (!real || man.role === 2)
      guard = toward(guard, [0.427, 0.093, 1.385, -14], pulse(t, 0.513, 0.694, 0.747, 0.881))
    if (!real && mode === 'feint') lean -= turn * 2
    tilt = 29 * pulse(t, 0.72, 0.783, 0.81, 0.94) - 12 * bash + 25 * beat
    if (mode === 'feint') {
      const w = pulse(t, 2.02, 2.26, 2.837, 3.122)
      hand = toward(
        hand,
        curve(
          [
            [2.03, 0.208, -0.442, 1.233, 67, -14],
            [2.24, 0.274, -0.42, 1.644, 114, -14],
            [2.351, 0.51, -0.31, 1.469, 57, -16],
            [2.49, 0.366, -0.535, 1.007, 13, -71],
            [2.645, 0.443, -0.52, 0.826, 3, -72],
            [2.737, 0.589, -0.372, 0.821, -6, -38],
            [2.79, 0.7, -0.26, 0.847, real ? 0 : -14, -2],
            [2.873, 0.722, 0.027, 0.755, -18, 44],
            [2.96, 0.593, 0.105, 0.725, -34, 58],
            [3.13, 0.482, -0.102, 0.792, -31, 13],
          ],
          t,
        ),
        w,
      )
      d += 0.18 * end
      z -= 0.079 * end
      lean += 7 * end
      twist += 8 * end
    } else if (mode === 'counter' || mode === 'reach') {
      const back = mode === 'counter'
      const k = pulse(t, 2.038, 2.265, 2.91, 3.255)
      if (back) guard = toward(guard, [0.511, 0.223, 1.326, -9], pulse(t, 2.09, 2.3, 2.358, 2.57))
      hand = toward(
        hand,
        curve(
          [
            [2.026, 0.211, -0.413, 1.11, 74, -23],
            [2.335, 0.248, -0.408, back ? 0.969 : 1.1, back ? 18 : 33, -27],
            [2.532, 0.236, -0.464, 1.223, back ? 62 : 6, -11],
            [2.702, 0.396, -0.27, 1.252, back ? 35 : 2, 3],
            [2.79, 0.721, -0.127, 1.248, back ? 9 : 4, 2],
            [2.845, 0.765, -0.089, 1.207, back ? -4 : 1, 1],
            [2.95, 0.606, -0.203, 0.903, -25, -21],
            [3.21, 0.47, -0.419, 0.929, -31, -36],
          ],
          t,
        ),
        k,
      )
      const l = distA + 0.037
      d += (l - 0.036) * end
      if (!back) {
        d += 0.17 * beat
        lean -= 10 * beat
      }
      if (back) d -= 0.077 * beat
      z += 0.015 * end
      lean -= 6 * end
    } else {
      d += distA * (0.88 * beat + 0.77 * end)
      hand[0] -= distA * 0.15 * (end + beat)
      hand[2] -= distA * 0.24 * end
    }
    if (!real) {
      let k = lerp(t, 3.25, 3.8)
      hand = toward(hand, [0.322, -0.341, 1.35, 54, -7], k)
      d += 0.136 * k
    }
  } else {
    d += distB * 0.67 * turn
    hand[0] -= distB * 0.24 * turn
    hand[2] -= 0.25 * distB * turn
    if (!real || active.role === 2) {
      hand[2] -= 0.048 * turn
      hand[4] += pulse(t, 0.712, 0.79, 0.857, 1.026) * 31
      hand[3] -= pulse(t, 0.72, 0.775, 0.846, 0.946) * 9
    }
    tilt = 36 * pulse(t, 0.29, 0.368, 0.4, 0.58) + 17 * beat
    flinch = -19 * pulse(t, 1.9, 1.966, 2.003, 2.22)
    if (mode === 'feint') {
      let k = pulse(t, 2.019, 2.335, 2.733, 2.925)
      guard = toward(guard, [0.48, 0.24, 1.448, 21], k)
      hand = toward(hand, [0.189, -0.396, 1.342, 95, -16], k)
      lean -= k * 6
      twist -= k * 31
      tilt = -8 * k
    } else if (mode === 'counter' || mode === 'reach') {
      const back = mode === 'counter'
      const k = pulse(t, 2.012, 2.274, 2.78, 2.959)
      guard = toward(guard, [0.152, 0.437, 0.915, 46], k)
      hand = toward(
        hand,
        curve(
          [
            [2.01, 0.184, -0.445, 1.033, 55, -36],
            [2.173, 0.207, -0.45, 1.579, 121, -21],
            [2.23, 0.342, -0.364, 1.692, 92, -6],
            [2.32, 0.684, -0.208, 1.248, back ? 11 : 33, 1],
            [2.37, 0.683, -0.165, 1.17, 10, 13],
            [2.529, 0.418, -0.483, 1.06, -15, -41],
            [2.8, 0.31, -0.499, 1.041, 6, -32],
          ],
          t,
        ),
        k,
      )
      d -= (0.105 - 0.6 * distB) * beat
      twist += 19 * beat
      lean += 5 * beat
    } else if (!real) {
      guard = toward(guard, [0.445, 0.268, 1.34, 14], beat)
    }
    if (mode !== 'break') d += 0.055 * end
    const hit = pulse(t, 2.79, 2.857, 2.902, 3.139)
    flinch -= hit * (mode === 'break' ? 33 : 13)
    roll += hit * 6
    if (!real) {
      flinch *= 0.6
      lean += hit * 5
    }
  }
  let noclip = 1 - lerp(t, 2.78, 3.02)
  hand[2] = max(hand[2], 0.048 - man.arm * sin(hand[3] * D) * noclip)
  return { r, d, z, lean, twist, roll, tilt, hand, guard, fall, flinch }
}
function footing(r, j, t, side, film) {
  let [x, h, a] = foot(r, j, t)
  let y = 0.173 * side
  if (!r) {
    if (!film.set && j === 0) {
      let k = clamp((t - 3.49) / 0.225)
      x -= 0.148 * smooth(k)
    }
    if (j === 1) y -= 0.082 * side * pulse(t, 1.722, 1.946, 2.22, 2.57)
  } else if (t > 2.79) {
    if (film.set) {
      const launch = lerp(t, j ? 3.064 : 3.14, j ? 3.477 : 3.585)
      const lift = pulse(t, j ? 3.06 : 3.179, j ? 3.31 : 3.427, j ? 3.315 : 3.434, j ? 3.574 : 3.68)
      x = mix(x, j ? -0.7 : -0.633, launch)
      h = 0.17 * lift - 0.009 * launch
      y += side * 0.073 * launch
      a = -84 * launch - 14 * lift
    } else if (j === 1) {
      const k = clamp((t - 2.838) / 0.246)
      x -= 0.273 * smooth(k)
      h += 0.08 * sin(pi * k)
    } else {
      const k = clamp((t - 3.049) / 0.228)
      x -= 0.298 * smooth(k)
      h += 0.065 * sin(pi * k)
    }
  }
  return [[x, y, h + 0.092], a]
}
function loose(i, t, p, film) {
  const u = t - 2.832,
    first = pose(i, 2.832, film),
    start = first.hand
  const x = start[0] - first.d,
    y = start[1],
    z = start[2]
  const el = clamp(u / 0.319),
    skid = lerp(u, 0.3, 0.665)
  const a = mix(start[3], -3, el) + 4 * pulse(u, 0.32, 0.36, 0.365, 0.439)
  const b = mix(start[4], 63, el) + 76 * skid
  const h = max(
    0.064 - p.arm * sin(D * a),
    z - 1.88 * u - 4.91 * u * u,
    0.066 + 0.086 * pulse(u, 0.319, 0.372, 0.387, 0.46),
  )
  return chain(
    tr(x + 0.123 * el - 0.108 * skid, y + 0.702 * el + 0.303 * skid, h),
    rz(b),
    ry(90 - a),
    rz(74 * el + 93 * skid),
  )
}
function actor(f, i, t, film) {
  const man = film.men[i],
    role = man.role,
    sp = man.p
  let { d, z, lean, twist, roll, tilt, hand, guard, fall, flinch, r } = pose(i, t, film)
  const tf = rz(180 * i),
    push = (part, m, leg = 0, wp = 0) => f.items.push({ part, m: prod(tf, m), info: [i, role, leg, wp] })
  const hip = tr(-d, 0, z),
    trunk = chain(hip, ry(lean), rx(roll), rz(twist))
  push('coat', prod(trunk, sc(role ? 0.92 : 1, role ? 0.958 : 1, 1)))
  push(
    role ? 'smock' : 'skirt',
    chain(
      hip,
      ry(lean * (0.38 + 0.56 * fall)),
      rx(roll * 0.47),
      rz(twist * 0.48),
      sc(1.055 - 0.43 * fall, 1.021, role ? 0.835 : 1),
    ),
  )
  const head = chain(
    tr(...at(trunk, 0, 0, 0.559)),
    rz(twist * 0.17),
    ry(
      mix(
        (role ? 4 : 9) +
          lean * 0.24 +
          5 * lerp(t, 2.12, 2.51) +
          (!r && film.set ? 17 * lerp(t, 2.945, 3.512) : 0) +
          flinch,
        lean + 4,
        lerp(fall, 0, 0.946),
      ),
    ),
    tr(0, 0, 0.101),
  )
  push([i ? 'helmB' : 'helm', 'hood', 'cap'][role], head)
  f.heads[i] = at(prod(tf, head))
  for (let j = 0; j < 2; j++) {
    const side = i ? 1 - 2 * j : 2 * j - 1,
      top = at(prod(hip, rz(i ? -18 : 17)), 0, 0.112 * side, 0)
    let [ankle, a] = footing(r, j, t, side, film)
    const knee = hinge(top, ankle, [1, side * (0.475 + fall * 2.8), 1.42 * fall], 0.441, 0.447)
    push('thigh', between(top, knee), 1)
    push('calf', between(knee, ankle), 1)
    push('boot', chain(tr(...ankle), rz((j ? 48 : 14) * side), ry(a), tr(0, 0, -0.093)), 1)
    f.feet.push(...at(tf, ...ankle).slice(0, 2))
  }
  let [x, y, h, a, b] = hand
  const fist = chain(tr(x - d, y, h), rz(b), ry(90 - a))
  const grip = r && film.set && t > 2.832 ? loose(i, t, man, film) : fist
  if (man.mace) {
    push('shaft', prod(grip, sc(1, 1, man.arm / 0.54)), 0, 1)
    const thick = clamp(sqrt(sp[1] / 1.23) * (1 + (sp[2] - 29) * 0.009), 0.83, 1.21)
    push('mace', chain(grip, tr(0, 0, man.arm), sc(thick)), 0, 1)
  } else if (man.custom) {
    push('commission', grip, 0, 1)
  } else {
    push(
      film.set ? 'sword' : 'rebated',
      prod(grip, sc(clamp(sqrt(sp[1] / 1.2) * (1 + (sp[2] - 10) * 0.012), 0.83, 1.19), 1, man.arm / 0.884)),
      0,
      1,
    )
  }
  push('hand', fist)
  f.hands[i] = at(prod(tf, grip))
  f.tips[i] = at(prod(tf, grip), 0, 0, man.arm)
  let [u, v, w, ang] = guard
  const shield = chain(tr(u - d, v, w), rz(ang), ry(tilt), rx(roll * 0.7 + fall * 77))
  push(role ? 'buckler' : i ? 'cross' : 'heater', shield)
  const gaunt = prod(shield, tr(-0.093, role ? 0 : -0.11, 0.012))
  push('hand', gaunt)
  f.shields[i] = at(prod(tf, shield), 0.07, 0, 0)
  for (const s of [-1, 1]) {
    const shoulder = at(trunk, 0, s * 0.218, 0.411),
      palm = at(s < 0 ? fist : gaunt)
    let mid = hinge(
      shoulder,
      palm,
      s < 0 ? [-0.27, -0.85, -1 + 0.95 * fall] : [-0.84, 1, -0.64 + fall],
      0.334,
      0.354,
    )
    if (s > 0) {
      let axis = [shield[0], shield[4], shield[8]],
        l = dot(sub(mid, at(shield)), axis)
      if (l > -0.103) mid = add(mid, mul(axis, -0.103 - l))
    }
    if (fall) {
      mid = toward(mid, [-d - 0.123, s * 0.382, 0.103], lerp(fall, 0.6, 1))
      mid[2] = max(0.095, mid[2])
    }
    push('upper', between(shoulder, mid))
    push('lower', between(mid, palm))
  }
}
function shot(film, t, still = false) {
  const r = film.win ? 0 : 1,
    dir = r ? -1 : 1
  const end = lerp(t, 2.275, 2.78) * (1 - lerp(t, 2.879, 3.58)),
    wide = lerp(t, 3.044, 3.715)
  const bind = pulse(t, 1.27, 1.86, 1.998, 2.385),
    travel = pulse(t, 0.68, 1.166, 1.341, 1.895)
  const drop = wide * (film.set ? 0.339 : 0.058)
  const focus =
    (0.113 * bind -
      0.32 * travel +
      0.447 * end +
      0.548 * wide +
      0.115 * pulse(t, 3.12, 3.339, 3.46, 3.817) * Number(!!film.set)) *
    dir
  const wind =
    0.089 * pulse(t, 0, 0.103, 0.18, 0.325) +
    0.104 * pulse(t, 0.407, 0.548, 0.61, 0.725) +
    0.115 * pulse(t, 1.18, 1.34, 1.426, 1.517) +
    0.184 * pulse(t, 2.426, 2.612, 2.68, 2.806)
  const width = still
    ? 4.2
    : 4.37 - 0.17 * sin(t * 3.75) - 0.72 * bind - 1.014 * end + 0.086 * wide + wind * 1.6
  let kick = 0,
    sway = 0
  if (!still)
    timeMarks.forEach((k, i) => {
      if (
        (i === 4 && (!film.set || film.tech === 'feint' || film.tech === 'reach')) ||
        (i === 6 && !film.set)
      )
        return
      const delta = t - k
      if (delta < 0 || delta > 0.204) return
      const weight = [0.028, 0.042, 0.023, 0.034, 0.037, 0.079, 0.026][i],
        a = delta * 49
      kick += cos(a) * weight * Math.exp(-delta * 19)
      sway += sin(a * 1.28) * weight * dir * (i % 2 ? -1 : 1) * Math.exp(-delta * 22)
    })
  const ha = film.tech === 'feint' ? -0.22 : 0.111
  const pt = [focus + sway, -0.015, 1.042 + wind + end * ha + 0.108 * bind - drop + kick]
  const eye = [
    pt[0] + (-0.669 + 1.5 * lerp(t, 0, 1.49) - 1.79 * lerp(t, 1.5, 2.46) + 1.85 * lerp(t, 2.52, 3.795)) * dir,
    -5.12,
    1.244 + 0.23 * travel + 0.166 * bind - 0.126 * end + 0.266 * wide,
  ]
  const f = {
    target: pt,
    eye,
    width,
    proj: camera(width, eye, pt),
    items: [],
    feet: [],
    set: film.set,
    tips: [],
    shields: [],
    hands: [],
    heads: [],
    frame: [
      width / 5.15,
      clamp(pt[0] / 5.15 - 0.057 * (eye[0] - pt[0]), width / 10.3 - 0.499, 0.499 - width / 10.3),
      clamp((pt[2] - 1.08) / 2.897, width / 10.3 - 0.499, 0.499 - width / 10.3),
      width,
    ],
  }
  actor(f, 0, t, film)
  actor(f, 1, t, film)
  return f
}

export { shot, pose, timeMarks, toward }
