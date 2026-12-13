import * as T from 'three'
import { copyPiece } from './exhibits'
import { ranks } from './craft'

export const knightMark = [-3.7, 1.45, 6.5, -3.7, 8.64]
export function strawKnight(scene, camera, root, sword, style, player, tone) {
  const stand = new T.Group(),
    body = new T.Group()
  stand.position.set(knightMark[0], 0, knightMark[2])
  scene.add(stand, camera)
  stand.add(body)
  const gold = 0xe5ab47,
    red = 0x922d24,
    iron = 0x617083,
    oak = 0x63371e,
    black = 0x241a18
  function mesh(geo, c, x, y, z, parent = body) {
    // Bake side light into the yard prop without relighting the workshop.
    const normal = geo.attributes.normal
    const shades = []
    for (let i = 0; i < normal.count; i++) {
      const nx = normal.getX(i),
        ny = normal.getY(i),
        nz = normal.getZ(i)
      const light = Math.max(0, -0.66 * nx + 0.55 * ny + 0.5 * nz)
      const glint =
        c === iron || c === gold
          ? Math.max(0, -0.4 * nx + 0.25 * ny + 0.88 * nz) ** 20
          : 0
      const shade = new T.Color(c)
        .multiplyScalar(0.38 + 0.84 * light)
        .addScalar(glint * 0.32)
      shades.push(...shade.toArray())
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(shades, 3))
    const o = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true }))
    o.position.set(x, y, z)
    parent.add(o)
    return o
  }
  const box = (w, h, d, ...args) => mesh(new T.BoxGeometry(w, h, d), ...args)
  const drum = (r, b, h, ...args) =>
    mesh(new T.CylinderGeometry(r, b, h, 16), ...args)
  for (const angle of [-0.78, 0.78])
    box(1.06, 0.13, 0.13, oak, 0, 0.07, 0, stand).rotation.y = angle
  box(0.15, 1.64, 0.14, oak, 0, 0.84, 0)
  box(1.43, 0.11, 0.11, oak, 0, 1.39, 0)
  drum(0.32, 0.23, 0.78, red, 0, 1.12, 0).scale.z = 0.74
  for (const y of [0.79, 0.74, 0.84, 1.46, 1.49])
    drum(
      y > 1 ? 0.33 : 0.26,
      y > 1 ? 0.33 : 0.26,
      0.024,
      gold,
      0,
      y,
      0,
    ).scale.z = 0.78
  drum(0.19, 0.21, 0.29, gold, 0, 1.55, 0)
  // Uneven bundles of cut straw poking through the cuffs and hem
  const stems = [],
    colors = []
  for (let i = 0; i < 480; i++) {
    const a = i * 2.4,
      c = new T.Color([0xe8bf68, 0xa16a26, 0xf6db88][i % 3])
    const l = 0.08 + 0.13 * Math.random(),
      side = i % 2 ? 1 : -1
    const x = 0.21 * Math.cos(a),
      z = 0.14 * Math.sin(a)
    if (i < 220) stems.push(x, 0.82, z, x * 1.28, 0.8 - l, z * 1.3)
    else if (i < 420)
      stems.push(
        side * 0.59,
        1.39 + x * 0.5,
        z * 0.7,
        side * (0.64 + l),
        1.35 + x * 0.76,
        z,
      )
    else stems.push(x * 0.6, 1.56, z, x * 1.26, 1.56 - l, z * 1.5)
    colors.push(...c.toArray(), ...c.toArray())
  }
  const hay = new T.BufferGeometry()
  hay.setAttribute('position', new T.Float32BufferAttribute(stems, 3))
  hay.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  body.add(
    new T.LineSegments(hay, new T.LineBasicMaterial({ vertexColors: true })),
  )
  for (const side of [-1, 1]) {
    drum(0.13, 0.13, 0.38, 0xb2803d, side * 0.484, 1.39, 0).rotation.z = 1.57
    for (const x of [0.58, 0.61, 0.64])
      drum(0.139, 0.139, 0.024, oak, side * x, 1.39, 0).rotation.z = 1.57
    mesh(
      new T.SphereGeometry(0.19, 12, 6, 0, 6.29, 0, 1.8),
      iron,
      side * 0.346,
      1.394,
      0,
    )
    drum(0.19, 0.19, 0.024, gold, side * 0.346, 1.36, 0)
  }
  drum(0.206, 0.23, 0.37, iron, 0, 1.805, 0)
  drum(0.08, 0.211, 0.075, iron, 0, 2.026, 0)
  for (const y of [1.63, 1.98]) drum(0.225, 0.235, 0.026, gold, 0, y, 0)
  box(0.33, 0.055, 0.085, black, 0, 1.854, 0.176)
  box(0.033, 0.32, 0.034, gold, 0, 1.8, 0.221)
  for (const x of [-0.12, -0.08, -0.04, 0.04, 0.08, 0.12])
    box(0.016, 0.067, 0.024, black, x, 1.734, Math.sqrt(0.225 ** 2 - x * x))
  for (let i = 0; i < 8; i++)
    mesh(
      new T.SphereGeometry(0.056 + i * 0.004, 8, 5),
      red,
      -i * 0.033,
      2.07 + 0.131 * Math.sin(i * 0.52),
      0,
    )
  const disc = (r, c, z) =>
    drum(r, r, 0.026, c, 0, 1.155, z).rotateX(Math.PI / 2)
  disc(0.221, gold, 0.235)
  disc(0.198, red, 0.253)
  disc(0.135, 0xffe5aa, 0.269)
  disc(0.084, red, 0.285)
  const ring = mesh(
    new T.TorusGeometry(0.135, 0.009, 6, 40),
    gold,
    0,
    1.155,
    0.313,
  )
  ring.visible = false
  const chips = new T.Group()
  body.add(chips)
  for (let i = 0; i < 24; i++) box(0.009, 0.065, 0.01, gold, 0, 0, 0, chips)
  chips.visible = false
  const hud = document.createElement('div')
  hud.id = 'trial'
  hud.hidden = true
  hud.innerHTML =
    '<div><strong></strong><output aria-live="polite"></output></div><footer><button id="cycle">Next item</button><button class="primary" id="swing">Swing · Space</button><button id="leaveTrial">Leave</button></footer>'
  root.append(hud)
  const button = (id) => hud.querySelector('#' + id),
    note = hud.querySelector('output')
  const pivot = new T.Group()
  camera.add(pivot)
  let items = [],
    idx = 0,
    start = null,
    hit = false,
    accuracy = 0,
    phase = 0
  function reset() {
    pivot.traverse((o) => {
      if (o.isMesh) {
        o.geometry.dispose()
        o.material.map?.dispose()
        o.material.dispose()
      }
    })
    pivot.clear()
    body.rotation.set(0, 0, 0)
    chips.visible = false
    start = null
    hit = false
  }
  function show() {
    reset()
    const item = items[idx]
    button('cycle').hidden = items.length < 2
    button('swing').hidden = !item
    ring.visible = !!item
    hud.querySelector('strong').textContent = item
      ? item.name + ' · Tier ' + item.tier + ' · #' + item.id
      : 'The straw knight'
    note.textContent = item
      ? 'Swing when the gold ring meets the ivory circle'
      : 'Forge a piece and bring it here to test.'
    if (!item) return
    const { frame, size } = copyPiece(item, sword, style)
    const length = item.type === 3 ? 0.51 : 0.74
    frame.scale.setScalar(length / size.x)
    frame.position.x = length * 0.34
    pivot.add(frame)
  }
  function leave() {
    reset()
    hud.hidden = true
    root.classList.remove('testing')
    ring.visible = false
    items = []
  }
  function swing() {
    if (start !== null || !items.length) return
    start = performance.now()
    accuracy = 1 - Math.abs(phase)
    tone(205)
  }
  button('leaveTrial').onclick = leave
  button('swing').onclick = swing
  button('cycle').onclick = () => {
    if (start === null) {
      idx = (idx + 1) % items.length
      show()
    }
  }
  return {
    get active() {
      return !hud.hidden
    },
    leave,
    swing,
    enter() {
      const s = player()
      if (!s) return
      items = s.items.filter((a) => a.id && a.parts)
      idx = Math.max(
        0,
        items.findIndex((a) => a.id === s.equipped),
      )
      hud.hidden = false
      root.classList.add('testing')
      show()
    },
    update(ms) {
      if (hud.hidden || !items.length) return
      phase = Math.sin(ms * 0.0038)
      ring.scale.setScalar(1 + phase * 0.57)
      ring.material.color.setScalar(Math.abs(phase) < 0.2 ? 4 : 1.65)
      const t = start === null ? 0 : Math.max(0, (ms - start) / 900)
      const arc = Math.sin(Math.PI * Math.min(1, t)) ** 2
      pivot.position.set(
        Math.min(0.31, 0.24 * camera.aspect) - arc * 0.51,
        -0.285 + 0.21 * arc,
        -0.76 - 0.12 * arc,
      )
      pivot.rotation.set(0.08, -0.18, 1.48 + 1.39 * arc, 'YXZ')
      if (t >= 0.32 && !hit) {
        hit = true
        const item = items[idx],
          power = 10 * item.tier + 3 * Math.max(0, ranks.indexOf(item.quality))
        note.textContent =
          (accuracy > 0.8 ? 'Perfect' : accuracy > 0.4 ? 'Solid' : 'Glancing') +
          ' strike · ' +
          Math.round(power * (1 + accuracy)) +
          ' points'
        tone(accuracy > 0.8 ? 680 : 333)
      }
      if (hit) {
        const f = Math.min(1, (t - 0.32) / 0.68)
        body.rotation.x = -0.15 * Math.sin(f * 8) * (1 - f) ** 2
        chips.visible = true
        chips.children.forEach((o, i) => {
          o.position.set(
            Math.sin(i * 7) * f * 0.8,
            1.15 + f * (1.5 + Math.cos(i * 7)) - 2.4 * f * f,
            0.32 + f * (i % 6) * 0.16,
          )
          o.rotation.z = i + f * 7
          o.scale.setScalar(1 - f)
        })
      }
      if (t >= 1) {
        start = null
        hit = false
        chips.visible = false
      }
    },
  }
}
