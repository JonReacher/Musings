const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } })
    p.setDefaultTimeout(60000)
    p.on('pageerror', (e) => console.log(e))
    const click = (id) => p.locator('#' + id).evaluate((el) => el.click())
    await p.goto('http://localhost:3000')
    await click('skip')
    await click('log')
    await click('visitPoster')
    await p.waitForSelector('#shop.reading[data-station="9"]')
    await click('shut')
    await p.screenshot({ path: '/tmp/wall.png' })
    await p.keyboard.press('e')
    await p.waitForSelector('#shop.reading[data-station="9"]')
    await p.screenshot({ path: '/tmp/readposter.png' })
    await click('shut')
    await click('log')
    await click('visit0')
    await p.waitForSelector('#shop.reading[data-station="0"]')
    await click('batch3')
    await click('ref0')
    await p.waitForSelector('#working', { state: 'detached' })
    const shop = await p.evaluate(
      () => JSON.parse(localStorage.getItem('makers-career-v2')).shop,
    )
    assert.equal(shop.stock[1], 9)
    assert.equal(shop.lots[1].length, 9)
    console.log('Poster and batch passed')
  } finally {
    await b.close()
  }
})()
