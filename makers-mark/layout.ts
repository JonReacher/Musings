// Layout in metres. Station marks end with the player's approach point (x,z).
export const bayPost = 2.75
export const posters = [
  { z: 1.85, y: 1.77, width: 1.12, height: 1.63 },
  { z: -1.98, y: 1.85, width: 1.23, height: 1.53 },
]
export const paperX = -4.98
export const rack = {
  x: 4.66,
  z: 1.32,
  base: 1.09,
  height: 1.39,
  spacing: 0.47,
  tableX: 4.01,
}
export const slots = [-2, -1, 0, 1, 2].map((i) => rack.z + i * rack.spacing)
export const cot = { x: 3.39, z: 3.41 }
export const restMark = [cot.x, 0.77, cot.z, 2.67, 1.77]
export const displayMark = [rack.tableX, 1.55, rack.z, 1.92, rack.z]
export const posterMarks = posters.map(({ z, y }) => [paperX, y, z, -2.95, z])
