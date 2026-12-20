const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await b.newPage({ deviceScaleFactor:0.35, viewport: { width: 1100, height: 760 } })
    const errors = []
    p.on('pageerror', (e) => {
      console.log(e)
      errors.push(e)
    })
    p.setDefaultTimeout(80000)
    const click = async (sel) => {
      await p.locator(sel).evaluate((el) => el.click())
      console.log(sel)
    }
    const shot = (name) => p.screenshot({ path: '/tmp/' + name + '.png' })
    const read = () =>
      p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    await require('./career-fixture.cjs').legacyOpening(p)
    await p.goto(require('./career-fixture.cjs').workshopUrl())
    await click('#visit3')
    await click('#forgeStudio')
    await click('[data-family="3"]')
    assert(!/Ash/.test(await p.innerText('#catalog')))
    await click('#toolsFamily')
    await click('[data-good="1"]')
    assert.equal(await p.locator('[data-batches]').count(),0)
    await shot('horseshoes')
    await click('#makeTools')
    await p.waitForSelector('#working', { state: 'detached' })
    assert.equal((await read()).shop.shift.goods[1], 4)
    assert.equal((await read()).shop.stock[2], 3)
    assert.equal((await read()).silver, 0)
    await p.setViewportSize({ width: 390, height: 844 })
    await click('[data-good="0"]')
    await shot('tools12')
    await click('#makeTools')
    await p.waitForSelector('#working', { state: 'detached' })
    assert.equal((await read()).shop.shift.goods[0], 10)
    await click('#leave')
    await click('#shut')
    await click('#log')
    await click('#visit4')
    await click('#sleep')
    await p.waitForSelector('.dawn')
    await p.waitForTimeout(1100)
    await shot('dawn')
    await p.waitForSelector('#working', { state: 'detached' })
    assert.equal((await read()).shop.day, 2)
    assert.equal((await read()).shop.stamina, 120)
    assert.deepEqual(errors, [])
    console.log('Tools and dawn passed')
  } finally {
    await b.close()
  }
})()
