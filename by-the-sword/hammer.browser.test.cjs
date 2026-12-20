const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { seed, openForge } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await browser.newPage({ deviceScaleFactor:0.35, viewport: { width: 390, height: 844 }, hasTouch: true })
    const errors = []
    p.on('pageerror', e => errors.push(e))
    await p.goto(require('./career-fixture.cjs').workshopUrl())
    await seed(p)
    await openForge(p)
    const click = sel => p.locator(sel).evaluate(b => b.click())
    for (let i = 0; i < 4; i++) await click('[data-pattern="1"]')
    // Advance just the interaction clock so software WebGL speed doesn't affect scoring.
    await p.evaluate(() => {
      let now = performance.now()
      performance.now = () => now
      // Simulate alternating delays in the event queue while the actual
      // strikes remain exactly 600 ms apart. Use real key and pointer input.
      let stamp = now, delayed = false
      window.beat = () => {
        stamp += 600
        delayed = !delayed
        now = stamp + (delayed ? 240 : 0)
      }
      function mark(e) {
        if (e.target.closest('#anvil') && (e.key === ' ' || e.target.closest('.primary')))
          Object.defineProperty(e, 'timeStamp', {value: stamp})
      }
      document.addEventListener('keydown', mark, true)
      document.addEventListener('click', mark, true)
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function () {
        if (this.src.endsWith('/audio/hammer.wav')) {
          this.addEventListener('playing', () => window.struck = true, {once:true})
        }
        return play.call(this)
      }
    })
    await click('#makeA')
    const status = p.locator('#anvil [role=status]')
    const beat = () => p.evaluate(() => window.beat())
    await beat()
    await p.keyboard.down('Space')
    await p.keyboard.down('Space')
    await p.keyboard.up('Space')
    assert.match(await status.innerText(), /^1 \/ 6/)
    await p.waitForFunction(() => window.struck)
    await beat()
    await p.keyboard.press('Space')
    assert.match(await p.innerText('#anvil .primary'), /Middle/)
    for (const key of ['1', '2', '2']) {
      await p.keyboard.press(key)
      await beat()
      await p.keyboard.press('Space')
    }
    await p.locator('#anvil .zones button').last().tap()
    await beat()
    await p.tap('#anvil .primary')
    assert.match(await status.innerText(), /base overworked.*tip underworked/i)
    await p.click('#anvil .redo')
    await beat()
    await p.click('#anvil .primary')
    assert.match(await status.innerText(), /100\/100/)
    assert.equal(await p.isVisible('#anvil .redo'), false)
    // The same Enter must not also start the next stage's timer.
    await p.focus('#anvil .accept')
    await p.keyboard.down('Enter')
    await p.waitForSelector('#heat button.primary:focus')
    await p.keyboard.down('Enter')
    await p.keyboard.up('Enter')
    assert.equal(await p.innerText('#heat button.primary'), 'Heat Treat')
    await p.evaluate(() => { delete performance.now })
    await p.keyboard.press('Enter')
    assert.equal(await p.innerText('#heat button.primary'), 'Quench')
    await p.reload()
    const shop = await p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')).shop)
    assert.equal(shop.pending[0].stage, 'quench')
    assert.equal(shop.pending[0].results.hammer.score, 100)
    assert.equal(shop.stamina, 84)
    await click('#resume')
    assert.equal(await p.innerText('#heat button.primary'), 'Heat Treat')
    assert.deepEqual(errors, [])
    console.log('Hammer keyboard, touch, mouse, correction and reload passed')
  } finally { await browser.close() }
})()
