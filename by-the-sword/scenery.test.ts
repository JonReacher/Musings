import assert from 'node:assert/strict'
import { Group, InstancedMesh, Line3, Matrix4, Vector3 } from 'three'
import { bevel } from './bevel'
import { centreLine, lanes } from './cart-roads'
import { cottage } from './cottages'
import { elevation, hamlet, trees } from './meadow'
import { soilGeometry } from './terrain'
import { disposeScene } from './room'
import { strawBurst } from './trialModels'

// A hit scatters 42 pieces in two draws. Check the central trajectory,
// interruption, recovery and the lifetime of both GPU instance buffers.
{
  const scene = new Group()
  const burst = strawBurst(scene)
  const capture = () => {
    const bits: InstancedMesh[] = []
    scene.traverseVisible(mesh => {
      if (mesh instanceof InstancedMesh) bits.push(mesh)
    })
    return bits
  }
  assert.equal(capture().length, 0)
  burst.scatter(0.5, 1, 0)
  const [dust, straw] = capture()
  assert.deepEqual(
    capture().map(mesh => mesh.count),
    [14, 28],
  )
  const matrix = new Matrix4()
  dust.getMatrixAt(0, matrix)
  const mid = new Vector3().setFromMatrixPosition(matrix)
  assert(mid.distanceTo(new Vector3(-0.235, 1.86, 0.32)) < 1e-6)
  burst.clear()
  assert.equal(capture().length, 0)
  burst.scatter(0.5, -1, -1)
  dust.getMatrixAt(0, matrix)
  assert(new Vector3().setFromMatrixPosition(matrix).distanceTo(new Vector3(0.235, 2.2, 0.32)) < 1e-6)
  burst.scatter(1, 0, 1)
  assert.equal(capture().length, 0)
  let disposed = 0
  for (const mesh of [dust, straw]) mesh.addEventListener('dispose', () => disposed++)
  disposeScene(scene)
  assert.equal(disposed, 2)
}

// The same chamfer index is reused on rafters and tiny iron fittings.
// Every face must remain non-degenerate and face away from the centre.
for (const [w, h, d, radius] of [
  [0.19, 3.65, 0.24, 0.009],
  [0.011, 0.009, 0.04, 0.01],
]) {
  const box = bevel(w, h, d, radius)
  const p = box.attributes.position,
    index = box.index!
  assert.equal(p.count, 24)
  assert.equal(index.count, 44 * 3)
  const point = (i: number) => new Vector3().fromBufferAttribute(p, index.getX(i))
  const edges = new Map<string, number>()
  for (let i = 0; i < index.count; i += 3) {
    const a = point(i),
      b = point(i + 1),
      c = point(i + 2)
    assert(b.sub(a).cross(c.sub(a)).dot(a) > 0, 'Chamfer faces out')
    for (let j = 0; j < 3; j++) {
      const u = index.getX(i + j),
        v = index.getX(i + ((j + 1) % 3))
      const edge = Math.min(u, v) + ':' + Math.max(u, v)
      edges.set(edge, 1 + (edges.get(edge) || 0))
    }
  }
  for (const n of edges.values()) assert.equal(n, 2, 'No gaps or duplicate chamfer faces')
}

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
