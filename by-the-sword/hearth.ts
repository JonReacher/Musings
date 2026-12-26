import type { WorkshopTools } from './workshop-tools'
import * as T from 'three'
import { seeded } from './surfaces'

// Lightweight masonry for Performance and a failed GLB request. The throat
// and the iron chimney live in the same fallback group, so there is never a
// second arch poking through the sculpted one.
export function buildHearth(
  { box, piece, cyl, iron }: WorkshopTools,
  stone: T.MeshStandardMaterial,
  hood: T.MeshStandardMaterial,
) {
  const rng = seeded(521)
  const pi = Math.PI
  const tint = [0x89756a, 0x817975, 0x988271, 0x787373, 0xa4927f, 0x756458]
  const rock = () => tint[Math.floor(rng() * tint.length)]
  // Extrude individual faces. The short bevel catches the light at a joint.
  function block(p: number[][], z: number, depth: number, colour: number) {
    const outline = new T.Shape(p.map(([x, y]) => new T.Vector2(x + (rng() - 0.5) * 0.012, y + (rng() - 0.5) * 0.01)))
    const geometry = new T.ExtrudeGeometry(outline, {
      depth,
      bevelSize: 0.011,
      bevelThickness: 0.019,
      bevelSegments: 1,
    })
    piece(geometry, stone, colour, 0, 0, z - depth + rng() * 0.02)
  }
  function course(y: number, h: number, w: number, z: number, depth: number, inside = false) {
    for (let x = -w; x < w; ) {
      const next = w - x < 0.78 ? w : x + 0.35 + rng() * 0.34
      block(
        [
          [x + 0.015, y + 0.017],
          [next - 0.016, y + 0.017],
          [next - 0.015, y + h - 0.015],
          [x + 0.016, y + h - 0.015],
        ],
        z,
        depth,
        inside ? 0x553728 : rock(),
      )
      x = next
    }
  }
  for (let i = 0; i < 3; i++) course(0.24 * i, 0.24, 1.32, -2.765, 1.39)
  for (let i = 0; i < 8; i++) course(0.79 + 0.183 * i, 0.183, 0.98, -3.768, 0.19, true)

  // Stone jambs and a ring of tapering voussoirs under the smoke hood.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const y = 0.823 + 0.215 * i
      block(
        [
          [0.956 * s, y],
          [1.314 * s, y],
          [1.314 * s, y + 0.179],
          [0.956 * s, y + 0.179],
        ],
        -2.82,
        1.38,
        rock(),
      )
    }
    block(
      [
        [0.53 * s, 2.29],
        [1.31 * s, 1.51],
        [1.31 * s, 2.29],
      ],
      -2.9,
      1.27,
      0x6c5950,
    )
  }
  const arc = (angle: number, r: number) => [Math.sin(angle) * r, 1.45 + 0.69 * Math.cos(angle) * r]
  for (let i = -6; i <= 6; i++) {
    const a = ((i - 0.5) * pi) / 13 + 0.014,
      b = ((i + 0.5) * pi) / 13 - 0.014
    const r = i ? 0.935 + (rng() - 0.5) * 0.041 : 0.884
    block([arc(a, r), arc(b, r), arc(b, 1.315), arc(a, 1.315)], i ? -2.77 : -2.727, 1.46, i ? rock() : 0xb3a08e)
  }
  for (let j = 0; j < 2; j++)
    for (let i = -3; i < 3; i++)
      box(
        (i + 0.5) * 0.49,
        0.005,
        -2.545 + j * 0.485,
        0.477,
        0.065,
        0.473,
        stone,
        j ? 0x62584e : 0x534739,
        0.018,
        (rng() - 0.5) * 0.028,
      )

  // Folded iron panels and seams carry up the slope into the flue.
  const skirt = new T.CylinderGeometry(0.39, 1, 0.96, 4, 1, false, pi / 4)
  skirt.scale(1.95, 1, 1.26)
  piece(skirt, hood, 0x493c37, 0, 2.795, -3.638)
  box(0, 3.518, -3.64, 1.087, 0.86, 0.716, hood, 0x413936)
  box(0, 2.299, -3.62, 2.786, 0.123, 1.835, hood, iron, 0.016)
  box(0, 3.255, -3.635, 1.166, 0.103, 0.805, hood, 0x605148, 0.009)
  for (const s of [-1, -0.35, 0.35, 1]) {
    const seam = new T.BoxGeometry(0.044, 0.946, 0.041)
    const p = seam.attributes.position
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i) / 0.946
      p.setX(i, p.getX(i) + s * (0.922 - 0.784 * t))
      p.setZ(i, p.getZ(i) - 0.537 * t)
    }
    seam.computeVertexNormals()
    piece(seam, hood, 0x726459, 0, 2.795, -3.018)
  }
  for (let i = -6; i <= 6; i++) cyl(i * 0.209, 2.298, -2.692, 0.019, 0.023, 0.033, hood, 0xa2937d, pi / 2, 0, 7)
}

// A pair of long fire tongs hung within the existing hearth footprint.
export function fireTools({ piece, cyl, box, metal, iron, timber, beam }: WorkshopTools) {
  const pi = Math.PI
  box(-1.366, 1.057, -2.854, 0.118, 0.072, 0.334, metal, iron, 0.009)
  cyl(-1.365, 1.1, -2.707, 0.014, 0.021, 0.105, metal, 0x927b60, 0, 0, 8)
  for (const s of [-1, 1]) {
    box(-1.366 + s * 0.039, 0.766, -2.681 + s * 0.011, 0.022, 0.578, 0.022, metal, 0x787371, 0, 0, -s * 0.147)
    box(-1.366 - s * 0.022, 0.398, -2.681 + s * 0.011, 0.034, 0.182, 0.023, metal, iron, 0, 0, -s * 0.23)
    box(-1.366 - s * 0.024, 0.304, -2.681, 0.041, 0.045, 0.054, metal, 0x998f82)
  }
  cyl(-1.37, 0.478, -2.666, 0.031, 0.031, 0.067, metal, 0xad9378, pi / 2, 0, 9)
  // The poker rests on the opposite quoin, with a bent hook above its grip.
  box(1.406, 0.614, -2.783, 0.032, 1.24, 0.034, metal, iron, 0, 0, 0.086, -0.105)
  cyl(1.35, 1.25, -2.841, 0.037, 0.029, 0.28, timber, beam, -0.105, 0.086, 10)
  piece(new T.TorusGeometry(0.054, 0.012, 5, 13), metal, 0x958878, 1.33, 1.437, -2.865)
}
