import assert from 'node:assert/strict'
import { Line3, Vector3 } from 'three'
import { centreLine, lanes } from './cart-roads'
import { cottage } from './cottages'
import { elevation, hamlet, trees } from './meadow'
import { soilGeometry } from './terrain'

// Check the triangles under the actual walls. The outer grid stretches,
// so evaluating the hill at a single point can miss a gap between vertices.
const soil = soilGeometry(() => 0.5)
const positions = soil.attributes.position
const stride = soil.parameters.widthSegments + 1
const xs = Array.from({ length: stride }, (_, i) => positions.getX(i))
const zs = Array.from({ length: soil.parameters.heightSegments + 1 }, (_, i) =>
  positions.getZ(i * stride),
)
function height(x: number, z: number) {
  const i = xs.findIndex((v) => v > x),
    j = zs.findIndex((v) => v > z)
  assert(i > 0 && j > 0, 'Wall outside ground mesh')
  const u = (x - xs[i - 1]) / (xs[i] - xs[i - 1])
  const v = (z - zs[j - 1]) / (zs[j] - zs[j - 1])
  const k = (j - 1) * stride + i - 1
  const a = positions.getY(k),
    b = positions.getY(k + stride)
  const c = positions.getY(k + stride + 1),
    d = positions.getY(k + 1)
  return u + v < 1 ? a * (1 - u - v) + b * v + d * u : c * (u + v - 1) + b * (1 - u) + d * (1 - v)
}

// Sample at 5 cm intervals. Allow for both wheels, the spread of the dark
// marks and a small drift in their spacing on the turns.
const track = lanes.flatMap((route) => {
  const curve = centreLine(route)
  return curve.getSpacedPoints(Math.ceil(curve.getLength() * 20))
})
for (const [x, z] of trees)
  assert(
    track.every((p) => Math.hypot(p.x - x, p.z - z) > 1.25),
    'Wheel marks through a tree',
  )

let samples = 0
for (const home of hamlet) {
  const { x, z, form } = home
  const label = [form, x, z].join(' ')
  const floor = elevation(x, z)
  let walls = 0
  cottage(
    home,
    (_material, _colour, a, b, c) => {
      // Use the project's wall edges, including the three sides of the porch.
      if (a.y >= floor - 0.1) return
      walls++
      const edge = new Line3(a.clone().setY(0), b.clone().setY(0))
      const nearest = new Vector3()
      for (const p of track) {
        edge.closestPointToPoint(p, true, nearest)
        assert(p.distanceTo(nearest) > 1.92, label + ' clear of lane')
      }
      const n = Math.ceil(a.distanceTo(b) * 20)
      for (let i = 0; i <= n; i++) {
        const point = a.clone().lerp(b, i / n)
        const grade = height(point.x, point.z)
        // Leave a margin for the sub-centimetre random roughness.
        assert(grade > a.y + 0.15 && grade < c.y - 0.05, label + ' footing meets soil')
        samples++
      }
    },
    () => {},
  )
  assert.equal(walls, form === 'porch' ? 7 : 4, label)
}
console.log(samples, 'foundation samples and cart lane clearances passed')
