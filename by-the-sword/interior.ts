import { air, framing, masonry } from './reconstruction'
import { buildHearth, fireTools } from './hearth'
import { ironwork } from './ironwork'
import { workshopTools } from './workshop-tools'
import { counter } from './trade-counter'
import { smithSign, noticeBoards } from './joinery'
import { ambientField } from './ambient-field'
import { buildFurnishings } from './furnishings'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { lightWorkshop } from './lighting'
import { emberBed, flames } from './surfaces'
import { disposeScene, type WorkshopDefinition } from './room'
import { hang } from './broadside'
import { hangMarket, showcase } from './exhibits'
import { strawKnight } from './trial'

export const mountRiverGate: WorkshopDefinition['mount'] = context => {
  const { scene, camera, root, software, equipment, signal, sword, style, player, sound, save } = context
  const { animate, wood, sun } = interior(scene, software, equipment, signal)
  const { outside, windowLight, paper } = sun
  if (equipment.poster) hang(scene, equipment.poster.at, paper)
  if (equipment.market) hangMarket(scene, equipment.market.at, paper)
  const display = equipment.display && showcase(scene, sword, style, windowLight)
  const trial =
    equipment.knight &&
    strawKnight(scene, camera, root, sword, style, player, sound, save, equipment.knight.at, wood, outside)
  return {
    trial,
    exhibit(items) {
      display?.(items)
    },
    update(ms) {
      animate(ms * 0.001, player().shift?.minute ?? 420)
      trial?.update(ms)
    },
    dispose() {
      disposeScene(scene)
    },
  }
}

function interior(scene: T.Scene, software: boolean, equipment: WorkshopDefinition['equipment'], signal: AbortSignal) {
  const tools = workshopTools(scene, software),
    pi = Math.PI
  const {
    rand,
    shade,
    contact,
    timber,
    brick,
    metal,
    flat,
    lit,
    glow,
    atlas,
    oak,
    beam,
    rock,
    iron,
    piece,
    box,
    cyl,
    lump,
    halo,
    light,
    log,
    sun,
    yard,
    rubble,
    hearthLight,
    floor,
    shadow,
  } = tools
  // Boards with open joints, mismatched ends, and a low sloping roof
  const boards = [0x985d34, 0x996944, 0x835437, 0x735137, 0xa37956]
  const plank = () => boards[Math.floor(rand() * boards.length)]
  for (const s of [-1, 1]) {
    for (let i = 0; i < 36; i++) {
      const x = (i - 17.5) * 0.29
      if (s === 1 || x > 1.66) continue
      const h = 3.55 + rand() * 0.11
      box(x, h / 2 - 0.04, s * (4.46 + rand() * 0.034), 0.289, h, 0.089, timber, plank(), 0, 0, (rand() - 0.5) * 0.002)
    }
    for (let i = 0; i < 31; i++) {
      const z = (i - 15) * 0.29
      if (s === 1 && z < 0.04) continue
      box(s * (5.14 + rand() * 0.036), 1.76, z, 0.29, 3.65, 0.088, timber, plank(), 0, pi / 2)
    }
    for (const x of [-5, -1.74, 1.74, 5]) {
      box(x, 1.79, s * 4.29, 0.222, 3.65, 0.24, timber, beam, 0.009)
      shadow(x, s * 4.29, 1.05, 1.17)
      if (s > 0) shadow(x - 0.24, 3.46, 0.76, 3.4, 0.48)
      box(x, 0.145, s * 4.29, 0.285, 0.31, 0.295, brick, rock, 0.025)
    }
    for (const z of [-4.25, -0.07, 4.25]) {
      box(s * 5, 1.8, z, 0.235, 3.65, 0.24, timber, beam, 0.014)
      box(s * 4.52, 2.92, z, 0.147, 1.67, 0.169, timber, beam, 0.008, 0, s * 0.79)
    }
    box(0, 3.38, s * 4.25, 10.4, 0.26, 0.25, timber, beam)
    box(s * 5, 3.38, 0, 0.25, 0.26, 9, timber, beam)
    if (s < 0) box(-1.67, 0.24, -4.32, 6.56, 0.14, 0.12, timber, beam)
    if (s < 0) shadow(0, s * 4.34, 17, 2.45)
    shadow(4.8 * s, 0, 2, 12)
  }
  for (let j = -12; j <= 12; j++) box(j * 0.46, 3.74, 0, 0.455, 0.1, 10.32, timber, plank(), 0, 0, 0, -0.044)
  for (let z of [-4.25, -2, 0, 2, 4.25]) {
    box(0, 3.375 + 0.044 * z, z, 10.4, 0.216, 0.22, timber, beam, 0.01)
  }
  for (let i = -5; i <= 5; i++) box(i, 3.58, 0, 0.13, 0.167, 10.18, timber, beam, 0, 0, 0, -0.044)
  // Small soot-blackened hood and irregular fieldstone base
  box(0, 0.37, -3.63, 2.47, 0.745, 1.54, lit, 0x1f1512)
  box(0, 1.44, -4.075, 2.35, 1.59, 0.42, rubble, 0x231c18)
  box(0, 0.745, -3.53, 2.68, 0.138, 1.67, brick, 0x615245, 0.027)
  for (let x of [-1.066, 1.066]) {
    box(x, 1.375, -3.635, 0.208, 1.192, 1.275, rubble, 0x755743)
    box(x, 1.475, -3.03, 0.074, 1.38, 0.074, metal, iron)
  }
  const fallback = new T.Group()
  fallback.name = 'Iron hood'
  const field = ambientField(floor, sun.outside)
  const hoodIron = metal.clone(),
    hoodStone = brick.clone()
  scene.add(fallback)
  framing(tools)
  buildHearth(tools, hoodStone, hoodIron)
  fireTools(tools)
  const coals = emberBed(brick.map, hearthLight)
  for (let i = 0; i < 168; i++) {
    const x = rand() * 1.79 - 0.895,
      z = -2.87 - rand() * 0.62
    const r = 0.049 + rand() * 0.071
    lump(x, 0.834 + rand() * 0.054, z, r, 0.72 * r, 0.81 * r, coals, rand() < 0.28 ? 0xf20000 : 0x6a0000)
  }
  // Charcoal fines, spent clinker and pale ash at the work edge.
  for (let j = 0; j < (software ? 66 : 150); j++) {
    const x = (rand() - 0.5) * 2.83,
      z = -2.69 + rand() ** 2 * 1.38
    const y = Math.abs(x) < 1.47 && z < -1.84 ? 0.037 : 0.005
    const r = 0.009 + rand() ** 4 * 0.044
    lump(x, y, z, r, 0.45 * r, 0.74 * r, brick, rand() < 0.28 ? 0xaaa49a : 0x2a2622)
  }
  const drift = air(scene, glow, sun.outside, software)
  const clock = flames(scene, 0, 0.818, -3.34)
  const fire = light(0, 1.3, -2.46, 0xff7525, 8, 6)
  const blaze = halo(0, 1.18, -2.6, 3.55, 0xff671b, 0.51)
  shadow(0, -3.04, 5, 2.4)
  const steam = buildFurnishings(tools, clock)
  // Forging station
  if (equipment.forge) {
    // The anvil face sits two centimetres to the right of its label.
    const [x, , az] = equipment.forge.at,
      ax = x + 0.02
    ironwork(tools, ax, az, signal)
  }
  for (let i = 0; i < 5; i++)
    for (let k = 0; k < 5 - i; k++) log(-4.5 + k * 0.38 + i * 0.19, 0.19 + i * 0.33, 3.51, 0.19, 1 + rand() * 0.21)
  smithSign(tools)
  noticeBoards(tools, equipment)
  // Cot
  shadow(4.21, 1.12, 2.52, 3.6)
  box(4.29, 0.392, 1.12, 1.32, 0.19, 2.31, timber, beam, 0.027)
  for (let a of [-1, 1])
    for (let b of [-1, 1]) box(4.29 + a * 0.56, 0.27, 1.12 + b * 1.075, 0.126, 0.54, 0.126, timber, oak, 0.019)
  const mattress = new RoundedBoxGeometry(1.21, 0.231, 2.17, 2, 0.087)
  piece(atlas.wrap(mattress, 'flax'), atlas.material, 0xe6dacc, 4.29, 0.552, 1.12)
  box(4.29, 0.652, 1.52, 1.135, 0.111, 1.217, brick, 0x233d42, 0.04)
  contact(4.29, 0.669, 0.421, 1.18, 0.761, 0.88, 0.062)
  contact(4.29, 0.669, 1.461, 1.19, 1.47, 0.7)

  // Crooked plaster houses on both faces of the lane
  const streetWood = new T.MeshBasicMaterial({ map: timber.map, vertexColors: true })
  const streetStone = new T.MeshBasicMaterial({ map: rubble.map, vertexColors: true })
  // A cooper's deliveries wait across the lane.
  for (const [x, z, r] of [
    [6.8, -7.73, 0.46],
    [7.72, -7.86, 0.38],
    [9.35, -0.87, 0.49],
    [9.11, 0.04, 0.4],
    [1.48, -8.45, 0.46],
  ]) {
    shadow(x, z, 1.83, 1.68, 0.7)
    cyl(x, 0.55 * r, z, r, 0.83 * r, 1.1 * r, streetWood, oak)
    cyl(x, 1.65 * r, z, 0.83 * r, r, 1.1 * r, streetWood, beam)
    for (let y of [0.24, 1, 1.95])
      cyl(x, y * r, z, (y === 1 ? 1.01 : 0.89) * r, (y === 1 ? 1.01 : 0.89) * r, 0.06, lit, 0x443832)
  }
  for (let i = 0; i < 5; i++) {
    const x = 2.37 + (i % 3) * 0.75,
      y = i < 3 ? 0.332 : 0.98
    box(x, y, -8.43, 0.721, 0.635, 0.619, streetWood, oak)
    for (let sign of [-1, 1]) box(x, y + 0.269 * sign, -8.1, 0.732, 0.073, 0.054, streetWood, beam)
    box(x, y, -8.086, 0.818, 0.067, 0.041, streetWood, beam, 0, 0, 0.658)
  }
  piece(new T.TorusGeometry(0.682, 0.05, 7, 44), streetWood, beam, 3.42, 0.69, -7.93, 0.18)
  for (let i = 0; i < 7; i++) box(3.42, 0.69, -7.93, 0.034, 1.39, 0.036, streetWood, beam, 0, 0, (i * pi) / 7, 0.18)
  cyl(3.42, 0.69, -7.93, 0.104, 0.104, 0.25, streetWood, oak, pi / 2)
  shadow(3.13, -8.47, 4.3, 2.26, 0.8)
  for (let j = 0; j < 350; j++) {
    const x = 1.69 + rand() * 8.04,
      z = -4.7 - rand() * 3.92,
      r = 0.023 + rand() ** 3 * 0.086
    lump(x, 0.002, z, r, r * 0.49, r * 0.695, streetStone, rand() < 0.6 ? 0x826845 : 0x75655a)
  }
  // Hanging rope loops
  for (let i = 0; i < 5; i++) {
    piece(
      new T.TorusGeometry(0.162 + i * 0.011, 0.011, 6, 22).scale(0.79, 1.82, 1),
      timber,
      0xefbe78,
      -2.024,
      2.47,
      -3.993 + i * 0.018,
      0,
      0.21,
      i * 0.046,
    )
  }
  // Shoes on pegs and small repair orders
  function shoe(x: number, y: number, z: number, r: number, roll: number) {
    const g = new T.TorusGeometry(r, 0.024, 6, 26, pi * 1.52)
    roll += pi
    g.scale(1, 1.19, 0.48)
    g.rotateZ(pi * 0.746 + roll)
    piece(g, metal, 0x95908a, x, y, z)
    cyl(x, y + r * 0.88, z - 0.039, 0.017, 0.017, 0.129, metal, iron, pi / 2, 0, 8)
    contact(x, y - 0.028, z - 0.056, 0.421, 0.48, 0.5, 0, 0)
    for (let i = 0; i < 7; i++) {
      const a = roll + pi * (0.84 + 0.22 * i)
      cyl(
        x + r * Math.cos(a),
        y + 1.19 * r * Math.sin(a),
        z + 0.014,
        0.009,
        0.009,
        0.004,
        flat,
        0x15110e,
        pi / 2,
        0,
        6,
      )
    }
  }
  box(-3.01, 2.73, -4.177, 2.55, 0.203, 0.119, timber, oak)
  for (let i = 0; i < 6; i++) shoe(-4.02 + i * 0.388, 2.62, -4.044, 0.121 + rand() * 0.03, rand() * 0.37 - 0.18)
  for (const x of [-1.74, 1.74])
    for (let j = 0; j < 2; j++) shoe(x, 1.59 + j * 0.39, -4.109, 0.127, rand() * 0.27 - 0.145)
  box(-1.54, 0.079, -0.586, 0.66, 0.128, 0.512, timber, oak)
  for (let d of [-1, 1]) {
    box(-1.54 + d * 0.312, 0.18, -0.586, 0.04, 0.19, 0.51, timber, beam)
    box(-1.54, 0.18, -0.586 + d * 0.24, 0.635, 0.19, 0.042, timber, beam)
  }
  for (let j = 0; j < 47; j++) {
    const x = -1.74 + rand() * 0.4,
      z = -0.73 + rand() * 0.31,
      y = 0.153 + j * 0.0019
    cyl(x, y, z, 0.01, 0.001, 0.137, metal, 0x837c71, 0, pi / 2, 6)
    cyl(x - 0.065, y, z, 0.02, 0.02, 0.011, metal, 0xaaa297, 0, pi / 2, 6)
  }
  shadow(-1.54, -0.61, 1.03, 0.93)
  counter(tools)
  shadow(-4.55, 0.54, 1.45, 2.05)
  shadow(-3.72, 3.51, 4.12, 2.01)
  if (equipment.knight) {
    const [x, , z] = equipment.knight.at
    shadow(x, z, 1.68, 1.45, 0.84)
    shadow(x - 0.43, z + 0.34, 2.16, 1.14, 0.51, -0.63)
  }
  // Keep the dark backing visible in the millimetre-wide plank seams
  // even when the meadow behind the wall is outside the view.
  piece(new T.PlaneGeometry(6.95, 3.84), lit, 0x20130d, -1.815, 1.82, -4.56)
  piece(new T.PlaneGeometry(9.06, 4.13), lit, 0x20130d, -5.23, 1.98, -0.08, 0, pi / 2)
  piece(new T.PlaneGeometry(4.35, 4.13), lit, 0x20130d, 5.23, 1.98, 2.275, 0, -pi / 2)
  piece(new T.PlaneGeometry(10.56, 9.41), lit, 0x20130d, 0, 3.79, 0, pi / 2 - 0.044)
  // Finish each shadow batch once, after we know if the sacks and pottery
  // in workshop.glb are present. Keep the basket and crate in either case.
  function finishShadows(modelLoaded: boolean) {
    if (modelLoaded) {
      for (const [x, z, s] of [
        [-2.49, -3.27, 0.9],
        [-3.08, -3.32, 0.96],
        [2.48, -3.29, 0.85],
        [-4.52, 2.95, 1.22],
      ])
        shadow(x, z, 0.92 * s, 0.87 * s, 0.94)
      contact(4.31, 0.934, -3.64, 0.209, 0.207, 0.82)
      contact(3.67, 0.934, -3.96, 0.133, 0.135, 0.81)
    }
    shade.finish()
    floor.finish()
  }
  if (software) finishShadows(false)
  else {
    shadow(3.59, -3.45, 0.85, 0.83, 0.9)
    shadow(3.73, 2.77, 1.55, 1.24, 0.88)
    masonry(scene, fallback, timber, signal, field, finishShadows)
  }
  const lights = lightWorkshop(tools, {
    fallback,
    hoodIron,
    hoodStone,
    field,
    knight: equipment.knight,
    streetStone,
    streetWood,
  })
  // In Performance the architecture is baked, but the new steel and stone
  // still catch the live hearth light close to the fire.
  if (software && equipment.forge) fire.visible = true
  const dust = new T.BufferGeometry(),
    pts = [],
    colors = []
  for (let i = 0; i < 300; i++) {
    pts.push(rand() * 8 - 4, rand() * 3.5, rand() * 7 - 3.5)
    colors.push(0.85, 0.65, 0.31)
  }
  dust.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
  dust.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const motes = new T.Points(
    dust,
    new T.PointsMaterial({
      size: 0.023,
      map: glow,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    }),
  )
  scene.add(motes)
  const sparks = new T.BufferGeometry(),
    sparksPos = new T.Float32BufferAttribute(new Float32Array(135), 3)
  sparks.setAttribute('position', sparksPos)
  scene.add(
    new T.Points(
      sparks,
      new T.PointsMaterial({
        size: 0.042,
        map: glow,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        color: 0xffb65b,
      }),
    ),
  )
  function animate(t: number, minute: number) {
    lights.update(minute)
    drift(t)
    steam(t)
    yard.update(t)
    clock.value = t
    const working = document.querySelector('#working:not(.dawn)') ? 1 : 0
    motes.position.y = 0.13 * Math.sin(t * 0.47)
    for (let i = 0; i < 45; i++) {
      const a = (t * (0.69 + 0.25 * Math.cos(i)) + i * 0.3351) % 1
      sparksPos.setXYZ(
        i,
        Math.cos(i * 74) * (0.76 - 0.3 * a) + 0.087 * Math.sin(t * 3 + i + a * 4),
        0.86 + a * (0.86 + 0.36 * Math.sin(i * 0.32) + working * 0.44),
        -2.93 + 0.16 * Math.sin(i) - 0.19 * a,
      )
    }
    sparksPos.needsUpdate = true
    fire.intensity = 8.6 + working * (4 + 3 * Math.sin(t * 10)) + 0.64 * Math.sin(12 * t) + 0.42 * Math.sin(18.4 * t)
    fire.intensity += 0.88 * Math.sin(6.3 * t + Math.sin(4.9 * t))
    lights.pulse.value = fire.intensity / 8 - 1
    hearthLight.value = fire.intensity / 9
    blaze.material.opacity = 0.41 + 0.041 * Math.sin(12 * t)
  }
  return { animate, wood: timber.map!, sun }
}
