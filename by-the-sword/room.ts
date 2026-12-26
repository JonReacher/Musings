import * as T from 'three'
import type { Shop } from './smithy'
import type { StationId } from './stations'
import type { strawKnight } from './trial'

type Point = readonly [x: number, z: number]
type Position = readonly [x: number, y: number, z: number]
type Rect = readonly [left: number, right: number, back: number, front: number]

export interface Anchor {
  at: Position
  stand: Point
  obstacle?: Rect
  tilt?: number
  minZ?: number
  maxZ?: number
}

// An omitted station has no working equipment in this room.
type Equipment = Partial<Record<StationId, Anchor>>

export interface WorkshopDefinition {
  id: string
  spawn: { position: Position, yaw: number, pitch: number }
  floor: readonly Rect[]
  obstacles: readonly Rect[]
  equipment: Equipment
  sounds: { hearth: Point, street: Point }
  mount(context: {
    scene: T.Scene
    camera: T.PerspectiveCamera
    root: HTMLElement
    software: boolean
    signal: AbortSignal
    equipment: Equipment
    sword: T.Group
    style: typeof import('./sword').style
    player: () => Shop
    sound: (impact: boolean, index: number, completed?: boolean) => void
    save: () => void
  }): {
    update(ms: number): void
    exhibit(items: Shop['items']): void
    trial?: ReturnType<typeof strawKnight>
    dispose(): void
  }
}

// A room owns its scene meshes. The object viewer's shared sword shader
// uniforms stay with the viewer. Materials and texture maps may be reused.
export function disposeScene(scene: T.Object3D) {
  const resources = new Set<T.BufferGeometry | T.Material | T.Texture | T.InstancedMesh>()
  scene.traverse(object => {
    if (object instanceof T.InstancedMesh) resources.add(object)
    const { geometry, material } = object as T.Mesh
    if (geometry) resources.add(geometry)
    if (!material) return
    for (const m of Array.isArray(material) ? material : [material]) {
      if (resources.has(m)) continue
      resources.add(m)
      for (const value of Object.values(m))
        if (value instanceof T.Texture) resources.add(value)
    }
  })
  for (const resource of resources) resource.dispose()
  scene.clear()
}
