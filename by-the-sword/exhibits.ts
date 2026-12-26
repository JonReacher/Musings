import * as T from 'three'
import { rackDetail } from './rack-geometry'
import { contacts } from './contact-shadows'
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

export function hangMarket(scene, at: readonly [number, number, number], tint:T.Color) {
  const board = new T.TextureLoader().load(market)
  board.colorSpace = T.SRGBColorSpace
  const sheet = new T.Mesh(
    new T.PlaneGeometry(1.23, 1.53),
    new T.MeshBasicMaterial({ map: board }),
  )
  sheet.material.color = tint
  sheet.rotation.y = Math.PI / 2
  sheet.position.set(...at)
  scene.add(sheet)
}
export function best(items, small) {
  return items
    .filter((a) => a.id && a.parts && shortBlade(a.type) === small)
    .sort((a, b) => b.value - a.value || b.id - a.id)
    .slice(0, 5)
}
export function showcase(scene, sword, style, windowLight: T.Color) {
  let last = ''
  const rack = new T.Group(), shade = new T.Group()
  scene.add(rack, shade)
  return (items) => {
    const wall = best(items, false),
      table = best(items, true),
      key = JSON.stringify([...wall, null, ...table].map(item => item &&
        [item.type, item.parts, item.m, item.initials, item.wear, item.f, item.treatment]))
    if (last === key) return
    last = key
    disposeScene(rack)
    disposeScene(shade)
    if (!wall.length && !table.length) return
    const shadow = contacts(shade)
    const shapes = new Map<T.BufferGeometry, Shape>()
    const fittings = new Map<T.BufferGeometry, T.BufferGeometry>()
    const marks = new Map<string, T.CanvasTexture>()
    function display(item, i, small) {
      const { frame, size } = copyPiece(item, sword, style, shapes, marks)
      rackDetail(frame, fittings, small, windowLight)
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
          0.951 + (size.z * frame.scale.x) / 2,
          2.9,
        )
        const x = frame.position.x
        shadow.patch(x, .95, 2.89, .115, .747, .87)
        shadow.patch(x, .95, 3.024, .216, .123)
      } else {
        frame.rotation.set(0, -Math.PI / 2, -Math.PI / 2, 'YXZ')
        frame.position.set(4.523, 1.84, 0.49 + i * 0.57)
        for (const y of [1.52, 2.12])
          shadow.patch(4.648, y, frame.position.z, .25, .134, .71, -Math.PI / 2, 0)
      }
      rack.add(frame)
    }
    wall.forEach((a, i) => display(a, i, false))
    table.forEach((a, i) => display(a, i, true))
    shadow.finish()
  }
}

type Shape = { version: number, geometry: T.BufferGeometry }

export function copyPiece(
  item,
  sword,
  style,
  shapes = new Map<T.BufferGeometry, Shape>(),
  marks = new Map<string, T.CanvasTexture>(),
) {
  const mark = item.m ?? 16, initials = item.initials || ''
  style(
    item.f || 0,
    mark,
    initials,
    item.wear || 0,
    item.parts,
    item.type,
    undefined,
    item.treatment,
  )
  const model = new T.Group(),
    materials = new Map()
  const sealKey = JSON.stringify([mark, initials, item.parts?.[3]])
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
        // Share identical stamps on this rack without retaining the viewer's
        // mutable drawing canvas or reusing a texture after the rack is cleared.
        let seal = marks.get(sealKey)
        if (!seal) {
          const src = o.material.map.image, c = document.createElement('canvas')
          c.width = src.width
          c.height = src.height
          c.getContext('2d').drawImage(src, 0, 0)
          seal = new T.CanvasTexture(c)
          seal.colorSpace = T.SRGBColorSpace
          marks.set(sealKey, seal)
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
