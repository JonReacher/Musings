import * as T from 'three'
import type { WorkshopTools } from './workshop-tools'
import { forgeStation } from './forge-stations'

// The wheel fits alongside the horn, with the crank facing away from the
// stump. Both tools are reached through the same Forge prompt.
export function ironwork({ scene, shadow, contact, software }: WorkshopTools, x: number, z: number, signal: AbortSignal) {
  const wheelX = x - .71
  const yaw = Math.PI - .48
  shadow(x, z, 1.45, 1.18, .87)
  shadow(x, z, .63, .63, .99)
  shadow(x - .27, z + .22, 1.23, .82, .49, -.68)
  shadow(wheelX, z, 1.17, 1.61, .71, -yaw)
  for (const u of [-.17, .17]) for (const v of [-.37, .37])
    shadow(wheelX + u * Math.cos(yaw) + v * Math.sin(yaw), z + v * Math.cos(yaw) - u * Math.sin(yaw), .32, .32, .96)

  // The hammer rests on its cheek with the handle just clear of the horn.
  contact(x - .101, 1.081, z, .069, .159, .83, .19)
  contact(x + .037, 1.081, z - .028, .307, .065, .72, .19)
  for (const kind of ['anvil', 'wheel'] as const) {
    forgeStation(kind).then(({ root, hammer, rotor, dispose }) => {
      if (signal.aborted) return dispose()
      signal.addEventListener('abort', dispose, { once: true })
      if (hammer) {
        root.position.set(x, 1.08, z)
        hammer.rotation.set(Math.PI / 2, .19, 0, 'YXZ')
        hammer.position.set(-.114, .021, -.066)
        root.add(hammer)
      } else {
        root.position.set(wheelX, .991, z)
        root.rotation.y = yaw
      }
      // The baked room has no HDR reflection probe. Lift just the room's
      // copy of the finish, keeping the close-up material and maps intact.
      const material = (hammer ?? rotor)?.material
      if (software && material instanceof T.MeshStandardMaterial && material.map) {
        const lit = material.clone()
        lit.color.multiplyScalar(hammer ? 1.8 : 1.65)
        root.traverse(o => {
          if (o instanceof T.Mesh && o.material === material) o.material = lit
        })
        signal.addEventListener('abort', () => lit.dispose(), { once: true })
      }
      scene.add(root)
    })
  }
}
