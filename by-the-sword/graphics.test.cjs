const {chromium} = require('playwright')
const assert = require('node:assert/strict')

// Exercise the HDR pipeline even on the software WebGL browser used in CI.
;(async () => {
  const browser = await chromium.launch({
    executablePath:'/usr/bin/chromium', args:['--enable-unsafe-swiftshader','--no-sandbox']
  })
  try {
    const page = await browser.newPage({viewport:{width:960,height:620}})
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', m => { if (m.type()==='error') errors.push(m.text()) })
    await page.addInitScript(() => localStorage.setItem('makers-workshop-graphics','high'))
    await require('./career-fixture.cjs').legacyOpening(page)
    await page.goto(require('./career-fixture.cjs').workshopUrl())
    await page.locator('#shut').evaluate(el => el.click())
    await page.waitForSelector('#walkCanvas')
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
    await page.screenshot({path:'/tmp/river-gate-high.png',timeout:60000})
    await page.locator('#help').evaluate(el => el.click())
    assert.equal(await page.inputValue('#graphics'),'high')
    await page.selectOption('#graphics','low')
    assert.equal(await page.evaluate(()=>localStorage.getItem('makers-workshop-graphics')),'low')
    assert.deepEqual(errors,[])
    console.log('Workshop graphics and quality selector passed')
  } finally { await browser.close() }
})()
