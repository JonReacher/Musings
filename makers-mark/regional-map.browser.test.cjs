const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await browser.newPage({
      deviceScaleFactor: 0.35,
      viewport: { width: 1050, height: 780 },
    })
    p.setDefaultTimeout(90000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e))
    const state = require('./career-fixture.cjs').career()
    Object.assign(state.shop, {
      xp: 150,
      serial: 1,
      items: [
        {
          id: 1,
          type: 3,
          name: 'Common Dagger',
          parts: [1, 1, 1, 1],
          tier: 1,
          value: 19,
          results: { grind: { score: 85 } },
        },
      ],
    })
    state.silver = 10
    await p.addInitScript((s) => {
      if (!localStorage.getItem('makers-career-v2'))
        localStorage.setItem('makers-career-v2', JSON.stringify(s))
      localStorage.setItem('makers-workshop-graphics', 'low')
    }, state)
    await p.goto('http://127.0.0.1:3000')
    const read = () => p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const open = async () => {
      await p.click('#regionalMap')
      await p.focus('[data-region=woolford]')
      await p.keyboard.press('Enter')
    }
    await open()
    await p.selectOption('.county select', '1')
    await p.click('[data-send]')
    assert.equal((await read()).silver, 7)
    await p.reload()
    await open()
    assert.match(await p.innerText('.county'), /En route/)
    await p.click('[data-close]')
    await p.click('#visit4')
    await p.click('#sleep')
    await p.waitForFunction(() => JSON.parse(localStorage.getItem('makers-career-v2')).shop.day > 1)
    await p.reload()
    await open()
    assert.match(await p.innerText('.county'), /Lady Enid/)
    await p.click('[data-region=ashwick]')
    assert.match(await p.innerText('.county'), /recommendation/)
    await p.setViewportSize({ width: 375, height: 670 })
    assert(await p.locator('.county').evaluate((e) => e.scrollWidth <= e.clientWidth))
    const end = await read()
    assert.equal(end.silver, 7)
    assert.equal(end.shop.items.length, 0)
    assert.deepEqual(end.regions, { woolford: 2, ashwick: 1 })
    assert.deepEqual(errors, [])
    console.log(
      'Journal, keyboard, stock, reload, sleep, reply, contact and narrow viewport passed',
    )
  } finally {
    await browser.close()
  }
})()
