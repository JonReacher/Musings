import type { WorkshopTools } from './workshop-tools'
import * as T from 'three'

// The counter faces the Trade approach. Keep the back third free for the
// lane-facing pottery, and leave the right corner clear for the candles.
export function counter({
  piece,
  box,
  cyl,
  brick,
  metal,
  flat,
  iron,
  contact,
  lit,
  halo,
  light,
  atlas,
}: WorkshopTools) {
  const half = Math.PI / 2
  const brass = 0xce9958,
    leather = 0x723018
  const book = 3.239,
    near = -3.451
  // Bound ledger, vellum folded over the spine and a worn thong bookmark.
  contact(book, 0.934, near, 0.905, 0.562, 0.89)
  box(book, 0.943, near, 0.686, 0.02, 0.478, brick, leather, 0.009)
  for (const s of [-1, 1]) {
    const x = book + s * 0.165
    box(x, 0.964, near, 0.325, 0.03, 0.452, flat, 0xc9a775, 0.006)
    box(x, 0.974, near, 0.325, 0.003, 0.453, flat, 0x927046)
  }
  box(book - 0.018, 0.954, near + 0.226, 0.021, 0.007, 0.154, brick, 0xb24a27, 0, -0.13)
  const paper = new T.PlaneGeometry(0.659, 0.456, 32, 4)
  const p = paper.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = -p.getY(i)
    const curl = Math.sin(Math.pow(Math.abs(x) * 3, 0.52) * Math.PI) * 0.022
    p.setXYZ(i, x, 0.981 + curl + 0.002 * Math.cos(21 * z + 6 * x), z)
  }
  paper.computeVertexNormals()
  piece(atlas.wrap(paper, 'pages'), atlas.material, 0xfff6e3, book, 0, near)

  // Clasp and folded oxhide over the second volume. The bands wrap
  // round the spine and stand just proud of the coloured leather.
  contact(3.96, 0.934, -3.751, 0.623, 0.654, 0.78, 0.05)
  box(3.985, 0.996, -3.75, 0.328, 0.086, 0.444, flat, 0xc9ae7b, 0.007)
  for (const h of [0.95, 1.042]) box(3.964, h, -3.75, 0.398, 0.027, 0.481, brick, 0x983b24, 0.009)
  box(3.781, 0.996, -3.75, 0.062, 0.113, 0.477, brick, leather, 0.019)
  for (const z of [-3.923, -3.58]) {
    box(3.775, 0.996, z, 0.069, 0.127, 0.029, brick, 0xbd7641, 0.006)
    box(4.106, 1.057, z, 0.069, 0.006, 0.064, metal, brass, 0.002)
    cyl(4.124, 1.062, z, 0.009, 0.014, 0.011, metal, brass, 0, 0, 7)
  }
  box(4.166, 0.996, -3.75, 0.019, 0.116, 0.054, metal, brass, 0.004)
  box(4.109, 1.054, -3.75, 0.136, 0.012, 0.053, metal, brass, 0.004)

  // An open iron inkwell, a tiny ink pool and a cut goose quill.
  const ix = 3.69,
    iz = -3.801
  contact(ix - 0.011, 0.934, iz + 0.024, 0.261, 0.236, 0.81)
  cyl(ix, 0.985, iz, 0.052, 0.071, 0.106, metal, iron, 0, 0, 10)
  cyl(ix, 1.051, iz, 0.059, 0.044, 0.026, metal, brass, 0, 0, 12)
  cyl(ix, 1.063, iz, 0.045, 0.045, 0.004, metal, 0x120f17, 0, 0, 12)
  const pen = new T.CylinderGeometry(0.002, 0.004, 0.274, 5).translate(0, 0.119, 0)
  piece(pen, flat, 0xd6b377, ix, 1.06, iz, -0.14, 0, 0.338)
  const vane = new T.PlaneGeometry(0.078, 0.359, 2, 36)
  const v = vane.attributes.position
  for (let i = 0; i < v.count; i++) {
    const a = v.getY(i) / 0.359 + 0.5
    const x = v.getX(i) * Math.pow(Math.sin(Math.PI * T.MathUtils.clamp(a, 0, 1)), 0.56)
    const barb = i % 19 === 1 || i % 29 === 4 ? 0.42 : i % 13 === 2 ? 0.76 : 1
    v.setXYZ(i, x * barb - 0.069 * a * a, 0.161 + a * 0.359 + 0.62 * Math.abs(x), 0.016 * a - Math.abs(x) * 0.37)
  }
  vane.computeVertexNormals()
  piece(atlas.wrap(vane, 'feather'), atlas.material, 0xfff9ea, ix, 1.06, iz, -0.14, 0, 0.338)

  // Beam balance. The suspended pans have a rolled edge, three wires
  // and a hanging ring, with a pointer at the fulcrum.
  const x = 2.602,
    z = -3.673
  contact(x - 0.04, 0.934, z + 0.017, 0.57, 0.43, 0.79)
  contact(x, 0.934, z, 0.377, 0.328, 0.94)
  const profile = [
    [0, 0],
    [0.154, 0],
    [0.154, 0.018],
    [0.111, 0.034],
    [0.092, 0.069],
    [0.056, 0.077],
    [0.039, 0.106],
    [0.022, 0.134],
    [0.018, 0.49],
    [0.04, 0.505],
    [0.019, 0.542],
    [0.014, 0.643],
    [0, 0.668],
  ]
  piece(
    new T.LatheGeometry(
      profile.map(([r, h]) => new T.Vector2(r, h)),
      14,
    ),
    metal,
    brass,
    x,
    0.934,
    z,
  )
  box(x, 1.484, z, 0.696, 0.029, 0.032, metal, brass, 0.007)
  cyl(x, 1.484, z, 0.041, 0.038, 0.066, metal, 0x8d6736, half, 0, 12)
  cyl(x, 1.484, z + 0.038, 0.017, 0.019, 0.016, metal, 0xf0c681, half, 0, 10)
  box(x, 1.549, z + 0.021, 0.011, 0.109, 0.008, metal, iron, 0, 0, 0.106)
  for (const s of [-1, 1]) {
    const pan = x + s * 0.297
    const bowl = [
      [0, 0],
      [0.064, 0.004],
      [0.115, 0.021],
      [0.137, 0.048],
      [0.131, 0.055],
      [0.11, 0.03],
      [0.065, 0.014],
      [0, 0.01],
    ]
    piece(
      new T.LatheGeometry(
        bowl.map(([r, h]) => new T.Vector2(r, h)),
        16,
      ),
      metal,
      brass,
      pan,
      1.107,
      z,
    )
    piece(new T.TorusGeometry(0.028, 0.006, 5, 10), metal, 0x97633d, pan, 1.462, z, 0, half)
    for (let k = 0; k < 3; k++) {
      const wire = new T.CylinderGeometry(0.003, 0.003, 0.318, 4).rotateZ(0.409).translate(0.062, 0, 0)
      piece(wire, metal, brass, pan, 1.303, z, 0, (k * 2 * Math.PI) / 3 + 0.23)
    }
    contact(pan - 0.043, 0.934, z + 0.04, 0.444, 0.369, 0.29)
  }
  for (const [a, b, n] of [
    [2.771, -3.369, 5],
    [2.679, -3.413, 2],
    [2.614, -3.379, 1],
  ]) {
    contact(a, 0.934, b, 0.106, 0.104, 0.73)
    for (let i = 0; i < n; i++)
      cyl(
        a + 0.003 * Math.sin(i),
        0.939 + 0.012 * i,
        b,
        0.033,
        0.034,
        0.01,
        metal,
        i % 2 ? 0xb9ada2 : 0xcec7b1,
        0,
        0,
        12,
      )
  }

  // Rush wicks, drips of tallow and cupped tops. A single halo lights
  // all three candles from a hand-beaten taper tray.
  contact(4.05, 0.934, -3.4, 0.512, 0.291, 0.82)
  piece(new T.CylinderGeometry(0.199, 0.184, 0.013, 20).scale(1, 1, 0.55), metal, 0x99673a, 4.05, 0.941, -3.4)
  for (const [x, z, h] of [
    [3.929, -3.42, 0.188],
    [4.05, -3.357, 0.118],
    [4.162, -3.43, 0.22],
  ]) {
    const wax = [
      [0.038, 0],
      [0.039, 0.012],
      [0.031, h - 0.026],
      [0.034, h - 0.021],
      [0.031, h],
      [0.019, h - 0.006],
      [0, h - 0.007],
    ]
    piece(
      new T.LatheGeometry(
        wax.map(([r, y]) => new T.Vector2(r, y)),
        12,
      ),
      brick,
      0xffe3a8,
      x,
      0.948,
      z,
    )
    contact(x, 0.949, z, 0.122, 0.103, 0.61)
    cyl(x + 0.009, 0.912 + h, z + 0.029, 0.007, 0.004, 0.062, brick, 0xffe0a0, 0, 0, 6)
    cyl(x, 0.948 + h, z, 0.003, 0.003, 0.021, lit, 0x402017, 0, 0, 6)
    piece(new T.SphereGeometry(1, 7, 4).scale(0.012, 0.018, 0.011), lit, 0xffc258, x, 0.97 + h, z)
    cyl(x + 0.003, 0.989 + h, z, 0.001, 0.011, 0.043, lit, 0xffd883, 0, -0.14, 7)
    cyl(x, 0.971 + h, z + 0.005, 0.001, 0.008, 0.031, lit, 0xfff5cb, 0, 0, 7)
  }
  halo(4.033, 1.176, -3.395, 0.73, 0xffb658, 0.42)
  light(4.03, 1.325, -3.29, 0xffae55, 0.92, 2.44)
}
