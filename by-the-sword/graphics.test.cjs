const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { legacyOpening, workshopUrl } = require('./career-fixture.cjs')

// Only override the adapter label used to pick a preset. The scene, WebGL
// context, shader compilation and render targets are the real ones.
function observe() {
  const key = 'makers-workshop-graphics'
  if (!localStorage.getItem(key)) localStorage.setItem(key, 'high')
  localStorage.setItem('makers-sound', 'off')
  const getParameter = WebGL2RenderingContext.prototype.getParameter
  WebGL2RenderingContext.prototype.getParameter = function (parameter) {
    if (this.canvas.id === 'scene' && parameter === 0x9246) // UNMASKED_RENDERER_WEBGL
      return localStorage.getItem(key) === 'low' ? 'SwiftShader Device' : 'Intel(R) UHD Graphics 620'
    return getParameter.call(this, parameter)
  }
  window.__THREE_DEVTOOLS__ = new EventTarget()
  __THREE_DEVTOOLS__.addEventListener('observe', ({ detail: renderer }) => {
    if (renderer.domElement?.id !== 'walkCanvas') return
    const draw = renderer.render.bind(renderer)
    renderer.render = (scene, camera) => {
      draw(scene, camera)
      if (!scene.fog || !camera.isPerspectiveCamera) return
      window.view = { scene, hdr: !!renderer.getRenderTarget() }
    }
  })
}

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 620 } })
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
    await page.addInitScript(observe)
    await legacyOpening(page)
    await page.goto(workshopUrl())

    async function loaded(detailed, hdr, budget, fallback = false) {
      await page.waitForSelector('#shop:not(.reading):not([hidden]) #walkCanvas')
      await page.waitForFunction(detail => window.view && (!detail || view.scene.getObjectByName('Gritstone')), detailed && !fallback)
      const info = await page.evaluate(() => {
        const canvas = document.querySelector('#walkCanvas')
        const hood = view.scene.getObjectByName('Iron hood')
        return { hdr: view.hdr, buffer: [canvas.width, canvas.height], size: [canvas.clientWidth, canvas.clientHeight],
          contacts: view.scene.getObjectByName('Workshop contacts')?.geometry.index.count,
          hood: hood.visible && hood.children.length > 0, arch: !!view.scene.getObjectByName('Gritstone'),
          model: performance.getEntriesByType('resource').some(r => r.name.endsWith('/workshop.glb')) }
      })
      assert.equal(info.hdr, hdr)
      assert.equal(info.model, detailed)
      assert.equal(info.arch, detailed && !fallback)
      assert.equal(info.hood, !detailed || fallback)
      const [w, h] = info.size
      const ratio = Math.min(1, Math.sqrt(budget / (w * h)))
      assert.deepEqual(info.buffer, [Math.floor(w * ratio), Math.floor(h * ratio)])
      assert(info.contacts > 0)
      return info.contacts
    }
    async function change(from, to) {
      await page.locator('#help').evaluate(button => button.click())
      assert.equal(await page.inputValue('#graphics'), from)
      await page.selectOption('#graphics', to)
      assert.equal(await page.evaluate(() => localStorage.getItem('makers-workshop-graphics')), to)
      assert.match(await page.innerText('#graphicsStatus'), /reload/i)
      await page.reload()
    }
    await loaded(true, true, 3300000)
    await page.screenshot({ path: '/tmp/river-gate-high.png', timeout: 60000 })
    // The model can arrive intact while a separate material image fails.
    const brokenMaps = /\/textures\/(wood_normal|rock_diff|rock_nor_gl)\.jpg$/
    await page.route(brokenMaps, route =>
      route.fulfill({ status: 200, contentType: 'image/jpeg', body: 'Incomplete JPEG' }))
    await change('high', 'medium')
    const withPottery = await loaded(true, false, 1650000)
    const replacements = await page.evaluate(() => {
      const pixel = map => Array.from(map.image.getContext('2d').getImageData(0, 0, 1, 1).data)
      const stone = view.scene.getObjectByName('Gritstone').material
      const timber = view.scene.children.find(o => o.material?.normalMap?.image?.width === 1).material
      return [pixel(stone.map), pixel(stone.normalMap), pixel(timber.normalMap)]
    })
    assert.deepEqual(replacements, [[188, 180, 172, 255], [128, 128, 255, 255], [128, 128, 255, 255]])
    await page.unroute(brokenMaps)
    // A corrupt optional model must still leave a complete lit hearth.
    await page.route('**/textures/workshop.glb', route =>
      route.fulfill({ status: 200, contentType: 'model/gltf-binary', body: 'Incomplete GLB' }), { times: 1 })
    const retained = page.waitForEvent('console', msg => msg.text().includes('retaining iron hood'))
    await page.reload()
    await retained
    const withoutPottery = await loaded(true, false, 1650000, true)
    assert.equal(withPottery - withoutPottery, 2 * 6, 'Skip both pottery contact quads on a failed load')
    await change('medium', 'low')
    await loaded(false, false, 240000)
    await page.setViewportSize({ width: 1280, height: 720 })
    await change('low', 'auto')
    await loaded(false, false, 610000)

    // Exercise the active camera path with deterministic 50 ms callback
    // intervals. Hardware frame timing is measured separately.
    const result = await page.evaluate(async () => {
      const room = view.scene, canvas = document.querySelector('#walkCanvas')
      const pixels = () => canvas.width * canvas.height
      const size = () => [canvas.clientWidth, canvas.clientHeight]
      const before = size()
      const request = requestAnimationFrame.bind(window)
      let time = performance.now(), previous
      window.requestAnimationFrame = cb => request(now => {
        if (previous !== now) { time += 50; previous = now }
        cb(time)
      })
      const frames = async n => { while (n--) await new Promise(requestAnimationFrame) }
      const turn = type => canvas.dispatchEvent(new KeyboardEvent(type, { key: 'ArrowRight', bubbles: true }))
      turn('keydown')
      await frames(8)
      document.querySelector('#help').click()
      await frames(2)
      document.querySelector('#close').click()
      await frames(2)
      turn('keydown')
      await frames(8)
      const resumed = pixels()
      await frames(7)
      turn('keyup')
      return { sameRoom: room === view.scene, before, after: size(), resumed, slowed: pixels() }
    })
    assert(result.sameRoom)
    assert.deepEqual(result.before, result.after)
    assert(result.resumed > 605000 && result.resumed <= 610000)
    assert(result.slowed > 465000 && result.slowed <= 470000)
    await page.addInitScript(() => {
      const getExtension = WebGL2RenderingContext.prototype.getExtension
      WebGL2RenderingContext.prototype.getExtension = function (name) {
        if (this.canvas.id === 'scene' && name === 'WEBGL_debug_renderer_info') return null
        return getExtension.call(this, name)
      }
    })
    await page.reload()
    await loaded(false, false, 610000)
    assert.deepEqual(errors, [])
    console.log('Workshop graphics, HDR, preset reload, interrupted motion and live resolution passed')
  } finally { await browser.close() }
})()
