const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { openForge } = require('./career-fixture.cjs')
const stages = require('./quench.cjs')
const url = process.env.MAKERS_URL || 'http://localhost:3000'

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1100, height: 680 }, deviceScaleFactor: .55 })
    const errors = []
    page.setDefaultTimeout(60000)
    page.on('pageerror', e => { console.error(e); errors.push(e.message) })
    await page.addInitScript(() => {
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function (...args) {
        window.music = this
        return play.apply(this, args)
      }
    })
    const read = () => page.evaluate(() => JSON.parse(sessionStorage.getItem('last-crossing/makers-career-v2')))
    const click = selector => page.locator(selector).click()
    const fits = async () => {
      for (const part of ['#close', '.encounter canvas', '.boutResult']) {
        assert(await page.locator(part).evaluate(el => {
          const box = el.getBoundingClientRect()
          const clip = el.closest('dialog').getBoundingClientRect()
          return box.top >= clip.top && box.bottom <= clip.bottom + 1 && box.right <= clip.right
        }), part)
      }
    }
    const shot = async name => {
      if (process.env.FIGHT_SHOTS) await page.screenshot({ path: process.env.FIGHT_SHOTS + '/' + name + '.jpg' })
    }
    await page.goto(url + '/last-crossing.html')
    await click('#commissions')
    await click('[data-brief="1"]')
    await click('#meetMara')
    await page.locator('.conversation img').evaluate(img=>img.decode())
    assert.match(await page.innerText('.conversation'),/Lady Mara.*chestnut grip.*30 silver.*6 deposit.*Bring your own metal and charcoal/is)
    await click('.conversation .primary')
    await page.waitForSelector('#orderCue')
    await openForge(page)
    for (let i = 0; i < 4; i++) await click('[data-requested]')
    await page.evaluate(() => {
      const start = performance.now()
      performance.now = () => start
    })
    await click('#makeA')
    await stages.hammer(page)
    await stages.heat(page)
    await stages.grind(page, 'last-crossing')
    await page.evaluate(() => { delete performance.now })
    await click('#selectCommission')
    await click('[data-brief="1"]')
    await page.locator('.orderDetail').getByRole('button',{name:/Deliver/}).click()
    const ready = await read()
    const beforeFilm = await page.evaluate(() => music.currentTime)
    assert(beforeFilm > 0)
    await click('#deliver')
    // No Watch, Play or Report clicks between delivery and the two replies.
    await page.waitForSelector('dialog[open] .encounter #runFilm:enabled')
    const pausedAt = await page.evaluate(() => music.currentTime)
    assert(await page.evaluate(() => music.paused))
    const paid = await read()
    assert.equal(paid.archive.length, 1)
    assert.equal(paid.silver, ready.silver + paid.archive[0].paid)
    assert.match(await page.innerText('.sides'), /Mara’s brother.*Your sword/)
    await page.waitForSelector('.boutResult')
    assert.equal(await page.evaluate(() => music.currentTime), pausedAt)
    assert.equal(await page.innerText('#runFilm'), 'Replay')
    const report = await page.innerText('.boutResult')
    assert.match(report, /Won the final.*I caught Beran.*— Mara’s brother/s)
    assert.match(report, /recommend you to Quartermaster Iven.*— Lady Mara.*Quick return.*\+1 standing/s)
    await fits()
    await shot('mara-final')
    await page.keyboard.press('Escape')
    await page.waitForSelector('#watchEncounter:focus')
    await page.waitForFunction(time => !music.paused && music.currentTime > time, pausedAt)
    await click('#back')
    await click('#library')
    await click('.archive .entry')
    assert.equal(await page.locator('dialog[open]').count(), 0)
    await click('#watchEncounter')
    await click('#showResult')
    assert.equal(await page.innerText('.boutResult'), report)
    await click('#close')
    const after = await read()
    for (const key of ['archive', 'silver', 'count', 'regions', 'trust']) assert.deepEqual(after[key], paid[key])
    console.log('Automatic final, visible fighter and patron replies, manual Collection replay and single award passed')

    // Exercise the alternative delivery path with the same finished blade.
    await page.evaluate(data => sessionStorage.setItem('last-crossing/makers-career-v2', JSON.stringify(data)), ready)
    await page.reload()
    await click('#bag')
    await click('#stockStudio')
    await click('#commission')
    await click('#guildTrial')
    for (let i = 0; i < 3 && await page.locator('#pick').count(); i++) {
      await page.locator('#panel .choice').nth(i).click()
      await click('#pick')
    }
    await page.waitForSelector('dialog[open] .encounter')
    await page.setViewportSize({ width: 360, height: 780 })
    await page.waitForSelector('#runFilm:enabled')
    await click('#showResult')
    assert.equal(await page.innerText('.boutResult'), report)
    await fits()
    await shot('mara-phone')
    assert.equal((await read()).archive.length, 1)
    await page.goto(url + '/first-light.html')
    await click('#brief2')
    assert.doesNotMatch(await page.innerText('.conversation'),/Lady Mara wrote/)
    await click('.conversation .primary')
    await page.waitForSelector('#releaseBrief')
    await page.goto(url + '/recommended.html')
    await click('#brief2')
    assert.match(await page.innerText('.conversation'),/Lady Mara wrote to me about Last Crossing/)
    await click('.conversation .primary')
    await page.waitForSelector('#releaseBrief')
    assert.equal((await read()).archive.length, 1)
    assert.equal(await page.evaluate(() => localStorage.getItem('makers-career-v2')), null)
    assert.deepEqual(errors, [])
    console.log('Guild trial autoplay, narrow layout, Report and isolated commission saves passed')
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
