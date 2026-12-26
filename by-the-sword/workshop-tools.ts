import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { workshopAtlas } from './workshop-atlas'
import { contacts } from './contact-shadows'
import { bevel } from './bevel'
import { buildTerrain } from './terrain'
import { daylight } from './lighting'
import { seeded, surfaces } from './surfaces'

type Surface = T.MeshBasicMaterial | T.MeshStandardMaterial | T.MeshLambertMaterial
export type WorkshopTools = ReturnType<typeof workshopTools>

// Share one set of surfaces and batches across the building and its fittings.
// Finish placing all the pieces before lightWorkshop merges and bakes each batch.
export function workshopTools(scene: T.Scene, software: boolean) {
  const rand = seeded(587),
    offset = seeded(815),
    pi = Math.PI
  const shade = contacts(scene),
    contact = shade.patch
  const { timber, brick, metal, flat, lit, glow } = surfaces()
  const atlas = workshopAtlas()
  const bark = seeded(183)
  const oak = 0xdba57c,
    beam = 0x9c7352,
    rock = 0x878179,
    iron = 0x484748,
    brass = 0xa4794d
  const batches = new Map<Surface, T.BufferGeometry[]>()
  function piece(
    g: T.BufferGeometry,
    m: Surface,
    c: T.ColorRepresentation,
    x: number,
    y: number,
    z: number,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    const { position: a, normal: n, uv } = g.attributes
    // Keep shared vertices through the lighting bake. Rounded boxes and stones
    // already carry face normals, so give their triangles a sequential index.
    if (!g.index) g.setIndex(Array.from({ length: a.count }, (_, i) => i))
    const color = new T.Color(c),
      colors = new Float32Array(a.count * 3),
      u = offset(),
      v = offset()
    const wood = m === timber
    const size = wood && g instanceof T.BoxGeometry ? g.parameters : undefined
    const alongZ = size && size.depth > Math.max(size.width, size.height)
    const vertical = size && size.height > size.width
    const lathe = wood && g instanceof T.LatheGeometry ? g.parameters : undefined
    const radius = wood && g instanceof T.CylinderGeometry ? g.parameters.radiusTop : lathe?.points[0]?.x
    // The annual grain follows the length of a log, stump or barrel stave.
    // Keep the cylinder seam at U=0 and project the sawn ends separately.
    for (let i = 0; i < a.count; i++) {
      const X = a.getX(i),
        Y = a.getY(i),
        Z = a.getZ(i)
      const ax = Math.abs(n.getX(i)),
        ay = Math.abs(n.getY(i)),
        az = Math.abs(n.getZ(i))
      const up = ay >= ax && ay >= az,
        side = !up && ax >= az
      const A = side ? Z : X,
        B = up ? Z : Y
      if (m === atlas.material) {
        color.toArray(colors, i * 3)
        continue
      }
      if (!wood) uv.setXY(i, u + A * 0.47, v + B * 0.47)
      else if (radius && !up) uv.setXY(i, u + uv.getX(i) * radius * 0.57 * (lathe?.phiLength ?? 2 * pi), v + Y * 0.52)
      else if (alongZ && (side || up)) uv.setXY(i, u + (side ? Y : X) * 0.69, v + Z * 0.37)
      else if (vertical || radius) uv.setXY(i, u + A * 0.69, v + B * 0.37)
      else uv.setXY(i, u + B * 0.69, v + A * 0.37)
      color.toArray(colors, i * 3)
    }
    g.setAttribute('color', new T.BufferAttribute(colors, 3))
    if (rz) g.rotateZ(rz)
    if (rx) g.rotateX(rx)
    if (ry) g.rotateY(ry)
    g.translate(x, y, z)
    if (!batches.has(m)) batches.set(m, [])
    batches.get(m)!.push(g)
  }
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    m: Surface = timber,
    c = oak,
    r = 0,
    ry = 0,
    rz = 0,
    rx = 0,
  ) {
    const shape = r > 0.038 ? new RoundedBoxGeometry(w, h, d, 1, r) : bevel(w, h, d, r)
    piece(shape, m, c, x, y, z, rx, ry, rz)
  }
  function cyl(
    x: number,
    y: number,
    z: number,
    rt: number,
    rb: number,
    h: number,
    m: Surface = metal,
    c = iron,
    rx = 0,
    rz = 0,
    N = 16,
  ) {
    piece(new T.CylinderGeometry(rt, rb, h, N), m, c, x, y, z, rx, 0, rz)
  }
  function lump(x: number, y: number, z: number, w: number, h: number, d: number, m: Surface = brick, c = rock) {
    piece(
      (h < 0.055 ? new T.OctahedronGeometry(1) : new T.DodecahedronGeometry(1)).scale(w, h, d),
      m,
      c,
      x,
      y,
      z,
      0,
      rand() * 6,
      rand() * 0.4,
    )
  }
  function halo(x: number, y: number, z: number, size: number, color: T.ColorRepresentation, opacity: number) {
    const o = new T.Sprite(
      new T.SpriteMaterial({ map: glow, color, opacity, depthWrite: false, blending: T.AdditiveBlending }),
    )
    o.position.set(x, y, z)
    o.scale.setScalar(size)
    scene.add(o)
    return o
  }
  function light(x: number, y: number, z: number, c: T.ColorRepresentation, power: number, range: number) {
    const l = new T.PointLight(c, power, range, 1.65)
    l.position.set(x, y, z)
    scene.add(l)
    return l
  }
  const sun = daylight(scene)
  const { yard, rubble, hearthLight, floor } = buildTerrain({
    scene,
    sun,
    software,
    timber,
    glow,
    rand: seeded(305),
    piece,
    flat,
    lump,
    brick,
  })
  const { shadow } = floor
  function log(x: number, y: number, z: number, r: number, d: number) {
    const sides = r < 0.12 ? 10 : 13,
      roll = bark() * 2 * pi
    const trunk = new T.CylinderGeometry(r * 0.986, r, d, sides).rotateY(roll)
    const p = trunk.attributes.position
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getX(i), p.getZ(i))
      const f = 1 + 0.027 * Math.sin(3 * a + roll) + 0.022 * Math.cos(5 * a + roll)
      p.setXYZ(i, p.getX(i) * f, p.getY(i) + 0.13 * p.getX(i) * Math.sin(roll), p.getZ(i) * f)
    }
    piece(
      atlas.wrap(trunk, 'bark'),
      atlas.material,
      [0xffcf9c, 0xffffff, 0xf1e3c2, 0xcbac98][Math.floor(4 * bark())],
      x,
      y,
      z,
      pi / 2,
    )
  }

  return {
    scene,
    software,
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
    brass,
    batches,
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
  }
}
