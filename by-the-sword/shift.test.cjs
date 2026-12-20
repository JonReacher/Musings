const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await b.newPage({ deviceScaleFactor:0.35, viewport: { width: 390, height: 844 } })
    p.setDefaultTimeout(120000)
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e)
      console.log(e)
    })
    p.on('dialog', (d) =>
      d.accept(d.type() === 'prompt' ? 'Mill & <oak>' : undefined),
    )
    await require('./career-fixture.cjs').legacyOpening(p)
    await p.goto(require('./career-fixture.cjs').workshopUrl())
    const click = async (id) => {
      await p.locator('#' + id).click()
      console.log(id)
    }
    const read = () =>
      p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    await click('orders')
    assert.equal(await p.locator('#accept0').count(),0)
    await p.screenshot({ path: '/tmp/orders.png' })
    await p.getByText('Overview', { exact: true }).click()
    await click('staff')
    await p.screenshot({ path: '/tmp/production.png' })
    await click('walkTools0')
    await click('forgeStudio')
    await click('toolsFamily')
    await click('makeTools')
    await p.waitForSelector('#working', { state: 'detached' })
    assert.equal((await read()).shop.shift.goods[0], 10)
    await click('leave')
    await p.getByText('Overview', { exact: true }).click()
    await click('visit4')
    await click('saveGame')
    await click('newSave')
    await click('slot0')
    await click('delete0')
    assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('makers-slots-09')).length),0)
    await click('newSave')
    await click('sleep')
    await p.waitForSelector('#working',{state:'detached'})
    assert.equal((await read()).shop.day, 2)
    await click('loadGame')
    await click('slot0')
    await p.waitForSelector('#shop.reading #advice')
    assert.equal((await read()).shop.day, 1)
    assert.equal(errors.length, 0)
    console.log('Restored')
  } finally {
    await b.close()
  }
})()
