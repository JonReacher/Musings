const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { startCareer, seed, openForge, resumeWork } = require('./career-fixture.cjs')
const { hammer, heat } = require('./quench.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: .5 })
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', msg => {
      if (/Using spare forge tools|THREE.WebGLProgram: Shader Error/.test(msg.text())) errors.push(msg.text())
    })
    const models = new Set()
    page.on('response', response => {
      const file = new URL(response.url()).pathname.split('/').at(-1)
      if (response.ok() && file.endsWith('.glb')) models.add(file)
    })
    await page.addInitScript(() => {
      localStorage.setItem('makers-workshop-graphics', 'low')
      localStorage.setItem('makers-sound', 'off')
    })
    const shop = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')).shop)
    const anvil = '#anvil .work canvas[data-station="anvil"]'
    const wheel = '#grind .scene canvas[data-station="wheel"]'
    async function scene(selector, pattern, section, contact) {
      await page.waitForSelector(selector + '[data-section="' + section + '"]' +
        (contact === undefined ? '' : '[data-contact="' + contact + '"]'))
      const view = page.locator(selector)
      assert.equal(await view.getAttribute('data-type'), '0')
      assert.equal(await view.getAttribute('data-pattern'), String(pattern))
      assert(await view.evaluate(canvas => {
        const dialog = canvas.closest('dialog')
        return dialog.scrollHeight <= dialog.clientHeight + 1 && dialog.scrollWidth <= dialog.clientWidth + 1
      }), 'Keep the work and controls visible at 1280 × 720')
      return view
    }

    // Hide the caption so that a text change alone cannot pass the comparison.
    const picture = view => view.screenshot({ style: '.forgeLabel, #grind .pitch { visibility: hidden !important }' })
    // Keep the camera, tier, fittings and selected zone fixed. A generic
    // blank would give us the same picture for both of these drawings.
    async function startSword(pattern) {
      await openForge(page)
      await page.click('[data-family="0"]')
      for (const n of [pattern, 1, 1, 1]) await page.click('[data-pattern="' + n + '"]')
      await page.click('#makeA')
      assert.deepEqual((await shop()).pending[0].parts, [pattern, 1, 1, 1])
      return picture(await scene(anvil, pattern, 0))
    }
    await startCareer(page)
    const straight = await startSword(1)
    assert(models.has('anvil.glb') && models.has('grinding-wheel.glb'), 'Both tools should load in River Gate')
    await seed(page)
    const curved = await startSword(6)
    assert(!straight.equals(curved), 'Switching blade drawings left the same image on the anvil')
    await page.keyboard.press('3')
    const tip = await scene(anvil, 6, 2)
    assert(!curved.equals(await picture(tip)), 'The tip did not move under the hammer')
    await hammer(page)
    await heat(page)
    const ready = await scene(wheel, 6, 0, false)
    const raised = await picture(ready)
    const paid = await shop()
    assert.equal(paid.pending[0].stage, 'grind')
    await page.keyboard.down('Space')
    const grinding = await scene(wheel, 6, 0, true)
    assert(!raised.equals(await picture(grinding)), 'Wheel contact did not change the picture')
    await page.evaluate(() => window.dispatchEvent(new Event('blur')))
    await page.keyboard.up('Space')
    await scene(wheel, 6, 0, false)
    assert.match(await page.innerText('#grind [role=status]'), /interrupted/)
    await page.reload()
    await resumeWork(page)
    await scene(wheel, 6, 0, false)
    assert.deepEqual((await shop()).pending, paid.pending)

    // A rushed tip leaves an extra pass available from Inventory. This
    // route no longer has any pending piece from which to infer the blade.
    for (const section of [0, 1, 2]) {
      await scene(wheel, 6, section, false)
      await page.locator('#grind').evaluate((dialog, i) => {
        const now = performance.now()
        function key(type, key, ms) {
          const event = new KeyboardEvent(type, { key, bubbles: true })
          Object.defineProperty(event, 'timeStamp', { value: now + ms })
          dialog.dispatchEvent(event)
        }
        for (let n = 0; n < 3; n++) key('keydown', i === 1 ? 'ArrowLeft' : 'ArrowRight', 0)
        key('keydown', ' ', 0)
        key('keyup', ' ', i === 2 ? 120 : 1600)
      }, section)
    }
    assert.match(await page.innerText('#grind .redo'), /Tip/)
    await page.click('#grind .accept')
    await page.click('#leave')
    await page.click('#bag')
    await page.click('#regrind')
    await scene(wheel, 6, 2, false)
    const stock = await shop()
    assert.equal(stock.pending.length, 0)
    assert.deepEqual(stock.items[0].parts, paid.pending[0].parts)
    await page.click('#grind .setAside')
    assert.deepEqual((await shop()).items, stock.items)
    assert.deepEqual(errors, [])
    console.log('Two blade drawings, anvil zones, wheel contact, interruption, reload and stock regrind passed')
  } finally {
    await browser.close()
  }
})()
