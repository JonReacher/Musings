const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { career, seed, workshopUrl } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:.5})
    const errors = []
    page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
    await page.addInitScript(installPad)
    const s = career()
    s.shop.xp = 120
    s.shop.items = [1,2].map(id=>({
      id,type:3,parts:[1,1,id===1?1:6,1],quality:id===1?'Common':'Fine',tier:1,
      m:16,name:'Dagger',value:40,stats:[1,2,3,4,1.5,2],
    }))
    s.shop.equipped = 1
    const click = selector => page.locator(selector).evaluate(b=>b.click())
    const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
    await page.goto(workshopUrl())
    await seed(page,s)
    await click('#bag')
    await page.click('#manageSets')
    await page.click('[data-member="1"]')
    await page.focus('[data-member="2"]')
    await page.keyboard.press('Enter')
    assert.match(await page.innerText('#setBook'),/total 80 silver/)
    page.once('dialog',d=>d.accept('Swallows'))
    await page.click('#nameSet')
    await page.waitForSelector('[data-release]')
    await page.reload()
    await click('#bag')
    assert.equal(await page.locator('#sell0,#inspect0').count(),0)
    await click('#manageSets')
    await page.waitForSelector('#setBook section img[src]')
    assert.match(await page.innerText('#setBook'),/Swallows/)
    if (process.env.SET_SHOT) await page.screenshot({path:process.env.SET_SHOT})
    await page.click('[aria-label="Inspect #2"]')
    assert.equal(await page.locator('#sellA,#commission').count(),0)
    await page.click('#viewSet')
    page.once('dialog',d=>d.accept())
    await page.click('[data-release]')
    assert.equal((await read()).shop.sets.length,0)
    assert.equal((await read()).shop.items.length,2)
    assert.equal((await read()).silver,0)
    assert.deepEqual(errors,[])
    console.log('Named set, artwork, reserved Stock and dismantling across reload passed')
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
