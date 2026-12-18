const { chromium } = require('playwright')
const assert = require('node:assert/strict')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ deviceScaleFactor: 0.35 })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('response', r => {
      if (r.status() >= 400) errors.push(r.url())
    })
    page.setDefaultTimeout(90000)
    await page.goto(process.env.MAKERS_URL || 'http://localhost:3000')
    await page.waitForSelector('#shop.reading #brief0')
    await page.evaluate(() => document.fonts.ready)
    const tab = name => page.locator('.deskNav').getByRole('button', { name }).click()
    const fits = async selector => {
      const inside = await page.locator(selector).evaluate(el => {
        const r = el.getBoundingClientRect()
        return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight &&
          el.scrollWidth <= el.clientWidth + 1
      })
      assert(inside, selector + ' should fit ' + JSON.stringify(page.viewportSize()))
    }
    for (const [width,height] of [[1280,800],[960,620],[390,844],[320,568],[740,360]]) {
      await page.setViewportSize({ width, height })
      await tab('Overview')
      for (const selector of ['#desk','#funds','.deskNav','.scrollDesk','#shut']) await fits(selector)
      assert.equal(await page.locator('#desk .resources .materialIcon').count(), 9)
      await tab('Stations')
      await page.waitForSelector('#page1[aria-current=page]')
      assert(await page.locator('#visit3').evaluate(el => {
        const rect = el.getBoundingClientRect()
        return el.contains(document.elementFromPoint(rect.x + rect.width/2, rect.y + rect.height/2))
      }))
      await tab('Inventory')
      await fits('.scrollDesk')
      await tab('Perks')
      await fits('.scrollDesk')
    }
    await page.setViewportSize({ width: 960, height: 680 })
    await page.click('#shut')
    await page.waitForSelector('#walk0')
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
    const bounds = await page.locator('.pin:visible').evaluateAll(pins =>
      pins.map(pin => pin.getBoundingClientRect().toJSON()))
    for (const [i, a] of bounds.entries()) {
      assert(a.left >= 0 && a.right <= 960)
      for (const b of bounds.slice(i+1)) {
        assert(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)
      }
    }
    await page.keyboard.press('j')
    await page.click('#brief0')
    assert.equal(await page.innerText('#balance'), '5 silver')
    assert.deepEqual(errors, [])
    console.log('Journal tabs, resources, station labels and accepting the first brief passed')
  } finally {
    await browser.close()
  }
})()
