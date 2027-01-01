import * as T from 'three'
import { appearance, forgeAppearance, type ForgePiece } from './provenance'
import { disposeScene } from './room'
import { bareMetal, metresPerUnit } from './sword'

// Intersect each mesh edge with evenly spaced cross sections. Even a very
// long, straight blade may have just two vertices along most of its length.
// Store the actual profiles once so feeding the wheel needs no mesh queries.
function sections(model: T.Group, start: number, length: number) {
  const rows = Array.from({ length: 97 }, () => ({
    top: -Infinity, strike: 0, back: Infinity, edge: -Infinity, outline: [] as number[],
  }))
  const step = length / (rows.length + 1)
  for (const mesh of model.children as T.Mesh[]) {
    const { attributes, index } = mesh.geometry
    const points = Array.from({length:attributes.position.count}, (_,i) =>
      new T.Vector3().fromBufferAttribute(attributes.position, i).applyMatrix4(mesh.matrixWorld))
    const point = (i:number) => points[index ? index.getX(i) : i]
    const count = index ? index.count : points.length
    for (let i=0; i<count; i++) {
      let a = point(i), b = point(i%3 === 2 ? i-2 : i+1)
      if (a.x === b.x) continue
      if (a.x > b.x) [a,b] = [b,a]
      for (let k=Math.floor((a.x-start)/step); k<rows.length; k++) {
        const x = start + (k+1)*step
        if (x>b.x) break
        const row = rows[k], t = (x-a.x)/(b.x-a.x)
        const y = a.y + (b.y-a.y)*t, z = a.z + (b.z-a.z)*t
        // A double axe has a gap between the two edges. Hit a ridge of
        // actual steel, preferring the near one on a symmetric section.
        if (y > row.top + 1e-6 || (y >= row.top - 1e-6 && z > row.strike)) {
          row.top = y
          row.strike = z
        }
        row.back = Math.min(row.back,z)
        row.edge = Math.max(row.edge,z)
        row.outline.push(y,z)
      }
    }
  }
  return { rows, step }
}

export function forgeBlade(piece?: ForgePiece) {
  const d = appearance(forgeAppearance(piece))
  const metal = bareMetal(d.type, d.parts, d.f, d.wear, d.values, d.treatment)
  const root = new T.Group(), heat = {value:0}
  for (const mesh of metal.children as T.Mesh[]) {
    mesh.material.defines.FORGING = 1
    mesh.material.uniforms.heat = heat
  }
  // Tip right, face up, cutting edge toward the smith. The axe head grows
  // from the opposite side of its socket to the knife's cutting edge.
  metal.rotation.x = (d.type === 1 ? 1 : -1) * Math.PI / 2
  metal.scale.setScalar(metresPerUnit)
  root.add(metal)
  const bounds = new T.Box3().setFromObject(root, true)
  const { x:length, y:thickness, z:width } = bounds.getSize(new T.Vector3())
  const { rows, step } = sections(metal, bounds.min.x, length)
  const offset = (zone:number) => T.MathUtils.clamp((zone+.5)/3,.03,.97) * length / step - 1
  const x = (k:number) => bounds.min.x + (k+1)*step
  const sample = (k:number, value:(row:typeof rows[number])=>number) => {
    const i = Math.min(Math.floor(k), rows.length-2)
    return T.MathUtils.lerp(value(rows[i]), value(rows[i+1]), k-i)
  }
  return {
    root, metal, length, width, thickness,
    jaw: {x:x(2), front:rows[2].edge, back:rows[2].back},
    heat(amount:number) { heat.value = amount },
    hammer(zone:number) {
      const k = offset(zone)
      const strike = sample(k, r => r.strike)
      root.rotation.set(0,0,0)
      root.position.set(-x(k), -bounds.min.y, -strike)
      return sample(k, r => r.top) - bounds.min.y
    },
    grind(zone:number, degrees:number) {
      const k = offset(zone), roll = T.MathUtils.degToRad(degrees)
      const c = Math.cos(roll), s = Math.sin(roll)
      // Support the low point of the rolled bevel on the stone. Pitch along
      // the taper as each curved section passes over the top of the wheel.
      const low = (i:number) => sample(i, ({outline}) => {
        let y = Infinity
        for (let j=0; j<outline.length; j+=2) y = Math.min(y, outline[j]*c-outline[j+1]*s)
        return y
      })
      // The top tread is 90 mm wide. Account for the full contact patch
      // when the socket or a broad mace crown reaches its near edge.
      const span = .045 / step
      const left = Math.max(0,k-span), right = Math.min(rows.length-1,k+span)
      const pitch = Math.atan2(low(left)-low(right), (right-left)*step)
      const half = span*Math.cos(pitch), slope = step*Math.tan(pitch)
      let support = low(k)
      for (let i=Math.ceil(k-half); i<=k+half; i++) {
        if (rows[i]) support = Math.min(support, low(i)+(i-k)*slope)
      }
      root.rotation.set(roll,0,pitch,'ZYX')
      const reach = d.type === 4 ? 0 : sample(k, r => r.edge)*c
      root.position.set(-x(k), -support, -reach).applyAxisAngle(normal,pitch)
    },
    dispose() { disposeScene(root) },
  }
}

const normal = new T.Vector3(0,0,1)
