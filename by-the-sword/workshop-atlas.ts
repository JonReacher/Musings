import * as T from 'three'
import { canvasTex, seeded } from './surfaces'

// The small details share one texture and a material batch. Leave a gutter
// between rectangles to keep unrelated colours out of the smaller mip levels.
const rectangles = {
  pages: [0, 0, 758, 496],
  feather: [630, 510, 134, 116],
  coverlet: [0, 512, 616, 512],
  endGrain: [638, 638, 384, 384],
  bark: [780, 0, 244, 429],
  ticking: [780, 439, 244, 181],
  flax: [838, 442, 128, 175],
}

export function workshopAtlas() {
  const random = seeded(917)
  const map = canvasTex(1024, 1024, (c: CanvasRenderingContext2D) => {
    // A smith's tally book. Use ink strokes and sketches rather than names,
    // quantities or prices that might contradict the current career.
    c.fillStyle = '#f1d39b'
    c.fillRect(0, 0, 760, 496)
    const gutter = c.createLinearGradient(0, 0, 758, 0)
    for (const [x, alpha] of [
      [0, 0.27],
      [0.04, 0.02],
      [0.41, 0],
      [0.485, 0.33],
      [0.5, 0.82],
      [0.515, 0.35],
      [0.59, 0],
      [0.94, 0],
      [1, 0.3],
    ])
      gutter.addColorStop(x, 'rgba(65,25,8,' + alpha + ')')
    c.fillStyle = gutter
    c.fillRect(0, 0, 760, 496)
    c.lineCap = c.lineJoin = 'round'
    function line(x: number, y: number, a: number, b: number) {
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(a, b)
      c.stroke()
    }
    for (const left of [36, 426]) {
      c.lineWidth = 1.7
      c.strokeStyle = '#99401798'
      line(left, 81, left + 290, 81)
      line(left, 87, left + 290, 87)
      line(left, 426, left + 290, 426)
      if (left < 40) line(left + 213, 81, left + 213, 426)
      c.strokeStyle = '#4c2a1c'
      c.lineWidth = 3
      for (let i = 0; i < 11; i++) {
        const y = 110 + i * 29
        if (left > 40 && i < 7) continue
        const end = left + 55 + 117 * random()
        for (let j = left + 6; j < end; j += 4 + random() * 11) {
          const r = random()
          c.beginPath()
          c.moveTo(j, y)
          c.quadraticCurveTo(j + 6, y - 1 - r * r * 27, j + 4, y + random() * 6)
          c.lineTo(j + 11, y - 4)
          c.stroke()
        }
        for (let j = 0, n = 1 + Math.floor(random() * 5); j < n; j++)
          line(left + 232 + j * 9, y - 10, left + 229 + j * 9, y + 3)
      }
      c.fillStyle = '#7e2719'
      c.font = 'italic 600 33px Georgia, serif'
      c.fillText(left < 40 ? 'River Gate' : 'Ironwork', left + 9, 67)
    }
    c.strokeStyle = '#41231b'
    c.lineWidth = 5
    for (const r of [53, 75]) {
      c.beginPath()
      c.arc(527, 193, r, -0.72, Math.PI + 0.72)
      c.stroke()
    }
    for (let i = 0; i < 8; i++) {
      const a = i * 0.56 - 0.39
      c.beginPath()
      c.arc(527 + Math.cos(a) * 64, 193 + Math.sin(a) * 64, 3, 0, 2 * Math.PI)
      c.fill()
    }
    for (const s of [-1, 1]) {
      line(527 + s * 40, 158, 527 + s * 56, 144)
      const x = 660 + s * 19
      line(x - 8, 136, x + 22, 134)
      line(x, 136, x - 7, 265)
      line(x + 14, 136, x - 7, 265)
    }
    // Woad blue wool with a narrow ochre selvedge and a woven lozenge.
    c.save()
    c.translate(0, 512)
    c.fillStyle = '#44717c'
    c.fillRect(0, 0, 616, 512)
    for (const y of [68, 444]) {
      c.fillStyle = '#243e4c'
      c.fillRect(0, y - 26, 616, 52)
      c.fillStyle = '#db9f56'
      for (const t of [-1, 1]) {
        c.fillRect(0, y + t * 33, 616, 4)
        c.fillRect(0, y + t * 23, 616, 2)
      }
      c.lineWidth = 3
      c.strokeStyle = '#e2c594'
      for (let x = 1; x < 616; x += 32) {
        c.beginPath()
        c.moveTo(x, y)
        c.lineTo(x + 16, y - 14)
        c.lineTo(x + 32, y)
        c.lineTo(x + 16, y + 14)
        c.closePath()
        c.stroke()
        c.fillRect(x + 13, y - 3, 6, 6)
      }
    }
    for (let i = 0; i < 616; i += 2) {
      c.fillStyle = i % 4 ? '#fff2ca23' : '#130d1e35'
      c.fillRect(i, 0, 1, 512)
      c.fillRect(0, i, 616, 1)
    }
    c.restore()
    // Two rows of barbs around the shaft of the goose quill. The vane
    // curves in the mesh, so the shaft runs straight up its UV island.
    c.fillStyle = '#eed2a0'
    c.fillRect(630, 510, 134, 116)
    c.save()
    c.beginPath()
    c.rect(630, 510, 134, 116)
    c.clip()
    for (let y = 510; y <= 630; y += 2) {
      c.strokeStyle = y % 6 ? '#fff3c7' : '#b38354'
      c.lineWidth = y % 6 ? 1.2 : 0.8
      line(696, y, 630, y - 7)
      c.strokeStyle = y % 8 ? '#cc9f6c' : '#f8d695'
      line(696, y, 764, y - 7)
    }
    c.fillStyle = '#986134'
    c.fillRect(690, 510, 16, 116)
    c.fillStyle = '#fff2c4'
    c.fillRect(690, 510, 9, 116)
    c.restore()
    // Irregular dark bark and pale, split ends on the fuel stacks.
    c.fillStyle = '#7c553d'
    c.fillRect(780, 0, 244, 429)
    for (let i = 0; i < 650; i++) {
      const x = 780 + random() * 244,
        y = random() * 429
      c.strokeStyle = i % 3 ? '#2b170d67' : '#e3ab7160'
      c.lineWidth = 1 + random() * 6
      line(x, y, x + random() * 7 - 3, y + random() * 117)
    }
    // Undyed flax for the mattress. The pillow uses the whole swatch,
    // including the two narrow bands at either end.
    c.fillStyle = '#f0d5aa'
    c.fillRect(780, 439, 244, 181)
    for (const x of [815, 983]) {
      c.fillStyle = '#6e4f37'
      c.fillRect(x - 5, 439, 1, 181)
      c.fillRect(x + 9, 439, 1, 181)
      c.fillStyle = '#6e8790'
      c.fillRect(x, 439, 5, 181)
    }
    c.fillStyle = '#603e1725'
    for (let i = 0; i < 244; i += 2) {
      c.fillRect(780 + i, 439, 1, 181)
      if (i < 181) c.fillRect(780, 439 + i, 244, 1)
    }
    // The widest rings run off the cut face. Keep them off the adjacent
    // linen and wool patches, including their mipmap gutters.
    c.save()
    c.beginPath()
    c.rect(638, 638, 384, 384)
    c.clip()
    c.translate(830, 830)
    c.fillStyle = '#e0ae73'
    c.fillRect(-192, -192, 384, 384)
    for (let r = 8; r < 235; r += 5 + random() * 8) {
      c.lineWidth = random() * 4 + 0.8
      c.strokeStyle = r > 155 ? '#61371bc1' : '#753a228b'
      c.beginPath()
      for (let i = 0; i <= 80; i++) {
        const a = (i * Math.PI) / 40
        const d = r + 4 * Math.sin(a * 7 + r * 0.017) + 4 * Math.cos(3 * a) + random() * 3
        c.lineTo(8 + Math.sin(a) * d, 4 + Math.cos(a) * d)
      }
      c.stroke()
    }
    c.strokeStyle = '#482310'
    for (let i = 0; i < 8; i++) {
      c.rotate(0.34 + random() * 0.97)
      c.lineWidth = random() * 5 + 0.9
      line(0, 176, 9, i % 3 ? 100 + random() * 50 : 25)
    }
    c.restore()
  })
  map.colorSpace = T.SRGBColorSpace
  const material = new T.MeshLambertMaterial({ map, vertexColors: true })
  function wrap(g: T.BufferGeometry, key: keyof typeof rectangles) {
    const { uv, normal } = g.attributes
    for (let i = 0; i < uv.count; i++) {
      const end = key === 'bark' && Math.abs(normal.getY(i)) > 0.99
      const [x, y, w, h] = rectangles[end ? 'endGrain' : key]
      uv.setXY(i, (x + 6 + uv.getX(i) * (w - 12)) / 1024, 1 - (y + h - 6 - uv.getY(i) * (h - 12)) / 1024)
    }
    return g
  }
  return { material, wrap }
}
