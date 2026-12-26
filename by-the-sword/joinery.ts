import type { WorkshopTools } from './workshop-tools'
import * as T from 'three'
import type { WorkshopDefinition } from './room'

// A nailed farrier's shoe on both faces of a weathered board. Leave the
// centre of the doorway clear, including from the apprentice starting view.
export function smithSign({ piece, box, cyl, timber, metal, iron }: WorkshopTools) {
  const y = 2.83,
    z = 4.461,
    pi = Math.PI
  const rim = [
    [-0.74, 0.16],
    [-0.647, 0.264],
    [-0.29, 0.264],
    [-0.212, 0.312],
    [0.212, 0.312],
    [0.29, 0.264],
    [0.647, 0.264],
    [0.74, 0.16],
    [0.74, -0.141],
    [0.631, -0.211],
    [0.34, -0.211],
    [0.17, -0.29],
    [0, -0.346],
    [-0.17, -0.29],
    [-0.34, -0.211],
    [-0.631, -0.211],
    [-0.74, -0.141],
  ]
  function plate(points: number[][], depth: number, bevel: number) {
    return new T.ExtrudeGeometry(new T.Shape(points.map(([x, v]) => new T.Vector2(x, v))), {
      depth,
      bevelSegments: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
    }).translate(0, 0, -depth / 2)
  }
  piece(plate(rim, 0.068, 0.013), timber, 0x74452b, 0, y, z)
  for (const s of [-1, 1]) {
    const x = s * 0.504
    // Short chain slung from a staple in the lintel.
    box(x, 3.348, 4.411, 0.046, 0.056, 0.192, metal, iron)
    for (let i = 0; i < 4; i++)
      piece(
        new T.TorusGeometry(0.041, 0.01, 5, 10).scale(0.78, 1.46, 1),
        metal,
        iron,
        x,
        3.316 - i * 0.084,
        z,
        0,
        i % 2 ? pi / 2 : 0,
      )
  }
  const shoe = new T.Shape()
  shoe.moveTo(-0.163, 0.197)
  shoe.bezierCurveTo(-0.337, -0.026, -0.203, -0.246, 0, -0.246)
  shoe.bezierCurveTo(0.203, -0.246, 0.337, -0.026, 0.163, 0.197)
  shoe.lineTo(0.094, 0.164)
  shoe.bezierCurveTo(0.229, -0.055, 0.115, -0.161, 0, -0.161)
  shoe.bezierCurveTo(-0.115, -0.161, -0.229, -0.055, -0.094, 0.164)
  shoe.closePath()
  for (const face of [-1, 1]) {
    const at = z + face * 0.053
    const shoeColour = face > 0 ? 0xb38a56 : 0xe5bc79
    const panel = rim.map(([x, v]) => [x * 0.954, v * 0.89])
    piece(plate(panel, 0.014, 0.005), timber, face > 0 ? 0x43271a : 0x70432c, 0, y, at)
    const shoeMesh = new T.ExtrudeGeometry(shoe, {
      depth: 0.021,
      bevelSize: 0.006,
      bevelThickness: 0.006,
      bevelSegments: 1,
      curveSegments: 8,
    })
    piece(shoeMesh, metal, shoeColour, 0, y, at + face * 0.01, 0, face < 0 ? pi : 0)
    // A single spark cut into the dark centre and a pair of hand-forged straps.
    const spark = [
      [0, 0.102],
      [0.026, 0.037],
      [0.081, 0.014],
      [0.022, -0.008],
      [0, -0.077],
      [-0.022, -0.008],
      [-0.081, 0.014],
      [-0.026, 0.037],
    ]
    piece(plate(spark, 0.008, 0.002), metal, shoeColour, 0, y, at + face * 0.019)
    for (const s of [-1, 1]) {
      const x = s * 0.504
      box(x, y + 0.09, at + face * 0.018, 0.061, 0.398, 0.031, metal, iron, 0.005)
      box(x, y - 0.104, at + face * 0.018, 0.084, 0.084, 0.032, metal, iron, 0, 0, pi / 4)
      for (const h of [-0.102, 0.172])
        cyl(x, y + h, at + face * 0.039, 0.015, 0.021, 0.016, metal, shoeColour, pi / 2, 0, 7)
      for (const [dx, dy] of [
        [0.182, 0.1],
        [0.205, 0.008],
        [0.175, -0.099],
        [0.106, -0.177],
      ])
        cyl(s * dx, y + dy, at + face * 0.038, 0.012, 0.012, 0.006, metal, 0x272325, pi / 2, 0, 7)
      for (const h of [-1, 1])
        box(
          0.36 * s,
          y + 0.025 + h * 0.035,
          at + face * 0.017,
          0.018,
          0.093,
          0.012,
          metal,
          shoeColour,
          0,
          0,
          h * s * 0.487,
        )
    }
  }
}

// Carry the backs through the uneven planking. Keep the two faces flush
// with the original interaction points so the whole notice stays in view.
export function noticeBoards(
  { box, cyl, timber, metal, beam }: WorkshopTools,
  equipment: WorkshopDefinition['equipment'],
) {
  for (const id of ['poster', 'market'] as const) {
    const mark = equipment[id]
    if (!mark) continue
    const [x, y, z] = mark.at
    const [w, h] = id === 'poster' ? [1.12, 1.63] : [1.23, 1.53]
    box(x - 0.064, y, z, 0.12, h + 0.072, w + 0.069, timber, beam, 0.01)
    for (const s of [-1, 1]) {
      box(x - 0.023, y + s * (h * 0.5 + 0.018), z, w + 0.131, 0.057, 0.089, timber, 0x995d37, 0.008, Math.PI / 2)
      for (const side of [-1, 1])
        cyl(
          x + 0.004,
          y + s * (h * 0.5 - 0.042),
          z + side * (w * 0.5 - 0.048),
          0.018,
          0.021,
          0.013,
          metal,
          0x7e6b56,
          0,
          Math.PI / 2,
          7,
        )
    }
  }
}
