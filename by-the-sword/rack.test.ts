import assert from 'node:assert/strict'
import * as T from 'three'
import { copyPiece, showcase } from './exhibits'

// Run the real mesh generators in Node. Only the wear and stamp drawings
// need a canvas. Pixel and shader checks use the served Chromium build.
const noop = () => {}
class Canvas {
  getContext() {
    return {
      createImageData: () => ({ data: [] }),
      createLinearGradient: () => ({ addColorStop: noop }),
      putImageData: noop,
      drawImage: noop,
      beginPath: noop,
      moveTo: noop,
      lineTo: noop,
      stroke: noop,
      fillRect: noop,
      save: noop,
      arc: noop,
      translate: noop,
      scale: noop,
      fillText: noop,
      restore: noop,
    }
  }
}
Object.assign(globalThis, { HTMLCanvasElement: Canvas, document: { createElement: () => new Canvas() } })
const { sword, style } = require('./sword')
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera()
const light = new T.Color()
const show = showcase(scene, sword, style, light)
const rack = scene.children[0]
const gate = new T.Vector3(-1.48, 1.59, 10.43)
function view(at: T.Vector3) {
  scene.updateMatrixWorld(true)
  camera.position.copy(at)
  camera.updateMatrixWorld()
  const bounds = new T.Box3(),
    marks = new Set<T.Texture>()
  const finishes = new Set<string>()
  let draws = 0,
    triangles = 0
  rack.traverseVisible(o => {
    if (o instanceof T.LOD) o.update(camera)
    if (!(o instanceof T.Mesh)) return
    const g = o.geometry
    if (o.material instanceof T.ShaderMaterial) assert.equal(o.material.uniforms.windowLight.value, light)
    bounds.expandByObject(o, true)
    if (o.material.map) marks.add(o.material.map)
    const paint = g.attributes.partFinish
    if (paint) {
      assert.equal(g.attributes.partPosition.count, g.attributes.position.count)
      assert.equal(paint.count, g.attributes.position.count)
      for (let i = 0; i < paint.count; i++) {
        finishes.add([paint.getX(i), paint.getY(i), paint.getZ(i), paint.getW(i)].join())
      }
    }
    triangles += (g.index?.count ?? g.attributes.position.count) / 3
    draws++
  })
  return { bounds, draws, triangles, marks, finishes }
}

for (let type = 0; type < 6; type++)
  for (let id = 1; id <= 10; id++) {
    const item = { id, type, parts: [id, id, id, id], m: id, f: id % 3, wear: 0.4, treatment: 'yew' }
    show([item])
    const display = rack.children[0]
    const { frame } = copyPiece(item, sword, style)
    frame.position.copy(display.position)
    frame.scale.copy(display.scale)
    frame.quaternion.copy(display.quaternion)
    const expected = new T.Box3().setFromObject(frame, true)
    const finishes = new Set<string>()
    let triangles = 0
    frame.traverse(o => {
      if (!(o instanceof T.Mesh)) return
      triangles += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3
      if (!o.material.userData.rackFinish) return
      const { tint, mode } = o.material.uniforms
      finishes.add([...tint.value.toArray(), mode.value].map(Math.fround).join())
    })
    const near = view(display.position),
      far = view(gate)
    assert.equal(near.triangles, triangles)
    assert.deepEqual(far.finishes, finishes)
    for (const endpoint of ['min', 'max'] as const) {
      assert(near.bounds[endpoint].distanceTo(expected[endpoint]) < 0.000001)
      assert(far.bounds[endpoint].distanceTo(expected[endpoint]) < 0.0005)
    }
    assert(far.draws <= 4 && far.triangles <= near.triangles)
  }

const stock = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  type: i < 5 ? 0 : 3,
  value: i,
  initials: '',
  parts: [1 + (i % 5), 1, 1, 1],
}))
show(stock)
const { draws, triangles, marks } = view(gate)
assert.equal(rack.children.length, 10)
assert(draws <= 30 && triangles < 50000)
assert.equal(marks.size, 1)
let disposed = 0
for (const mark of marks) mark.addEventListener('dispose', () => disposed++)
stock[0].initials = 'A'
show(stock)
assert.equal(disposed, 1)
assert.equal(view(gate).marks.size, 2)
for (const part of sword.children) if (part instanceof T.Mesh) assert.equal(part.material.defines?.ON_RACK, undefined)
show([])
assert.equal(rack.children.length, 0)
assert.equal(scene.children[1].children.length, 0, 'Clearing sold stock removes its shadows')
console.log('60 fitted profiles. Stocked rack from the gate:', draws, 'draws,', triangles, 'triangles.')
