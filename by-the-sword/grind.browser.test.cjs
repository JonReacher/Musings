const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, seed, resumeWork } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ deviceScaleFactor:0.35, viewport: { width: 390, height: 844 }, hasTouch: true })
    const errors = []
    page.on('pageerror', e => { console.error(e); errors.push(e) })
    await page.addInitScript(() => localStorage.setItem('makers-workshop-graphics', 'low'))
    await page.goto(require('./career-fixture.cjs').workshopUrl())
    const saved = career()
    Object.assign(saved,{version:14,count:1,active:require('./career-fixture.cjs').mara()})
    const settings = { difficulty: 100, ceiling: 1 }
    Object.assign(saved.shop, {
      serial: 1, stamina: 92,
      pending: [{
        id: 1, type: 0, parts: [1,1,1,1], material: 4, stamp: saved.signature,
        commission: { patronId: 'mara', orderId: 'letter-1', regionId: 'river-gate' },
        stage: 'quench', results: { hammer: { score: 100, reasons: ['even'], disposition: 'continue' } },
        challenges: {
          hammer: { ...settings, minutes: 105, stamina: 8 },
          quench: { ...settings, minutes: 15, stamina: 6 },
          grind: { ...settings, minutes: 30, stamina: 6 },
        },
      }],
    })
    saved.shop.shift.minute = 525
    await seed(page, saved)
    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const click = sel => page.locator(sel).evaluate(b => b.click())
    // Completed pieces return to the workshop. Review the finished edge
    // with the patron through the same Trade route as a player.
    const deliver = async () => {
      await click('#leave')
      await click('#commissions')
      await click('#commissionBoard [data-brief="1"]')
      await page.locator('.orderDetail').getByRole('button', { name: 'Deliver · Review finish' }).click()
      await click('#deliver')
    }
    await resumeWork(page)
    await page.evaluate(() => {
      const button = document.querySelector('#heat button.primary')
      const now = performance.now()
      for (const timeStamp of [now, now + 3760]) {
        const event = new MouseEvent('click')
        Object.defineProperty(event, 'timeStamp', { value: timeStamp })
        button.dispatchEvent(event)
      }
      button.click()
    })
    await page.waitForSelector('#grind')
    const start = await read()
    assert.equal(start.shop.pending[0].stage, 'grind')
    const angle = () => page.innerText('#grind .angle-text')
    assert.match(await angle(), /^12°/)
    await page.tap('#grind [aria-label="Raise angle"]')
    await page.keyboard.press('ArrowRight')
    await page.click('#grind [aria-label="Raise angle"]')
    assert.match(await angle(), /^18°/)
    await page.keyboard.down('Space')
    await page.keyboard.down('Space')
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
    await page.keyboard.up('Space')
    assert.match(await page.innerText('#grind [role=status]'), /interrupted/)
    // Keep one finger on Contact while the second nudges the indicator.
    const session = await page.context().newCDPSession(page)
    const [lower, contact] = await page.locator('#grind .keys button').evaluateAll(buttons =>
      buttons.map((b, id) => {
        const { x, y, width, height } = b.getBoundingClientRect()
        return { id, x: x + width / 2, y: y + height / 2 }
      }))
    const touch = (type, touchPoints) => session.send('Input.dispatchTouchEvent', { type, touchPoints })
    await touch('touchStart', [contact])
    await touch('touchStart', [contact, lower])
    assert(await page.isVisible('#grind.holding'))
    await touch('touchCancel', [])
    assert.match(await angle(), /^16°/)
    await page.tap('#grind .keys .primary')
    assert.match(await page.innerText('#grind [role=status]'), /Center pass/)
    await page.reload()
    assert.deepEqual(await read(), start)
    await resumeWork(page)
    assert.match(await angle(), /^12°/)
    // Dispatch timestamps without waiting for frames. The three holds should
    // score identically even on a slow software WebGL renderer.
    const pass = (index, early = false) => page.evaluate(({ index, early }) => {
      const dialog = document.querySelector('#grind')
      const now = performance.now()
      function key(type, key, ms) {
        const event = new KeyboardEvent(type, { key, bubbles: true, cancelable: true })
        Object.defineProperty(event, 'timeStamp', { value: now + ms })
        dialog.dispatchEvent(event)
      }
      for (let i = 0; i < (index === 2 ? 4 : 3); i++)
        key('keydown', index === 1 ? 'ArrowLeft' : 'ArrowRight', 0)
      key('keydown', ' ', 0)
      if (!early) key('keydown', index === 1 ? 'ArrowRight' : 'ArrowLeft', 900)
      key('keyup', ' ', early ? 360 : 1800)
      key('keyup', ' ', 1900)
    }, { index, early })
    await pass(0)
    await pass(1)
    await pass(2, true)
    const report = () => page.innerText('#grind [role=status]')
    assert.deepEqual(await page.locator('#grind .passes span').allTextContents(),
      ['steady', 'steady', 'ended early'])
    assert.match(await page.innerText('#grind .redo'), /Tip.*15 min.*3 stamina/i)
    assert.deepEqual(await read(), start)
    await page.tap('#grind .redo')
    await pass(2)
    assert.match(await report(), /Tip reworked.*ended early.*capped/)
    assert.equal(await page.isVisible('#grind .redo'), false)
    await page.locator('#grind .accept').evaluate(b => { b.click(); b.click() })
    const { shop } = await read()
    assert.equal(shop.items.length, 1)
    assert.equal(shop.stamina, 77)
    assert.equal(shop.shift.minute, 585)
    assert.deepEqual(shop.stock, start.shop.stock)
    assert.match(await page.innerText('.edge-report'), /Tip reworked.*ended early/)
    await deliver()
    assert.match(await page.innerText('#panel'), /edge was reworked/)
    assert.deepEqual((await read()).archive[0].results.grind, shop.items[0].results.grind)

    await seed(page, start)
    await resumeWork(page)
    await pass(0)
    await pass(1)
    await pass(2)
    assert.match(await report(), /100\/100 · Excellent/)
    assert.equal(await page.isVisible('#grind .redo'), false)
    await click('#grind .accept')
    assert.match(await page.innerText('.edge-report'), /100\/100 · Excellent/)
    await deliver()
    assert.match(await page.innerText('#panel'), /edge is even from base to tip/)
    assert.equal((await read()).shop.stamina, 80)
    assert.deepEqual(errors, [])
    console.log('Wheel controls, interruptions, reload, rework, appraisal and patron replies passed')
  } finally { await browser.close() }
})()
