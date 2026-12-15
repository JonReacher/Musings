const { chromium } = require('playwright')
const assert = require('node:assert/strict')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 680 } })
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror', error => errors.push(error))
    const click = selector => page.locator(selector).evaluate(b => b.click())
    const cursor = () => page.locator('#walkCanvas').evaluate(c => getComputedStyle(c).cursor)
    await page.goto(process.env.GAME_URL || 'http://localhost:3000')
    await click('#shut')

    await page.mouse.move(400, 300)
    assert.equal(await cursor(), 'none')
    assert.equal(await page.isVisible('#aim'), false)
    assert.equal(await page.locator('#walk0').evaluate(el => getComputedStyle(el).cursor), 'none')
    await page.keyboard.down('Alt')
    assert.notEqual(await cursor(), 'none')
    await page.keyboard.up('Alt')
    await page.mouse.move(410, 305)
    assert.equal(await cursor(), 'none')
    await page.keyboard.press('j')
    assert.notEqual(await cursor(), 'none')
    console.log('Mouse steering, Alt and journal cursor passed')
    assert(await page.isVisible('#loadSmith'))
    page.once('dialog', d => d.dismiss())
    await page.click('#loadSmith')
    assert.equal(await page.evaluate(() => localStorage.getItem('makers-slots-09')), null)
    page.once('dialog', d => d.accept())
    await Promise.all([page.waitForEvent('load'), page.click('#loadSmith')])
    const [save, slots] = await page.evaluate(() =>
      ['makers-career-v2', 'makers-slots-09'].map(key => JSON.parse(localStorage.getItem(key))))
    assert.equal(slots.length, 1)
    assert.equal(slots[0].data.shop.xp, 0)
    assert.equal(save.shop.xp, 1000)
    assert.equal(save.silver, 10000)
    assert.deepEqual(save.shop.stock, Array(9).fill(500))
    assert.deepEqual(save.shop.pending, [])
    await click('#later')
    await require('./career-fixture.cjs').openForge(page)
    for (let i = 0; i < 4; i++) await click('[data-pattern="1"]')
    assert.equal(await page.isEnabled('#makeA'), true)
    await click('#makeA')
    await page.waitForSelector('#anvil')
    assert.deepEqual(errors, [])
    console.log('Save cancellation, backup, Smithing 100 load and forge entry passed')
  } finally { await browser.close() }
})()
