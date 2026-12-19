const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { installPad } = require('./pad-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox', '--autoplay-policy=user-gesture-required'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: .35 })
    const errors = [], requests = []
    page.setDefaultTimeout(45000)
    page.on('pageerror', e => errors.push(e.message))
    page.on('request', r => {
      if (r.url().includes('/audio/')) requests.push(r.url().split('/').pop())
    })
    await page.addInitScript(installPad)
    await page.addInitScript(() => {
      localStorage.setItem('makers-workshop-graphics', 'low')
      // Observe real MP3 playback and the decoded loop's output bus.
      window.players = new Set()
      window.songs = []
      window.birds = []
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function (...args) {
        if (!players.has(this)) {
          players.add(this)
          window.score = this
          this.addEventListener('loadedmetadata', () => songs.push(this.src.split('/').pop()))
        }
        return play.apply(this, args)
      }
      const connect = AudioBufferSourceNode.prototype.connect
      AudioBufferSourceNode.prototype.connect = function (out, ...args) {
        if (this.loop && this.buffer.duration > 30) birds.push(out)
        return connect.call(this, out, ...args)
      }
    })
    const click = id => page.locator('#' + id).click()
    const playing = () => page.waitForFunction(() => window.score && !score.paused && score.currentTime > 0)
    const quiet = () => page.waitForFunction(() => score.paused && birds[0].gain.value < .001)
    await page.goto(process.env.MAKERS_URL || 'http://127.0.0.1:3000')
    await page.waitForSelector('#visit3')
    assert.deepEqual(requests, [])
    await click('sound')
    await page.reload()
    await page.keyboard.press('Shift')
    assert.equal(await page.getAttribute('#sound', 'aria-pressed'), 'false')
    assert.deepEqual(requests, [])
    await click('sound')
    await playing()
    await page.waitForFunction(() => birds[0]?.gain.value > .1)
    const volume = await page.evaluate(() => score.volume)
    assert(volume > 0 && volume < .5)

    await click('help')
    await page.evaluate(async () => {
      await window.sample()
      await window.tap('down')
      await window.seek('#musicVolume')
      await window.tap('left')
    })
    assert.equal(await page.inputValue('#musicVolume'), 'faint')
    assert(await page.evaluate(v => score.volume < v && !score.paused, volume))
    await page.selectOption('#musicVolume', 'off')
    await quiet()
    await click('close')
    await page.waitForFunction(() => birds[0].gain.value > .1 && score.paused)
    await page.reload()
    await page.keyboard.press('Shift')
    await page.waitForFunction(() => birds[0]?.gain.value > .1)
    assert.equal(await page.evaluate(() => players.size), 0)
    await click('help')
    assert.equal(await page.inputValue('#musicVolume'), 'off')
    await page.selectOption('#musicVolume', 'soft')
    await playing()
    await click('guideSound')
    await quiet()
    assert(await page.isDisabled('#musicVolume'))
    await click('guideSound')
    await click('close')
    await playing()
    console.log('Gesture start, mute, music-only volume, saved preferences and simulated Xbox adjustment passed')

    await click('regionalMap')
    await quiet()
    await click('leaveMap')
    await playing()
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { value: true, configurable: true })
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await quiet()
    await page.evaluate(() => {
      delete document.hidden
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await playing()

    // Play through both endings even on a static server without byte ranges.
    await page.evaluate(() => { score.defaultPlaybackRate = score.playbackRate = 16 })
    await click('visit3')
    await page.waitForSelector('#forgeStudio')
    await page.waitForFunction(() => birds[0].gain.value > .03 && birds[0].gain.value < .08)
    await click('forgeStudio')
    await page.waitForFunction(() => birds[0].gain.value < .001 && !score.paused)
    await click('leave')
    await page.waitForFunction(() => songs.length >= 3)
    assert.deepEqual(await page.evaluate(() => songs.slice(0, 3)),
      ['bards-tale.mp3', 'exploration.mp3', 'bards-tale.mp3'])
    assert.deepEqual(await page.evaluate(() => {
      dispatchEvent(new PageTransitionEvent('pagehide'))
      return [players.size, score.paused, birds.length, birds[0].context.state]
    }), [1, true, 1, 'closed'])
    console.log('Map, background tab, yard, Forge, playlist turnover and teardown passed')

    await page.route('**/audio/birds.mp3', route => route.abort())
    await page.route('**/audio/bards-tale.mp3', route => route.abort())
    await page.reload()
    await click('shut')
    await playing()
    assert.deepEqual(await page.evaluate(() => songs), ['exploration.mp3'])
    await click('log')
    await page.waitForSelector('#visit3')
    assert.deepEqual(errors, [])
    console.log('Missing bird and music files left the journal usable and the second song playing')
  } finally {
    await browser.close()
  }
})()
