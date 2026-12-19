import {
  clamp,
  pi,
  hypot,
  round,
  abs,
  min,
  max,
  sqrt,
  sub,
  unit,
  cross,
  sc,
  prod,
  at,
  proj,
  sun,
} from './math.js'
// Reduced-detail geometry for real-time playback on CPUs without hardware rendering.
function coarsen(mesh, name) {
  const { v, ix } = mesh
  const step =
    {
      commission: 0.005,
      sword: 0.007,
      rebated: 0.007,
      mace: 0.009,
      shaft: 0.013,
      helm: 0.017,
      helmB: 0.017,
      cap: 0.016,
      hood: 0.016,
      upper: 0.02,
      hand: 0.019,
      heater: 0.011,
      cross: 0.011,
      skirt: 0.013,
      coat: 0.016,
      smock: 0.012,
    }[name] || 0.025
  const grid = new Map(),
    mapped = new Uint16Array(v.length / 12),
    pts = [],
    tris = []
  for (let i = 0; i < v.length; i += 12) {
    const code =
      ((round(v[i] / step) * 160 + round(v[i + 1] / step)) * 240 + round(v[i + 2] / step)) * 32 + v[i + 11]
    let q = grid.get(code)
    if (!q) {
      q = pts.length / 12
      pts.push(...v.subarray(i, i + 12))
      q++
      grid.set(code, q)
    }
    mapped[i / 12] = q - 1
  }
  for (let i = 0; i < ix.length; i += 3) {
    let x = mapped[ix[i]],
      y = mapped[ix[i + 1]],
      z = mapped[ix[i + 2]]
    if (x !== y && x !== z && y !== z) tris.push(x, y, z)
  }
  return { v: new Float32Array(pts), ix: new Uint16Array(tris) }
}
export function setupSoft({ stage, view, art, meshes }) {
  const fastMeshes = {}
  for (let [name, m] of Object.entries(meshes)) fastMeshes[name] = coarsen(m, name)
  let playing = false

  const tile = document.createElement('canvas'),
    ctx = tile.getContext('2d', { willReadFrequently: true, alpha: false })
  let w = 0,
    h = 0,
    zbuf,
    buf,
    px
  const rv = new Float32Array(Math.max(...Object.values(meshes).map((m) => m.v.length / 12)) * 6)
  const rand = Float32Array.from({ length: 32768 }, () => Math.random() - 0.5)
  function triangle(a, b, c, k) {
    let x = rv[a],
      y = rv[a + 1],
      ax = rv[b] - x,
      ay = rv[b + 1] - y,
      bx = rv[c] - x,
      by = rv[c + 1] - y,
      area = ax * by - ay * bx
    if (abs(area) < 0.127) return
    const x0 = max(0, Math.ceil(x + min(0, ax, bx))),
      y0 = max(0, Math.ceil(y + min(0, ay, by))),
      x1 = min(w - 1, Math.floor(x + max(0, ax, bx))),
      y1 = min(h - 1, Math.floor(y + max(0, ay, by)))
    if (x1 < x0 || y1 < y0) return
    const f = by / area,
      g = -bx / area,
      l = -ay / area,
      m = ax / area,
      d = rv[a + 2],
      du = rv[b + 2] - d,
      dv = rv[c + 2] - d
    const red = rv[a + 3],
      green = rv[a + 4],
      blue = rv[a + 5],
      cr = rv[b + 3] - red,
      cg = rv[b + 4] - green,
      cb = rv[b + 5] - blue,
      dr = rv[c + 3] - red,
      dg = rv[c + 4] - green,
      db = rv[c + 5] - blue
    for (let i = y0; i <= y1; i++) {
      let u = f * (x0 - x) + g * (i - y),
        v = l * (x0 - x) + m * (i - y),
        q = i * w + x0
      for (let j = x0; j <= x1; j++, q++, u += f, v += l) {
        if (u < -0.0001 || v < -0.0001 || u + v > 1.0001) continue
        let z = d + du * u + dv * v
        if (z >= zbuf[q]) continue
        zbuf[q] = z
        const n = rand[q & 32767]
        const tweak =
          k === 4 ? n * 33 + ((j + (i >> 1)) % 3 === 0 ? 20 : -12) : k === 1 || k === 2 ? n * 15 : n * 9
        let at = q * 4
        px[at] = red + u * cr + v * dr + tweak
        px[at + 1] = green + u * cg + v * dg + tweak
        px[at + 2] = blue + u * cb + v * db + tweak
      }
    }
  }
  function render(item, f) {
    const { v, ix } = (playing && fastMeshes[item.part]) || meshes[item.part],
      m = item.m,
      p = prod(f.proj, m),
      [i, role, leg, wp] = item.info
    const nx = 1 / (m[0] * m[0] + m[4] * m[4] + m[8] * m[8]),
      ny = 1 / (m[1] * m[1] + m[5] * m[5] + m[9] * m[9]),
      nz = 1 / (m[2] * m[2] + m[6] * m[6] + m[10] * m[10])
    const [vx, vy, vz] = unit(sub(f.eye, at(m)))
    for (let a = 0, j = 0; a < v.length; a += 12, j += 6) {
      const x = v[a],
        y = v[a + 1],
        z = v[a + 2],
        d = p[12] * x + p[13] * y + p[14] * z + p[15]
      rv[j] = w * (0.5 + (0.5 * (p[0] * x + p[1] * y + p[2] * z + p[3])) / d)
      rv[j + 1] = h * (0.5 - (0.5 * (p[4] * x + p[5] * y + p[6] * z + p[7])) / d)
      rv[j + 2] = d
      const A = v[a + 3] * nx,
        B = v[a + 4] * ny,
        C = v[a + 5] * nz
      let X = m[0] * A + m[1] * B + m[2] * C,
        Y = m[4] * A + m[5] * B + m[6] * C,
        Z = m[8] * A + m[9] * B + m[10] * C
      let il = 1 / (sqrt(X * X + Y * Y + Z * Z) || 1),
        nr = X * vx + Y * vy + Z * vz
      if (nr < 0) il = -il
      X *= il
      Y *= il
      Z *= il
      nr = clamp(nr * il)
      let r = v[a + 8],
        g = v[a + 9],
        b = v[a + 10],
        k = v[a + 11]
      if (i && g > r * 1.5) {
        r = 0.639
        g = 0.123
        b = 0.069
      }
      if (role) {
        if (k === 11) k = 5
        if (k === 4) {
          k = 5
          r = leg ? 0.215 : i ? 0.44 : 0.11
          g = leg ? 0.163 : i ? 0.102 : 0.345
          b = leg ? 0.121 : i ? 0.052 : 0.19
        }
        if (leg && (k === 1 || k === 2)) {
          k = 6
          r = 0.23
          g = 0.128
          b = 0.065
        }
      }
      if (wp && k === 3 && i) {
        k = 1
        r = 0.68
        g = 0.67
        b = 0.61
      }
      let diff = clamp(-X * 0.487 + Y * 0.53 + Z * 0.696),
        fres = 1 - nr
      fres *= fres
      const rim = fres * fres,
        level = 0.86 + 0.14 * clamp((m[11] + m[10] * z) * 0.86)
      if (k === 1 || k === 2 || k === 3 || k === 10) {
        const tx = 2 * nr * X - vx,
          ty = 2 * nr * Y - vy,
          tz = 2 * nr * Z - vz
        let sky = tz < 0 ? 0.12 - 0.26 * tz : tz < 0.19 ? 0.12 + tz * 4.6 : 1.13 - tz * 0.65
        const spec = clamp(tx * sun[0] + ty * sun[1] + tz * sun[2])
        let s2 = spec * spec
        s2 *= s2
        s2 *= s2
        const value =
          (k === 10 ? 0.66 : 0.23) + sky * (k === 2 ? 0.82 : 1.0) + rand[a & 32767] * 0.122 + s2 * s2 * 1.96
        r = r * value + 0.38 * rim
        g = g * (value + 0.024) + 0.343 * rim
        b = b * (value + 0.061 + tz * 0.078) + 0.317 * rim
      } else {
        if (k === 11 && abs(x) > 0.078) {
          const u = abs(y)
          if (
            i
              ? (u < 0.028 && z > 0.135 && z < 0.405) || (u < 0.137 && abs(z - 0.295) < 0.026)
              : u < 0.14 && min(abs(z - 0.241 + 0.59 * u), abs(z - 0.342 + 0.59 * u)) < 0.024
          ) {
            r = 0.91
            g = 0.798
            b = 0.572
          }
        }
        const edge = 0.16 * diff + 0.15 * rim * diff,
          cloth = k === 4 ? 0.86 : 1
        const v1 = (0.665 + Z * 0.186 + 0.73 * diff + 0.13 * abs(X) + rand[(a * 5) & 32767] * 0.124) * cloth
        r = r * v1 + edge
        g = g * (v1 + 0.039) + edge * 0.79
        b = b * (v1 + 0.062) + edge * 0.5
      }
      rv[j + 3] = r * 259 * level
      rv[j + 4] = g * 264 * level
      rv[j + 5] = b * 264 * level + 4
    }
    for (let a = 0; a < ix.length; a += 3)
      triangle(ix[a] * 6, ix[a + 1] * 6, ix[a + 2] * 6, role ? 5 : v[ix[a] * 12 + 11])
  }
  return (f, moving) => {
    playing = moving
    const width = playing ? 576 : 896
    if (w !== width) {
      w = tile.width = width
      h = tile.height = (w * 9) / 16
      zbuf = new Float32Array(w * h)
    }
    zbuf.fill(99)
    const [sc, tx, ty] = f.frame
    ctx.drawImage(art[f.set], w * (0.5 - (0.5 + tx) / sc), h * (0.5 - (0.5 - ty) / sc), w / sc, h / sc)
    ctx.beginPath()
    const point = (m, x, y, z) => {
      const v = at(m, x, y, z),
        p = proj(f.proj, v[0] + 0.7 * v[2], v[1] - 0.76 * v[2], 0.003)
      return [p[0] * w, p[1] * h]
    }
    for (let a of f.items) {
      const thick = {
        thigh: 0.105,
        calf: 0.072,
        upper: 0.08,
        lower: 0.067,
        boot: 0.109,
        coat: 0.207,
        smock: 0.229,
        skirt: 0.193,
        helm: 0.137,
        helmB: 0.136,
        hood: 0.137,
        cap: 0.14,
        heater: 0.285,
        buckler: 0.197,
        cross: 0.285,
        commission: 0.02,
        sword: 0.02,
        rebated: 0.02,
        shaft: 0.023,
        mace: 0.072,
      }[a.part]
      if (!thick) continue
      let [x, y] = point(a.m, 0, 0, 0),
        [xx, yy] = point(a.m, 0, 0, a.part === 'coat' ? 0.474 : thick < 0.106 ? 0.9 : 0),
        r = (thick * w) / f.width
      ctx.moveTo((x + xx) / 2, (y + yy) / 2)
      ctx.ellipse(
        (x + xx) / 2,
        (y + yy) / 2,
        hypot(xx - x, yy - y) * 0.54 + r,
        r * 0.81,
        Math.atan2(yy - y, xx - x),
        0,
        pi * 2,
      )
    }
    ctx.fillStyle = 'rgba(19,20,26,.34)'
    ctx.fill()
    for (const item of f.items)
      if (item.part === 'coat' && item.m[11] < 0.39) {
        const [x, y] = point(item.m, 0, 0, 0.255)
        ctx.beginPath()
        ctx.ellipse(x, y, w * 0.118, h * 0.035, 0, 0, 2 * pi)
        ctx.fill()
      }
    for (let k = 0; k < 8; k += 2) {
      const [x, y] = proj(f.proj, f.feet[k], f.feet[k + 1], 0)
      ctx.beginPath()
      ctx.ellipse(x * w, y * h, w * 0.046, h * 0.015, 0, 0, pi * 2)
      ctx.fill()
    }
    buf = ctx.getImageData(0, 0, w, h)
    px = buf.data
    for (const item of f.items) render(item, f)
    ctx.putImageData(buf, 0, 0)
    view.drawImage(tile, 0, 0, stage.width, stage.height)
    return true
  }
}
