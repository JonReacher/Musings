const { chromium } = require('playwright')
const assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 740 } })
    p.setDefaultTimeout(80000)
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e)
      console.log(e)
    })
    p.on('console', (e) => {
      if (e.type() === 'error') console.error(e.text())
    })
    const shot = (name) => p.screenshot({ path: '/tmp/' + name + '.png' })
    const click = async (sel) => {
      await p.locator(sel).click()
      await p.waitForSelector('#working', { state: 'detached' })
    }
    const career = () =>
      p.evaluate(() => localStorage.getItem('makers-career-v2'))
    await p.goto('http://localhost:3000')
    await p.evaluate(() => {
      localStorage.setItem('smith-view', 'overhead')
      localStorage.setItem(
        'makers-career-v2',
        JSON.stringify({
          signature: null,
          count: 4,
          silver: 117,
          skill: 6,
          archive: [],
          finish: 0,
          royal: false,
        }),
      )
    })
    await p.reload()
    const original = await career()
    await shot('intro')
    await click('#beginLesson')
    await shot('lesson')
    const route = async (i) => {
      await click('.route:visible')
      await p.waitForSelector('#shop.reading[data-station="' + i + '"]')
      console.log(i)
    }
    await route(0)
    await shot('refine')
    await click('#ref0')
    await route(1)
    await click('#smelt0')
    await p.reload()
    const practice = () =>
      p.evaluate(() => JSON.parse(localStorage.getItem('makers-practice-v1')))
    const beforeBatch = await practice()
    await route(3)
    await click('#openTools')
    await click('#makeTools')
    assert.deepEqual((await practice()).career.shop.shift.goods, [10, 0])
    await click('#sellTools')
    assert.equal((await practice()).career.silver, 3)
    await click('#toolsDone')
    await p.waitForSelector('#stamp:visible')
    // Replay from just before production to check the Inventory path on mobile.
    await p.evaluate(
      (data) =>
        localStorage.setItem('makers-practice-v1', JSON.stringify(data)),
      beforeBatch,
    )
    await p.reload()
    await route(3)
    await click('#openTools')
    await click('#makeTools')
    await p.setViewportSize({ width: 375, height: 667 })
    await shot('ten-nails')
    assert(await p.locator('#stock').isEnabled())
    assert(
      await p
        .locator('#sellTools')
        .evaluate((b) => b.getBoundingClientRect().bottom <= innerHeight),
    )
    await click('#stock')
    assert.match(await p.innerText('#desk'), /Sell 10 nails · 3 silver/)
    await shot('sell-batch')
    await p.reload()
    await route(5)
    await click('#sellBatch0')
    assert.equal((await practice()).career.silver, 3)
    assert.deepEqual((await practice()).career.shop.shift.goods, [0, 0])
    assert.equal((await practice()).stage, 3)
    assert.equal(await p.locator('#sellBatch0').count(), 0)
    assert.equal(await career(), original)
    await p.setViewportSize({ width: 1280, height: 740 })
    await route(3)
    await click('#stamp')
    await click('#sign')
    while (await p.locator('#step').isVisible()) await click('#step')
    await click('#craft')
    for (let i = 0; i < 4; i++) await click('[data-pattern="1"]')
    await click('#makeA')
    await p.waitForSelector('#heat')
    const beforeMiss = await practice()
    await p.evaluate(() => {
      const b = document.querySelector('#heat button.primary')
      b.click()
      b.click()
    })
    assert.equal(await p.innerText('#heat button.primary'), 'Try again')
    assert.deepEqual(await practice(), beforeMiss)
    await require('./quench.cjs')(p)
    assert.equal(await p.locator('#sellA').count(), 0)
    await click('#commission')
    await click('[title="River mist"]')
    await click('#deliver')
    await click('#back')
    await route(2)
    assert.match(await p.innerText('#balance'), /23 silver/)
    await shot('trade')
    await p.setViewportSize({ width: 375, height: 667 })
    await shot('pocket')
    const top = await p.locator('#balance').boundingBox()
    await p
      .locator('.scrollDesk')
      .evaluate((d) => (d.scrollTop = d.scrollHeight))
    assert.deepEqual(await p.locator('#balance').boundingBox(), top)
    await click('#buy0')
    assert.equal(await p.innerText('#balance'), '20 silver')
    await route(4)
    await click('#sleep')
    await click('.finishLesson:visible')
    assert.equal(await career(), original)
    assert.match(await p.innerText('#meters'), /117 silver/)
    assert.equal(errors.length, 0)
    console.log('Completed lesson, restored save')
  } finally {
    await b.close()
  }
})()
