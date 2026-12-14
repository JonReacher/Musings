import { rack, slots, posters, paperX } from './layout'
import * as T from 'three'
export function buildFurnishings({
  shadow,
  piece,
  software,
  box,
  cyl,
  timber,
  beam,
  oak,
  metal,
  iron,
  brick,
  brass,
  lump,
  rand,
}) {
  const pi = Math.PI
  // Sawn oak tables with pegs and bracing
  function table(x, z) {
    shadow(x, z, 3.6, 1.95)
    for (let s of [-1, 1]) {
      for (let k of [-1, 1]) {
        box(
          x + 0.96 * s,
          0.43,
          z + k * 0.31,
          0.125,
          0.86,
          0.125,
          timber,
          beam,
          0.01,
        )
        shadow(x + 0.96 * s, z + k * 0.31, 0.51, 0.51)
      }
      box(x, 0.73, z + s * 0.32, 2.16, 0.17, 0.09, timber, beam)
      box(x + 0.96 * s, 0.28, z, 0.1, 0.12, 0.81)
    }
    for (const side of [-1, 1]) {
      box(
        x + 0.731 * side,
        0.52,
        z,
        0.082,
        0.76,
        0.094,
        timber,
        beam,
        0.009,
        0,
        side * 0.72,
      )
      for (let i = -2; i <= 2; i++)
        cyl(
          x + 0.96 * side,
          0.932,
          z + i * 0.193,
          0.013,
          0.014,
          0.005,
          metal,
          iron,
          0,
          0,
          8,
        )
    }
    box(x, 0.22, z, 2.11, 0.1, 0.11)
    for (let i = -2; i <= 2; i++)
      box(x, 0.87, z + i * 0.193, 2.32, 0.125, 0.19, timber, oak, 0.009)
    for (let s of [-1, 1])
      cyl(x + 0.96 * s, 0.74, z + 0.38, 0.025, 0.025, 0.04, metal, iron, pi / 2)
  }
  function barrel(x, z, s = 1) {
    shadow(x, z, 1.46 * s, 1.46 * s)
    if (!software) {
      // Closed radial staves follow a cooper's bulge, separated by narrow seams.
      for (let i = 0; i < 20; i++) {
        const shape = new T.Shape()
        shape.moveTo(0.36, 0)
        shape.bezierCurveTo(0.45, 0.28, 0.45, 0.64, 0.36, 0.92)
        shape.lineTo(0.336, 0.92)
        shape.bezierCurveTo(0.426, 0.64, 0.426, 0.28, 0.336, 0)
        shape.closePath()
        const profile = shape.getPoints(5).map((p) => p.multiplyScalar(s))
        const stave = new T.LatheGeometry(
          profile,
          2,
          (i * pi) / 10,
          pi / 10 - 0.006,
        )
        piece(
          stave,
          timber,
          [0xa47249, 0xb98659, 0x96643d, 0x8a5734, 0xb17c54][i % 5],
          x,
          0,
          z,
        )
      }
      for (const [y, r] of [
        [0.09, 0.386],
        [0.36, 0.428],
        [0.57, 0.428],
        [0.83, 0.386],
      ]) {
        cyl(
          x,
          y * s,
          z,
          (r + 0.011) * s,
          (r + 0.011) * s,
          0.048 * s,
          metal,
          iron,
          0,
          0,
          40,
        )
        for (let i = 0; i < 10; i++)
          piece(
            new T.IcosahedronGeometry(0.014 * s),
            metal,
            0x847667,
            x + s * (r + 0.01) * Math.cos(0.628 * i),
            y * s,
            z + s * (r + 0.01) * Math.sin(0.628 * i),
          )
      }
      for (let i = -3; i <= 3; i++)
        box(
          x + i * 0.095 * s,
          0.91 * s,
          z,
          0.093 * s,
          0.029 * s,
          2 * s * Math.sqrt(0.335 ** 2 - (i * 0.095) ** 2),
          timber,
          beam,
          0.004,
        )
      return
    }
    cyl(x, 0.23 * s, z, 0.434 * s, 0.369 * s, 0.46 * s, timber, beam, 0, 0, 14)
    cyl(x, 0.69 * s, z, 0.37 * s, 0.434 * s, 0.46 * s, timber, oak, 0, 0, 14)
    for (const y of [0.09, 0.36, 0.57, 0.84]) {
      const r = (y > 0.2 && y < 0.7 ? 0.438 : 0.398) * s
      cyl(x, y * s, z, r, r, 0.062 * s, metal, iron, 0, 0, 14)
    }
    cyl(x, 0.923 * s, z, 0.357 * s, 0.357 * s, 0.02, timber, beam)
  }
  table(-3.25, -3.65)
  table(3.25, -3.65)
  barrel(-4.45, -2.74)
  barrel(-4.34, -1.78, 0.84)
  // One display bay. The lower ledge takes the weight, the rail sits
  // behind the pieces and pairs of short pins divide the five positions.
  const { tableX: x, z, base } = rack
  shadow(x, z, 2.05, 3.52)
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      box(x + side * 0.35, 0.425, z + end, 0.12, 0.85, 0.12, timber, beam, 0.01)
      cyl(
        x + side * 0.35,
        0.06,
        z + end,
        0.093,
        0.093,
        0.12,
        metal,
        iron,
        0,
        0,
        8,
      )
    }
    box(x + side * 0.35, 0.75, z, 0.09, 0.18, 2.1, timber, beam, 0.008)
    box(x, 0.25, z + side, 0.72, 0.1, 0.095, timber, beam)
    box(4.94, 1.84, z + side * 1.15, 0.27, 1.76, 0.095, timber, beam, 0.009)
    for (const h of [base - 0.05, 1.66, 2.66])
      cyl(
        4.79,
        h,
        z + side * 1.15,
        0.024,
        0.027,
        0.042,
        metal,
        brass,
        0,
        pi / 2,
        8,
      )
  }
  box(x, 0.25, z, 0.11, 0.1, 2, timber, beam)
  box(x, 0.88, z, 0.97, 0.11, 2.32, timber, oak, 0.013)
  box(x, 0.942, z, 0.85, 0.014, 2.21, brick, 0x5d251c)
  for (const edge of [-0.4, 0.4])
    box(x + edge, 0.952, z, 0.014, 0.006, 2.2, metal, brass)
  box(4.79, base - 0.05, z, 0.5, 0.1, 2.41, timber, oak, 0.012)
  box(4.89, 1.66, z, 0.15, 0.11, 2.3, timber, oak, 0.008)
  box(4.92, 2.66, z, 0.18, 0.09, 2.34, timber, beam, 0.008)
  for (const at of slots) {
    box(rack.x, base + 0.005, at, 0.18, 0.01, 0.29, brick, 0x54211d)
    for (const offset of [-0.085, 0.085]) {
      cyl(
        4.715,
        1.66,
        at + offset,
        0.013,
        0.013,
        0.21,
        metal,
        iron,
        0,
        pi / 2,
        10,
      )
      cyl(
        4.61,
        1.66,
        at + offset,
        0.018,
        0.018,
        0.026,
        metal,
        brass,
        0,
        pi / 2,
        10,
      )
    }
  }
  // Pinboards sit against the plank wall, clear of the structural posts.
  for (const { y, z, width, height } of posters) {
    box(
      paperX - 0.064,
      y,
      z,
      0.12,
      height + 0.13,
      width + 0.13,
      timber,
      beam,
      0.014,
    )
    for (const side of [-1, 1]) {
      box(
        paperX - 0.006,
        y + side * (height / 2 + 0.035),
        z,
        0.05,
        0.06,
        width + 0.15,
        timber,
        oak,
        0.008,
      )
      for (const end of [-1, 1])
        cyl(
          paperX + 0.008,
          y + side * (height / 2 - 0.034),
          z + end * (width / 2 - 0.034),
          0.014,
          0.014,
          0.016,
          metal,
          brass,
          0,
          pi / 2,
          10,
        )
    }
  }
  box(-4.57, 0.87, 0.54, 0.78, 0.125, 1.24, timber, oak)
  for (const x of [-4.83, -4.31])
    for (const z of [0.04, 1.05])
      box(x, 0.42, z, 0.09, 0.85, 0.09, timber, beam)
  box(-4.57, 0.65, 0.54, 0.75, 0.15, 1.13, timber, beam)
  for (let y = 0; y < 4; y++)
    for (let j = 0; j < 5 - y; j++) {
      let x = -4.1 + j * 0.19 + y * 0.09,
        z = -3.53 + rand() * 0.15
      cyl(x, 1.02 + y * 0.16, z, 0.097, 0.094, 0.67, timber, beam, pi / 2, 0, 9)
      cyl(
        x,
        1.02 + y * 0.16,
        z + 0.338,
        0.082,
        0.082,
        0.01,
        timber,
        0xcba173,
        pi / 2,
        0,
        9,
      )
    }
  for (let k of [-1, 1]) {
    box(-2.76 + k * 0.38, 1.06, -3.61, 0.049, 0.26, 0.74)
    box(-2.76, 1.06, -3.61 + k * 0.36, 0.8, 0.26, 0.045)
  }
  for (let i = 0; i < 35; i++)
    lump(
      -3.03 + rand() * 0.54,
      1.19 + rand() * 0.1,
      -3.87 + rand() * 0.51,
      0.104,
      0.113,
      0.098,
      brick,
      rand() < 0.5 ? 0x323333 : 0x686361,
    )

  for (let i = 0; i < 3; i++)
    box(-3.05, 1.92 + i * 0.33, -4.17, 2.12, 0.137, 0.081, timber, beam)
  for (let i = 0; i < 7; i++) {
    let x = -3.96 + i * 0.282,
      y = 1.95 + rand() * 0.25
    cyl(x, y, -4.03, 0.022, 0.025, 0.7, timber, oak)
    box(x, y + 0.31, -4.03, 0.216, 0.131, 0.12, metal, iron, 0.015)
    cyl(x, 2.25, -4.07, 0.015, 0.015, 0.19, metal, brass, pi / 2)
  }
}
