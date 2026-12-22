const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({
      deviceScaleFactor: .35, viewport: { width: 960, height: 680 }, hasTouch: true,
    })
    page.setDefaultTimeout(60000)
    const errors = []
    page.on('pageerror', e => errors.push(e))
    const state = career()
    state.skill = 15
    state.shop.xp = 150
    await page.addInitScript(data => {
      localStorage.setItem('makers-workshop-graphics', 'low')
      if (!localStorage.getItem('makers-career-v2'))
        localStorage.setItem('makers-career-v2', JSON.stringify(data))
    }, state)
    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const key = page.keyboard
    // A second down before up is a real auto-repeat in Playwright. Let the
    // first activation move focus before dispatching it to the new target.
    async function hold(button, next) {
      await page.focus(button)
      await key.down('Enter')
      await page.waitForSelector(next + ':focus')
      await key.down('Enter')
      await key.up('Enter')
      assert(await page.isVisible(next + ':focus'), button + ' activated two screens')
    }
    await page.goto(require('./career-fixture.cjs').workshopUrl())
    await hold('#help', '#close')
    await key.press('Enter')
    assert(!await page.isVisible('#close'))
    await page.tap('#help')
    await page.tap('#close')

    await page.locator('#regionalMap').press('Enter')
    await hold('#openGifts', '[data-back]')
    await key.press('Enter')
    await hold('#atRest', '#journalClose')
    await page.locator('#logIndex').press('Enter')
    assert(await page.isVisible('#journal[open] #logIndex[aria-pressed=true]'))
    await page.locator('#townIndex').press('Space')
    await page.locator('#journalPage button[aria-label^="Travel to Wulfhamstead"]').press('Enter')
    await key.down('Space')
    await key.down('Space')
    await key.up('Space')
    assert.equal(await page.getAttribute('#pauseJourney', 'aria-label'), 'Resume')
    await page.locator('#leaveMap').press('Enter')
    assert(await page.isVisible('#pauseJourney:focus'))
    const paused = (await read()).travel
    assert.equal(paused.underway.paused, true)

    await page.reload()
    assert.equal(await page.getAttribute('#pauseJourney', 'aria-label'), 'Resume')
    await hold('#openGifts', '[data-back]')
    await key.down('Escape')
    await key.down('Escape')
    await key.up('Escape')
    assert(!await page.isVisible('[data-back]'))
    assert(await page.isVisible('#viewport'))
    await key.press('Escape')
    assert.deepEqual((await read()).travel, paused)
    assert(await page.isVisible('#pauseJourney:focus'))
    await page.locator('#skipJourney').press('Enter')
    await page.waitForSelector('.conversation .primary:focus')
    await key.press('Escape')
    await page.waitForSelector('.town.here:focus')
    await key.press('Escape')
    await page.locator('#travelHome').press('Enter')
    await page.locator('#skipJourney').press('Enter')
    await key.press('Escape')
    await page.waitForSelector('#regionalMap:focus')

    // The initials field still accepts repeated letters and workshop keys.
    await page.locator('.deskNav').getByText('Mark', { exact: true }).press('Enter')
    await page.focus('#letters')
    await key.down('e')
    await key.down('e')
    await key.up('e')
    await key.press('j')
    assert.equal(await page.inputValue('#letters'), 'EEJ')
    await hold('#sign', '#close')
    await page.focus('#step')
    await key.down('Enter')
    await key.down('Enter')
    await key.up('Enter')
    const step = await page.innerText('#step')
    assert.match(step, /^Trace point 2 of \d+$/)
    const points = Number(step.split(' ').at(-1))
    for (let i = 2; i <= points; i++) await key.press('Enter')
    assert(!await page.isVisible('#step'))
    await page.reload()
    assert.equal((await read()).signature.initials, 'EEJ')
    await key.press('Escape')
    await key.down('h')
    await key.down('h')
    await key.up('h')
    assert(await page.locator('#shop #world').evaluate(world => world.classList.contains('quiet')))
    await key.press('h')
    assert(await page.isVisible('#purse'))
    await key.press('j')
    assert(await page.isVisible('#regionalMap'))
    assert.deepEqual(errors, [])
    console.log('Held confirmations, nested map controls, mark entry and reload passed')
  } finally {
    await browser.close()
  }
})()
