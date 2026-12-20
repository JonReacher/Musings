const { chromium } = require('playwright')
const assert = require('node:assert/strict')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ deviceScaleFactor:0.35, viewport: { width: 960, height: 680 } })
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror', error => errors.push(error))
    const click = selector => page.locator(selector).evaluate(b => b.click())
    const cursor = () => page.locator('#walkCanvas').evaluate(c => getComputedStyle(c).cursor)
    await require('./career-fixture.cjs').legacyOpening(page)
    await page.goto(require('./career-fixture.cjs').workshopUrl(process.env.GAME_URL || 'http://localhost:3000'))
    await click('#shut')

    await page.mouse.move(400, 300)
    assert.equal(await cursor(), 'none')
    assert.equal(await page.isVisible('#aim'), false)
    assert.equal(await page.locator('#walk0').evaluate(el => getComputedStyle(el).cursor), 'none')
    // A stationary mouse at the edge keeps turning past the first frame.
    await page.mouse.move(959,300)
    const pin=()=>page.locator('#walk0').evaluate(el=>el.style.left)
    const initial=await pin()
    await page.waitForFunction(left=>document.querySelector('#walk0').style.left!==left,initial)
    await page.keyboard.down('Alt')
    assert.notEqual(await cursor(), 'none')
    await page.keyboard.up('Alt')
    await page.mouse.move(410, 305)
    assert.notEqual(await cursor(), 'none')
    await page.keyboard.press('Alt')
    assert.equal(await cursor(), 'none')
    await page.keyboard.press('j')
    assert.notEqual(await cursor(), 'none')
    console.log('Mouse steering, Alt and journal cursor passed')
    assert.equal(await page.locator('#loadSmith').count(),0)
    await require('./career-fixture.cjs').seed(page)
    await require('./career-fixture.cjs').openForge(page)
    for (let i = 0; i < 4; i++) await click('[data-pattern="1"]')
    assert.equal(await page.isEnabled('#makeA'), true)
    await click('#makeA')
    await page.waitForSelector('#anvil')
    assert.deepEqual(errors, [])
    console.log('Isolated fixture and forge entry passed')
  } finally { await browser.close() }
})()
