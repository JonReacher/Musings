const { chromium } = require('playwright')
const assert = require('node:assert/strict')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ deviceScaleFactor:0.35, viewport: { width: 960, height: 680 } })
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror', error => errors.push(error))
    const click = selector => page.locator(selector).evaluate(b => b.click())
    const cursor = () => page.locator('#walkCanvas').evaluate(c => getComputedStyle(c).cursor)
    await require('./career-fixture.cjs').legacyOpening(page)
    await page.goto(require('./career-fixture.cjs').workshopUrl(process.env.GAME_URL || 'http://localhost:3000'))
    await click('#shut')

    const lock = on => page.waitForFunction(on =>
      (document.pointerLockElement?.id==='walkCanvas')===on &&
      document.querySelector('#world').classList.contains('steering')===on,on,{timeout:10000})
    await page.mouse.move(400, 300)
    assert.notEqual(await cursor(),'none')
    await page.mouse.click(400,395)
    await lock(true)
    assert.equal(await cursor(),'none')
    assert(await page.isVisible('#aim'))
    await page.mouse.move(959,300)
    await lock(true)
    await page.keyboard.press('Alt')
    await lock(false)
    assert.notEqual(await cursor(),'none')
    const pin=()=>page.locator('#walk0').evaluate(el=>el.style.left)
    const initial=await pin()
    await page.mouse.move(410,305)
    assert.equal(await pin(),initial)
    await page.keyboard.press('Alt')
    await lock(true)
    await page.keyboard.press('j')
    await lock(false)
    assert.notEqual(await cursor(), 'none')
    await page.click('#shut')
    await lock(true)
    await page.keyboard.press('Alt')
    await lock(false)
    // Wait for pointerlockchange to finish updating the hint before simulating a denial.
    await page.waitForSelector('#lookHelp:has-text("Click to look")')
    await page.evaluate(()=>{document.querySelector('#walkCanvas').requestPointerLock=()=>Promise.reject(Error('denied'))})
    await page.mouse.click(400,395)
    await page.waitForSelector('#lookHelp:has-text("unavailable")')
    assert.notEqual(await cursor(),'none')
    console.log('Mouse capture, Alt, journal release, recapture and denied lock passed')
    assert.equal(await page.locator('#loadSmith').count(),0)
    await require('./career-fixture.cjs').seed(page)
    await require('./career-fixture.cjs').openForge(page)
    for (let i = 0; i < 4; i++) await click('[data-pattern="1"]')
    assert.equal(await page.isEnabled('#makeA'), true)
    await click('#makeA')
    await page.waitForSelector('#anvil')
    assert.deepEqual(errors, [])
    console.log('Isolated fixture and forge entry passed')
  } finally { await browser.close() }
})()
