import * as T from 'three'

// A chamfer only needs the original box's 24 smooth-edge vertices. Join
// the inset faces at the 12 edges and eight corners. Reuse this topology
// for long timbers and small iron fittings alike (44 triangles per box).
function topology() {
  const cube = new T.BoxGeometry()
  const p = cube.attributes.position
  const corners = Array.from({ length: 8 }, () => [] as number[])
  const indices = Array.from(cube.index!.array)
  for (let i = 0; i < p.count; i++) {
    const corner = Number(p.getX(i) > 0) + 2 * Number(p.getY(i) > 0) + 4 * Number(p.getZ(i) > 0)
    // BoxGeometry emits the two X faces followed by Y and Z.
    corners[corner].push(i)
  }
  for (let i = 0; i < 8; i++) {
    const [x, y, z] = corners[i]
    const positive = i === 1 || i === 2 || i === 4 || i === 7
    if (positive) indices.push(x, y, z)
    else indices.push(x, z, y)
    for (let axis = 0; axis < 3; axis++)
      if (!(i & (1 << axis))) {
        const lo = corners[i],
          hi = corners[i + (1 << axis)]
        const a = (axis + (positive ? 2 : 1)) % 3,
          b = 3 - axis - a
        indices.push(lo[a], lo[b], hi[b], hi[b], hi[a], lo[a])
      }
  }
  return new T.Uint16BufferAttribute(indices, 1)
}
const chamfer = topology()

export function bevel(w: number, h: number, d: number, r: number) {
  const box = new T.BoxGeometry(w, h, d)
  if (!r) return box
  r = Math.min(r, 0.49 * Math.min(w, h, d))
  const { position: p, normal: n } = box.attributes
  for (let i = 0; i < p.count; i++) {
    if (!n.getX(i)) p.setX(i, p.getX(i) - Math.sign(p.getX(i)) * r)
    if (!n.getY(i)) p.setY(i, p.getY(i) - Math.sign(p.getY(i)) * r)
    if (!n.getZ(i)) p.setZ(i, p.getZ(i) - Math.sign(p.getZ(i)) * r)
  }
  box.setIndex(chamfer)
  return box
}
