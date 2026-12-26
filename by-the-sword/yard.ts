import { Color, Vector3 } from 'three'
import type { wheelWear } from './cart-roads'
import { seeded } from './surfaces'

// Everything in this yard shares the village's shaded wood, reed and plain
// vertex-colour batches. Dimensions are metres in the River Gate frame.
type Quad = (
  material: number,
  colour: number | Color,
  a: Vector3,
  b: Vector3,
  c: Vector3,
  d: Vector3,
  width?: number,
  height?: number,
  shade?: number,
) => void
type Stick = (
  a: Vector3,
  b: Vector3,
  width: number,
  colour: number,
  faces?: number,
  cap?: boolean,
  back?: number,
) => void
const wood = 0,
  reed = 2,
  plain = 4
const tau = 2 * Math.PI

export function reedEave(quad: Quad, stick: Stick) {
  const random = seeded(665)
  // The cut ends sag in shallow scallops between bundles. The upper roll
  // catches the sun while the hanging tips are under the lip of the roof.
  function bundle(i: number) {
    const x = -5.46 + i * 0.13
    const y = 3.87 + 0.021 * Math.cos(i * 0.41) + (i % 2 ? -0.026 : 0.016) + random() * 0.019
    const z = 5.18 + (i % 2 ? 0.042 : 0) + random() * 0.017
    return {
      edge: new Vector3(x, y, z),
      roll: new Vector3(x, y + 0.21, z + 0.031),
      top: new Vector3(x, 4.27 + 0.027 * Math.sin(i * 0.34) + random() * 0.026, 5.09),
    }
  }
  let a = bundle(0),
    previous = a.roll.clone().add(new Vector3(0, -0.009, 0.051))
  for (let i = 1; i <= 84; i++) {
    const b = bundle(i)
    const straw = [0xc4a164, 0xb89458, 0xd5b178, 0xc4a668][i % 4]
    quad(reed, 0xa28050, a.edge, b.edge, b.roll, a.roll, 0.075, 0.15, 1.7)
    quad(reed, straw, a.roll, b.roll, b.top, a.top, 0.075, 0.19)
    for (let j = 0; j < 6; j++) {
      const t = random()
      const base = a.edge.clone().lerp(b.edge, t)
      const tip = base.clone().add(new Vector3((random() - 0.5) * 0.078, -0.027 - random() ** 2 * 0.19, 0.047))
      const left = base.clone().lerp(a.roll.clone().lerp(b.roll, t), 0.24 + 0.69 * random())
      left.z += 0.012
      const right = left.clone()
      right.x += 0.014 + random() * 0.029
      quad(plain, j % 3 ? 0x97703f : 0xbe9b62, right, left, tip, tip, 1, 1, 0.37)
    }
    if (i % 4 === 0) {
      // Slender hazel spars pin the bundles together.
      const pin = b.roll.clone().add(new Vector3(0, -0.009, 0.051))
      const lean = i === 84 ? -0.085 : 0.063 + 0.031 * Math.cos(i * 0.17)
      stick(pin, b.top.clone().add(new Vector3(lean, -0.015, 0.016)), 0.015, 0x806144, 4, true)
      stick(previous, pin, 0.018, 0x9a7547, 4)
      previous = pin
    }
    a = b
  }
}

export const cartAngle = 0.36
const cos = Math.cos(cartAngle),
  sin = Math.sin(cartAngle)
export function cartAt(x: number, y: number, z: number) {
  return new Vector3(4.46 + x * cos - z * sin, y, 7.07 + x * sin + z * cos)
}

// Wind gathers the leaves in shallow drifts against the wattle. Share the
// positions with the contact mask so the curls sit on the packed earth.
export function leafDrifts() {
  const random = seeded(1267)
  const leaves: { x: number; z: number; radius: number; angle: number; tone: number }[] = []
  const colours = [0xc28332, 0x9f5b21, 0xc67429, 0xe1a744, 0x985331, 0xb58c38]
  for (const [x, z, w, d, count] of [
    [-3.43, 4.74, 2.6, 0.55, 43],
    [3.57, 4.67, 2.29, 0.5, 39],
    [-4.09, 6.41, 1.08, 0.72, 22],
    [3.53, 6.94, 1.24, 1.17, 22],
    [-2.48, 7.9, 1.49, 1.55, 13],
    [2.55, 8.72, 1.09, 0.94, 11],
    [6.94, 8.11, 0.78, 3.4, 36],
    [-6.93, 7.34, 0.92, 3.35, 42],
    [-3.9, 11.27, 3.86, 0.73, 38],
    [4.97, 11.29, 3.41, 0.75, 26],
  ]) {
    for (let i = 0; i < count; i++) {
      const offset = random() * 2 - 1
      const u = x + w * offset
      const v = z + d * (random() - 0.5) * 1.6 + 0.18 * Math.sin(5 * offset)
      if (v < 4.36 || v > 11.6 || Math.abs(u) > 7.65 || Math.abs(u - Math.max(0, v - 7) * 0.16) < 1.41) continue
      leaves.push({
        x: u,
        z: v,
        radius: 0.037 + random() * 0.054,
        angle: random() * tau,
        tone: colours[Math.floor(random() * colours.length)],
      })
    }
  }
  return leaves
}

export function verges(quad: Quad, leaves: ReturnType<typeof leafDrifts>, wear: ReturnType<typeof wheelWear>) {
  // Bake contact shadows into the growing grass and leaf litter.
  const colour = new Color()
  for (const { x, z, radius: r, angle, tone } of leaves) {
    const c = r * Math.cos(angle),
      s = r * Math.sin(angle)
    const point = (u: number, v: number, h: number) => new Vector3(x + u * c - v * s, 0.009 + h * r, z + u * s + v * c)
    const base = point(-0.84, 0, 0.05),
      tip = point(1, 0.03, 0.26)
    colour.setHex(tone).multiplyScalar(0.39 + 0.95 * wear.light(x, z))
    quad(plain, colour, base, tip, point(0.17, -0.38, 0), point(-0.56, -0.33, 0.04), 1, 1, 0.66)
    quad(plain, colour, tip, base, point(-0.53, 0.35, 0.14), point(0.21, 0.36, 0.33), 1, 1, 0.75)
  }
  const random = seeded(531)
  const stems = [0x776b33, 0x797437, 0x9f8541, 0x5c6128, 0xa28a46]
  // Thin the farthest grass. Keep fuller, splayed tussocks inside the
  // fence, where the pale seed heads are visible against shaded boards.
  for (let i = 0; i < 5900; i++) {
    const x = random() * 28 - 14,
      z = random() * 26 - 13,
      u = Math.abs(x)
    if (u > 8.8 || z < -8 || z > 12.8 || (u < 5.28 && z < 4.21 && z > -4.83)) continue
    const hedge = (Math.abs(z - 4.48) < 0.63 && u > 1.58) || Math.abs(u - 7.6) < 0.57 || Math.abs(z - 11.56) < 0.81
    if (!(hedge || u > 8 || z < -6.8 || z > 11.2 || (z > 5 && u > 3.4 && random() < 0.24))) continue
    if (wear(x + 0.08, z + 0.08) > 0.13) continue
    const near = u < 7.91 && z > 4 && z < 11.8
    const n = near ? 8 : 4,
      height = 0.084 + random() ** 2 * (hedge ? 0.275 : 0.21)
    const sun = 0.29 + 0.71 * wear.light(x + 0.09, z + 0.09)
    for (let j = 0; j < n; j++) {
      const angle = tau * (j / n + random() * 0.11)
      const c = Math.cos(angle),
        s = Math.sin(angle)
      const h = height * (0.5 + random() * 0.78),
        lean = 0.04 + h * (0.27 + random() * 0.77)
      const w = 0.009 + random() * 0.013,
        dx = x + 0.076 + random() * 0.045,
        dz = z + 0.076 + random() * 0.044
      const a = new Vector3(dx + 0.034 * c + w * s, -0.008, dz + 0.034 * s - w * c)
      const b = new Vector3(dx + 0.034 * c - w * s, -0.008, dz + 0.034 * s + w * c)
      const tip = new Vector3(dx + lean * c, h, dz + lean * s)
      colour.setHex(stems[j % stems.length]).multiplyScalar(sun)
      if (near && h > 0.15 && j % 3 === 1) {
        // Longer blades arch out above the shorter, upright ones.
        const u = dx + lean * 0.45 * c,
          v = dz + lean * 0.45 * s
        const left = new Vector3(u + w * 0.61 * s, h * 0.69, v - w * 0.61 * c)
        const right = new Vector3(u - w * 0.61 * s, h * 0.69, v + w * 0.61 * c)
        quad(plain, colour, a, b, right, left, 1, 1, 1.28)
        quad(plain, colour, left, right, tip, tip, 1, 1, 1.73)
      } else {
        quad(plain, colour, a, b, tip, tip, 1, 1, 1.95)
      }
    }
    if (near && hedge && height > 0.28) {
      const tip = new Vector3(x + 0.088, height * 1.28, z + 0.03)
      colour.setHex(0xc5a859).multiplyScalar(sun)
      quad(plain, colour, new Vector3(x, -0.01, z), new Vector3(x + 0.012, -0.01, z), tip, tip)
      quad(
        plain,
        colour,
        tip,
        new Vector3(x + 0.069, tip.y - 0.06, z),
        new Vector3(x + 0.097, tip.y - 0.083, z + 0.013),
        new Vector3(x + 0.107, tip.y - 0.045, z + 0.018),
      )
    }
  }
}

export function timberCart(quad: Quad, stick: Stick) {
  const at = cartAt,
    random = seeded(966)
  const board = 0xb08c60,
    oak = 0x936b40,
    iron = 0x544a40
  for (const side of [-1, 1]) {
    const x = side * 0.91,
      hub = at(x, 0.62, 0)
    // Make a continuous felloe with a dark iron tyre over the outside.
    // Local wheel axis is X. The paired rings share their end positions.
    function rim(i: number, radius: number, inset: number) {
      const angle = (i * tau) / 24
      return at(x + inset, 0.62 + radius * Math.cos(angle), radius * Math.sin(angle))
    }
    for (let j = 0; j < 24; j++) {
      const band = (r: number, t: number, s: number, u: number, tint: number, material = wood) =>
        quad(material, tint, rim(j, r, t), rim(j + 1, r, t), rim(j + 1, s, u), rim(j, s, u), 0.15, 0.062)
      band(0.51, 0.055, 0.51, -0.055, 0x805933)
      band(0.62, -0.052, 0.62, 0.052, iron, plain)
      const felloe = j % 6 ? board : 0x957044
      band(0.51, -0.055, 0.6, -0.055, felloe)
      band(0.6, 0.055, 0.51, 0.055, felloe)
      band(0.62, 0.052, 0.6, 0.055, 0x64574c, plain)
      band(0.6, -0.055, 0.62, -0.052, 0x64574c, plain)
      if (j % 2 === 0) stick(hub, rim(j, 0.535, 0), 0.04, 0xb68d58, 5)
    }
    const axle = (u: number) => at(x + side * u, 0.62, 0)
    stick(axle(-0.17), axle(0.185), 0.123, board, 10, true)
    stick(axle(0.106), axle(0.164), 0.13, iron, 10)
    stick(axle(0.174), axle(0.224), 0.065, 0x716358, 8, true)
    stick(at(x + side * 0.202, 0.51, -0.035), at(x + side * 0.202, 0.74, 0.035), 0.014, iron, 5, true)
    // Tapered side boards, pegged uprights, and two low shafts.
    const shaft = (z: number) => at(0.6 * side, 0.68 - 0.195 * (z + 1.01), z)
    stick(shaft(-1.01), shaft(2.19), 0.061, oak, 6, true)
    stick(shaft(1.89), shaft(1.98), 0.065, iron, 6)
    for (let k = 0; k < 5; k++) {
      const y = 0.63 + 0.133 * k,
        u = side * (0.538 + k * 0.048)
      const a = at(u, y, -0.97),
        b = at(u, y, 1.03)
      quad(wood, board, b, at(u + side * 0.04, y + 0.12, 1.03), at(u + side * 0.04, y + 0.12, -0.97), a, 0.09, 0.88)
      if (k < 4) {
        const w = 0.56 + 0.048 * k,
          z = side * 0.928
        quad(
          wood,
          k === 3 ? 0xbb9768 : board,
          at(w, y, z),
          at(w + 0.047, y + 0.12, z),
          at(-w - 0.047, y + 0.12, z),
          at(-w, y, z),
          0.078,
          0.81,
        )
      }
    }
    stick(at(-0.71, 1.15, side * 0.928), at(0.71, 1.15, side * 0.928), 0.03, board, 4)
    stick(at(0.766 * side, 1.29, -0.977), at(0.766 * side, 1.29, 1.04), 0.032, board, 4, true)
    for (const z of [-0.79, 0.79]) {
      stick(at(0.55 * side, 0.53, z), at(0.85 * side, 1.405, z), 0.049, oak, 5, true)
      for (const k of [0, 3]) {
        const u = 0.604 + k * 0.046,
          y = 0.686 + k * 0.133
        stick(at(u * side, y, z), at((u + 0.06) * side, y, z), 0.021, iron, 5, true)
      }
    }
  }
  quad(wood, oak, at(-0.57, 0.61, -1), at(-0.57, 0.61, 1), at(0.57, 0.61, 1), at(0.57, 0.61, -1))
  stick(at(-0.94, 0.62, 0), at(0.94, 0.62, 0), 0.082, 0x523728)

  // A load of coppiced billets, pale cut faces towards the cart shafts.
  // The upper two rows nest in the gaps between stems in the row below.
  for (let tier = 0; tier < 4; tier++) {
    const count = [5, 5, 4, 3][tier]
    for (let i = 0; i < count; i++) {
      const u = (i - (count - 1) / 2) * 0.224
      const y = [0.795, 1.016, 1.206, 1.396][tier] + random() * 0.006
      const a = at(u, y, -0.85 + random() * 0.14),
        b = at(u + random() * 0.011, y + 0.02, 0.76 + random() * 0.14)
      const radius = 0.115 + random() * 0.009
      stick(a, b, radius, i % 3 ? 0x7b583c : 0x956944, 7, true, tier < 2 ? 0x785132 : 0xb68d5b)
      if (tier < 2) continue
      stick(b, b.clone().lerp(a, -0.006), radius * 0.86, i % 2 ? 0xe0ad70 : 0xd3a36a, 7, true)
      // A short drying check breaks the pale cut face.
      const centre = b.clone().lerp(a, -0.008)
      const angle = 2.46 * i + 1.35 * tier
      const crack = (r: number, t: number) =>
        centre.clone().add(new Vector3(cos * Math.cos(t) * r, Math.sin(t) * r, sin * Math.cos(t) * r))
      const end = crack(0.18 * radius, angle + 0.17)
      quad(plain, 0x794925, crack(0.785 * radius, angle - 0.06), crack(0.79 * radius, angle + 0.06), end, end)
    }
  }
  for (const z of [-0.44, 0.43]) {
    stick(at(-0.56, 0.632, z), at(0.56, 0.632, z), 0.059, oak, 4)
    const knots = [
      [-0.59, 0.56],
      [-0.8, 1.3],
      [-0.27, 1.541],
      [0.265, 1.541],
      [0.8, 1.3],
      [0.59, 0.56],
    ]
    for (let j = 1; j < knots.length; j++) {
      const a = knots[j - 1],
        b = knots[j]
      stick(at(a[0], a[1], z), at(b[0], b[1], z), 0.023, 0xe3bf82, 5)
    }
  }
}
