const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await browser.newPage({ deviceScaleFactor:0.35, viewport: { width: 1280, height: 720 } })
    p.setDefaultTimeout(120000)
    const failures = []
    p.on('pageerror', (e) => failures.push(e))
    // Exercise migration from a pre-apprenticeship shop with eight hardwood.
    await require('./career-fixture.cjs').legacyOpening(p)
    await p.goto(require('./career-fixture.cjs').workshopUrl())
    const read = () =>
      p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const click = (id) => p.locator('#' + id).evaluate((e) => e.click())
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
    if(!await p.locator('#shop.reading').count())await click('log')
    await click('staff')
    await click('qty3')
    await click('assign2')
    const queued = await read()
    assert.equal(queued.shop.assistant, false)
    assert.equal(queued.shop.stock[0], 2)
    assert.equal(queued.shop.shift.queue.length, 3)
    await click('qty2')
    await click('collect-ore')
    await click('qty1')
    await click('collect-dagger')
    assert.equal((await read()).silver,46)
    assert.equal((await read()).shop.market.metal,1)
    await p.reload()
    await click('staff')
    assert.match(await p.innerText('#cancelJob4'), /Refund 2 silver/)
    await click('cancelJob4')
    const reserved = await read()
    assert.equal(reserved.silver,48)
    assert.equal(reserved.shop.market.metal,2)
    assert.equal(reserved.shop.stock[2],queued.shop.stock[2])
    assert.equal(reserved.shop.stock[1],0)
    await p.locator('.deskNav').getByText('Overview').evaluate(b=>b.click())
    await click('visit4')
    await click('sleep')
    await p.waitForSelector('#working',{state:'detached'})
    await p.locator('.deskNav').getByText('Overview').evaluate(b=>b.click())
    await require('./career-fixture.cjs').openForge(p)
    await p.waitForFunction(
      () =>
        JSON.parse(localStorage.getItem('makers-career-v2')).shop.stock[1] ===
        9,
    )
    const finished = await read()
    assert.equal(finished.shop.stock[2],queued.shop.stock[2]+2)
    assert.equal(finished.shop.helperXP,42)
    assert.equal(finished.silver,44)
    assert.deepEqual(finished.shop.shift.queue,[])
    for(let i=0;i<4;i++)await p.locator('[data-pattern="1"]').evaluate(el=>el.click())
    assert(await p.locator('#makeA').isDisabled())
    assert.equal((await read()).shop.serial, 0)
    assert.deepEqual(failures, [])
    console.log(
      'Migration, paid pickups, cancellation, wages, background work and career skill gate passed',
    )
  } finally {
    await browser.close()
  }
})()
