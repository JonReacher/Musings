const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { installPad } = require('./pad-fixture.cjs')
const { career } = require('./career-fixture.cjs')

const url = process.env.MAKERS_URL || 'http://127.0.0.1:3000'
const key = 'makers-career-v2'

async function check(policy) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox', '--autoplay-policy=' + policy],
  })
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:.4})
    page.setDefaultTimeout(45000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.addInitScript(installPad)
    await page.addInitScript(() => {
      localStorage.setItem('makers-workshop-graphics','low')
      // Observe actual playback, Web Audio activation, and draws on the game canvas.
      window.music = new Set()
      window.events = []
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function (...args) {
        window.score = this
        music.add(this)
        return play.apply(this,args)
      }
      window.AudioContext = class extends AudioContext {
        constructor(...args) {
          super(...args)
          events.push('sound')
        }
      }
      const proto = WebGL2RenderingContext.prototype
      for (const name of ['drawArrays','drawElements']) {
        const draw = proto[name]
        proto[name] = function (...args) {
          if (this.canvas.id === 'walkCanvas' && !events.includes('draw')) events.push('draw')
          return draw.apply(this,args)
        }
      }
      const animate = Element.prototype.animate
      Element.prototype.animate = function (...args) {
        if (this.id === 'titleScreen' || this.id === 'titleActions') events.push(this.id)
        return animate.apply(this,args)
      }
    })
    const read = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key)
    const entered = () => page.locator('#titleScreen').waitFor({state:'detached'})
    const playing = () => page.waitForFunction(() => !score.paused && score.currentTime > 0)
    const click = selector => page.locator(selector).click()
    const fullscreen = () => page.evaluate(() => document.fullscreenElement === document.documentElement)
    await page.goto(url)
    assert.deepEqual(await page.locator('#titleActions button').allTextContents(), ['New Game','Load Game','Settings'])
    assert(await page.locator('.titleScene img').evaluate(el => el.naturalWidth > 1200))
    assert.equal(await page.locator('#walkCanvas').count(),0)
    assert.equal(await read(),null)
    if (policy === 'no-user-gesture-required') {
      await playing()
      assert.deepEqual(await page.evaluate(() => events),[])
      assert.deepEqual(errors,[])
      console.log('Title music started without input when allowed')
      return
    }

    await page.keyboard.press('ArrowDown')
    assert(await page.isVisible('#titleLoad:focus'))
    await playing()
    await page.keyboard.press('Enter')
    assert.match(await page.innerText('article'), /No saved games/)
    await page.keyboard.press('Escape')
    await page.evaluate(async () => {await sample(); await tap('down'); await tap('a')})
    await page.waitForSelector('#musicVolume')
    assert.equal(await page.inputValue('#startDisplay'),'fullscreen')
    assert.equal(await fullscreen(),false)
    await click('#guideSound')
    assert(await page.evaluate(() => score.paused))
    await click('#guideSound')
    await page.selectOption('#musicVolume','full')
    await playing()
    await click('#close')
    assert.deepEqual(await page.evaluate(() => events),[])
    const before = await page.evaluate(() => score.currentTime)

    // A delayed scene texture must keep the entire painting up, even long
    // after the button fade has finished. No second start or shortcut may leak.
    let release
    const block = new Promise(resolve => release=resolve)
    await page.route('**/textures/vale.png', async route => {
      await block
      await route.continue()
    }, {times:1})
    const requested = page.waitForRequest('**/textures/vale.png')
    await click('#newGame')
    await page.waitForSelector('#independent:focus')
    await page.keyboard.press('ArrowDown')
    await page.locator('#guided:focus').press('Enter')
    await requested
    assert(await fullscreen(), 'New Game should enter fullscreen while the painting is still up')
    await page.evaluate(() => document.exitFullscreen())
    await page.keyboard.press('p')
    await page.keyboard.press('Escape')
    await page.evaluate(async () => {await tap('a'); await tap('menu')})
    await page.waitForTimeout(950)
    assert.deepEqual(await page.evaluate(() => [
      getComputedStyle(titleActions).opacity, getComputedStyle(titleScreen).opacity,
      shop.inert, !!document.querySelector('dialog[open]'), events, music.size,
    ]), ['0','1',true,false,['titleActions'],1])
    assert.equal(await read(),null)
    assert(await page.evaluate(t => !score.paused && score.currentTime > t, before))
    release()
    await entered()
    await page.waitForSelector('.conversation[data-required]')
    assert.equal(await page.locator('#brief0').count(),0)
    assert.match(await page.innerText('.conversation'),/good hammer/)
    assert.equal(await fullscreen(),false,'An exit during loading must stick')
    await page.waitForFunction(() => events.includes('sound'))
    assert.deepEqual(await page.evaluate(() => [events, music.size, score.volume, shop.inert]),
      [['titleActions','draw','titleScreen','sound'],1,.282,false])
    const fresh = await read()
    assert.equal(fresh.shop.day,1)
    assert.equal(fresh.count,0)
    console.log('Menu controls, music only, blocked texture, first draw and effects after reveal passed')

    const named = career()
    named.shop.day = 8
    named.silver = 91
    const slots = [{name:'Mill & <oak>',date:Date.now(),data:named}]
    await page.evaluate(s => localStorage.setItem('makers-slots-09',JSON.stringify(s)), slots)
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.reload()
    await click('#newGame')
    assert(await page.isVisible('#cancelStart:focus'))
    await click('#cancelStart')
    assert.deepEqual(await read(),fresh)
    await click('#titleLoad')
    assert.equal(await page.locator('.saveRow').count(),2)
    await page.getByRole('button',{name:/Mill & <oak>/}).click()
    assert.equal(await fullscreen(),false,'Opening or cancelling dialogs should keep the title windowed')
    await page.locator('#confirmStart').press('Enter')
    await entered()
    assert(await fullscreen(), 'Loading a named save with Enter should enter fullscreen')
    assert.equal((await read()).silver,91)
    assert.equal(await page.locator('#places .pin:visible').count(),0)
    await page.evaluate(() => document.exitFullscreen())
    await click('#help')
    await page.selectOption('#startDisplay','windowed')
    await page.reload()
    await click('#titleSettings')
    assert.equal(await page.inputValue('#startDisplay'),'windowed')
    assert.equal(await page.inputValue('#stationLabels'),'off')
    await page.selectOption('#stationLabels','on')
    await click('#close')
    await click('#titleLoad')
    await page.locator('.titlePage button').first().click()
    await entered()
    assert.equal(await fullscreen(),false)
    assert.match(await page.getAttribute('#log','title'),/Day 8/)
    await page.waitForSelector('#places .pin:visible')
    await page.reload()
    await click('#titleSettings')
    assert.equal(await page.inputValue('#stationLabels'),'off')
    await page.selectOption('#startDisplay','fullscreen')
    await click('#close')
    await page.evaluate(() => {
      window.attempts = 0
      document.documentElement.requestFullscreen = async () => {
        window.attempts++
        throw new Error('Fullscreen denied')
      }
    })
    await click('#newGame')
    await click('#confirmStart')
    assert.equal((await read()).silver,91)
    await click('#guided')
    await entered()
    assert.equal(await page.evaluate(() => window.attempts),1)
    assert.equal(await fullscreen(),false)
    console.log('Fullscreen at launch, exit during loading, windowed preference and denied request passed')
    assert.equal((await read()).silver,0)
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('makers-slots-09'))),slots)
    console.log('Cancelled reset, named restore, autosave, fresh start and reduced motion passed')

    await require('./career-fixture.cjs').sellFirstNails(page)
    await page.locator('.conversation').waitFor({state:'detached'})
    assert((await read()).silver>0)
    // Rest already confirmed the save. Only its own reload may skip the menu.
    await page.waitForSelector('#trainingCue')
    await click('#bench')
    await click('#visit4')
    await click('#loadGame')
    page.once('dialog', dialog => dialog.accept())
    await Promise.all([page.waitForEvent('load'),click('#slot0')])
    await page.waitForSelector('#walkCanvas')
    assert.equal(await page.locator('#titleScreen').count(),0)
    assert.equal((await read()).silver,91)
    await page.evaluate(() => localStorage.setItem('makers-sound','off'))
    await page.reload()
    await page.waitForSelector('#newGame')
    await page.keyboard.press('ArrowDown')
    assert.deepEqual(await page.evaluate(() => [music.size,events]),[0,[]])
    assert.deepEqual(errors,[])
    console.log('Rest restored directly, manual reload returned to title, saved mute respected')
  } finally {
    await browser.close()
  }
}

;(async () => {
  await check('no-user-gesture-required')
  await check('user-gesture-required')
})()
