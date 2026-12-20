const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await b.newPage({ deviceScaleFactor:0.35, viewport: { width: 1280, height: 800 } })
    p.setDefaultTimeout(120000)
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e)
      console.log(e)
    })
    const click = (sel) => p.locator(sel).evaluate((el) => el.click())
    const shot = (name) => p.screenshot({ path: '/tmp/' + name + '.png' })
    await p.goto(require('./career-fixture.cjs').workshopUrl())
    const fixtures=require('./career-fixture.cjs');const plan=fixtures.career();plan.shop.stamina=160;await fixtures.seed(p,plan);await fixtures.openForge(p)
    assert.equal(await p.locator('#drawing img').count(), 0)
    assert(await p.locator('#makeA').isDisabled())
    for (let i = 0; i < 4; i++) {
      await click('[data-pattern="1"]')
      assert.equal(await p.locator('#makeA').isDisabled(), i !== 3)
    }
    assert.match(await p.innerText('#catalog'), /Difficulty 12/)
    await shot('planned')
    await click('#makeA')
    await shot('active')
    await require('./quench.cjs')(p)
    await p.waitForSelector('#working', { state: 'detached' })
    await shot('finished')
    await click('#blueprint')
    assert.equal(await p.locator('#drawing img').count(), 0)
    await p.setViewportSize({ width: 390, height: 844 })
    await click('[data-family="3"]')
    for (let i = 0; i < 4; i++) await click('[data-pattern="5"]')
    assert.equal(await p.locator("[data-count]").count(),0)
    assert.match(await p.innerText('#makeA'), /450 min/)
    await shot('phoneplan')
    await click('#makeA');await require('./quench.cjs')(p)
    await p.waitForSelector('#working', { state: 'detached', timeout: 60000 })
    const shop = await p.evaluate(
      () => JSON.parse(localStorage.getItem('makers-career-v2')).shop,
    )
    assert.equal(shop.serial, 2)
    assert.equal(shop.stock[8], 22)
    assert.equal(shop.stamina, 0)
    assert.deepEqual(errors, [])
    console.log('Reveal passed')
  } finally {
    await b.close()
  }
})()
