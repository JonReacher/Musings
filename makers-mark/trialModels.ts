import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

function part(parent, geometry, material, x = 0, y = 0, z = 0) {
  const obj = new T.Mesh(geometry, material)
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
const leather = (color) =>
  new T.MeshStandardMaterial({ color, roughness: 0.85 })
const ball = new T.SphereGeometry(1, 16, 12)
function pad(parent, m, x, y, z, w, h, d) {
  const obj = part(parent, ball, m, x, y, z)
  obj.scale.set(w, h, d)
  return obj
}
function band(parent, m, y, r, h, b = r) {
  return part(parent, new T.CylinderGeometry(r, b, h, 32), m, 0, y)
}

// Pack fixed details (including individual threads and stalks) by material.
function batch(group) {
  const batches = new Map()
  for (const o of group.children) {
    o.updateMatrix()
    if (!batches.has(o.material)) batches.set(o.material, [])
    const geo = o.geometry.clone().applyMatrix4(o.matrix)
    batches.get(o.material).push(geo.index ? geo.toNonIndexed() : geo)
  }
  group.clear()
  for (const [m, list] of batches) part(group, mergeGeometries(list), m)
}

export function effigy(stand) {
  const body = new T.Group()
  stand.add(body)
  const oak = leather(0xb48b61),
    hide = leather(0x562b1b),
    thread = leather(0xf8d48f),
    dark = leather(0x301c15)
  oak.map = new T.TextureLoader().load('textures/oak.png')
  oak.map.colorSpace = T.SRGBColorSpace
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
    c.fillRect(Math.random() * 256, Math.random() * 256, 1, 4)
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
  for (const side of [-1, 1])
    part(stand, new T.BoxGeometry(1, 0.12, 0.14), oak, 0, 0.06).rotation.y =
      side * 0.8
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
      l = 0.065 + Math.random() * 0.13
    const stem = new T.CylinderGeometry(0.001, 0.004, l, 4)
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
  batch(body)
  return body
}

export function gauntlet(pivot) {
  const hide = leather(0x6f3822),
    seam = leather(0x351d14),
    tan = leather(0xa45d31),
    brass = leather(0xd69b50)
  // The local X axis runs along the item's grip.
  pad(pivot, hide, 0, -0.035, 0, 0.072, 0.045, 0.062)
  const joints = []
  for (let i = 0; i < 4; i++) {
    const joint = new T.Group()
    pivot.add(joint)
    joints.push(joint)
    joint.position.set(0.048 - i * 0.032, -0.029, 0.034)
    const r = 0.018 - i * 0.0008
    pad(joint, hide, 0, 0.021, 0, r, 0.039, 0.022)
    pad(joint, tan, 0, 0.049, -0.018, r, 0.021, 0.035).rotation.x = 0.27
    pad(joint, hide, 0, 0.033, -0.044, r, 0.028, 0.017).rotation.x = -0.45
  }
  pad(pivot, hide, 0.051, -0.005, -0.038, 0.031, 0.055, 0.032).rotation.z = -0.5
  pad(pivot, tan, 0.035, 0.038, -0.049, 0.037, 0.021, 0.02).rotation.z = 0.25
  const arm = new T.Group()
  pivot.parent.add(arm)
  band(arm, hide, -0.31, 0.058, 0.59, 0.101)
  for (const [y, r, h, m] of [
    [-0.077, 0.075, 0.072, tan],
    [-0.045, 0.077, 0.012, seam],
    [-0.112, 0.078, 0.015, seam],
    [-0.222, 0.085, 0.056, seam],
    [-0.198, 0.087, 0.008, tan],
  ] as const)
    band(arm, m, y, r, h)
  for (const y of [-0.08, -0.22])
    for (let i = 0; i < 10; i++)
      pad(
        arm,
        brass,
        0.08 * Math.sin(i * 0.628),
        y,
        0.08 * Math.cos(i * 0.628),
        0.007,
        0.007,
        0.007,
      )
  batch(arm)
  const axis = new T.Vector3(0, -1, 0),
    dir = new T.Vector3()
  return (tension) => {
    arm.position.copy(pivot.position)
    dir.set(0.47, -0.52, -0.17).sub(arm.position)
    arm.scale.y = dir.length() / 0.58
    arm.quaternion.setFromUnitVectors(axis, dir.normalize())
    joints.forEach(
      (j, i) => (j.rotation.x = (1 - tension) * (0.09 + i * 0.038)),
    )
  }
}
