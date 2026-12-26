import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { seeded } from './surfaces'

function part(parent, geometry, material, x = 0, y = 0, z = 0) {
  const obj = new T.Mesh(geometry, material)
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
const leather = (color) =>
  new T.MeshStandardMaterial({ color, roughness: 0.85 })
// A stitch is a few millimetres thick even at the closest camera distance.
const ball = new T.SphereGeometry(1, 7, 5)
function pad(parent, m, x, y, z, w, h, d) {
  const obj = part(parent, ball, m, x, y, z)
  obj.scale.set(w, h, d)
  return obj
}
function band(parent, m, y, r, h, b = r) {
  return part(parent, new T.CylinderGeometry(r, b, h, 32), m, 0, y)
}

// Pack fixed details (including individual threads and stalks) by material.
function batch(group: T.Group, palette?: Map<T.Material, T.Material>) {
  const batches = new Map<T.Material, T.BufferGeometry[]>()
  for (const o of group.children) {
    if (!(o instanceof T.Mesh)) continue
    o.updateMatrix()
    const material = palette?.get(o.material) ?? o.material
    if (!batches.has(material)) batches.set(material, [])
    const geo = o.geometry.clone().applyMatrix4(o.matrix)
    if (material !== o.material) {
      const colors = new Float32Array(geo.attributes.position.count * 3)
      for (let i = 0; i < colors.length; i += 3) o.material.color.toArray(colors, i)
      geo.setAttribute('color', new T.BufferAttribute(colors, 3))
    }
    batches.get(material)!.push(geo)
  }
  group.clear()
  for (const [m, list] of batches) part(group, mergeGeometries(list), m)
}

export function effigy(stand:T.Group, wood:T.Texture) {
  const rand = seeded(194)
  const body = new T.Group()
  stand.add(body)
  const oak = leather(0x896044),
    hide = leather(0x562b1b),
    thread = leather(0xf8d48f),
    dark = leather(0x301c15)
  oak.map = wood
  const cloth = document.createElement('canvas')
  cloth.width = cloth.height = 256
  const c = cloth.getContext('2d')!
  c.fillStyle = '#cfcbc3'
  c.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 256; i++) {
    c.fillStyle = i % 4 ? '#ffffff30' : '#29160555'
    c.fillRect(i, 0, 1, 256)
    c.fillRect(0, i, 256, 1)
  }
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = i % 2 ? '#27150840' : '#ffffff55'
    c.fillRect(rand() * 256, rand() * 256, 1, 4)
  }
  for (let i=0; i<90; i++) {
    const x=rand()*256, y=rand()*256
    const stain=c.createRadialGradient(x,y,0,x,y,3+rand()**3*31)
    stain.addColorStop(0,'#36211646')
    stain.addColorStop(1,'#48231400')
    c.fillStyle=stain
    c.fillRect(x-35,y-35,70,70)
  }
  const weave = new T.CanvasTexture(cloth)
  weave.wrapS = weave.wrapT = T.RepeatWrapping
  weave.repeat.set(4, 2)
  const fabric = (color) =>
    new T.MeshStandardMaterial({
      color,
      map: weave,
      bumpMap: weave,
      bumpScale: 0.002,
    })
  const flax = fabric(0xe7b675),
    red = fabric(0xb13b29),
    gold = leather(0xce893a)
  const feet = [-1,1].map(side=>new T.BoxGeometry(1,.12,.14)
    .rotateY(side*.8).translate(0,.061+side*.001,0))
  part(stand,mergeGeometries(feet),oak)
  part(body, new T.BoxGeometry(0.15, 1.68, 0.16), oak, 0, 0.84)
  part(body, new T.BoxGeometry(1.55, 0.12, 0.12), oak, 0, 1.36)
  function sack(m, profile, y, depth) {
    const geo = new T.LatheGeometry(
      profile.map(([r, h]) => new T.Vector2(r, h)),
      64,
    )
    const p = geo.attributes.position
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getX(i), p.getZ(i)),
        h = p.getY(i)
      const fold =
        1 + 0.019 * Math.sin(a * 15 + h * 6) + 0.012 * Math.cos(a * 23 - h * 11)
      p.setXYZ(
        i,
        p.getX(i) * fold,
        h + 0.006 * Math.sin(a * 7),
        p.getZ(i) * fold * depth,
      )
    }
    geo.computeVertexNormals()
    part(body, geo, m, 0, y)
  }
  sack(
    flax,
    [
      [0, 0],
      [0.23, 0.02],
      [0.26, 0.19],
      [0.278, 0.4],
      [0.31, 0.63],
      [0.27, 0.72],
      [0, 0.78],
    ],
    0.75,
    0.76,
  )
  sack(
    red,
    [
      [0.29, 0],
      [0.32, 0.13],
      [0.35, 0.26],
      [0.38, 0.38],
      [0.3, 0.46],
      [0.16, 0.49],
    ],
    1.02,
    0.77,
  )
  sack(
    flax,
    [
      [0, 0],
      [0.14, 0.035],
      [0.185, 0.14],
      [0.18, 0.32],
      [0.13, 0.39],
      [0.06, 0.41],
      [0, 0.42],
    ],
    1.52,
    0.91,
  )
  for (const y of [1.49, 1.52, 1.55])
    band(body, red, y, 0.204 - (y - 1.49), 0.039)
  for (const y of [0.83, 0.88, 1.04])
    band(body, hide, y, y > 1 ? 0.31 : 0.27, 0.048).scale.z = 0.81
  // Twine ties at the neck and belt, cinched across the sack.
  for (const y of [1.51,1.537,.836,.862,.89]) {
    const r = y>1 ? .2-(y-1.5) : .273
    const loop = new T.TorusGeometry(r,.013,5,24)
    loop.rotateX(Math.PI/2).scale(1,1,y>1 ? 1 : .81)
    part(body,loop,gold,0,y)
  }
  for (const side of [-1, 1]) {
    for (const [x, r, h, m] of [
      [0.485, 0.132, 0.34, flax],
      [0.37, 0.159, 0.15, red],
      [0.44, 0.162, 0.025, gold],
      [0.604, 0.14, 0.059, hide],
      [0.645, 0.143, 0.014, thread],
    ] as const) {
      const cuff = band(body, m, 1.36, r, h)
      cuff.position.x = side * x
      cuff.rotation.z = Math.PI / 2
    }
    // Cross stitches for the eyes and the repaired shoulder seams.
    for (const slope of [-1, 1]) {
      pad(
        body,
        dark,
        side * 0.07,
        1.765,
        0.154,
        0.012,
        0.04,
        0.011,
      ).rotation.z = slope * 0.76
      for (let i = 0; i < 8; i++)
        pad(
          body,
          thread,
          side * (0.182 + i * 0.01),
          1.13 + i * 0.038,
          0.208 + i * 0.0018,
          0.004,
          0.018,
          0.006,
        ).rotation.z = slope * 0.9
    }
  }
  for (let i = -4; i <= 4; i++)
    pad(
      body,
      dark,
      i * 0.019,
      1.664 + i * i * 0.0016,
      0.17 - i * i * 0.0013,
      0.004,
      0.013,
      0.006,
    ).rotation.z = 0.35
  // A sewn diamond patch with a smaller maker's lozenge.
  for (const [r, z, m] of [
    [0.219, 0.274, hide],
    [0.184, 0.287, flax],
    [0.082, 0.3, red],
  ] as const)
    part(body, new T.BoxGeometry(r, r, 0.022), m, 0, 1.278, z).rotation.z =
      Math.PI / 4
  for (let i = 0; i < 4; i++)
    for (let j = -4; j <= 4; j++) {
      const a = ((i + 0.5) * Math.PI) / 2
      pad(
        body,
        thread,
        0.099 * Math.cos(a) - j * 0.021 * Math.sin(a),
        1.278 + 0.099 * Math.sin(a) + j * 0.021 * Math.cos(a),
        0.288,
        0.003,
        0.007,
        0.003,
      ).rotation.z = a
    }
  const straw = [gold, thread, leather(0x985820)]
  for (let i = 0; i < 360; i++) {
    const a = i * 2.4,
      s = i % 2 ? 1 : -1,
      l = 0.065 + rand() * 0.13
    const stem = new T.CylinderGeometry(.001, .004, l, 3, 1, true)
    if (i < 180)
      part(
        body,
        stem,
        straw[i % 3],
        0.21 * Math.sin(a),
        0.79 - l * 0.34,
        0.15 * Math.cos(a),
      ).rotation.z = 0.4 * Math.sin(a)
    else
      part(
        body,
        stem,
        straw[i % 3],
        s * (0.64 + l * 0.36),
        1.36 + 0.109 * Math.sin(a),
        0.102 * Math.cos(a),
      ).rotation.z = -s * (1.64 + 0.32 * Math.sin(a))
  }
  // Body parts flex together. Only the wood, linen and hide need different
  // surface properties. Bake each thread and stalk's tint into the vertices.
  const dyed = fabric(0xffffff),
    plain = leather(0xffffff)
  dyed.vertexColors = plain.vertexColors = true
  batch(
    body,
    new Map([
      [flax, dyed],
      [red, dyed],
      [thread, plain],
      [gold, plain],
      [dark, plain],
      [hide, plain],
      [straw[2], plain],
    ]),
  )
  return body
}

// Two instanced draws for the scattered straw and chaff. The same 42
// trajectories and rotations work for all three strikes.
export function strawBurst(stand: T.Group) {
  const group = new T.Group()
  const material = new T.MeshBasicMaterial()
  const bits = [
    new T.InstancedMesh(new T.SphereGeometry(0.007, 5, 4), material, 14),
    new T.InstancedMesh(new T.BoxGeometry(0.005, 0.047, 0.006), material, 28),
  ]
  const piece = new T.Object3D(),
    tint = new T.Color()
  const indices = [0, 0]
  const parts = Array.from({ length: 42 }, (_, i) => {
    const kind = i % 3 ? 1 : 0,
      mesh = bits[kind],
      index = indices[kind]++
    mesh.setColorAt(index, tint.setHex(i % 2 ? 0xffdfa0 : 0xca883d))
    return { mesh, index }
  })
  for (const mesh of bits) {
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    // The bounds move with the fragments. Only submit during a visible hit.
    mesh.frustumCulled = false
    group.add(mesh)
  }
  group.visible = false
  stand.add(group)
  return {
    clear() {
      group.visible = false
    },
    scatter(f: number, side: number, lift: number) {
      group.visible = f < 1
      if (!group.visible) return
      piece.scale.setScalar(1 - f)
      parts.forEach(({ mesh, index }, i) => {
        piece.position.set(
          f * (0.55 * Math.sin(i * 7) - side * 0.47),
          1.28 + f * (0.98 + Math.cos(i * 7) - lift * 0.68) - 1.64 * f * f,
          0.32 + f * (i % 7) * 0.093,
        )
        piece.rotation.set(f * 11, i, i + f * 9)
        piece.updateMatrix()
        mesh.setMatrixAt(index, piece.matrix)
      })
      for (const mesh of bits) mesh.instanceMatrix.needsUpdate = true
    },
  }
}

// Swept glove panels. Each station specifies the centre and two radii in mm.
// Rounded rectangular cross sections flatten where adjacent fingers meet.
const panelSides = 24
function panel(parent, material, sections: number[][], folds: number[] = []) {
  const curve = new T.CatmullRomCurve3(
    sections.map(([x, y, z]) => new T.Vector3(x, y, z)),
    false,
    'catmullrom',
    0.43,
  )
  const vertices = [],
    indices = [],
    uv = [],
    colors = []
  const sides = panelSides,
    rows = (sections.length - 1) * 6
  const across = new T.Vector3(1, 0, 0),
    rim = new T.Vector3(),
    normal = new T.Vector3()
  const rounded = (n) => Math.sign(n) * Math.abs(n) ** 0.76
  for (let i = 0; i <= rows; i++) {
    const t = i / rows,
      p = curve.getPoint(t),
      tangent = curve.getTangent(Math.min(t, 1 - 12 / rows))
    normal.crossVectors(tangent, across).normalize()
    rim.crossVectors(normal, tangent).normalize()
    const k = Math.min(Math.floor(i / 6), sections.length - 2)
    const radius = (d) =>
      T.MathUtils.lerp(sections[k][d], sections[k + 1][d], i / 6 - k)
    let crease = 0
    for (const f of folds) crease += Math.exp(-((((t - f) * rows) / 1.15) ** 2))
    for (let j = 0; j < sides; j++) {
      const angle = (j * 2 * Math.PI) / sides,
        x = rounded(Math.cos(angle)),
        y = rounded(Math.sin(angle))
      const v = p
        .clone()
        .addScaledVector(rim, x * radius(3) * (1 - 0.06 * crease))
        .addScaledVector(normal, y * radius(4) * (1 - 0.11 * crease))
      vertices.push(v.x / 1000, v.y / 1000, v.z / 1000)
      // Darken the gussets and compression folds in the hide.
      const shade =
        (1 - 0.49 * Math.abs(x) ** 6) *
        (1 - 0.42 * crease) *
        (0.65 + 0.35 * Math.min(1, t * 5))
      colors.push(shade, shade, shade)
      uv.push(j / sides, t * 1.8)
      if (i < rows) {
        const a = i * sides + j,
          b = i * sides + ((j + 1) % sides)
        indices.push(a, b, a + sides, b, b + sides, a + sides)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return part(parent, geo, material)
}

function hideGrain() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const pixels = ctx.createImageData(256, 256)
  let seed = 913
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const grain = 135 + (seed >>> 25) * 0.9
    pixels.data.set([grain, grain, grain, 255], i)
  }
  ctx.putImageData(pixels, 0, 0)
  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.anisotropy = 4
  return map
}

export function gauntlet(pivot) {
  const grain = hideGrain()
  const hide = (color, vertexColors = false) =>
    new T.MeshStandardMaterial({
      color,
      vertexColors,
      map: grain,
      bumpMap: grain,
      bumpScale: 0.00055,
      roughness: 0.69,
    })
  const glove = hide(0x76452d, true),
    palm = hide(0x58311f, true)
  const strap = hide(0x905233),
    edge = hide(0x351c15),
    sleeve = hide(0x48271c)
  const brass = new T.MeshStandardMaterial({
    color: 0xc69752,
    metalness: 0.6,
    roughness: 0.42,
  })
  const thread = leather(0xd1a36a)
  // The wrist narrows into the heel of the palm, behind the knuckles.
  panel(
    pivot,
    palm,
    [
      [-31, -85, 44, 1, 1],
      [-24, -72, 36, 40, 34],
      [-15, -58, 28, 48, 37],
      [-5, -45, 18, 55, 39],
      [0, -33, 10, 59, 36],
      [0, -25, 3, 55, 24],
      [0, -21, 0, 1, 1],
    ],
    [0.34, 0.41],
  )
  const joints = []
  for (let i = 0; i < 4; i++) {
    const joint = new T.Group()
    pivot.add(joint)
    joints.push(joint)
    joint.position.set([0.043, 0.013, -0.016, -0.043][i], -0.029, 0.026)
    const r = [15.2, 15.6, 14.6, 12.8][i]
    const length = [1, 1.04, 0.985, 0.9][i]
    joint.scale.set(1, length, length)
    const finger = panel(
      joint,
      glove,
      [
        [0, -22, -9, 1, 1],
        [0, -12, 2, r, 19],
        [0, 4, 10, r, 18],
        [0, 22, 12, r, 16],
        [0, 42, 10, r, 16],
        [0, 56, 3, r, 15],
        [0, 63, -12, r * 0.97, 14],
        [0, 65, -29, r * 0.94, 14],
        [0, 59, -47, r * 0.93, 13],
        [0, 45, -58, r * 0.89, 13],
        [0, 32, -61, r * 0.78, 11],
        [0, 25, -61, r * 0.52, 7],
        [0, 22, -61, r * 0.3, 4],
        [0, 21, -61, 0, 0],
      ],
      [0.27, 0.32, 0.51, 0.555, 0.72],
    )
    // Waxed thread follows the raised outer seam of each finger.
    const stitches = new T.Group()
    joint.add(stitches)
    const surface = finger.geometry.attributes.position
    const point = (row) =>
      new T.Vector3().fromBufferAttribute(surface, row * panelSides + 20)
    for (let row = 12; row < 47; row += 3) {
      const mid = point(row),
        along = point(row + 1).sub(point(row - 1))
      const stitch = pad(
        stitches,
        thread,
        mid.x,
        mid.y,
        mid.z,
        0.00075,
        along.length() * 0.44,
        0.00075,
      )
      stitch.quaternion.setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        along.normalize(),
      )
    }
    batch(stitches)
  }
  const thumb = new T.Group()
  pivot.add(thumb)
  thumb.position.set(0.025, -0.04, -0.016)
  panel(
    thumb,
    glove,
    [
      [-16, -8, 12, 0, 0],
      [1, 0, 2, 27, 25],
      [17, 14, -9, 24, 22],
      [25, 34, -16, 20, 20],
      [25, 54, -24, 19, 18],
      [17, 72, -31, 18, 17],
      [5, 82, -31, 17, 16],
      [-6, 85, -28, 16, 15],
      [-14, 86, -23, 13, 13],
      [-18, 86, -20, 9, 9],
      [-20, 86, -18.5, 5, 5],
      [-21, 86, -17.75, 0, 0],
    ],
    [0.27, 0.38, 0.43],
  )
  const arm = new T.Group()
  pivot.parent.add(arm)
  band(arm, sleeve, -0.67, 0.045, 1.32, 0.113)
  // Rolled cuff, inset tooling, twin rows of saddle stitch and flush studs.
  for (const [y, r, h, m] of [
    [-0.083, 0.063, 0.112, strap],
    [-0.03, 0.065, 0.012, edge],
    [-0.137, 0.069, 0.014, edge],
    [-0.047, 0.064, 0.003, edge],
    [-0.118, 0.064, 0.003, edge],
    [-0.08, 0.065, 0.042, sleeve],
    [-0.082, 0.066, 0.026, strap],
    [-0.181, 0.063, 0.066, sleeve],
    [-0.214, 0.067, 0.01, edge],
    [-0.239, 0.065, 0.04, strap],
    [-0.26, 0.067, 0.008, edge],
  ] as const)
    band(arm, m, y, r, h)
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24
    for (const y of [-0.041, -0.125]) {
      pad(
        arm,
        thread,
        0.063 * Math.sin(a),
        y,
        0.063 * Math.cos(a),
        0.0027,
        0.00085,
        0.0011,
      ).rotation.y = a
    }
    if (i % 6 === 0) {
      for (const [r, w, m] of [
        [0.066, 0.0075, edge],
        [0.067, 0.0056, brass],
      ] as const)
        pad(
          arm,
          m,
          r * Math.sin(a),
          -0.082,
          r * Math.cos(a),
          w,
          w,
          0.0026,
        ).rotation.y = a
    }
  }
  batch(arm)
  const axis = new T.Vector3(0, -1, 0),
    dir = new T.Vector3(),
    wrist = new T.Vector3(-0.022, -0.053, 0.031)
  return (tension) => {
    arm.position
      .copy(wrist)
      .applyQuaternion(pivot.quaternion)
      .add(pivot.position)
    dir.set(0.47, -0.52, -0.17).sub(arm.position)
    arm.quaternion.setFromUnitVectors(axis, dir.normalize())
    joints.forEach(
      (j, i) => (j.rotation.x = (1 - tension) * (0.055 + i * 0.025)),
    )
    thumb.rotation.x = 0.09 * (1 - tension)
  }
}
