import type { WorkshopTools } from './workshop-tools'
import type { Anchor } from './room'
import type { ambientField } from './ambient-field'
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Source of the warm reflection on the five wall and five table mounts.
export const displayLamp = new T.Vector3(4, 2.136, 3.57)

// Hour, zenith, horizon, reflected daylight. Interpolate in linear light.
const night = [0x101a38, 0x354775, 0x566998]
const hours = [
  [0, ...night],
  [5, ...night],
  [6, 0x596f9c, 0xffac80, 0xc6a9ad],
  [7, 0x88b3ec, 0xffe1b7, 0xffefe1],
  [13, 0x669ef0, 0xcde6ff, 0xffffff],
  [17, 0x7894d5, 0xffd298, 0xffddbb],
  [19.5, 0x433c80, 0xff8c58, 0xbb8490],
  [21, ...night],
  [24, ...night],
]

export function daylight(scene: T.Scene) {
  const sky = new T.Color(),
    horizon = new T.Color(),
    outside = new T.Color()
  const windowLight = new T.Color(),
    paper = new T.Color(),
    end = new T.Color()
  scene.background = sky
  const fog = (scene.fog = new T.FogExp2(0, 0.017))
  let last = -1
  function update(minute: number) {
    if (minute === last) return false
    last = minute
    const hour = Number.isFinite(minute) && minute >= 0 ? (minute % 1440) / 60 : 7
    const i = hours.findIndex(([h]) => h > hour)
    const a = hours[i - 1],
      b = hours[i]
    const t = (hour - a[0]) / (b[0] - a[0])
    sky.setHex(a[1]).lerp(end.setHex(b[1]), t)
    horizon.setHex(a[2]).lerp(end.setHex(b[2]), t)
    outside.setHex(a[3]).lerp(end.setHex(b[3]), t)
    fog.color.copy(horizon).multiplyScalar(0.38)
    // Keep some bounce inside the shed even when the road is moonlit.
    windowLight.copy(outside).lerp(end.setHex(0xbddcff), 0.23)
    // Both notices face the fire. Keep the small type legible in lamplight.
    paper.setHex(0xb88a5b).lerp(end.setHex(0xe5d2b1), T.MathUtils.smoothstep(outside.g, 0.14, 0.84))
    return true
  }
  return { sky, horizon, outside, windowLight, paper, update }
}

export type Daylight = ReturnType<typeof daylight>

interface WorkshopLighting {
  knight?: Anchor
  fallback: T.Group
  hoodIron: T.MeshStandardMaterial
  hoodStone: T.MeshStandardMaterial
  field: ReturnType<typeof ambientField>
  streetStone: T.MeshBasicMaterial
  streetWood: T.MeshBasicMaterial
}

export function lightWorkshop(
  { scene, sun, timber, software, piece, metal, iron, cyl, lit, box, halo, light, batches }: WorkshopTools,
  { knight, fallback, hoodIron, hoodStone, field, streetStone, streetWood }: WorkshopLighting,
) {
  const pi = Math.PI,
    V = T.Vector3
  function lamp(x: number, y: number, z: number, ceiling = 3.42, intensity = 2.5) {
    for (let j = y + 0.23; j < ceiling; j += 0.114)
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
    cyl(x, y, z, 0.106, 0.106, 0.298, lit, 0xffda7a, 0, 0, 6)
    for (let j = 0; j < 6; j++)
      box(x + 0.112 * Math.sin((j * pi) / 3), y, z + 0.112 * Math.cos((j * pi) / 3), 0.018, 0.341, 0.018, metal, iron)
    for (const t of [-0.114, 0.114]) cyl(x, y + t, z, 0.122, 0.122, 0.014, metal, 0x886a45, 0, 0, 6)
    cyl(x, y + 0.205, z, 0.052, 0.175, 0.131, metal, iron, 0, 0, 6)
    cyl(x, y - 0.167, z, 0.142, 0.119, 0.058, metal, iron, 0, 0, 6)
    halo(x, y, z, 1.35, 0xffa548, 0.68)
    light(x, y, z, 0xffab58, intensity, 4.2)
  }
  lamp(-2.33, 2.34, -2.96)
  lamp(-1.72, 2.245, 4.89, 2.865)
  lamp(displayLamp.x, displayLamp.y, displayLamp.z, 3.68, 1.91)
  box(-1.72, 2.811, 4.637, 0.053, 0.057, 0.64, metal, iron, 0.005)
  box(-1.72, 2.631, 4.602, 0.05, 0.528, 0.05, metal, iron, 0, 0, 0, 0.89)
  box(-1.72, 2.701, 4.413, 0.153, 0.401, 0.067, metal, iron, 0.011)
  const ambient = new T.HemisphereLight(0xc3deff, 0xde9258, 0.48)
  scene.add(ambient)
  const windows = [
    light(3.59, 2.2, -4.75, 0xc4e1ff, 12.8, 7.7),
    light(5.46, 2.51, -1.18, 0xb0d6ff, 10.8, 7.8),
    light(1.27, 3.34, 6.41, 0xffedd7, 25, 8.5),
  ]
  streetStone.color = streetWood.color = sun.outside
  // Bounce from the open door reaches the hammer and the working face.
  windows.push(light(-1.3, 2.95, 1.03, 0xc1deff, 2.74, 5))
  const glass = windows.map(bulb => bulb.color.clone())
  // Bake daylight separately so the lamps and coals never dim with the sky.
  const lights = scene.children.filter(o => o instanceof T.PointLight)
  const pulse = { value: 0 }
  for (const [m, geos] of batches) {
    const geometry = mergeGeometries(geos)
    if (m === streetStone || m === streetWood) {
      const { position, normal, color } = geometry.attributes
      for (let k = 0; k < position.count; k++) {
        const l = 0.46 + 0.35 * Math.min(1, position.getY(k) * 0.52) + 0.16 * normal.getZ(k) + 0.19 * normal.getY(k)
        color.setXYZ(k, l * color.getX(k), l * color.getY(k), l * color.getZ(k))
      }
    }
    geos.forEach(g => g.dispose())
    let material = m
    const ironwork = m === metal || m === hoodIron
    if (software && !(m instanceof T.MeshBasicMaterial)) {
      const { position, normal, color } = geometry.attributes
      const point = new V(),
        N = new V(),
        L = new V(),
        day = new V(),
        warm = new V()
      const daylight = new T.BufferAttribute(new Float32Array(position.count * 3), 3)
      for (let i = 0; i < position.count; i++) {
        point.fromBufferAttribute(position, i)
        N.fromBufferAttribute(normal, i)
        day.set(0.082 + 0.006 * N.y, 0.087 + 0.042 * N.y, 0.112 + 0.069 * N.y)
        warm.set(0, 0, 0)
        for (const bulb of lights) {
          L.subVectors(bulb.position, point)
          const d = L.length()
          if (d >= bulb.distance || d < 0.001) continue
          const diffuse = Math.max(0, N.dot(L) / d)
          const energy =
            (bulb.intensity * diffuse * (1 - (d / bulb.distance) ** 4) ** 2) / (pi * Math.max(0.05, d ** 1.65))
          const sum = windows.includes(bulb) ? day : warm
          sum.x += bulb.color.r * energy
          sum.y += bulb.color.g * energy
          sum.z += bulb.color.b * energy
        }
        // Darken the foot of the boarding and the spaces above the crossbeams.
        const foot = T.MathUtils.smoothstep(point.y, 0.02, 0.46)
        const eaves = T.MathUtils.smoothstep(point.y, 2.84, 3.69)
        day.multiplyScalar((0.64 + 0.36 * foot) * (1 - 0.43 * eaves))
        if (ironwork) {
          // Skylight on the upper bevels also reads on the baked tier.
          const top = Math.max(0, N.y)
          day.x += 0.023 + 0.059 * top
          day.y += 0.036 + 0.078 * top
          day.z += 0.058 + 0.118 * top
        }
        daylight.setXYZ(i, day.x * color.getX(i), day.y * color.getY(i), day.z * color.getZ(i))
        color.setXYZ(i, warm.x * color.getX(i), warm.y * color.getY(i), warm.z * color.getZ(i))
      }
      geometry.setAttribute('daylight', daylight)
      if (m.map) m.map.anisotropy = m instanceof T.MeshLambertMaterial ? 2 : 1
      material = new T.MeshBasicMaterial({ map: m.map, vertexColors: true })
      if (ironwork) material.defines = { FORGED_IRON: 1 }
      material.onBeforeCompile = shader => {
        shader.uniforms.pulse = pulse
        shader.uniforms.windowLight = { value: sun.windowLight }
        shader.vertexShader =
          `uniform float pulse; uniform vec3 windowLight; attribute vec3 daylight;
          #ifdef FORGED_IRON
            varying vec3 ironPosition, ironNormal;
          #endif
          ` +
          shader.vertexShader.replace(
            '#include <color_vertex>',
            `
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));
          vColor.rgb += daylight * windowLight;
          #ifdef FORGED_IRON
            ironPosition = position;
            ironNormal = normal;
          #endif
          `,
          )
        // Approximate a reflection of the two windows and hearth on iron
        // only. No reflection target, extra lights or second texture lookup.
        if (ironwork)
          shader.fragmentShader =
            `
          uniform float pulse; uniform vec3 windowLight;
          varying vec3 ironPosition, ironNormal;
        ` +
            shader.fragmentShader.replace(
              '#include <color_fragment>',
              `
          #include <color_fragment>
          vec3 eye = normalize(ironPosition - cameraPosition);
          vec3 N = normalize(ironNormal);
          vec3 R = reflect(eye, N);
          float grain = sampledDiffuseColor.g - .72;
          R.y += grain * .21;
          vec3 fire = vec3(0., 1.31, -2.9) - ironPosition;
          float heat = pow(max(0.,dot(R,normalize(fire))),12.) / (1.+.19*dot(fire,fire));
          float windows = smoothstep(.59,.87,max(R.z,R.x))*smoothstep(-.12,.015,R.y)*(1.-smoothstep(.25,.55,R.y));
          float rim = smoothstep(.26,.97,N.y) * smoothstep(.03,.23,abs(N.x)+abs(N.z));
          float sky = smoothstep(.08,.62,R.y);
          float edge = pow(1.-clamp(dot(-eye,N),0.,1.),3.);
          vec3 spec = windowLight * vec3(.72,.86,1.) * (.012 + .043*sky + .17*windows + .17*edge + .29*rim);
          spec += vec3(1.,.28,.055) * heat * (1.56 + pulse*.52);
          float worn = smoothstep(.005,.046,vColor.g);
          diffuseColor.rgb = diffuseColor.rgb*.98 + spec*worn*sampledDiffuseColor.g;
        `,
            )
      }
    }
    const inside = !(m instanceof T.MeshBasicMaterial)
    if (inside) {
      if (software || (m !== hoodStone && m !== hoodIron)) field.add(geometry)
      field.shade(material)
      if (m === timber) material.addEventListener('dispose', field.dispose)
    }
    if (material instanceof T.MeshBasicMaterial) {
      if (!inside) geometry.deleteAttribute('normal')
      if (!material.map) geometry.deleteAttribute('uv')
    }
    const parent = m === hoodIron || m === hoodStone ? fallback : scene
    parent.add(new T.Mesh(geometry, material))
  }
  batches.clear()
  if (software) {
    // Only the knight and the gloved hand still use Standard materials
    // after baking. Include the whole practice arc plus a swing either
    // side of the stand. Interior lights outside it can leave the shader.
    const practice = new T.Box3()
    if (knight) {
      const [x, , z] = knight.at
      practice.set(new V(x - 3.6, -0.2, z - 1.5), new V(x + 3.6, 3.5, z + 4.2))
    }
    for (const bulb of lights)
      bulb.visible = !practice.isEmpty() && practice.distanceToPoint(bulb.position) <= bulb.distance
  }
  function update(minute: number) {
    if (!sun.update(minute)) return
    const tint = sun.windowLight
    ambient.color.setHex(0xb9d7ff).multiply(tint)
    ambient.groundColor.setHex(0xd89562).multiply(tint)
    windows.forEach((bulb, i) => bulb.color.copy(glass[i]).multiply(tint))
    scene.environmentIntensity = 0.28 * tint.g
  }
  return { pulse, update }
}
