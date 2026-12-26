import { CatmullRomCurve3, Vector3 } from 'three'

// Wheel paths follow the local normal to each bend. They share the first
// metres through the workshop opening and pass under the closed yard gate.
// These splines are paint instructions only, never player navigation.
type Route = [number, number][]
export const lanes: Route[] = [
  [
    [0, 2],
    [0, 4.3],
    [-0.28, 7],
    [0.76, 11.56],
    [1.97, 15.4],
    [0.92, 18.8],
    [-2.4, 23.3],
    [-2.7, 26],
    [0.9, 30],
    [3, 34],
  ],
  [
    [1.97, 15.4],
    [4.7, 16.9],
    [9, 16.1],
    [15, 12.8],
    [17.3, 8],
    [16.6, 3.9],
    [12.7, -1.9],
    [10, -5.4],
    [10.9, -11],
    [11.5, -14.9],
    [8.1, -16.4],
    [4.8, -19.5],
    [-2, -22.5],
    [-6.8, -30],
    [-8, -34],
  ],
  [
    [0.92, 18.8],
    [-3.5, 20.5],
    [-9, 19.4],
    [-12, 16],
    [-17.4, 11.8],
    [-18.5, 5.7],
    [-17.2, -0.7],
    [-13, -5.7],
    [-8, -10],
    [-5, -14],
    [-6, -20],
  ],
]
const paths: Route[] = [
  [
    [-2.4, 23.3],
    [-4.8, 23.7],
    [-7.1, 24.6],
  ],
  [
    [16.6, 3.9],
    [18.8, 3.6],
    [20.9, 3.4],
  ],
  [
    [-17.2, -0.7],
    [-19, 0.1],
    [-20.9, -1],
  ],
  [
    [4.8, -19.5],
    [6, -20.1],
    [7.3, -21.7],
  ],
  [
    [-6, -20],
    [-4.6, -21.8],
    [-2, -22.5],
  ],
  [
    [10, -5.4],
    [7.4, -5.85],
    [3, -5.83],
  ],
  [
    [11.5, -14.9],
    [16.5, -21.6],
    [17.7, -25.6],
  ],
  [
    [-17.4, 11.8],
    [-22, 12.9],
    [-25.3, 16],
  ],
]

export function centreLine(points: Route) {
  return new CatmullRomCurve3(points.map(([x, z]) => new Vector3(x, 0, z)))
}

function trace(points: Route, wheels: boolean) {
  const curve = centreLine(points)
  const centre = new Path2D(),
    tracks = new Path2D()
  const samples = curve.getSpacedPoints(Math.ceil(curve.getLength() * 5))
  for (const offset of wheels ? [0, -0.76, 0.76] : [0]) {
    const line = offset ? tracks : centre
    samples.forEach(({ x, z }, i) => {
      const a = samples[Math.max(0, i - 1)],
        b = samples[Math.min(i + 1, samples.length - 1)]
      const dx = b.x - a.x,
        dz = b.z - a.z
      const scale = (offset * (1 + 0.037 * Math.sin(i * 0.31))) / Math.hypot(dx, dz)
      if (i === 0) line.moveTo(x + scale * dz, z - scale * dx)
      else line.lineTo(x + scale * dz, z - scale * dx)
    })
  }
  return { centre, tracks }
}

// Pack shade, worn earth and rut depth into one existing mipmapped image.
// Several low-opacity strokes give the wheel marks soft shoulders. A single
// wide stroke would turn back into two painted lines in the distance.
export function cartRoads(c: CanvasRenderingContext2D) {
  c.save()
  c.globalCompositeOperation = 'multiply'
  c.fillStyle = '#f00'
  c.fillRect(-32, -32, 64, 64)
  c.globalCompositeOperation = 'lighter'
  c.lineJoin = c.lineCap = 'round'
  function stroke(path: Path2D, widths: number[], colour: string) {
    c.strokeStyle = colour
    for (const width of widths) {
      c.lineWidth = width
      c.stroke(path)
    }
  }
  for (const lane of lanes) {
    const { centre, tracks } = trace(lane, true)
    stroke(centre, [3.84, 3.35, 2.92, 2.46], '#002000')
    stroke(tracks, [1.56, 1.07, 0.71, 0.42], '#001f00')
    stroke(tracks, [0.73, 0.51, 0.37, 0.28, 0.21, 0.14, 0.08], '#000024')
  }
  for (const path of paths) stroke(trace(path, false).centre, [1.71, 1.33, 1.07, 0.77, 0.54], '#002b00')
  c.restore()
}

// Read the finished mask once during construction. Thin the grass in the
// same wheel prints the ground shader uses and tint it with the same shade.
export function wheelWear(canvas: HTMLCanvasElement) {
  const { width, height } = canvas
  const { data } = canvas.getContext('2d')!.getImageData(0, 0, width, height)
  const sample = (x: number, z: number, channel: 0 | 2) => {
    const col = Math.floor((0.5 + x / 64) * width),
      row = Math.floor((0.5 + z / 64) * height)
    if (col < 0 || col >= width || row < 0 || row >= height) return 0
    return data[(row * width + col) * 4 + channel] / 255
  }
  const wear = (x: number, z: number) => sample(x, z, 2)
  wear.light = (x: number, z: number) => sample(x, z, 0)
  return wear
}
