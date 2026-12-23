import * as T from 'three'
import type { Daylight } from './lighting'
import { seeded } from './surfaces'

// Metres from the smithy. These sit entirely outside the River Gate floor.
// The verge, contact shadows and walls all use the same local frame.
export const hamlet = [
  { form: 'porch', x: -9.8, z: 26, yaw: 2.05, half: 4.05, rise: 0.24 },
  { form: 'croft', x: 23, z: 4, yaw: -1.87, half: 3.82, rise: 0.14 },
  { form: 'hall', x: -23, z: -0.8, yaw: 1.7, half: 3.38, rise: 0.08 },
  { form: 'hall', x: 9, z: -23, yaw: -0.92, half: 3.92, rise: 0.24 },
  { form: 'croft', x: 18, z: -28, yaw: -0.15, half: 3.27, rise: 0 },
  { form: 'croft', x: -28, z: 15, yaw: 1.22, half: 3.55, rise: 0.04 },
] as const

// Keep the yard and the cooper's barrels on flat earth. Roll the pasture up
// toward the horizon to break up the transition from mesh to painted fields.
function hill(x: number, z: number) {
  const r = Math.hypot(x, z)
  return (
    T.MathUtils.smoothstep(r, 13, 32) *
    (1.15 + 0.44 * Math.sin(0.31 * x + 0.16 * z) + 0.35 * Math.cos(0.33 * z - 0.11 * x))
  )
}

// Level a small croft for each stone footing, easing back onto the
// hillside beyond the drip line.
export function elevation(x: number, z: number) {
  // Neighbouring plots can overlap. Ease into the previous height at each
  // rim so an outer edge cannot cut across the next house.
  let y = hill(x, z)
  for (const home of hamlet) {
    const d2 = (x - home.x) ** 2 + (z - home.z) ** 2
    if (d2 < 49) y = T.MathUtils.lerp(hill(home.x, home.z), y, T.MathUtils.smoothstep(d2, 16, 49))
  }
  return y
}

// Two groups in front of the overlaps in the valley, with smaller outliers and
// open ground between them. Signed width mirrors a tree around its root.
export const trees = [
  // x, z, height, crown width, species
  [15, 19, 11.9, 10, 1],
  [19, 22, 8, -6, 0],
  [24, 26, 12, 9, 0],
  [10, 25, 7.2, -6.2, 1],
  [26, 15, 9.6, 8, 1],
  [30, 19, 6, 4.6, 0],
  [-16, -17, 13, -11, 1],
  [-22, -21, 11, 7, 0],
  [-18, -25, 8, 7, 1],
  [-12, -19, 8, 6, 0],
  [-22, -10, 8.1, 7.7, 1],
  // Frame the opening from the anvil and the trade window.
  [-14.5, 16.2, 10.8, -9.2, 1],
  [-18, 18.7, 8, 6, 0],
  [-16.5, 29, 11, -8.2, 0],
  [-22, 31, 11.7, 11, 1],
  [-5, 34, 6.3, 4.8, 1],
  [7.2, 35, 4.9, -3.8, 0],
  [12.6, 8.7, 10.3, 8, 0],
  [26, -1, 8, -7.2, 1],
  [32, -3, 12, 8, 0],
  [16, -13, 10.9, 9.1, 1],
  [18, -11, 7, -5, 0],
  [32, -20, 9, 8, 1],
  [2.6, -29, 9.7, 8.2, 1],
  [-3.5, -16, 7.7, 5, 0],
  [-13.7, 4.5, 9, 7, 0],
  [-29, 4, 10, 9, 1],
  [-35, 10, 7, -5, 0],
]

export function castMeadow(
  c: CanvasRenderingContext2D,
  cast: (
    x: number,
    z: number,
    w: number,
    d: number,
    alpha: number,
    blur: number,
    angle?: number,
  ) => void,
) {
  const rng = seeded(608)
  for (const { x, z, half, yaw } of hamlet) {
    cast(x - 1.25, z - 0.65, half * 2 + 1.7, 6.1, 0.48, 5, -yaw)
    cast(x, z, half * 2 + 0.54, 4.85, 0.78, 3, -yaw)
  }
  const leaf = c.createRadialGradient(0, 0, 0, 0, 0, 1)
  leaf.addColorStop(0, 'rgba(0,0,0,.32)')
  leaf.addColorStop(1, 'rgba(0,0,0,0)')
  c.fillStyle = leaf
  for (const [x, z, h, w] of trees) {
    cast(x, z, 1.35, 0.97, 0.66, 5)
    cast(x - h * 0.24, z - h * 0.13, h * 0.56, 0.32, 0.42, 3, 0.5)
    cast(x - h * 0.56, z - h * 0.28, Math.abs(w) * 0.8, Math.abs(w) * 0.48, 0.33, 17, 0.45)
    for (let i = 0; i < 46; i++) {
      const r = Math.sqrt(rng()) * w * 0.45,
        a = rng() * Math.PI * 2
      c.save()
      c.translate(x - h * 0.67 + r * Math.cos(a), z - h * 0.19 + r * 0.7 * Math.sin(a))
      c.scale(0.7 + rng(), 0.4 + rng())
      c.fillRect(-1, -1, 2, 2)
      c.restore()
    }
  }
}

function valley(scene: T.Scene, sun: Daylight) {
  const map = new T.TextureLoader().load('textures/vale.png')
  map.colorSpace = T.SRGBColorSpace
  const sky = new T.MeshBasicMaterial({ map, side: T.BackSide, fog: false })
  // Feather the last 11% of the painting over the first 11%. Separate UV
  // islands keep mip selection continuous across the wrap.
  sky.onBeforeCompile = (shader) => {
    shader.uniforms.sky = { value: sun.sky }
    shader.uniforms.horizon = { value: sun.horizon }
    shader.uniforms.outside = { value: sun.outside }
    shader.fragmentShader = 'uniform vec3 sky, horizon, outside;\n' + shader.fragmentShader.replace(
      '#include <map_fragment>',
      `
      vec2 p = vec2((1.-vMapUv.x)*.89, .39 + (vMapUv.y-.5)*3.95);
      vec3 field = texture2D(map,p).rgb;
      vec3 end = texture2D(map,p+vec2(.89,0.)).rgb;
      field = mix(end,field,smoothstep(0.,.11,p.x));
      vec3 blue = mix(horizon,sky,smoothstep(.5,.68,vMapUv.y));
      blue *= 1.-.48*smoothstep(.59,.93,vMapUv.y);
      field = field*vec3(1.13,1.17,1.23) + vec3(.035,.044,.052);
      field = mix(vec3(.244,.209,.13),field,smoothstep(.368,.434,p.y));
      field *= mix(outside,blue,smoothstep(.42,.62,p.y));
      diffuseColor.rgb = mix(field,blue,smoothstep(.58,1.,p.y));
    `,
    )
  }
  const arch = new T.SphereGeometry(56, 48, 32, 0.78 * Math.PI, Math.PI)
  for (const angle of [0, Math.PI]) {
    const dome = new T.Mesh(arch, sky)
    dome.rotation.y = angle
    dome.position.set(0, 1.59, 4)
    dome.renderOrder = 12
    scene.add(dome)
  }
}

export function meadow(scene: T.Scene, wear: (x: number, z: number) => number, sun: Daylight) {
  valley(scene, sun)
  const rng = seeded(716)
  const positions: number[] = [],
    colours: number[] = [],
    uvs: number[] = [],
    indices: number[] = []
  // Fixed cutouts keep their silhouettes and shadows still as the player
  // turns. The root is the pivot, including for the leaning oak.
  function plant(
    x: number,
    z: number,
    w: number,
    h: number,
    angle: number,
    tint: number,
    left: number,
    top: number,
    right: number,
    bottom: number,
    root: number,
    light: number,
  ) {
    const tuft = h < 2
    const colour = new T.Color(tint).multiplyScalar(light)
    const dx = Math.cos(angle),
      dz = -Math.sin(angle)
    // Drape clumps over the terrain. Taper both ends into the soil so no
    // straight texture crop can show, even looking back across a steep bank.
    const i = positions.length / 3
    const sections = tuft ? 3 : 1
    for (let j = 0; j <= sections; j++) {
      const f = j / sections
      const off = w * (f - (root - left) / (right - left))
      const px = x + off * dx,
        pz = z + off * dz
      const edge = tuft && (j === 0 || j === sections)
      const base = elevation(px, pz) - (tuft ? h * 0.18 : 0.23)
      for (const t of edge ? [0.18] : [0, 1]) {
        const l = t ? 1 : tuft ? 0.89 : 0.42
        positions.push(px, base + t * h, pz)
        colours.push(colour.r * l, colour.g * l, colour.b * l, edge ? 0 : tuft && !t ? 0.17 : 1)
        uvs.push((left + f * (right - left)) / 1536, 1 - (bottom + t * (top - bottom)) / 1024)
      }
    }
    // A clump ends in two single tips. Drop the buried half of each end.
    if (tuft)
      indices.push(i, i + 1, i + 2, i + 1, i + 3, i + 4, i + 1, i + 4, i + 2, i + 3, i + 5, i + 4)
    else indices.push(i, i + 2, i + 3, i, i + 3, i + 1)
  }
  for (const [x, z, h, w, oak] of trees) {
    const angle = Math.atan2(-x, 5 - z)
    const tone = rng() > 0.5 ? 0xffefde : 0xe7f3ec
    if (oak) plant(x, z, w, h, angle, tone, 740, 0, 1535, 834, 1075, 1.25)
    else plant(x, z, w, h, angle, tone, 0, 0, 729, 834, 365, 0.94)
  }

  const branches = indices.length
  function grass(x: number, z: number, h: number, angle: number, light: number) {
    const left = rng() * 1060
    h *= 1 - 0.9 * T.MathUtils.smoothstep(wear(x, z), 0.02, 0.51)
    plant(x, z, h * (2.5 + rng()), h, angle, 0xc0cfa2, left, 848, left + 440, 1015, left + 220, light)
  }
  function bank(x: number, z: number, r: number, count: number, h: number) {
    for (let i = 0; i < count; i++) {
      const a = rng() * Math.PI * 2,
        d = rng() * r
      grass(
        x + Math.cos(a) * d,
        z + Math.sin(a) * d,
        h * (0.46 + rng() * 0.64),
        Math.atan2(-x, 5 - z) + Math.sin(a) * 0.9,
        0.78 + rng() * 0.6,
      )
    }
  }
  for (const [x, z] of trees) bank(x, z, 2.4, 17, 0.74)
  for (const { x, z, half, yaw } of hamlet) {
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 46; i++) {
        const side = i < 16
        const u = side ? sign * (half + 0.16 + rng() * 0.55) : (rng() * 2 - 1) * (half + 0.5)
        const v = side ? rng() * 5 - 2.5 : sign * (2.25 + rng() * 0.72)
        if (!side && sign === 1 && Math.abs(u) < 1.15) continue
        grass(
          x + u * Math.cos(yaw) + v * Math.sin(yaw),
          z - u * Math.sin(yaw) + v * Math.cos(yaw),
          0.38 + rng() * 0.64,
          yaw + (side ? Math.PI / 2 : 0) + rng() - 0.5,
          0.4 + rng() * 0.46,
        )
      }
    }
  }
  for (let i = 0; i < 230; i++) {
    const a = rng() * Math.PI * 2,
      r = 30 + rng() * 9
    bank(Math.cos(a) * r, Math.sin(a) * r, 3.3, 6, 0.78 + rng() * 0.72)
  }
  for (let i = 0; i < 115; i++) {
    const x = rng() * 44 - 22,
      z = rng() * 41 - 19
    if (Math.abs(x) < 11 && z < 13 && z > -10) continue
    bank(x, z, 2.5, 10, 0.47 + rng() * 0.33)
  }
  // Break the skyline at the low saddle and soften the edge of the
  // wheel tracks beyond the gate. Leave some open grass between drifts.
  for (const [x, z] of [
    [16, 30],
    [11, 33],
    [20, 29],
    [-14, 28],
    [-22, 21],
    [9, 20],
  ])
    bank(x, z, 5.6, 28, 1.08)
  for (const [x, z] of [
    [5, 14],
    [6, 18],
    [10, 14],
    [-4, 15],
    [-7, 18],
    [-10, 14],
    [2, 12],
    [-1, 12],
    [9, 7],
    [-10, 8],
    [13, 3],
    [-13, 10],
  ])
    bank(x, z, 2.7, 20, 0.56)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colours, 4))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  const map = new T.TextureLoader().load('textures/meadow.webp')
  map.colorSpace = T.SRGBColorSpace
  const material = new T.MeshBasicMaterial({
    map,
    vertexColors: true,
    side: T.DoubleSide,
    alphaTest: 0.37,
  })
  // Fine stems need soft edges where their colours meet the sward. Keep
  // trunks opaque and depth tested, and draw all grasses in one last pass.
  const stems = new T.MeshBasicMaterial({
    map,
    vertexColors: true,
    side: T.DoubleSide,
    transparent: true,
    opacity: 0.91,
    forceSinglePass: true,
    depthWrite: false,
  })
  material.color = stems.color = sun.outside
  geometry.addGroup(0, branches, 0)
  geometry.addGroup(branches, indices.length - branches, 1)
  const cover = new T.Mesh(geometry, [material, stems])
  cover.renderOrder = 9
  scene.add(cover)
}
