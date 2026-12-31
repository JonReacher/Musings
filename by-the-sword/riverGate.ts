import type { WorkshopDefinition } from './room'
import { mountRiverGate } from './interior'

// Just inside the shed, facing the Forge but outside interaction range.
export const apprenticeSpawn: WorkshopDefinition['spawn'] = {
  position: [0, 1.59, 3.35], yaw: .35, pitch: -.13,
}

export const riverGate: WorkshopDefinition = {
  id: 'river-gate',
  spawn: { position: [-1.48, 1.59, 10.43], yaw: -.202, pitch: -.058 },
  // Shed, gap in the fence, yard. All three share one walkable floor.
  floor: [
    [-4.56, 4.56, -3.78, 3.95],
    [-1.2, 1.2, 3.9, 4.85],
    [-7.26, 7.26, 4.63, 11.22],
  ],
  obstacles: [
    [3.08, 5.8, 5.78, 8.17], [2.96, 4.93, 8.1, 9.32],
    [-5.2, -3.82, -3.45, -1.18], [-1.86, -1.21, -.85, -.33],
    [-5, -2.48, 3.07, 4.5],
  ],
  equipment: {
    refine: { at: [-3.23, 1.45, -3.52], stand: [-3.22, -2.13], obstacle: [-5.2, -1.88, -4.5, -3.09] },
    smelt: { at: [0, 1.85, -3.1], stand: [0, -1.62], obstacle: [-1.58, 1.58, -4.5, -2.7] },
    trade: { at: [3.28, 1.55, -3.62], stand: [3.28, -2.18], obstacle: [1.9, 4.6, -4.5, -3.1], maxZ: 5 },
    forge: { at: [-1.74, 1.32, .46], stand: [-1.72, 1.85], obstacle: [-2.88, -1.32, -.02, .94], maxZ: 5 },
    rest: { at: [4.33, 1.04, 1.2], stand: [2.68, 1.19], obstacle: [3.53, 5.2, -.15, 2.42], maxZ: 5 },
    poster: { at: [-5.03, 1.77, 1.85], stand: [-3.42, 1.85], tilt: .1, maxZ: 5 },
    market: { at: [-5.02, 1.95, -1.98], stand: [-3.16, -1.88], tilt: .1, maxZ: 5 },
    food: { at: [-4.55, 1.12, .53], stand: [-3.23, .55], obstacle: [-5, -4.16, -.09, 1.17], tilt: -.4, maxZ: 5 },
    display: { at: [3.77, 1.13, 2.86], stand: [1.02, 2.12], obstacle: [2.54, 5, 2.41, 3.4], tilt: -.04, maxZ: 5 },
    knight: { at: [-3.7, 1.45, 6.5], stand: [-3.7, 8.12], obstacle: [-4.33, -3.07, 6, 7], minZ: 4.6 },
  },
  sounds: { hearth: [0, -3.2], street: [5, -2] },
  mount: mountRiverGate,
}
