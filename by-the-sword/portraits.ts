import { shortBlade } from './craft'
import * as T from 'three'
import { appearance } from './provenance'
import { displayTool, sun, sword, style } from './sword'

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

type StockPreview = () => { tool?: number, type?: number } | undefined
type Row = { paint: (node: HTMLImageElement) => Promise<void> | undefined, preview: StockPreview }

// Large inventories share a single rotatable model. Submit only the visible
// rows, at most two reads at once. Restore the current selection before the
// next paint or input, never in the asynchronous readback callback.
function stockShelf() {
  // Inventory builds the rack as one HTML string. In the next microtask
  // bind each deferred request to its actual row. Replacing the list then
  // releases the old requests along with their image elements.
  const jobs = new WeakMap<HTMLImageElement, Row>()
  const visible = new Set<HTMLImageElement>()
  const batch: Row[] = []
  let observer: IntersectionObserver, cleanup: MutationObserver
  let pending = 0, scheduled = false
  const shelf = '#atelier.inventory:not([hidden])'
  function schedule() {
    if (scheduled || pending >= 2 || !visible.size) return
    scheduled = true
    requestAnimationFrame(draw)
  }
  function draw() {
    scheduled = false
    if (!visible.size) return
    const position = sword.position.clone(), rotation = sword.rotation.clone(), scale = sword.scale.clone()
    let restore: StockPreview | undefined
    for (const node of visible) {
      if (pending >= 2) break
      visible.delete(node)
      if (!node.isConnected || !node.closest(shelf)) continue
      const job = jobs.get(node)!
      observer.unobserve(node)
      jobs.delete(node)
      delete node.dataset.shelf
      const read = job.paint(node)
      if (read) {
        restore = job.preview
        pending++
        read.finally(() => { pending--; schedule() })
      }
    }
    const item = restore?.()
    if (!item) return
    sword.position.copy(position)
    sword.rotation.copy(rotation)
    sword.scale.copy(scale)
    if (item.tool != null) return displayTool(item.tool)
    const d = appearance(item)
    style(d.f, d.m, d.initials, d.wear, d.parts, d.type, d.values, d.treatment)
  }
  function observe() {
    const root = document.querySelector(shelf)
    observer ??= new IntersectionObserver(entries => {
      for (const entry of entries) {
        const node = entry.target as HTMLImageElement
        if (entry.isIntersecting && jobs.has(node)) visible.add(node)
        else visible.delete(node)
      }
      schedule()
    })
    const clear = () => { observer.disconnect(); visible.clear(); cleanup.disconnect() }
    cleanup ??= new MutationObserver(() => { if (!document.querySelector(shelf)) clear() })
    clear()
    if (root) {
      cleanup.observe(root, { attributeFilter: ['hidden', 'class'] })
      for (const node of root.querySelectorAll<HTMLImageElement>('img[data-shelf]')) {
        jobs.set(node, batch[Number(node.dataset.shelf)])
        observer.observe(node)
      }
    }
    batch.length = 0
  }
  return (row: Row) => {
    if (!batch.length) queueMicrotask(observe)
    return '<img alt="" data-shelf="' + (batch.push(row) - 1) + '">'
  }
}

export function portraits(renderer: T.WebGLRenderer, scene: T.Scene) {
  const cache = new Map<string, string>()
  const pending = new Map<string, number>()
  const lazyRow = stockShelf()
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
      const root = journal ? ':is(#shop.reading:not([hidden]), #setBook[open], #proofHearth[open], #ironHouse[open], #sketchBook[open], #echoBook[open])' : '#atelier:not([hidden])'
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
  function request(key: string, item, slot: number, values: number[] | undefined, immediate: boolean) {
    let transfer: Promise<void> | undefined
    if (immediate && queue.has(key)) {
      // Stock needs the same image. Submit before restoring the live model.
      transfer = queue.get(key)!.submit()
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
      if (immediate) transfer = submit()
      else {
        queue.set(key, { submit, slot })
        if (!scheduled) requestAnimationFrame(next)
        scheduled = true
      }
    }
    return transfer
  }
  return (item, slot = -1, journal = false, preview?: StockPreview) => {
    const values = slot === -2 ? item.plan?.values : appearance(item).values
    const key = JSON.stringify([item.type, item.parts, item.wear, item.m, item.initials, item.f, slot, values, item.treatment])
    const cached = cache.get(key)
    if (cached) {
      cache.delete(key)
      cache.set(key, cached)
      return '<img alt="" src="' + cached + '">'
    }
    const immediate = !journal && slot === -1
    if (preview && immediate && typeof IntersectionObserver !== 'undefined') return lazyRow({
      preview, paint(node) {
        const cached = cache.get(key)
        if (cached) { node.src = cached; return }
        // Scrolling an unvisited shelf after moving the gallery light must
        // still produce the same standard portrait as opening a fresh rack.
        const light = sun.value
        try {
          sun.value = 0
          const transfer = request(key, item, slot, values, true)
          node.dataset.portrait = String(pending.get(key))
          return transfer
        } finally { sun.value = light }
      },
    })
    request(key, item, slot, values, immediate)
    return '<img alt="" data-portrait="' + pending.get(key) + '">'
  }
}
