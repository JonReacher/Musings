import * as T from 'three'
import { seeded } from './surfaces'

// Horizontal displacement of a ray dropping one metre, shared by the
// projected light on the floor, the furnishings and the dust in the air.
export const ray = new T.Vector2(-1.35, 1.96)

// One local, mipmapped light map for the shed and its apron. Its channels
// vary independently with the clock. Draw in floor metres, +Z down the image.
export function floorLight() {
  const canvas = document.createElement('canvas')
  const size = (canvas.width = canvas.height = 1024)
  const c = canvas.getContext('2d')!
  const span = 22,
    scale = size / span
  c.fillStyle = '#f00'
  c.fillRect(0, 0, size, size)
  c.translate(size / 2, size / 2)
  c.scale(scale, scale)
  const texture = new T.CanvasTexture(canvas)
  texture.flipY = false

  function pool(x: number, z: number, w: number, d: number, alpha: number, colour: string, angle = 0) {
    c.save()
    c.translate(x, z)
    c.rotate(angle)
    c.scale(w / 2, d / 2)
    const gradient = c.createRadialGradient(0, 0, 0, 0, 0, 1)
    gradient.addColorStop(0, colour)
    gradient.addColorStop(0.4, colour + 'a0')
    gradient.addColorStop(1, colour + '00')
    c.fillStyle = gradient
    c.globalAlpha = alpha
    c.fillRect(-1, -1, 2, 2)
    c.restore()
  }

  // Red is ambient visibility. Bake the furniture's contact patches instead
  // of blending dozens of planes over the slightly uneven ground each frame.
  function shadow(x: number, z: number, w: number, d: number, opacity = 0.84, angle = 0) {
    pool(x, z, w, d, opacity, '#000000', angle)
  }

  function finish() {
    // Green is the sun through the two windows. Project the openings, lintel,
    // mullions and fretwork in a single direction. Blur once for a penumbra.
    const panes = document.createElement('canvas')
    panes.width = panes.height = size
    const p = panes.getContext('2d')!
    p.setTransform(c.getTransform())
    p.save()
    p.transform(1, 0, ray.x, ray.y, 0, -4.29)
    p.fillStyle = '#00ee00'
    p.fillRect(1.88, 1.16, 2.97, 1.72)
    p.globalCompositeOperation = 'destination-out'
    for (const x of [2.46, 4.2]) p.fillRect(x - 0.065, 1, 0.13, 2)
    p.fillRect(1.8, 2.405, 3.2, 0.11)
    for (let i = 0; i < 17; i++) {
      p.save()
      p.translate(1.92 + i * 0.18, 2.69)
      p.rotate(i % 2 ? -0.39 : 0.39)
      p.fillRect(-0.023, -0.26, 0.046, 0.52)
      p.restore()
    }
    p.restore()
    p.save()
    p.transform(0, 1, ray.x, ray.y, 5, 0)
    p.fillStyle = '#008300'
    p.fillRect(-4.12, 1.17, 3.9, 1.71)
    p.globalCompositeOperation = 'destination-out'
    for (const z of [-3.08, -1.16]) p.fillRect(z - 0.085, 1, 0.17, 2)
    p.restore()
    // Broken light from the branches beside the lane.
    const random = seeded(756)
    p.fillStyle = '#000'
    p.globalCompositeOperation = 'destination-out'
    p.globalAlpha = 0.29
    for (let i = 0; i < 160; i++) {
      p.beginPath()
      p.ellipse(
        random() * 5,
        random() * 7 - 2.6,
        0.05 + random() * 0.27,
        0.04 + random() * 0.12,
        random() * 4,
        0,
        Math.PI * 2,
      )
      p.fill()
    }
    c.globalCompositeOperation = 'lighter'
    c.save()
    c.resetTransform()
    c.filter = 'blur(2.6px)'
    c.drawImage(panes, 0, 0)
    c.restore()
    // Blue is steady lamplight, distinct from the pulsing fire and the sky.
    pool(-2.33, -2.96, 4.6, 4.7, 0.87, '#0000ff')
    pool(-1.72, 4.89, 5.1, 5.5, 0.82, '#0000ff')
    pool(3.85, 3.5, 4.8, 4.6, 0.66, '#0000ff')
    pool(-4.15, 0.45, 3.6, 3.8, 0.56, '#0000ff')
    pool(3.3, -3.38, 3.9, 3.4, 0.42, '#0000ff')
    texture.needsUpdate = true
  }
  return { texture, span, shadow, finish }
}
