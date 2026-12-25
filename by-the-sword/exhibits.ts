import * as T from 'three'
import { disposeScene } from './room'
import { jobs } from './shift'
import { knifeType, priceFactor, ranks, shortBlade, value } from './craft'
import { types } from './smithy'

const rows = [
  ...jobs
    .slice(0, 2)
    .map((j) => [
      j.count + ' ' + j.name,
      ...priceFactor.map((f) => Math.round(f * j.price)),
    ]),
  ...[knifeType, 3, 1, 4, 2, 0].map((t) => [
    types[t],
    ...ranks.map((_, i) => value(t, 1, i)),
  ]),
]
export const market =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[['Goods', 'Rough', 'Common', 'Fine', 'Master'], ...rows].map((r, i) => r.map((v, j) => `<text x="${[54, 320, 440, 551, 642][j]}" text-anchor="${j ? 'middle' : 'start'}" y="${211 + i * 62}" font-size="${i ? 33 : 27}" fill="${i ? '#462514' : '#782f18'}">${v}</text>`).join('')).join('')}
<text x="370" y="793" font-size="30">Prices in silver · Tier I · Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`)

function hangMarket(scene, at: readonly [number, number, number]) {
  const board = new T.TextureLoader().load(market)
  board.colorSpace = T.SRGBColorSpace
  const sheet = new T.Mesh(
    new T.PlaneGeometry(1.23, 1.53),
    new T.MeshBasicMaterial({ map: board, color: 0xe8d2b0 }),
  )
  sheet.rotation.y = Math.PI / 2
  sheet.position.set(...at)
  scene.add(sheet)
}
export function furnishings(scene, marketAt?: readonly [number, number, number]) {
  if (marketAt) hangMarket(scene, marketAt)
  const solid = (geometry, color, x, y, z) => {
    const mesh = new T.Mesh(geometry, new T.MeshLambertMaterial({ color }))
    mesh.position.set(x, y, z)
    scene.add(mesh)
    return mesh
  }
  const lamp = new T.PointLight(0xffce87, 1.9, 2.25)
  lamp.position.set(-3.83, 1.81, 0.34)
  scene.add(lamp)
  const brass = 0xb28945
  for (let i = 0; i < 5; i++) {
    const z = 0.49 + i * 0.57
    for (const y of [1.52, 2.12])
      solid(
        new T.CylinderGeometry(0.024, 0.024, 0.21, 10),
        brass,
        4.88,
        y,
        z,
      ).rotation.z = Math.PI / 2
  }
  // A clay cup and handle, a trencher, bread and cheese.
  const cup = (r, b, h, color, y) =>
    solid(new T.CylinderGeometry(r, b, h, 24), color, -4.55, y, 0.23)
  cup(0.104, 0.075, 0.155, 0xa35430, 1.01)
  cup(0.093, 0.093, 0.01, 0x291009, 1.088)
  solid(
    new T.TorusGeometry(0.055, 0.014, 8, 20),
    0xad5933,
    -4.55,
    1.02,
    0.119,
  ).rotation.y = Math.PI / 2
  solid(
    new T.CylinderGeometry(0.227, 0.18, 0.048, 32),
    0xc49961,
    -4.55,
    0.96,
    0.78,
  )
  solid(
    new T.SphereGeometry(0.144, 16, 12),
    0xc18038,
    -4.59,
    1.022,
    0.75,
  ).scale.set(0.79, 0.64, 1.24)
  solid(
    new T.CylinderGeometry(0.106, 0.106, 0.07, 3),
    0xffd481,
    -4.435,
    1.02,
    0.83,
  )
  const steam = Array.from({ length: 3 }, (_, i) => {
    const o = solid(
      new T.SphereGeometry(0.026, 8, 6),
      0xffedcf,
      -4.55,
      1.13,
      0.23,
    )
    o.material.transparent = true
    o.material.depthWrite = false
    return o
  })
  return (t) =>
    steam.forEach((o, i) => {
      const u = (t * 0.57 + i / 3) % 1
      o.position.y = 1.13 + u * 0.28
      o.position.z = 0.23 + 0.04 * Math.sin(7 * u + i)
      o.scale.set(0.6, 1 + u, 0.7)
      o.material.opacity = 0.21 * (1 - u)
    })
}
export function best(items, small) {
  return items
    .filter((a) => a.id && a.parts && shortBlade(a.type) === small)
    .sort((a, b) => b.value - a.value || b.id - a.id)
    .slice(0, 5)
}
export function showcase(scene, sword, style) {
  let last = ''
  const rack = new T.Group()
  scene.add(rack)
  return (items) => {
    const wall = best(items, false),
      table = best(items, true),
      key = JSON.stringify([...wall, null, ...table].map(item => item &&
        [item.type, item.parts, item.m, item.initials, item.wear, item.f]))
    if (last === key) return
    last = key
    disposeScene(rack)
    const shapes = new Map<T.BufferGeometry, Shape>()
    function display(item, i, small) {
      const { frame, size } = copyPiece(item, sword, style, shapes)
      frame.scale.setScalar(
        Math.min(
          (small ? 0.65 : 1.48) / size.x,
          (small ? 0.36 : 0.49) / size.y,
        ),
      )
      if (small) {
        frame.rotation.set(-Math.PI / 2, 0, Math.PI / 2)
        frame.position.set(
          2.95 + i * 0.39,
          0.96 + (size.z * frame.scale.x) / 2,
          2.9,
        )
      } else {
        frame.rotation.set(0, -Math.PI / 2, -Math.PI / 2, 'YXZ')
        frame.position.set(4.78, 1.84, 0.49 + i * 0.57)
      }
      rack.add(frame)
    }
    wall.forEach((a, i) => display(a, i, false))
    table.forEach((a, i) => display(a, i, true))
  }
}

type Shape = { version: number, geometry: T.BufferGeometry }

export function copyPiece(item, sword, style, shapes = new Map<T.BufferGeometry, Shape>()) {
  style(
    item.f || 0,
    item.m ?? 16,
    item.initials || '',
    item.wear || 0,
    item.parts,
    item.type,
    undefined,
    item.treatment,
  )
  const model = new T.Group(),
    materials = new Map()
  let seal: T.CanvasTexture | undefined
  for (const o of sword.children) {
    if (!o.visible) continue
    const mesh = o.clone()
    // Share immutable fittings within a rack. The viewer reshapes the guard
    // in place, so snapshot it again when its position buffer changes.
    const version = o.geometry.attributes.position.version
    let shape = shapes.get(o.geometry)
    if (!shape || shape.version !== version) {
      shape = { version, geometry: o.geometry.clone() }
      shapes.set(o.geometry, shape)
    }
    mesh.geometry = shape.geometry
    if (!materials.has(o.material)) {
      mesh.material = o.material.clone()
      if (mesh.material.uniforms?.wear)
        mesh.material.uniforms.wear.value = o.material.uniforms.wear.value
      if (o.material.map?.image instanceof HTMLCanvasElement) {
        // The two faces of a pommel carry the same mark.
        if (!seal) {
          const src = o.material.map.image, c = document.createElement('canvas')
          c.width = src.width
          c.height = src.height
          c.getContext('2d').drawImage(src, 0, 0)
          seal = new T.CanvasTexture(c)
          seal.colorSpace = T.SRGBColorSpace
        }
        mesh.material.map = seal
      }
      materials.set(o.material, mesh.material)
    } else mesh.material = materials.get(o.material)
    model.add(mesh)
  }
  const bounds = new T.Box3().setFromObject(model),
    size = bounds.getSize(new T.Vector3())
  model.position.copy(bounds.getCenter(new T.Vector3())).negate()
  const frame = new T.Group()
  frame.add(model)
  return { frame, size }
}
