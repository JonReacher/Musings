const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, visit, startCareer, seed } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
  })
  try {
    const page = await browser.newPage({reducedMotion:'reduce', viewport: { width: 1280, height: 720 }, deviceScaleFactor: .5 })
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    const data = { ...career(), version: 14, count: 1, skill: 1 }
    data.shop.xp = 120
    data.shop.serial = 3
    data.shop.items = [1, 2, 1].map((guard, i) => ({
      id: i + 1, type: 0, parts: [1, guard, 1, 1], tier: 1, m: 16, name: 'Sword', value: 50,
    }))
    await page.addInitScript(() => {
      localStorage.setItem('makers-workshop-graphics', 'low')
      localStorage.setItem('makers-sound', 'off')
      window.__THREE_DEVTOOLS__ = new EventTarget()
      window.transfers = 0
      window.plans = 0
      window.stockReads = window.stockActive = window.stockPeak = 0
      window.portraitLights = []
      const hold = new Promise(resolve => { window.release = resolve })
      __THREE_DEVTOOLS__.addEventListener('observe', ({ detail: renderer }) => {
        if (renderer.domElement?.id !== 'scene') return
        const draw = renderer.render.bind(renderer)
        renderer.render = (scene,camera) => {
          // Compare the live mesh, including head, fittings and mark, after a
          // batch of offscreen draws. A different geometry id is immaterial.
          const model = scene.children[0]
          const light = () => model.children.find(m => m.material?.uniforms?.sun).material.uniforms.sun.value
          window.shape = () => [
            light(), model.position.toArray(), model.scale.toArray(), model.rotation.toArray(),
            ...model.children.filter(m => m.visible).map(m =>
              [m.geometry.attributes.position.count,m.material.id,...m.position.toArray(),...m.scale.toArray()]),
          ]
          if (!renderer.getRenderTarget()) window.selected = window.shape()
          else if (document.querySelector('#atelier.inventory:not([hidden])')) window.portraitLights.push(light())
          return draw(scene,camera)
        }
        const read = renderer.readRenderTargetPixelsAsync.bind(renderer)
        renderer.readRenderTargetPixelsAsync = async (...args) => {
          const first = ++window.transfers === 1
          if (args[0].width === 1280) window.plans++
          const stock = document.querySelector('#atelier.inventory:not([hidden])')
          if (stock) {
            window.stockReads++
            window.stockPeak = Math.max(window.stockPeak, ++window.stockActive)
          }
          try {
            const pixels = await read(...args)
            if (first || stock && window.holdStock) await hold
            return pixels
          } finally { if (stock) window.stockActive-- }
        }
      })
    })
    await startCareer(page,data)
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
    console.log('Delayed portraits, skipped designs, shared images, stock selection and cache reuse passed')

    // A full rack must not submit a read for every piece. Scroll, then switch
    // to another family without losing either the selected model or the cache.
    data.shop.xp = 2200
    data.shop.serial = 48
    data.shop.shift.goods[0] = 10
    data.shop.items = Array.from({length:data.shop.serial}, (_,i) => ({
      ...data.shop.items[0], id:i+1, wear:i/100,
      ...(i%2 ? {type:1, name:'Axe', parts:[1,1,1]} : {}),
    }))
    await seed(page,data)
    await page.evaluate(() => window.release())
    await page.click('#bag')
    const ready = async index => {
      await page.waitForSelector('[data-stock="'+index+'"].lit img[src]')
      await page.waitForFunction(() => !document.querySelector('.stockRow img[data-portrait]') && !window.stockActive)
      assert.deepEqual(await page.evaluate(() => window.shape()), await page.evaluate(() => window.selected))
      return page.locator('.stockRow.lit img').getAttribute('src')
    }
    const firstView = await ready(0)
    assert(await page.locator('.stockRow img[data-shelf]').count() >= 38)
    await page.click('[data-stock="35"]')
    assert.notEqual(await ready(35), firstView)
    await page.click('[data-stock="0"]')
    assert.equal(await ready(0), firstView)
    await page.click('[data-tool-stock="0"]')
    await page.waitForSelector('.toolLot.lit')
    await page.locator('#light').evaluate(input => {
      input.value = '30'
      input.dispatchEvent(new Event('input'))
    })
    await page.locator('[data-stock="18"]').scrollIntoViewIfNeeded()
    await page.waitForSelector('[data-stock="18"] img[src]')
    assert.deepEqual(await page.evaluate(() => window.shape()), await page.evaluate(() => window.selected))
    assert(await page.evaluate(() => window.selected[0] > 0 && window.portraitLights.every(l => l === 0)))
    assert.equal(await page.evaluate(() => window.stockPeak), 2)

    // Leave while the first two reads are held. Finishing them at the anvil
    // must not draw another row or change the model under the hammer.
    await seed(page,data)
    await page.evaluate(() => { window.holdStock = true })
    await page.click('#bag')
    await page.waitForFunction(() => window.stockActive === 2)
    await visit(page,3)
    await page.click('[data-family="0"]')
    for (let i = 0; i < 4; i++) await page.click('[data-pattern="1"]')
    await page.click('#makeA')
    await page.waitForSelector('#anvil')
    const atAnvil = await page.evaluate(() => window.shape())
    await page.evaluate(() => window.release())
    await page.waitForFunction(() => !window.stockActive)
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))
    assert.equal(await page.evaluate(() => window.stockReads), 2)
    assert.deepEqual(await page.evaluate(() => window.shape()), atAnvil)
    assert.deepEqual(errors, [])
    console.log('Visible rows, two simultaneous reads, live selection and interrupted inventory passed')
  } finally { await browser.close() }
})()
