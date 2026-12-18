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
    await p.goto(process.env.MAKERS_URL || 'http://127.0.0.1:3000')
    const read = () => p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const checkScreen = async () => {
      assert.deepEqual(await p.locator('#viewport').boundingBox(), {
        x: 0,
        y: 0,
        ...p.viewportSize(),
      })
    }
    const open = async () => {
      await p.click('#regionalMap')
      await checkScreen()
      await p.click('#openGifts')
      await p.focus('[data-region=woolford]')
      await p.keyboard.press('Enter')
    }
    await p.click('#regionalMap')
    await checkScreen()
    assert.equal(await p.locator('.town').count(), 12)
    assert.equal(await p.locator('#roads .track').count(), 19)
    assert.equal(await p.locator('[data-stop]').count(), 5)
    assert.equal(await p.innerText('#current'), 'Acworth')
    assert.equal(await p.innerText('.town.rebel'), 'Bastards Haven')
    await p.getByRole('button', { name: 'Travel to Eorlstan' }).click()
    await p.click('#pauseJourney')
    assert.equal(await p.locator('#highlight .track').count(), 3)
    await p.click('#leaveMap')
    await p.locator('.county').waitFor({ state: 'detached' })
    await p.click('#regionalMap')
    assert.equal(await p.innerText('#target'), 'Eorlstan')
    assert.equal(await p.getAttribute('#pauseJourney', 'aria-label'), 'Resume')
    await p.click('#skipJourney')
    assert.equal(await p.innerText('#current'), 'Eorlstan')
    assert.equal((await read()).silver, 10)
    await p.click('[data-stop=woolford]')
    assert.equal(await p.getAttribute('[data-region=woolford]', 'aria-pressed'), 'true')
    await p.selectOption('.county select', '1')
    await p.click('[data-send]')
    assert.equal((await read()).silver, 7)
    await p.reload()
    await open()
    assert.match(await p.innerText('.county'), /En route/)
    await p.click('[data-back]')
    assert.equal(await p.innerText('#current'), 'Eorlstan')
    await p.click('#journalOpen')
    assert.match(
      await p.innerText('#journalPage'),
      /Acworth → Dunstanmere → Ashwold Keep → Eorlstan/,
    )
    await p.keyboard.press('Escape')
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
    await checkScreen()
    assert(await p.locator('.couriers').evaluate((e) => e.scrollWidth <= e.clientWidth))
    await p.keyboard.press('Escape')
    await p.locator('.couriers[open]').waitFor({ state: 'detached' })
    await p.click('#atRest')
    await p.getByRole('button', { name: /Travel to Stanburh,/ }).click()
    await p.click('#skipJourney')
    assert.equal(await p.innerText('#current'), 'Stanburh')
    await p.keyboard.press('Escape')
    await p.locator('.county').waitFor({ state: 'detached' })
    assert.equal(await p.evaluate(() => document.activeElement.id), 'regionalMap')
    const end = await read()
    assert.equal(end.silver, 7)
    assert.equal(end.shop.items.length, 0)
    assert.deepEqual(end.regions, { woolford: 2, ashwick: 1 })
    assert.deepEqual(errors, [])
    console.log(
      'Full-screen map, travel, resume, journal, gifts, reload, sleep and narrow viewport passed',
    )
  } finally {
    await browser.close()
  }
})()
