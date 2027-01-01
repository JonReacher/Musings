import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { bevel } from './bevel'
import { disposeScene } from './room'

type Station = 'anvil' | 'wheel'
const paths = { anvil: 'textures/anvil.glb', wheel: 'textures/grinding-wheel.glb' }
const radius = 0.30
const sources = new Map<Station, { model: Promise<T.Group>, users: number }>()

// Keep the same contact points and pivots if an asset fails to download.
// These plain tools let the player finish a paid piece without a reload.
function spareTools(kind: Station) {
  const root = new T.Group()
  const wood = new T.MeshStandardMaterial({ color: 0x795036 })
  const iron = new T.MeshStandardMaterial({ color: 0x656365, metalness: .45, roughness: .52 })
  if (kind === 'anvil') {
    const hammer = new T.Mesh(bevel(.052, .136, .045, .006).translate(0, .068, 0), iron)
    hammer.name = 'Hammer'
    hammer.add(new T.Mesh(new T.CylinderGeometry(.016, .018, .36, 10).rotateZ(Math.PI / 2).translate(.17, .066, 0), wood))
    root.add(hammer,
      new T.Mesh(bevel(.48, .1, .17, .007).translate(0, -.05, 0), iron),
      new T.Mesh(bevel(.19, .22, .14, .022).translate(0, -.2, 0), iron),
      new T.Mesh(new T.CylinderGeometry(.18, .21, .78, 14).translate(0, -.69, 0), wood),
    )
  } else {
    const rotor = new T.Mesh(new T.CylinderGeometry(radius, radius, .09, 32).rotateZ(Math.PI / 2),
      new T.MeshStandardMaterial({ color: 0x968b76 }))
    rotor.name = 'Rotor'
    rotor.position.y = -radius
    rotor.add(new T.Mesh(new T.CylinderGeometry(.022, .022, .34, 12).rotateZ(Math.PI / 2), iron))
    root.add(rotor)
    for (const x of [-.1, .1]) root.add(new T.Mesh(bevel(.07, .69, .15, .007).translate(x, -.645, 0), wood))
  }
  return root
}

async function load(kind: Station) {
  try {
    const { scene } = await new GLTFLoader().loadAsync(paths[kind])
    return scene
  } catch {
    console.warn('Using spare forge tools for', kind)
    return spareTools(kind)
  }
}

// Both GLBs are in metres with their working surface at the origin. The
// hammer pivots at its striking face with the haft along +X. The stone,
// spindle and crank share a single mesh centred on the X axis of the axle.
// Only transforms belong to a view. Keep geometry and maps alive until both
// the workshop and any close-up, including a late load, have released them.
export async function forgeStation(kind: Station) {
  let source = sources.get(kind)
  if (!source) {
    source = { model: load(kind), users: 0 }
    sources.set(kind, source)
  }
  source.users++
  const model = await source.model
  const root = model.clone()
  const hammer = root.getObjectByName('Hammer') as T.Mesh | undefined
  hammer?.removeFromParent()
  const rotor = root.getObjectByName('Rotor') as T.Mesh | undefined
  let disposed = false
  return {
    root, hammer, rotor, radius: rotor ? radius : undefined,
    dispose() {
      if (disposed) return
      disposed = true
      hammer?.removeFromParent()
      root.removeFromParent()
      if (--source.users) return
      sources.delete(kind)
      // Three releases the GPU textures. ImageBitmap needs a separate close.
      const images = new Set<ImageBitmap>()
      model.traverse(o => {
        if (o instanceof T.Mesh)
          for (const t of Object.values<T.Texture>(o.material))
            if (t instanceof T.Texture && t.image?.close) images.add(t.image)
      })
      disposeScene(model)
      for (const image of images) image.close()
    },
  }
}
