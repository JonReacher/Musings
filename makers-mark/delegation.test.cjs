const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 720 } })
    const failures = []
    p.on('pageerror', (e) => failures.push(e))
    await p.goto('http://localhost:3000')
    const read = () =>
      p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const click = (id) => p.locator('#' + id).evaluate((e) => e.click())
    await click('skip')
    await click('log')
    await click('staff')
    await click('walkTools0')
    await click('openTools')
    await click('makeTools')
    await p.waitForSelector('#working',{state:'detached'})
    await p.evaluate(() => {
      const key = 'makers-career-v2',
        data = JSON.parse(localStorage.getItem(key))
      Object.assign(data.shop, { helper: true, assistant: true })
      data.silver = 50
      delete data.version
      localStorage.setItem(key, JSON.stringify(data))
    })
    await p.reload()
    await click('log')
    await click('staff')
    await click('qty3')
    await click('assign2')
    const queued = await read()
    assert.equal(queued.shop.assistant, false)
    assert.equal(queued.shop.stock[0], 2)
    assert.equal(queued.shop.shift.queue.length, 3)
    await p.reload()
    await click('free')
    await p.waitForFunction(
      () =>
        JSON.parse(localStorage.getItem('makers-career-v2')).shop.stock[1] ===
        9,
    )
    assert.equal((await read()).shop.helperXP, 30)
    for(let i=0;i<4;i++)await p.locator('[data-pattern="1"]').evaluate(el=>el.click())
    await click('makeA');await require('./quench.cjs')(p)
    await p.waitForSelector('#working', { state: 'detached' })
    assert.equal((await read()).shop.serial, 0)
    assert.equal(
      await p.evaluate(
        () =>
          JSON.parse(localStorage.getItem('makers-free-forge-1')).shop.serial,
      ),
      1,
    )
    assert.deepEqual(failures, [])
    console.log(
      'Migration, reserved supplies, background work and Free Forge isolation passed',
    )
  } finally {
    await browser.close()
  }
})()
