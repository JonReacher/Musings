import * as T from 'three'
import { canvasTex, seeded } from './surfaces'
import { elevation, hamlet } from './meadow'

// Window faces share the untextured village batch with the door recesses.
export const paneColour = 0x44505b

// Staggered courses of split oak. Bake the end grain, lips and dark gaps
// into a small repeating tile so a whole pitch only needs two triangles.
export function shakes() {
  const rng = seeded(381)
  return canvasTex(384, 384, (c: CanvasRenderingContext2D) => {
    c.fillStyle = '#423930'
    c.fillRect(0, 0, 384, 384)
    for (let row = 0; row < 12; row++) {
      for (let i = 0; i < 16; i++) {
        const left = i * 24 + (row % 2) * 12
        const tone = 0.64 + rng() * 0.48
        const end = Math.floor(rng() * 3)
        for (const x of [left, left - 384]) {
          if (x + 24 < 0) continue
          const y = row * 32
          const ramp = c.createLinearGradient(0, y, 0, y + 32)
          ramp.addColorStop(0, '#5b5144')
          ramp.addColorStop(0.16, '#998f7f')
          ramp.addColorStop(0.93, '#d3caba')
          ramp.addColorStop(1, '#fdf0d5')
          c.fillStyle = ramp
          c.globalAlpha = Math.min(1, tone)
          c.fillRect(x, y, 22, 32 - end)
          c.globalAlpha = 1
          for (let j = 0; j < 9; j++) {
            c.fillStyle = j % 3 ? '#45352c30' : '#fff7dd2c'
            c.fillRect(x + Math.floor(rng() * 21), y + rng() * 6, 1 + rng(), 12 + rng() * 14)
          }
        }
      }
    }
  })
}

type Point = T.Vector3
type Quad = (
  material: number,
  colour: number,
  a: Point,
  b: Point,
  c: Point,
  d: Point,
  w?: number,
  h?: number,
  shade?: number,
) => void
type Stick = (a: Point, b: Point, width: number, colour: number, faces?: number) => void

export function cottage(home: (typeof hamlet)[number], quad: Quad, stick: Stick) {
  const { x, z, yaw, half, rise, form } = home
  const hall = form === 'hall',
    croft = form === 'croft'
  const y = elevation(x, z)
  const timber = 0x896f56,
    trim = 0x634b3a
  const deep = 2.15,
    eave = (croft ? 2.23 : 2.36) + rise
  const peak = eave + (hall ? 3.32 : croft ? 2.15 : 2.82)
  const slope = (peak - eave + 0.23) / (deep + 0.42)
  const wood = 0,
    plaster = 1,
    reed = 2,
    stone = 3,
    plain = 4,
    tile = 5

  // Each wall faces local +Z. Use the same coordinates for gable boards,
  // bargeboards and roof so the triangles meet under the projecting eaves.
  function frame(angle: number, origin = new T.Vector3(x, y, z)) {
    const s = Math.sin(angle),
      c = Math.cos(angle)
    return (u: number, v: number, d: number) =>
      new T.Vector3(origin.x + c * u + s * d, origin.y + v, origin.z - s * u + c * d)
  }
  type Frame = ReturnType<typeof frame>
  function panel(
    at: Frame,
    a: number,
    b: number,
    low: number,
    high: number,
    d: number,
    mat: number,
    col: number,
    shade = 1,
  ) {
    quad(
      mat,
      col,
      at(a, low, d),
      at(b, low, d),
      at(b, high, d),
      at(a, high, d),
      (b - a) * 0.57,
      (high - low) * 0.53,
      shade,
    )
  }
  function gable(at: Frame, w: number, d: number, low: number, high: number, slope: number) {
    const boards = 2 * Math.ceil(w / 0.22)
    const height = (u: number) => high - slope * Math.abs(u) - 0.025
    for (let j = 0; j < boards; j++) {
      const a = w * ((2 * j) / boards - 1),
        b = w * ((2 * (j + 1)) / boards - 1)
      quad(
        wood,
        0xbd9b73,
        at(a, low, d),
        at(b, low, d),
        at(b, height(b), d),
        at(a, height(a), d),
        0.14,
        1,
        0.56,
      )
    }
    stick(at(-w, low, d), at(w, low, d), 0.105, trim, 4)
  }
  function pitch(at: Frame, w: number, run: number, low: number, high: number) {
    for (const sign of [-1, 1]) {
      const a = at(-w * sign, low, run * sign),
        b = at(w * sign, low, run * sign)
      const c = at(w * sign, high, 0),
        d = at(-w * sign, high, 0)
      if (hall) {
        // The thatcher rolls the ends over the bargeboards and lashes
        // the ridge. Keep the underside dark from the yard.
        const up = new T.Vector3(0, 0.24, 0)
        const A = a.clone().add(up),
          B = b.clone().add(up)
        const C = c.clone().add(up),
          D = d.clone().add(up)
        quad(reed, 0xb39d77, A, B, C, D, w * 0.76, 1.23, 1.16)
        quad(wood, 0x362616, d, c, b, a, w, 1.23)
        quad(reed, 0x917346, a, b, B, A, w * 0.9, 0.13)
        quad(reed, 0x8c6b39, b, c, C, B, 1.6, 0.1)
        quad(reed, 0x8c6b39, d, a, A, D, 1.6, 0.1)
        if (sign === 1) stick(C, D, 0.19, 0x957849, 6)
        for (let i = -4; i <= 4; i++)
          stick(
            at((w * i) / 4.3, high + 0.48, -sign * 0.15),
            at((w * i) / 4.3, high - 0.41, sign * 0.58),
            0.055,
            trim,
            4,
          )
      } else {
        quad(tile, croft ? 0x878478 : 0xb7b4a9, a, b, c, d, w * 0.65, a.distanceTo(d) * 0.28, 1.25)
      }
      // An unbroken fascia hides the underside, including the porch valley.
      stick(a, b, 0.107, trim, 4)
      stick(b, c, 0.098, timber, 5)
      stick(d, a, 0.098, timber, 5)
    }
    stick(at(-w - 0.06, high, 0), at(w + 0.06, high, 0), 0.13, 0x958474, 6)
  }
  function window(at: Frame, u: number, d: number) {
    panel(at, u - 0.58, u + 0.58, 0.62, 2.03, d + 0.055, wood, trim)
    panel(at, u - 0.46, u + 0.46, 0.78, 1.91, d + 0.09, plain, paneColour, 0.55)
    for (let i = -1; i <= 1; i++)
      stick(at(u + i * 0.24, 0.77, d + 0.12), at(u + i * 0.24, 1.93, d + 0.12), 0.025, timber, 4)
    for (const v of [0.72, 1.32, 1.96])
      stick(at(u - 0.57, v, d + 0.13), at(u + 0.57, v, d + 0.13), v === 1.32 ? 0.044 : 0.068, timber, 4)
  }
  const front = frame(yaw)
  for (let k = 0; k < 4; k++) {
    const at = frame(yaw + (k * Math.PI) / 2)
    const end = k % 2 === 1,
      w = end ? deep : half,
      d = end ? half : deep
    // Run the masonry well below the local terrain, including the corners.
    panel(at, -w, w, -0.74, 0.39, d, stone, 0x786c5f)
    panel(
      at,
      -w,
      w,
      0.39,
      end ? eave : peak - slope * deep - 0.027,
      d,
      hall || croft ? plaster : stone,
      hall ? 0xe2c28f : croft ? 0xf8ead0 : 0xae785d,
      0.44,
    )
    if (hall) {
      for (const sign of [-1, 1])
        stick(at(sign * w, 0.47, d + 0.07), at(sign * (w - 0.81), eave - 0.16, d + 0.07), 0.074, trim, 4)
    }
    for (const v of [0.36, eave - 0.07])
      stick(at(-w, v, d + 0.035), at(w, v, d + 0.035), 0.105, timber, 4)
    for (const u of end ? [-w, w] : [-w, -w * 0.39, w * 0.39, w])
      stick(at(u, -0.09, d + 0.035), at(u, eave + 0.04, d + 0.035), 0.119, timber, 4)
    if (end) {
      gable(at, deep, d, eave, peak, slope)
      if (!croft) window(at, 0, d)
      if (hall) {
        stick(at(0, eave, d + 0.04), at(0, peak, d + 0.04), 0.11, trim, 4)
        continue
      }
      // Recessed round loft vent.
      const hub = at(0, peak - 1.16, d + 0.045)
      const rim = (j: number) =>
        at(
          0.31 * Math.cos((j * Math.PI) / 6),
          peak - 1.16 + 0.31 * Math.sin((j * Math.PI) / 6),
          d + 0.045,
        )
      for (let j = 0; j < 12; j++) {
        const a = rim(j),
          b = rim(j + 1)
        quad(plain, 0x302923, hub, a, b, b)
        stick(a, b, 0.032, trim, 4)
      }
    } else {
      for (const sign of croft ? [1] : [-1, 1]) window(at, sign * w * 0.66, d)
      if (croft) {
        for (const sign of [-1, 1]) {
          const u = w * 0.66 + sign * 0.8
          panel(at, u - 0.19, u + 0.19, 0.69, 1.98, d + 0.09, wood, 0x6b7960)
        }
      }
    }
  }
  pitch(front, half + 0.35, deep + 0.42, eave - 0.23, peak)

  const porch = 0.92,
    door = deep + (form === 'porch' ? 0.87 : 0.04)
  if (form === 'porch') {
    gable(front, porch, door, 2.15, 3.34, (3.34 - 2.12) / 1.06)
    for (const sign of [-1, 1]) {
      const at = frame(yaw + (sign * Math.PI) / 2, front(0, 0, deep + 0.435))
      panel(at, -0.435, 0.435, -0.22, 2.25, porch, wood, timber, 0.62)
      stick(front(sign * porch, -0.2, door), front(sign * porch, 2.18, door), 0.1, timber, 5)
    }
    pitch(frame(yaw + Math.PI / 2, front(0, 0, deep + 0.05)), 1.24, 1.06, 2.12, 3.34)
    panel(front, -porch, porch, -0.18, 2.15, door, wood, 0x96846e)
  } else {
    for (const sign of [-1, 1])
      stick(
        front(sign * 0.69, -0.08, door + 0.02),
        front(sign * 0.69, 2.17, door + 0.02),
        0.092,
        timber,
        4,
      )
    stick(front(-0.83, 2.08, door + 0.04), front(0.83, 2.08, door + 0.04), 0.12, trim, 4)
    if (croft) {
      // A shallow pentice with paired timber knees.
      quad(
        tile,
        0x888073,
        front(-1, 2.08, door + 0.78),
        front(1, 2.08, door + 0.78),
        front(1, 2.48, deep),
        front(-1, 2.48, deep),
        0.7,
        0.28,
      )
      for (const sign of [-1, 1])
        stick(front(sign * 0.74, 1.55, door), front(sign * 0.74, 2.08, door + 0.65), 0.07, trim, 4)
    }
  }
  panel(front, -0.62, 0.62, 0, 2.08, door + 0.032, plain, 0x39291f)
  for (let i = 0; i < 6; i++)
    panel(front, -0.54 + i * 0.18, -0.37 + i * 0.18, 0, 1.99, door + 0.064, wood, 0xa28b71, 0.72)
  for (const v of [0.38, 1.59])
    stick(front(-0.54, v, door + 0.09), front(0.52, v, door + 0.09), 0.047, trim, 4)

  if (croft) return
  const flue = front(half * (hall ? 0.64 : -0.53), peak + (hall ? 0.8 : 0.56), -0.26)
  for (let i = 0; i < 4; i++) {
    const at = frame(yaw + (i * Math.PI) / 2, flue)
    panel(at, -0.245, 0.245, -1.7, 0, 0.245, stone, 0x85614a, 0.69)
    panel(at, -0.31, 0.31, -0.09, 0.09, 0.31, stone, 0x56483c)
  }
  return flue
}
