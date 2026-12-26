const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, workshopUrl, visit } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: .5 })
    page.setDefaultTimeout(60000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    const data = { ...career(), version: 14, count: 1, skill: 1 }
    data.shop.xp = 120
    data.shop.serial = 3
    data.shop.items = [1, 2, 1].map((guard, i) => ({
      id: i + 1, type: 0, parts: [1, guard, 1, 1], tier: 1, m: 16, name: 'Sword', value: 50,
    }))
    await page.addInitScript(save => {
      localStorage.setItem('makers-career-v2', JSON.stringify(save))
      localStorage.setItem('makers-workshop-graphics', 'low')
      localStorage.setItem('makers-sound', 'off')
      window.__THREE_DEVTOOLS__ = new EventTarget()
      window.transfers = 0
      window.plans = 0
      const hold = new Promise(resolve => { window.release = resolve })
      __THREE_DEVTOOLS__.addEventListener('observe', ({ detail: renderer }) => {
        if (renderer.domElement?.id !== 'scene') return
        const read = renderer.readRenderTargetPixelsAsync.bind(renderer)
        renderer.readRenderTargetPixelsAsync = async (...args) => {
          const first = ++window.transfers === 1
          if (args[0].width === 1280) window.plans++
          const pixels = await read(...args)
          if (first) await hold
          return pixels
        }
      })
    }, data)
    await page.goto(workshopUrl())
    const click = selector => page.locator(selector).evaluate(b => b.click())
    // Display queues the images. Inventory now opens the live viewer directly.
    // Close Display on arrival, before the next animation frame can submit a read.
    await page.evaluate(() => {
      const observer = new MutationObserver(() => {
        if (!document.querySelector('#shop.reading[data-station="12"] .stockLine img')) return
        observer.disconnect()
        document.querySelector('#shut').click()
        window.leftDisplay = true
      })
      observer.observe(document.querySelector('#desk'), { childList: true, subtree: true })
    })
    await click('#bench')
    await click('#visitDisplay')
    await page.waitForFunction(() => window.leftDisplay)
    await page.evaluate(() => new Promise(requestAnimationFrame))
    assert.equal(await page.evaluate(() => window.transfers), 0)
    await visit(page, 'Display')
    await page.waitForFunction(() => window.transfers === 1)
    await page.getByRole('button', { name: 'Inspect stock', exact: true }).click()
    // The second guard should load even while the first one is held back.
    await page.waitForSelector('[data-stock="1"] img[src]')
    await click('[data-stock="1"]')
    assert.equal(await page.locator('.stockRow img[data-portrait]').count(), 2)
    await page.evaluate(() => window.release())
    await page.waitForFunction(() => !document.querySelector('.stockRow img[data-portrait]'))
    const urls = await page.locator('.stockRow img').evaluateAll(async images => {
      await Promise.all(images.map(image => image.decode()))
      return images.map(image => image.naturalWidth === 224 && image.naturalHeight === 128 && image.src)
    })
    assert(urls.every(Boolean))
    assert.equal(urls[0], urls[2])
    assert.notEqual(urls[0], urls[1])
    assert.equal(await page.locator('[data-stock="1"].lit').count(), 1)
    await click('#leave')
    await visit(page, 3)
    // Pick four parts between paints. Only the last design should be drawn.
    await page.evaluate(() => {
      if (!document.querySelector('[data-family="0"].lit')) document.querySelector('[data-family="0"]').click()
      for (let i = 0; i < 4; i++) document.querySelector('[data-pattern="1"]').click()
    })
    await page.waitForFunction(() => !document.querySelector('#atelier img[data-portrait]'))
    const size = await page.locator('#drawing img').evaluate(async image => {
      await image.decode()
      return [image.naturalWidth, image.naturalHeight, window.plans]
    })
    assert.deepEqual(size, [1280, 720, 1])
    const count = await page.evaluate(() => window.transfers)
    await click('#leave')
    await click('#bag')
    await click('#manageInventory')
    assert.deepEqual(await page.locator('.stockLine img').evaluateAll(images => images.map(i => i.src)), urls)
    assert.equal(await page.evaluate(() => window.transfers), count)
    assert.deepEqual(errors, [])
    console.log('Delayed portraits, skipped designs, shared images, stock selection and cache reuse passed')
  } finally { await browser.close() }
})()
