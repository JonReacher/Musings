import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export function lightWorkshop({
  scene,
  software,
  piece,
  metal,
  iron,
  cyl,
  lit,
  box,
  halo,
  light,
  batches,
  streetStone,
  streetWood,
}) {
  const pi = Math.PI,
    V = T.Vector3
  function lamp(x, y, z) {
    for (let j = y + 0.23; j < 3.42; j += 0.114)
      piece(
        new T.TorusGeometry(0.047, 0.009, 5, 10).scale(0.73, 1.6, 1),
        metal,
        iron,
        x,
        j,
        z,
        0,
        j % 0.228 < 0.114 ? 0 : pi / 2,
      )
    cyl(x, y, z, 0.106, 0.106, 0.298, lit, 0xffca6a)
    for (let j = 0; j < 6; j++)
      box(
        x + 0.112 * Math.sin((j * pi) / 3),
        y,
        z + 0.112 * Math.cos((j * pi) / 3),
        0.018,
        0.341,
        0.018,
        metal,
      )
    cyl(x, y + 0.205, z, 0.052, 0.175, 0.131)
    cyl(x, y - 0.167, z, 0.142, 0.119, 0.058)
    halo(x, y, z, 0.99, 0xffaa4d, 0.53)
    light(x, y, z, 0xffa250, 1.64, 4)
  }
  lamp(-2.33, 2.34, -2.96)
  lamp(-1.87, 2.54, 3.26)
  scene.add(new T.HemisphereLight(0xc4cedb, 0xad927a, 0.345))
  light(3.59, 2.2, -4.75, 0xf0f4ff, 6.8, 6)
  light(5.46, 2.51, -1.18, 0xd9ebff, 6.21, 6)
  light(0, 2.24, 5.43, 0xffdda4, 10.6, 6)
  light(-1.4, 2.7, 0.7, 0xffb574, 1.32, 4.8)
  // Software renderers can bake static diffuse lights into the scenery once.
  const lights = scene.children.filter((o) => o.isPointLight)
  for (const [m, geos] of batches) {
    const geometry = mergeGeometries(geos)
    if (m === streetStone || m === streetWood) {
      const { position, normal, color } = geometry.attributes
      for (let k = 0; k < position.count; k++) {
        const l =
          0.46 +
          0.35 * Math.min(1, position.getY(k) * 0.52) +
          0.16 * normal.getZ(k) +
          0.19 * normal.getY(k)
        color.setXYZ(k, l * color.getX(k), l * color.getY(k), l * color.getZ(k))
      }
    }
    geos.forEach((g) => g.dispose())
    let material = m
    if (software && !m.isMeshBasicMaterial) {
      const { position, normal, color } = geometry.attributes
      const point = new V(),
        N = new V(),
        L = new V()
      for (let i = 0; i < position.count; i++) {
        point.fromBufferAttribute(position, i)
        N.fromBufferAttribute(normal, i)
        let r = 0.06 + 0.009 * N.y,
          g = 0.052 + 0.018 * N.y,
          b = 0.048 + 0.031 * N.y
        for (const bulb of lights) {
          L.subVectors(bulb.position, point)
          const d = L.length()
          if (d >= bulb.distance) continue
          const diffuse = Math.max(0, N.dot(L) / d)
          const energy =
            (bulb.intensity * diffuse * (1 - (d / bulb.distance) ** 4) ** 2) /
            (pi * Math.max(0.05, d ** 1.65))
          r += bulb.color.r * energy
          g += bulb.color.g * energy
          b += bulb.color.b * energy
        }
        color.setXYZ(i, r * color.getX(i), g * color.getY(i), b * color.getZ(i))
      }
      if (m.map) m.map.anisotropy = 1
      material = new T.MeshBasicMaterial({ map: m.map, vertexColors: true })
    }
    scene.add(new T.Mesh(geometry, material))
  }
}
