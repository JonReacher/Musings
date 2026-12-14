import assert from 'node:assert/strict'
import * as T from 'three'
import { showcase } from './exhibits'
import { cot, rack, slots, posters, bayPost, restMark, displayMark, posterMarks } from './layout'
import { free, route } from './first'
for (let z = 3.3; z <= 5.1; z += 0.025) assert(free(0, z))
for (let x of [-6, -4, -2, 2, 4, 6]) assert(!free(x, 4.29))
assert(!free(4.45, 7))
for (let start of [
  [-7, 6],
  [7, 7],
  [-1.48, 10.43],
  [0, 11],
  [3, 10],
  [6, 10],
]) {
  for (let end of [
    [-3.22, -2.13],
    [0, -1.62],
    [3.28, -2.18],
    [-1.72, 1.85],
    restMark.slice(3),
    ...posterMarks.map((m) => m.slice(3)),
    [-3.23, 0.55],
    displayMark.slice(3),
  ]) {
    const points = route(...start, ...end)
    assert(points.length > 0)
    assert(points.every((p) => free(p.x, p.z)))
    assert(
      points.some((p) => Math.abs(p.x) < 1.2 && Math.abs(p.z - 4.29) < 0.1),
    )
  }
}
// Hold forward from the default viewpoint, then back out again.
let x = -1.48,
  z = 10.43
for (let sign of [1, -1]) {
  for (let i = 0; i < 85; i++) {
    const a = x + Math.sin(0.202) * sign * 0.1,
      b = z - Math.cos(0.202) * sign * 0.1
    if (free(a, z)) x = a
    if (free(x, b)) z = b
  }
  assert(sign === 1 ? z < 3 : z > 10)
}
console.log('Yard entry, collision, exit and 54 routes passed')
assert(!free(-3.7, 6.5))
for (const start of [
  [0, -1.62],
  [-1.48, 10.43],
  [6, 10],
]) {
  const path = route(...start, -3.7, 8.64)
  assert(path.length && path.every((p) => free(p.x, p.z)))
}

// Exercise the same layout and model transforms used in the workshop.
assert(!free(cot.x, cot.z))
assert(!free(rack.tableX, rack.z))
assert(cot.z - 0.67 > rack.z + 1.16)
for (const { z, width } of posters) {
  for (const post of [-4.25, -0.07, bayPost, 4.25])
    assert(Math.abs(z - post) > width / 2 + 0.2)
}
const scene = new T.Scene(),
  model = new T.Group()
model.add(new T.Mesh(new T.BoxGeometry(5, 0.8, 0.4), new T.MeshBasicMaterial()))
const display = showcase(scene, model, () => {})
const goods = [0, 1, 2, 4, 0, 3].map((type, i) => ({
  id: i + 1,
  type,
  parts: [1],
  value: 20 - i,
}))
display(goods)
scene.updateMatrixWorld(true)
const frames = scene.children[0].children
assert.equal(frames.length, 6)
for (const [i, frame] of frames.entries()) {
  const bounds = new T.Box3().setFromObject(frame)
  if (i === 5) {
    assert(Math.abs(bounds.min.y - 0.96) < 0.001)
    assert(Math.abs(frame.position.x - rack.tableX) < 0.001)
    continue
  }
  // Each model's positive X axis must point up. Rails sit behind it.
  const direction = new T.Vector3(1, 0, 0).transformDirection(frame.matrixWorld)
  assert(direction.y > 0.999)
  assert(Math.abs(bounds.min.y - rack.base - 0.01) < 0.001)
  assert(bounds.max.x < 4.815)
  assert.equal(frame.position.z, slots[i])
  assert(bounds.max.z - bounds.min.z < rack.spacing)
}
display([])
assert.equal(frames.length, 0)
console.log('Display clearance, orientation and stock removal passed')
