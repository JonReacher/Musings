import { shortBlade } from './craft'
import * as T from 'three'
import { appearance } from './provenance'
import { sword, style } from './sword'

// Submit each view while the shared model still has this item's parts. Only
// pixel transfer and encoding may continue after the viewer changes weapons.
async function capture(renderer: T.WebGLRenderer, scene: T.Scene, item, slot: number, values?: number[]) {
  const plan = slot === -2
  const parts = plan ? item.parts.map(v => v || 1) : item.parts
  style(item.f || 0, item.m ?? 16, item.initials, item.wear || 0, parts, item.type, values, item.treatment)
  sword.position.set(0, 0, 0)
  sword.scale.setScalar(1)
  const guard = slot === 1 && (item.type === 0 || shortBlade(item.type))
  sword.rotation.set(plan ? 0 : .18, 0, slot < 0 ? -.48 : guard ? 1.28 : -.28, 'ZYX')
  sword.updateMatrixWorld(true)
  const bounds = new T.Box3()
  for (const part of sword.children) {
    if (slot >= 0 && part.userData.slot !== slot) part.visible = false
    if (part.visible) bounds.expandByObject(part)
    if (plan && !item.parts[part.userData.slot]) part.visible = false
  }
  const center = bounds.getCenter(new T.Vector3()), size = bounds.getSize(new T.Vector3())
  const w = plan ? 1280 : slot === -3 ? 896 : 224, h = plan ? 720 : slot === -3 ? 512 : 128
  const k = Math.max(size.x / w, size.y / h) * .59
  const camera = new T.OrthographicCamera(-w*k, w*k, h*k, -h*k, .1, 120)
  camera.position.set(center.x, center.y, 50)
  const target = new T.WebGLRenderTarget(w, h, { samples: 2 })
  target.texture.colorSpace = T.SRGBColorSpace
  const pixels = new Uint8Array(w * h * 4)
  const previous = renderer.getRenderTarget()
  let transfer: Promise<Uint8Array>
  try {
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    transfer = renderer.readRenderTargetPixelsAsync(target, 0, 0, w, h, pixels)
  } finally {
    // The pending read owns its pixel buffer. Release the multisample target
    // now, even if a whole inventory is requested in a single turn.
    renderer.setRenderTarget(previous)
    target.dispose()
  }
  await transfer
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  const image = ctx.createImageData(w, h)
  for (let y = 0; y < h; y++) {
    image.data.set(pixels.subarray(y*w*4, (y+1)*w*4), (h-y-1)*w*4)
  }
  if (plan) {
    for (let i = 0; i < image.data.length; i += 4) {
      image.data[i] = 228
      image.data[i+1] = 201
      image.data[i+2] = 148
    }
  }
  ctx.putImageData(image, 0, 0)
  return canvas.toDataURL()
}

export function portraits(renderer: T.WebGLRenderer, scene: T.Scene) {
  const cache = new Map<string, string>()
  const pending = new Map<string, number>()
  type Request = { submit: () => Promise<void>, slot: number }
  const queue = new Map<string, Request>()
  let serial = 0
  let scheduled = false
  // A player can switch tabs, pick another part or leave before the next
  // frame. Draw the current plan first and skip the pages they passed over.
  async function next() {
    const requests = [...queue].sort(([, a], [, b]) => a.slot - b.slot)
    for (const [key, request] of requests) {
      if (!queue.delete(key)) continue
      const journal = request.slot === -1 || request.slot === -3
      const root = journal ? ':is(#shop.reading:not([hidden]), #setBook[open])' : '#atelier:not([hidden])'
      const selector = root + ' img[data-portrait="' + pending.get(key) + '"]'
      if (!document.querySelector(selector) || document.querySelector('#anvil, #heat, #grind')) {
        pending.delete(key)
        continue
      }
      // A journal walk may resume at once. Keep only one desk read in flight.
      if (journal) await request.submit()
      else void request.submit()
    }
    scheduled = queue.size > 0
    if (scheduled) requestAnimationFrame(next)
  }
  return (item, slot = -1, journal = false) => {
    const values = slot === -2 ? item.plan?.values : appearance(item).values
    const key = JSON.stringify([item.type, item.parts, item.wear, item.m, item.initials, item.f, slot, values, item.treatment])
    const cached = cache.get(key)
    if (cached) {
      cache.delete(key)
      cache.set(key, cached)
      return '<img alt="" src="' + cached + '">'
    }
    const immediate = !journal && slot === -1
    if (immediate && queue.has(key)) {
      // Stock needs the same image. Submit before restoring the live model.
      void queue.get(key)!.submit()
      queue.delete(key)
    }
    if (!pending.has(key)) {
      const id = ++serial
      pending.set(key, id)
      const submit = () => capture(renderer, scene, item, slot, values).then(url => {
        if (cache.size >= 260) cache.delete(cache.keys().next().value!)
        cache.set(key, url)
        // Rebuilt menus can still want this image. A changed selection has
        // a different id and can never receive an older drawing.
        for (const image of document.querySelectorAll<HTMLImageElement>('img[data-portrait="' + id + '"]')) {
          image.src = url
          delete image.dataset.portrait
        }
      }).catch(error => console.warn('Weapon portrait unavailable', error))
        .finally(() => pending.delete(key))
      if (immediate) void submit()
      else {
        queue.set(key, { submit, slot })
        if (!scheduled) requestAnimationFrame(next)
        scheduled = true
      }
    }
    return '<img alt="" data-portrait="' + pending.get(key) + '">'
  }
}
