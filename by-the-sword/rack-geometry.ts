import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { displayLamp } from './lighting'

// Work from the styled snapshot. In particular the guard's sweep and normals
// can differ between pieces even when the viewer reused the same geometry.
function sampleGrid(g: T.BufferGeometry) {
  const { width, height, across, along, caps = 0 } = g.userData.rackGrid
  const { position, normal, uv } = g.attributes
  const positions: number[] = [],
    normals: number[] = [],
    coordinates: number[] = [],
    indices: number[] = []
  const rows = Array.from({ length: along + 1 }, (_, i) => Math.round((i * (height - 1)) / along))
  // The short taper at each end of a guard needs all of its original rings.
  for (let i = 1; i <= caps; i++) rows.push(i, height - 1 - i)
  rows.sort((a, b) => a - b)
  // An engraved guard contains separate wire loops. Never span two loops.
  for (let base = 0; base < position.count; base += width * height) {
    for (const y of rows) {
      for (let x = 0; x <= across; x++) {
        const i = base + y * width + Math.round((x * (width - 1)) / across)
        const v = positions.length / 3
        positions.push(position.getX(i), position.getY(i), position.getZ(i))
        normals.push(normal.getX(i), normal.getY(i), normal.getZ(i))
        if (uv) coordinates.push(uv.getX(i), uv.getY(i))
        if (x && y) {
          const above = v - across - 1
          indices.push(above - 1, v - 1, v, above - 1, v, above)
        }
      }
    }
  }
  const out = new T.BufferGeometry()
  out.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  out.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  if (uv) out.setAttribute('uv', new T.Float32BufferAttribute(coordinates, 2))
  out.setIndex(indices)
  return out
}

function distant(g: T.BufferGeometry) {
  if (g.userData.rackGrid) return sampleGrid(g)
  if (g instanceof T.LatheGeometry) {
    const { points, phiStart, phiLength } = g.parameters
    return new T.LatheGeometry(points, 16, phiStart, phiLength)
  }
  if (g instanceof T.TorusGeometry) {
    const { radius, tube, arc } = g.parameters
    return new T.TorusGeometry(radius, tube, 5, 16, arc)
  }
  return g
}

// Bake the part's transform for one submission per weapon. Keep the original
// local coordinates for the grain, patina and reflections in the alloy shader.
// As in that shader, normalize the transformed normals only after interpolation.
function partGeometry(geometry: T.BufferGeometry, material: T.ShaderMaterial, transform: T.Matrix4) {
  const { position, normal, uv } = geometry.attributes
  const { tint, mode, grain } = material.uniforms
  const { r, g, b } = tint.value
  // Keep the four finish modes and treatment on the same draw. Curved
  // blades and guards use the transverse UV for the pattern on each face.
  const code = mode.value + 4 * (grain?.value ?? 0)
  const local = new T.BufferAttribute(new Float32Array(position.count * 4), 4)
  const finish = new T.BufferAttribute(new Float32Array(position.count * 4), 4)
  for (let i = 0; i < position.count; i++) {
    local.setXYZW(i, position.getX(i), position.getY(i), position.getZ(i), uv?.getY(i) ?? 0)
    finish.setXYZW(i, r, g, b, code)
  }
  const matrix = new T.Matrix3().getNormalMatrix(transform)
  const out = new T.BufferGeometry()
  out.setAttribute('partPosition', local)
  out.setAttribute('partFinish', finish)
  out.setAttribute('position', position.clone().applyMatrix4(transform))
  out.setAttribute('normal', normal.clone().applyMatrix3(matrix))
  out.setIndex(geometry.index ?? Array.from({ length: position.count }, (_, i) => i))
  return out
}

// The full model determines the centre and fit. The maker's mark and worn
// cutting edges keep their own texture and discard shaders at every distance.
export function rackDetail(
  frame: T.Group,
  cache: Map<T.BufferGeometry, T.BufferGeometry>,
  small: boolean,
  windowLight: T.Color,
) {
  const model = frame.children[0]
  const near = new T.Group()
  const parts: T.BufferGeometry[] = []
  const stamps: T.Mesh<T.CircleGeometry, T.MeshBasicMaterial>[] = []
  let surface: T.ShaderMaterial | undefined
  let reduced = false
  for (const part of model.children.slice()) {
    if (!(part instanceof T.Mesh)) continue
    const { material, geometry: source } = part
    if (source instanceof T.CircleGeometry && material.map instanceof T.CanvasTexture) {
      material.color = windowLight
      stamps.push(part)
      continue
    }
    if (!(material instanceof T.ShaderMaterial)) continue
    // Let the reflected daylight fade in the evening, including the edge.
    // These are the rack's private copies, never the viewer or trial shader.
    material.defines.ON_RACK = 1
    material.uniforms.windowLight = { value: windowLight }
    material.uniforms.rackLamp = { value: displayLamp }
    if (!material.userData.rackFinish) continue
    surface ??= material
    let geometry = cache.get(source)
    if (!geometry) {
      geometry = distant(source)
      cache.set(source, geometry)
    }
    reduced ||= geometry !== source
    part.updateMatrix()
    parts.push(partGeometry(geometry, material, part.matrix))
    near.add(part)
  }
  // Both faces of the pommel carry the same stamp in opposite directions.
  // A single draw can retain the original facing, UVs and stamped initials.
  if (stamps.length === 2 && stamps[0].material.map === stamps[1].material.map) {
    const faces = stamps.map(stamp => {
      stamp.updateMatrix()
      model.remove(stamp)
      return stamp.geometry.clone().applyMatrix4(stamp.matrix)
    })
    model.add(new T.Mesh(mergeGeometries(faces), stamps[0].material))
  }
  if (!surface) return
  const { side, uniforms, vertexShader, fragmentShader } = surface
  const far = new T.Mesh(
    mergeGeometries(parts),
    new T.ShaderMaterial({
      side,
      uniforms,
      vertexShader,
      fragmentShader,
      defines: { RACK_BATCH: 1, ON_RACK: 1 },
    }),
  )
  // Axes, maces and polearms need no change in tessellation. Draw their
  // original surfaces in one batch even when standing at the shelf.
  if (!reduced) {
    model.add(far)
    return
  }
  near.position.copy(model.position)
  far.position.copy(model.position)
  // The frame origin is the centre of this weapon in metres. Hysteresis
  // keeps a small step or head sway from alternating between both versions.
  frame.add(new T.LOD().addLevel(near, 0).addLevel(far, small ? 1 : 1.65, 0.1))
}
