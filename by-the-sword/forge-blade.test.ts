import assert from 'node:assert/strict'
import * as T from 'three'
import { drawLength, preset } from './forge-specs'

// Like the rack simulation, exercise the real mesh and metal generators.
// The canvas calls here draw only the wear map and the viewer's seal.
const noop = () => {}
const context = new Proxy({
  createImageData: () => ({data: []}),
  createLinearGradient: () => ({addColorStop:noop}),
}, { get: (target, key) => target[key] ?? noop })
Object.assign(globalThis, { document: { createElement: () => ({getContext: () => context}) } })
const { forgeAppearance } = require('./provenance')
const { forgeBlade } = require('./forge-blade')
const { sword, style } = require('./sword')

const ray = new T.Raycaster(new T.Vector3(0,1,0), new T.Vector3(0,-1,0))
for (let type=0; type<6; type++) for (let id=1; id<=10; id++) {
  const head = [1,2,4].includes(type)
  const treatment = head && id % 2 ? 'bands' : 'twist'
  const parts = head ? [id,id,id] : [id,id,id,id]
  const item = {type, parts, f:id%3, m:1, initials:'AB', treatment, wear:.24}
  style(item.f, item.m, item.initials, item.wear, parts, type, undefined, treatment)
  const expected = sword.children.filter(o=>o.visible && o.userData.slot===0)
  const blade = forgeBlade(item)
  const meshes = blade.metal.children
  assert(Object.values(blade.jaw).every(Number.isFinite) && blade.jaw.front > blade.jaw.back)
  assert.equal(meshes.length,expected.length)
  blade.heat(.8)
  meshes.forEach((mesh,i)=>{
    const viewer = expected[i]
    assert.equal(mesh.userData.slot,0)
    assert.notEqual(mesh.geometry,viewer.geometry)
    assert.deepEqual(mesh.geometry.attributes.position.array, viewer.geometry.attributes.position.array)
    assert.deepEqual(mesh.scale,viewer.scale)
    assert.deepEqual(mesh.position,viewer.position)
    assert(mesh.quaternion.equals(viewer.quaternion))
    const { uniforms } = mesh.material
    for (const key of ['age','grain','tint','mode']) assert.deepEqual(uniforms[key],viewer.material.uniforms[key])
    assert.equal(uniforms.heat.value,.8)
    assert.equal(viewer.material.uniforms.heat,undefined)
  })
  for (let zone=0; zone<3; zone++) {
    const y = blade.hammer(zone)
    blade.root.updateMatrixWorld()
    const hit = ray.intersectObject(blade.root,true)[0]
    assert(hit && Math.abs(hit.point.y-y)<.006, 'Hammer must meet the work on '+[type,id,zone])
    for (const angle of [0,20,40]) for (const feed of [-.4,0,.4]) {
      blade.grind(zone+feed,angle)
      blade.root.updateMatrix()
      assert(blade.root.matrix.elements.every(Number.isFinite))
      assert.equal(blade.root.rotation.x,T.MathUtils.degToRad(angle))
    }
  }
  blade.dispose()
  assert.equal(blade.root.children.length,0)
}

const plan = preset(0,0), parts = [8,1,1,1]
const p = {type:0, stage:'hammer', plan, parts, results:{}, treatment:'river'}
const hot = forgeBlade(p)
const hammer = {score:35, reasons:['tip-underworked']}
const drawn = drawLength(p.type,parts,plan,{...hammer,disposition:'continue'})
const worked = {...p,stage:'grind',results:{hammer}}
const cold = forgeBlade(worked)
assert.deepEqual(forgeAppearance(worked).drawn,[drawn,plan.values[1]])
assert(Math.abs(hot.length-plan.values[0]/100)<1e-6)
assert(Math.abs(cold.length-drawn/100)<1e-6 && cold.length<hot.length)
assert.equal(cold.metal.children[1].material.uniforms.grain.value,9)
const stored = forgeBlade({type:0,plan,parts,finished:{values:[78,1.3,24,.24],temper:80}})
assert(Math.abs(stored.length-.78)<1e-6)
const lesson = forgeAppearance()
assert.equal(lesson.type,3)
assert.deepEqual(lesson.parts,[1,1,1,1])
for (const blade of [hot,cold,stored]) blade.dispose()
console.log('Forge profiles, impact, bevels, measured draws, repairs and lesson steel passed.')
