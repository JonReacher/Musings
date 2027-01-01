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
          this.addEventListener('loadedmetadata', () => songs.push(new URL(this.src).pathname.split('/').pop()))
        }
        return play.apply(this, args)
      }
      const connect = AudioBufferSourceNode.prototype.connect
      AudioBufferSourceNode.prototype.connect = function (out, ...args) {
        if (this.loop && this.buffer.duration > 30) birds.push(out)
        return connect.call(this, out, ...args)
      }
    })
    const click = id => page.locator('button#' + id).click()
    const leaveMap = async () => {
      await click('leaveMap')
      await page.waitForSelector('.county', { state: 'detached' })
    }
    const playing = () => page.waitForFunction(() => window.score && !score.paused && score.currentTime > 0)
    const quiet = async () => {
      await page.waitForFunction(() => score.paused && birds[0].gain.value < .001)
      await page.waitForTimeout(500)
      assert(await page.evaluate(() => score.paused))
    }
    const checkLevel = async previous => {
      const volume = await page.evaluate(() => score.volume)
      assert(Math.abs(volume - previous * .6) < 1e-6, 'Expected 60% of ' + previous + ', got ' + volume)
    }
    await require('./career-fixture.cjs').legacyOpening(page)
    await page.goto(require('./career-fixture.cjs').workshopUrl())
    await page.waitForSelector('#bench')
    assert.deepEqual(requests, [])
    await click('sound')
    await page.reload()
    await page.keyboard.press('Shift')
    assert.equal(await page.getAttribute('#sound', 'aria-pressed'), 'false')
    assert.deepEqual(requests, [])
    await page.keyboard.press('m')
    await leaveMap()
    assert.equal(await page.evaluate(() => players.size), 0)
    await click('sound')
    await playing()
    await page.waitForFunction(() => birds[0]?.gain.value > .1)
    await checkLevel(.24)

    await click('help')
    await page.click('[aria-controls=startGuide]')
    const credits = page.locator('#startGuide')
    assert.match(await credits.innerText(), /The Britons by Kevin MacLeod/)
    assert.match(await credits.innerText(), /Blacksmith’s anvil by Work With Sounds \/ La Fonderie/)
    assert.match(await credits.innerText(), /Hot Knife Quenched in Water by Clearwavsound/)
    assert.match(await credits.innerText(), /metal_hissing.wav by vibe_crc/)
    assert.match(await credits.innerText(), /Sharpening the wood planer by Gaëlle Courtois/)
    assert(await credits.locator('a[href="https://creativecommons.org/licenses/by/3.0/"]').isVisible())
    for (const source of ['The Britons', 'Blacksmith’s anvil', 'Sharpening the wood planer']) {
      const credit = credits.locator('p').filter({ hasText: source })
      assert(await credit.locator('a[href="https://creativecommons.org/licenses/by/4.0/"]').isVisible())
    }
    await page.click('[aria-controls=startSettings]')
    await page.evaluate(async () => {
      await window.sample()
      await window.tap('down')
      await window.seek('#musicVolume')
      await window.tap('left')
    })
    assert.equal(await page.inputValue('#musicVolume'), 'faint')
    await checkLevel(.11)
    await page.selectOption('#musicVolume', 'full')
    await checkLevel(.47)
    await playing()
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
    await checkLevel(.24)
    console.log('Gesture start, mute, music-only volume, saved preferences and simulated Xbox adjustment passed')

    // A pause followed by an immediate resume still breaks the phrase.
    await page.evaluate(() => {
      window.interruptions = []
      for (const type of ['pause', 'seeking']) {
        score.addEventListener(type, () => interruptions.push(type), { once: true })
      }
    })
    await click('bench')
    await click('regionalMap')
    await page.waitForSelector('.county[open]')
    const onMap = await page.evaluate(() => score.currentTime)
    await page.waitForFunction(t => birds[0].gain.value < .001 && !score.paused && score.currentTime > t + .3, onMap)
    await checkLevel(.24)
    await leaveMap()
    await playing()
    assert.deepEqual(await page.evaluate(() => [interruptions, players.size]), [[], 1])

    // The optional map tune is exclusive. Return to the score either
    // from the map itself or by closing it while that tune is playing.
    await page.keyboard.press('m')
    await click('audio')
    await quiet()
    const pausedAt = await page.evaluate(() => score.currentTime)
    await click('audio')
    await page.waitForFunction(t => !score.paused && score.currentTime > t, pausedAt)
    await click('audio')
    await quiet()
    await leaveMap()
    await playing()
    console.log('Map entry, continuous music, optional map tune, return and mute passed')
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

    await require('./career-fixture.cjs').openForge(page)
    await page.waitForFunction(() => birds[0].gain.value < .001 && !score.paused)
    await click('leave')
    await playing()
    await page.waitForFunction(() => birds[0].gain.value > .03 && birds[0].gain.value < .08)
    await page.evaluate(() => {
      window.atPause = score.currentTime
      score.pause()
    })
    await page.waitForFunction(() => !score.paused && score.currentTime > atPause + .25, undefined, { timeout: 5000 })
    console.log('Unexpected pause recovered in the workshop with no menu or input')

    // The Britons starts at 2:30. Reject the shorter, previous mix even if it loops.
    assert(Math.abs(await page.evaluate(() => score.duration) - 454.7) < .2)
    await page.evaluate(() => { score.defaultPlaybackRate = score.playbackRate = 16 })
    await page.waitForFunction(() => score.currentTime > 153)
    await page.waitForFunction(() => score.currentTime > score.duration - 20)
    await page.waitForFunction(() => score.currentTime > 1 && score.currentTime < 60 && !score.paused)
    assert.deepEqual(await page.evaluate(() => songs), ['river-gate.mp3'])
    assert.deepEqual(await page.evaluate(() => {
      dispatchEvent(new PageTransitionEvent('pagehide'))
      return [players.size, score.paused, birds.length, birds[0].context.state]
    }), [1, true, 1, 'closed'])
    console.log('Map, background tab, yard, Forge, continuous score loop and teardown passed')

    await page.route('**/audio/birds.mp3', route => route.abort())
    await page.reload()
    await click('bench')
    await playing()
    await page.unroute('**/audio/birds.mp3')
    await page.route(url => url.pathname.endsWith('/audio/river-gate.mp3'), route => route.abort())
    await page.reload()
    await click('bench')
    await page.waitForFunction(() => score.error && birds[0]?.gain.value > .1)
    await page.waitForSelector('#visit3')
    assert.deepEqual(errors, [])
    console.log('Either recording can fail without interrupting the other or blocking the journal')
  } finally {
    await browser.close()
  }
})()
