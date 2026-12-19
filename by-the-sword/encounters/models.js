import { abs, max } from './math.js'
function loadPic(src) {
  return new Promise((resolve, rej) => {
    let im = new Image()
    im.onload = () => resolve(im)
    im.onerror = rej
    im.src = src
  })
}
// Each part stores quantised position, normal, UV and colour/material
// columns, followed by delta-encoded indices. Keep raw assets outside app.js.
async function readMesh(url) {
  const meshes = {}
  const response = await fetch(url)
  if (!response.ok) throw Error('Missing fighters')
  const buf = await new Response(response.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()
  const b = new DataView(buf)
  let p = 0
  while (p < buf.byteLength) {
    let name = '',
      len = b.getUint8(p++)
    for (let i = 0; i < len; i++) name += String.fromCharCode(b.getUint8(p++))
    const n = b.getUint32(p, true),
      size = b.getUint32(p + 4, true)
    p += 8
    const v = new Float32Array(n * 12),
      ix = new Uint16Array(size)
    for (let j = 0; j < 12; j++)
      for (let i = j; i < n * 12; i += 12) {
        if (j < 3 || j === 6 || j === 7) {
          v[i] = b.getInt16(p, true) / (j < 3 ? 23000 : 10000)
          p += 2
        } else if (j < 6) v[i] = b.getInt8(p++) / 125
        else v[i] = b.getUint8(p++) / (j < 11 ? 255 : 1)
      }
    for (let j = 0, idx = 0; j < size; j++) {
      idx += b.getInt16(p, true)
      ix[j] = idx
      p += 2
    }
    meshes[name] = { v, ix }
  }

  const arm = meshes.sword.v
  for (let i = 0; i < arm.length; i += 12)
    if (arm[i + 11] === 6 && arm[i + 8] < 0.25) {
      arm[i + 8] = 0.138
      arm[i + 9] = 0.36
      arm[i + 10] = 0.196
    }
  const dull = arm.slice()
  for (let i = 0; i < dull.length; i += 12)
    if (dull[i + 2] > 0.87) {
      dull[i] = Math.sign(dull[i]) * max(abs(dull[i]), 0.006)
      dull[i + 1] *= 1.55
    }
  meshes.rebated = { v: dull, ix: meshes.sword.ix }
  return meshes
}
const backgrounds = ['marl-ford', 'blackthorn-wood', 'tanners-lane']
export async function loadScene(base, sets, weapon) {
  const art = []
  const [meshes] = await Promise.all([
    readMesh(base + 'fighters.bin'),
    ...sets.map(async (i) => {
      art[i] = await loadPic(base + backgrounds[i] + '.webp')
    }),
  ])
  if (weapon) meshes.commission = weapon
  return { meshes, art }
}
