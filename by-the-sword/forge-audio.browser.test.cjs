const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, seed, workshopUrl, resumeWork } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

function heating(type) {
  const save = career()
  const settings = { difficulty: 100, ceiling: 1 }
  save.shop.serial = 1
  save.shop.pending = [{
    id: 1, type, parts: save.shop.parts[type].map(() => 1), material: 4, stamp: save.signature,
    stage: 'quench', results: { hammer: { score: 100, reasons: ['even'], disposition: 'continue' } },
    challenges: {
      hammer: { ...settings, minutes: 105, stamina: 8 },
      quench: { ...settings, minutes: 15, stamina: 6 },
      grind: { ...settings, minutes: 30, stamina: 6 },
    },
  }]
  return save
}

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ deviceScaleFactor: .3, viewport: { width: 1280, height: 720 } })
    page.setDefaultTimeout(45000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.addInitScript(installPad)
    await page.addInitScript(() => {
      localStorage.setItem('makers-workshop-graphics', 'low')
      localStorage.setItem('makers-music', 'off')
      window.takes = []
      const decode = AudioContext.prototype.decodeAudioData
      AudioContext.prototype.decodeAudioData = async function (...args) {
        const buffer = await decode.apply(this, args)
        if (buffer.duration.toFixed(2) === '3.27') window.wheelReady = true
        return buffer
      }
      const start = AudioBufferSourceNode.prototype.start
      AudioBufferSourceNode.prototype.start = function (...args) {
        // Ignore the ambience beds, birds and short, generated footfalls.
        if (this.buffer.duration > 1 && this.buffer.duration < 5) {
          const take = { duration: +this.buffer.duration.toFixed(2), loop: this.loop,
            from: this.loopStart, ended: false }
          takes.push(take)
          this.addEventListener('ended', () => { take.ended = true })
        }
        return start.apply(this, args)
      }
    })
    await page.goto(workshopUrl())
    const click = selector => page.locator(selector).evaluate(b => b.click())
    const sample = (key, value) => page.evaluate(([k, v]) => window.sample(k, v), [key, value])
    const silence = () => page.waitForFunction(() => takes.every(t => t.ended))
    const grinding = () => page.waitForFunction(() => takes.some(t => t.loop && !t.ended))
    async function quench(type) {
      await seed(page, heating(type))
      await page.keyboard.press('Shift')
      await resumeWork(page)
      await page.locator('#heat .primary').evaluate(button => {
        const start = performance.now()
        for (const timeStamp of [start, start + 3760]) {
          const event = new MouseEvent('click')
          Object.defineProperty(event, 'timeStamp', { value: timeStamp })
          button.dispatchEvent(event)
        }
      })
      await page.waitForSelector('#heat .cooled')
    }
    for (const [type, duration] of [[1, 4.46], [2, 1.24], [3, 1.24], [4, 4.46], [0, 4.46]]) {
      await quench(type)
      await page.waitForFunction(() => takes.length > 0)
      assert.deepEqual(await page.evaluate(() => takes.map(t => [t.duration, t.loop])), [[duration, false]])
    }
    console.log('One quench per weapon, short for polearms and daggers, long for swords, axes and maces')

    // Lift before the first wheel request completes. No late playback is allowed.
    let release
    const pending = new Promise(resolve => { release = resolve })
    await page.route('**/audio/grindstone.wav*', async route => {
      await pending
      await route.continue()
    }, { times: 1 })
    const loading = page.waitForRequest('**/audio/grindstone.wav*')
    await click('#heat .primary')
    await loading
    await page.keyboard.press('Space')
    await silence()
    release()
    await page.waitForFunction(() => window.wheelReady)
    assert.equal(await page.evaluate(() => takes.length), 1)
    await page.keyboard.down('Space')
    await page.keyboard.down('Space')
    await grinding()
    await page.waitForTimeout(3600)
    assert.deepEqual(await page.evaluate(() => takes.slice(1)), [
      { duration: 3.27, loop: true, from: .85, ended: false },
    ])
    await page.keyboard.up('Space')
    await silence()
    await sample('rt', 1)
    await grinding()
    await sample('connected', false)
    await silence()
    assert.match(await page.innerText('#grind [role=status]'), /interrupted/)
    await page.hover('#grind .keys .primary')
    await page.mouse.down()
    await grinding()
    await page.mouse.move(10, 10)
    await page.mouse.up()
    await silence()
    assert.equal(await page.evaluate(() => takes.length), 4)
    console.log('Late load, repeated press, continuous loop, lift, controller disconnect and pointer release passed')

    await page.evaluate(() => localStorage.setItem('makers-sound', 'off'))
    await quench(3)
    await click('#heat .primary')
    await page.keyboard.down('Space')
    await page.waitForSelector('#grind.holding')
    await page.keyboard.up('Space')
    assert.deepEqual(await page.evaluate(() => takes), [])
    assert.deepEqual(errors, [])
    console.log('Workshop mute silenced both stages without blocking contact')
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
