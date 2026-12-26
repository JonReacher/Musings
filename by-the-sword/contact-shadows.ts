import * as T from 'three'

// Soft contact patches for stationary objects above ground. The floor has its
// own light map. All the small receivers (tables, rails, walls and anvil face)
// share one 64px gradient, one material and a single draw, even in High.
export function contacts(scene: T.Object3D) {
  const pixels = new Uint8Array(64 * 64 * 4)
  for (let y = 0; y < 64; y++)
    for (let x = 0; x < 64; x++) {
      const u = (x - 31.5) / 31,
        v = (y - 31.5) / 31
      const r = Math.pow(u ** 4 + v ** 4, 0.25)
      pixels[(y * 64 + x) * 4 + 3] = 255 * (1 - T.MathUtils.smoothstep(r, 0.24, 1))
    }
  const texture = new T.DataTexture(pixels, 64, 64)
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.generateMipmaps = texture.needsUpdate = true
  const surface = new T.MeshBasicMaterial({
    map: texture,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    fog: false,
  })
  const pos: number[] = [],
    uv: number[] = [],
    rgba: number[] = [],
    indices: number[] = []
  const point = new T.Vector3(),
    rotation = new T.Euler()
  function patch(
    x: number,
    y: number,
    z: number,
    width: number,
    depth: number,
    alpha = 0.7,
    yaw = 0,
    pitch = -Math.PI / 2,
    roll = 0,
  ) {
    rotation.set(pitch, yaw, roll, 'YXZ')
    const base = pos.length / 3
    for (let i = 0; i < 4; i++) {
      const u = i % 2,
        v = i >> 1
      point.set((u - 0.5) * width, (v - 0.5) * depth, 0).applyEuler(rotation)
      pos.push(x + point.x, y + point.y, z + point.z)
      uv.push(u, v)
      rgba.push(1, 1, 1, alpha)
    }
    indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2)
  }
  function finish() {
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geometry.setAttribute('color', new T.Float32BufferAttribute(rgba, 4))
    geometry.setIndex(indices)
    const shadows = new T.Mesh(geometry, surface)
    shadows.name = scene instanceof T.Scene ? 'Workshop contacts' : 'Display contacts'
    shadows.renderOrder = -1
    scene.add(shadows)
  }
  return { patch, finish }
}
