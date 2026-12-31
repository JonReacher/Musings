import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// The jaws grip the sides at the first solid section. Keeping both reins
// with the blank makes the grip follow a tapered blade as it rolls.
export function tongs({x, front, back}: {x:number, front:number, back:number}) {
  const center = (front + back) / 2
  const gap = (front - back) / 2
  const branches = [-1, 1].map(side => {
    const outline = new T.Shape()
    outline.moveTo(.012, gap)
    outline.lineTo(-.025, gap)
    outline.bezierCurveTo(-.066, gap, -.064, .004, -.104, -.008)
    outline.lineTo(-.165, -.021)
    outline.lineTo(-.78, -.038)
    outline.lineTo(-.78, -.054)
    outline.lineTo(-.165, -.037)
    outline.quadraticCurveTo(-.132, -.036, -.104, .007)
    outline.bezierCurveTo(-.071, .026, -.075, gap+.015, -.026, gap+.015)
    outline.lineTo(.01, gap+.012)
    outline.closePath()
    return new T.ExtrudeGeometry(outline, {
      depth: .009, bevelSegments: 1, bevelSize: .0016, bevelThickness: .0016, curveSegments: 6,
    }).translate(0, 0, -.0045).rotateX(side * Math.PI/2)
  })
  const pin = (radius:number, height:number) =>
    new T.CylinderGeometry(radius, radius, height, 12).translate(-.104,0,0).toNonIndexed()
  const mesh = new T.Mesh(
    mergeGeometries([...branches, pin(.022,.021), pin(.011,.029)]),
    new T.MeshStandardMaterial({color:0x625a53, metalness:.57, roughness:.51}),
  )
  mesh.position.set(x, 0, center)
  return mesh
}
