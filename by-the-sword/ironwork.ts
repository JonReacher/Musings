import type { WorkshopTools } from './workshop-tools'
import * as T from 'three'
import { seeded } from './surfaces'

// Measurements in metres. Everything is submitted through the same static
// material batches as the shed so individual fittings never cost a draw.
export function anvil(
  { piece, box, cyl, metal, timber, iron, beam, shadow, contact, atlas }: WorkshopTools,
  x: number,
  z: number,
) {
  const pi = Math.PI
  const rng = seeded(241)
  const steel = 0x9d9f9d,
    dark = 0x363336
  shadow(x, z, 2.04, 1.68, 0.9)
  shadow(x, z, 1.19, 1.19, 0.98)
  shadow(x - 0.42, z + 0.32, 1.86, 1.23, 0.56, -0.68)

  // A split elm round, driven hoops and the iron dogs that hold the foot.
  cyl(x, 0.319, z, 0.368, 0.435, 0.644, timber, beam, 0, 0, 18)
  const end = new T.CylinderGeometry(0.363, 0.368, 0.015, 18)
  piece(atlas.wrap(end, 'bark'), atlas.material, 0xf0c98e, x, 0.643, z)
  contact(x, 0.651, z, 0.654, 0.586, 0.87)
  for (let i = 0; i < 18; i++) {
    const a = (i * pi) / 9,
      s = Math.sin(a),
      c = Math.cos(a)
    const height = 0.19 + rng() * 0.4
    const y = i % 3 ? height / 2 : 0.64 - height / 2
    const r = 0.434 - 0.105 * y
    box(
      x + s * r,
      y,
      z + c * r,
      0.009 + rng() * 0.021,
      height,
      0.017,
      timber,
      i % 4 === 0 ? 0xb57c46 : 0x543425,
      0,
      a,
      0.02 * Math.cos(i),
      -0.105,
    )
  }
  for (const y of [0.095, 0.553]) {
    const r = 0.448 - y * 0.105
    cyl(x, y, z, r - 0.003, r + 0.003, 0.061, metal, 0x514743, 0, 0, 18)
    for (let i = 0; i < 9; i++) {
      const a = ((i + 0.25) * 2 * pi) / 9
      piece(new T.IcosahedronGeometry(0.018), metal, 0x9d8b73, x + r * Math.sin(a), y, z + r * Math.cos(a))
    }
  }
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      const u = x + 0.222 * s,
        v = z + 0.208 * t
      box(u, 0.676, v, 0.064, 0.116, 0.053, metal, dark, 0.007)
      box(u, 0.719, v - 0.034 * t, 0.066, 0.031, 0.108, metal, iron, 0.006)
      cyl(u, 0.742, v, 0.021, 0.023, 0.02, metal, 0x8a7b67, 0, 0, 6)
    }
  }

  // The cast waist flares into the foot, the heel and the step below the horn.
  const profile = new T.Shape()
  profile.moveTo(-0.293, 0.655)
  profile.lineTo(-0.293, 0.696)
  profile.bezierCurveTo(-0.093, 0.812, -0.107, 0.891, -0.364, 0.918)
  profile.lineTo(-0.364, 1.022)
  profile.lineTo(0.47, 1.022)
  profile.lineTo(0.47, 0.966)
  profile.bezierCurveTo(0.145, 0.921, 0.041, 0.787, 0.284, 0.696)
  profile.lineTo(0.284, 0.655)
  profile.closePath()
  const body = new T.ExtrudeGeometry(profile, {
    depth: 0.256,
    bevelSegments: 1,
    bevelSize: 0.013,
    bevelThickness: 0.013,
    curveSegments: 7,
  }).translate(0, 0, -0.128)
  piece(body, metal, 0x4d5157, x, 0, z)
  box(x - 0.005, 0.67, z, 0.62, 0.064, 0.362, metal, 0x565555, 0.017)
  // Pierce the plate so each socket has a lip and a proper recessed wall.
  // The local Y coordinate of the outline becomes -Z on the working face.
  const plate = new T.Shape()
  plate.moveTo(-0.326, -0.15)
  for (let i = 0; i < 5; i++) {
    const u = -0.283 + i * 0.154 + 0.071 * rng()
    plate.lineTo(u - 0.018, -0.15)
    plate.lineTo(u, -0.15 + 0.003 + rng() * 0.005)
    plate.lineTo(u + 0.018, -0.15)
  }
  plate.lineTo(0.484, -0.15)
  plate.lineTo(0.484, 0.15)
  plate.lineTo(-0.326, 0.15)
  plate.closePath()
  const hardy = new T.Path()
  hardy.moveTo(0.36, -0.034)
  hardy.lineTo(0.36, 0.034)
  hardy.lineTo(0.428, 0.034)
  hardy.lineTo(0.428, -0.034)
  hardy.closePath()
  const pritchel = new T.Path()
  pritchel.absarc(0.45, -0.075, 0.022, 0, 2 * pi, true)
  plate.holes.push(hardy, pritchel)
  piece(
    new T.ExtrudeGeometry(plate, {
      bevelSize: 0.006,
      bevelThickness: 0.006,
      bevelSegments: 1,
      depth: 0.054,
      curveSegments: 6,
    }),
    metal,
    steel,
    x,
    1.024,
    z,
    -pi / 2,
  )
  box(x + 0.404, 1.036, z + 0.03, 0.151, 0.004, 0.189, metal, 0x121213)
  // Lathe an asymmetrical bick, rising toward the point. Match the heel
  // plate at the step but leave the working face a little higher.
  const horn = new T.LatheGeometry(
    [
      [0.134, 0],
      [0.134, 0.047],
      [0.113, 0.118],
      [0.057, 0.289],
      [0.012, 0.459],
      [0.002, 0.465],
    ].map(([r, u]) => new T.Vector2(r, u)),
    16,
  )
  horn.rotateZ(pi / 2).scale(1, 0.71, 1)
  const pos = horn.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setY(i, pos.getY(i) - 0.15 * pos.getX(i))
  horn.computeVertexNormals()
  piece(horn, metal, 0x81888a, x - 0.342, 0.957, z)

  // Cross-peen hammer resting across the plate. The ash haft is oval in
  // section and narrows at the eye. A wedged end shows through the head.
  const yaw = -0.57,
    hx = x + 0.122,
    hz = z - 0.054
  contact(hx, 1.085, hz, 0.384, 0.176, 0.88, yaw)
  contact(hx - 0.021, 1.085, hz + 0.023, 0.433, 0.21, 0.48, yaw)
  contact(hx - 0.069, 1.085, hz + 0.106, 0.102, 0.254, 0.57, yaw)
  const head = (u: number, w: number, h: number, d: number, c: number) =>
    box(hx + u * Math.cos(yaw), 1.15, hz - u * Math.sin(yaw), w, h, d, metal, c, 0.009, yaw)
  head(0, 0.152, 0.132, 0.118, 0x68666a)
  head(0.101, 0.062, 0.113, 0.102, iron)
  head(0.15, 0.053, 0.13, 0.117, 0x999791)
  const peen = new T.BoxGeometry(0.106, 0.109, 0.096)
  const edge = peen.attributes.position
  for (let i = 0; i < edge.count; i++) if (edge.getX(i) < 0) edge.setZ(i, 0.18 * edge.getZ(i))
  peen.computeVertexNormals()
  piece(peen.translate(-0.125, 0, 0), metal, 0x868588, hx, 1.15, hz, 0, yaw)
  const handle = new T.LatheGeometry(
    [
      [0.001, -0.072],
      [0.031, -0.072],
      [0.034, 0.064],
      [0.029, 0.14],
      [0.036, 0.443],
      [0.041, 0.514],
      [0.036, 0.53],
      [0.001, 0.53],
    ].map(([r, u]) => new T.Vector2(r, u)),
    10,
  ).scale(1, 1, 0.78)
  piece(handle, timber, 0xd39b5c, hx, 1.15, hz, pi / 2 + 0.074, yaw)
  // Dark leather winding at the grip. Vary the widths of the last turns.
  for (let i = 0; i < 7; i++) {
    const r = 0.038 + 0.00071 * i
    const grip = new T.CylinderGeometry(r + 0.001, r, 0.024, 10, 1, true)
      .scale(1, 1, 0.79)
      .translate(0, 0.328 + i * 0.023, 0)
    piece(grip, timber, i % 3 ? 0x914426 : 0x7a3821, hx, 1.15, hz, pi / 2 + 0.074, yaw)
  }
  for (const d of [0.078, 0.108, 0.49]) {
    const r = d < 0.2 ? 0.035 : 0.04
    const band = new T.CylinderGeometry(r, r, 0.022, 10).scale(1, 1, 0.79).translate(0, d, 0)
    piece(band, metal, d < 0.2 ? iron : 0xa8865b, hx, 1.15, hz, pi / 2 + 0.074, yaw)
  }
}
