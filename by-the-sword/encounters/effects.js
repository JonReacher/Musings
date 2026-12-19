import { pose, timeMarks, toward, shot } from './poses.js'
import { clamp, D, sin, cos, hypot, round, add, mul, proj } from './math.js'
export function effects(stage, view, film, f, t) {
  if (t < 0) return
  const w = stage.width,
    h = stage.height
  const lens = view.createLinearGradient(0, 0, 0, h)
  lens.addColorStop(0, '#ffdd8a13')
  lens.addColorStop(0.55, '#65331000')
  lens.addColorStop(1, '#19100720')
  view.fillStyle = lens
  view.fillRect(0, 0, w, h)
  if (f.set === 1) {
    let g = view.createRadialGradient(w * 0.18, -16, 0, w * 0.18, -16, w * 0.5)
    g.addColorStop(0, '#ffdf8b2b')
    g.addColorStop(1, '#fab35900')
    view.fillStyle = g
    view.fillRect(0, 0, w, h * 0.92)
    for (let i = 0; i < 41; i++) {
      let a = ((i * 277) % w) + sin(i + t * 0.85) * 9,
        b = (i * 59 + t * 8 + 50) % h
      view.fillStyle = 'rgba(255,244,191,' + (0.18 + 0.13 * cos(i * 12 + t * 2)) + ')'
      view.fillRect(a, b, 1.8, 1.8)
    }
  }
  const a = film.win ? 0 : 1,
    b = 1 - a,
    side = a ? -1 : 1
  const screen = (p) => {
    const q = proj(f.proj, ...p)
    return [q[0] * w, q[1] * h]
  }
  view.save()
  // Project the angular motion over a short shutter interval in the current view.
  if (t > 0.025 && t < 3.16) {
    for (let i = 0; i < 2; i++) {
      const p = pose(i, t - 0.021, film),
        [hx, hy, hz, pitch, yaw] = p.hand,
        man = film.men[i]
      if (p.r && t > 2.832) continue
      const m = i ? -1 : 1,
        cp = cos(pitch * D),
        back = [m * (hx - p.d), m * hy, hz]
      const tip = add(back, mul([m * cos(yaw * D) * cp, m * sin(yaw * D) * cp, sin(pitch * D)], man.arm))
      const [x, y] = screen(f.tips[i]),
        [x0, y0] = screen(tip),
        [gx, gy] = screen(f.hands[i]),
        [gx0, gy0] = screen(back)
      const span = hypot(x - x0, y - y0)
      if (span < 19) continue
      const strength = clamp((span - 19) / 58)
      const grad = view.createLinearGradient(x0, y0, x, y)
      grad.addColorStop(0, 'rgba(170,165,147,0)')
      grad.addColorStop(0.85, man.mace ? '#906945' : '#cbd3df')
      grad.addColorStop(1, man.mace ? '#5b4335' : '#f8f8ff')
      view.globalAlpha = 0.207 * strength
      view.fillStyle = grad
      view.beginPath()
      view.moveTo(gx, gy)
      view.lineTo(x, y)
      view.lineTo(x0, y0)
      view.lineTo(gx0, gy0)
      view.fill()
      if (man.mace) {
        const glint = view.createLinearGradient(x0, y0, x, y)
        glint.addColorStop(0, '#90939c00')
        glint.addColorStop(0.7, '#848186aa')
        glint.addColorStop(1, '#d6d5cb')
        view.strokeStyle = glint
        view.lineWidth = (w * 0.127) / f.width
        view.globalAlpha = 0.39 * strength
        view.beginPath()
        view.moveTo(x0, y0)
        view.lineTo(x, y)
        view.stroke()
      }
      view.globalAlpha = 0.19 * strength
      view.strokeStyle = grad
      view.lineWidth = 1.4
      view.beginPath()
      view.moveTo(x0, y0)
      view.lineTo(x, y)
      view.stroke()
    }
  }
  for (const [k, hit] of timeMarks.entries()) {
    const dt = t - hit
    if (k === 6 || dt < 0 || dt > 0.152 || (k === 4 && ['feint', 'reach'].includes(film.tech))) continue
    const G = shot(film, hit)
    const center = [
      G.shields[b],
      film.set && film.men[a].role !== 2 ? G.heads[a] : G.shields[a],
      [-0.177 * side, 0.002, 1.385],
      G.shields[a],
      film.tech === 'break' ? G.shields[b] : G.shields[a],
      film.tech === 'break' ? G.tips[a] : toward(G.hands[a], G.tips[a], 0.92),
    ][k]
    const [x, y] = screen(center),
      scale = [0.73, 0.75, 1, 0.4, 0.71, 1.15][k],
      n = round(scale * 14)
    const wood =
      k === 3 ||
      (k === 0 && !film.men[b].role) ||
      (k === 1 && !film.set) ||
      (k === 5 && (film.tech !== 'break' || film.men[b].role === 2))
    view.globalCompositeOperation = wood ? 'source-over' : 'lighter'
    let flash = clamp(1 - dt / 0.061)
    if (flash > 0 && !wood) {
      const g = view.createRadialGradient(x, y, 0, x, y, 34 * scale)
      g.addColorStop(0, '#ffefcf')
      g.addColorStop(0.25, '#ffb64078')
      g.addColorStop(1, '#ff963500')
      view.globalAlpha = flash * 0.76
      view.fillStyle = g
      view.fillRect(x - 45, y - 45, 90, 90)
    }
    for (let j = 0; j < n; j++) {
      const u = dt + 0.009,
        dir = k * 9 + j * 2.4,
        spd = scale * (163 + ((j * 143) % 424)),
        vx = cos(dir) * spd,
        vy = sin(dir) * spd - 0.14 * spd
      const px = x + vx * u,
        py = y + vy * u + 342 * u * u
      view.strokeStyle = wood ? (j % 2 ? '#604021' : '#ffe0a6') : j % 2 ? '#ffa645' : '#fff0c2'
      view.globalAlpha = clamp(1 - dt / (0.079 + j * 0.005)) * (wood ? 0.76 : 0.94)
      view.lineWidth = j % 3 === 2 ? 1 : 1.8
      view.beginPath()
      view.moveTo(px, py)
      view.lineTo(px + vx * 0.017, py + vy * 0.017)
      view.stroke()
    }
    view.globalCompositeOperation = 'source-over'
  }
  for (const [hit, x, spread] of [
    [0.246, -0.54, 0.4],
    [0.472, 1.24, 0.38],
    [0.944, -1.57, 0.6],
    [1.097, 0.25, 0.54],
    [1.504, -0.57, 0.54],
    [1.895, -0.225, 0.7],
    [2.11, 1.18, 0.53],
    [2.739, 0.07, 0.66],
    [3.15, 0.63, 0.45],
    [3.356, 1.59, 1.52],
  ]) {
    const u = t - hit
    if (u < 0 || u > 0.45 || (hit > 3 && !f.set)) continue
    let [px, py] = screen([side * x, -0.19, 0.032])
    for (let j = 0; j < (spread > 1 ? 18 : 6); j++) {
      const dx = sin(j * 17 + hit) * spread,
        dy = ((j * 47) % 120) * spread
      const xx = px + dx * (39 + 190 * u),
        yy = py - dy * u
      const rad = (0.68 + spread) * (5 + u * 37)
      view.globalAlpha = 0.27 * (1 - u / 0.45)
      const g = view.createRadialGradient(xx, yy, 0, xx, yy, rad)
      g.addColorStop(0, '#ffeac0')
      g.addColorStop(1, '#d0ae7700')
      view.fillStyle = g
      view.fillRect(xx - rad, yy - rad, 2 * rad, 2 * rad)
      const v = dy * 2.5 * u - 420 * u * u
      if (v > 0) {
        view.fillStyle = j % 2 ? '#bfa261' : '#3b2d1e'
        view.globalAlpha = 0.8 * (1 - u / 0.45)
        view.fillRect(xx + dx * 16, py - v, 2 + (j % 3), 2)
      }
    }
  }
  view.restore()
}
