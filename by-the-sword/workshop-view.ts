import * as T from 'three'

// Only the far side of the shop has solid walls. Whenever the front might
// be on screen keep the entire yard, including gaps above the half doors.
const front = new T.Box3(new T.Vector3(-5.45, -0.3, 4.04), new T.Vector3(5.45, 4.12, 5.32))
const windows = [
  new T.Box3(new T.Vector3(1.45, -0.3, -4.67), new T.Vector3(5.4, 3.96, -4.04)),
  new T.Box3(new T.Vector3(4.8, -0.3, -4.67), new T.Vector3(5.4, 3.96, 0.3)),
]

// Split just the indices. Both draws use the same vertex buffers, material
// and light map. The ordinary outdoor view still draws the floor in one call.
function floorSections(soil: T.BufferGeometry) {
  const { position } = soil.attributes
  const inside: number[] = [],
    field: number[] = []
  const index = soil.index!
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i)
    const near = Math.abs(position.getX(a)) < 6 && Math.abs(position.getZ(a)) < 5.5
    const section = near ? inside : field
    section.push(a, index.getX(i + 1), index.getX(i + 2))
  }
  soil.setIndex(inside.concat(field))
  const outside = new T.BufferGeometry()
  for (const [name, attribute] of Object.entries(soil.attributes)) outside.setAttribute(name, attribute)
  outside.setIndex(soil.index)
  outside.setDrawRange(inside.length, field.length)
  return { outside, count: inside.length }
}

// Bound the outdoor fragments to the visible openings. A scissor works on
// the ordinary depth-tested meshes without a second camera or render target.
export function workshopView(scene: T.Scene, landscape: T.Group, ground: T.Mesh) {
  const { outside, count } = floorSections(ground.geometry)
  const field = new T.Mesh(outside, ground.material)
  field.renderOrder = ground.renderOrder
  landscape.add(field)

  const frustum = new T.Frustum(),
    view = new T.Matrix4()
  const box = new T.Box3(),
    extent = new T.Box3()
  const size = new T.Vector2(),
    rect = new T.Vector4(),
    previous = new T.Vector4()
  let crop = false
  for (const mesh of landscape.children) {
    mesh.onBeforeRender = renderer => {
      if (!crop) return
      renderer.setScissor(rect)
      renderer.setScissorTest(true)
    }
    mesh.onAfterRender = renderer => {
      if (!crop) return
      renderer.setScissorTest(false)
      renderer.setScissor(previous)
    }
  }
  scene.onBeforeRender = (renderer, _, camera) => {
    crop = field.visible = false
    landscape.visible = true
    ground.geometry.setDrawRange(0, Infinity)
    if (camera.position.z > 3.95 || renderer.getScissorTest() || renderer.getRenderTarget()) return
    view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    frustum.setFromProjectionMatrix(view)
    if (frustum.intersectsBox(front)) return

    extent.makeEmpty()
    for (const opening of windows) {
      if (!frustum.intersectsBox(opening)) continue
      // Project only boxes entirely in front of the camera. Keep a full
      // frame when the eye is next to the counter or crossing a window.
      if (opening.intersectsPlane(frustum.planes[5])) return
      extent.union(box.copy(opening).applyMatrix4(view))
    }
    if (extent.isEmpty()) {
      landscape.visible = false
      ground.geometry.setDrawRange(0, count)
      return
    }
    renderer.getSize(size)
    const x = Math.max(0, Math.floor(((extent.min.x + 1) * size.x) / 2) - 4)
    const y = Math.max(0, Math.floor(((extent.min.y + 1) * size.y) / 2) - 4)
    const right = Math.min(size.x, Math.ceil(((extent.max.x + 1) * size.x) / 2) + 4)
    const top = Math.min(size.y, Math.ceil(((extent.max.y + 1) * size.y) / 2) + 4)
    if ((right - x) * (top - y) > 0.8 * size.x * size.y) return
    renderer.getScissor(previous)
    rect.set(x, y, right - x, top - y)
    ground.geometry.setDrawRange(0, count)
    crop = field.visible = true
  }
}
