// Row-major, Z up. World distances are in metres.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  mix = (a, b, x) => a + (b - a) * x,
  smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x)),
  lerp = (t, a, b) => smooth((t - a) / (b - a)),
  pi = Math.PI,
  D = pi / 180,
  { sin, cos, hypot, round, abs, min, max, sqrt } = Math
const sub = (a, b) => a.map((v, k) => v - b[k]),
  add = (a, b) => a.map((v, k) => v + b[k]),
  mul = (p, s) => p.map((x) => x * s),
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  unit = (p) => mul(p, 1 / (hypot(...p) || 1)),
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const tr = (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1],
  sc = (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]
function rot(a, n) {
  const s = sin(a * D),
    c = cos(a * D),
    i = (n + 1) % 3,
    j = (n + 2) % 3,
    m = sc(1)
  m[i * 5] = m[j * 5] = c
  m[i * 4 + j] = -s
  m[j * 4 + i] = s
  return m
}
const rx = (a) => rot(a, 0),
  ry = (a) => rot(a, 1),
  rz = (a) => rot(a, 2)
function prod(a, b) {
  const p = []
  for (let i = 0; i < 16; i += 4)
    for (let j = 0; j < 4; j++)
      p.push(a[i] * b[j] + a[i + 1] * b[j + 4] + a[i + 2] * b[j + 8] + a[i + 3] * b[j + 12])
  return p
}
const chain = (...mm) => mm.reduce(prod),
  at = (m, x = 0, y = 0, z = 0) => [0, 4, 8].map((i) => m[i] * x + m[i + 1] * y + m[i + 2] * z + m[i + 3])
function between(a, b) {
  let v = sub(b, a),
    x = unit(cross([0, 1, 0], v)),
    y = cross(unit(v), x)
  return [x[0], y[0], v[0], a[0], x[1], y[1], v[1], a[1], x[2], y[2], v[2], a[2], 0, 0, 0, 1]
}
function hinge(a, b, guide, L, M) {
  const v = sub(b, a),
    len = max(0.003, hypot(...v)),
    d = unit(v),
    bend = unit(sub(guide, mul(d, dot(d, guide)))),
    u = (len * len + L * L - M * M) / (2 * len)
  return add(add(a, mul(d, u)), mul(bend, sqrt(max(0.0004, L * L - u * u))))
}
function look(pos, pt) {
  let z = unit(sub(pos, pt)),
    x = unit(cross([0, 0, 1], z)),
    y = cross(z, x)
  return [...x, -dot(x, pos), ...y, -dot(y, pos), ...z, -dot(z, pos), 0, 0, 0, 1]
}
function camera(width, eye, target) {
  const k = (2 * hypot(...sub(eye, target))) / width
  return prod([k, 0, 0, 0, 0, (k * 16) / 9, 0, 0, 0, 0, -1.002, -0.1001, 0, 0, -1, 0], look(eye, target))
}
function proj(m, x, y, z) {
  const a = at(m, x, y, z),
    w = m[12] * x + m[13] * y + m[14] * z + m[15]
  return [0.5 + (0.5 * a[0]) / w, 0.5 - (0.5 * a[1]) / w, a[2] / w]
}
const sun = unit([-0.7, 0.76, 1]),
  light = prod(sc(0.338, 0.336, -0.123), look(mul(sun, 5), [0, 0, 0]))

export {
  clamp,
  mix,
  smooth,
  lerp,
  pi,
  D,
  sin,
  cos,
  hypot,
  round,
  abs,
  min,
  max,
  sqrt,
  sub,
  add,
  mul,
  dot,
  unit,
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
  sun,
  light,
}
