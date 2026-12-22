const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { career, seed, openForge, workshopUrl } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:.5})
    const errors = []
    page.on('pageerror',e=>errors.push(e.message))
    const s = career()
    s.silver = 20
    s.shop.stock[4] = 0
    s.shop.xp = 120
    const click = selector => page.locator(selector).evaluate(b=>b.click())
    const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
    await page.goto(workshopUrl())
    await seed(page,s)
    await click('#visit2')
    await page.click('#buy-acworth')
    await page.click('[data-buy]')
    await page.click('#tradeMap')
    await page.getByRole('button',{name:'Travel to Wulfhamstead',exact:true}).click()
    await page.click('#skipJourney')
    await page.getByRole('button',{name:'Buy supplies',exact:true}).click()
    await page.click('[data-add=wulfhamstead]')
    await page.click('[data-buy]')
    await require('./career-fixture.cjs').returnHome(page)
    assert.equal((await read()).silver,0)
    await page.reload()
    await openForge(page)
    await page.click('[data-family="3"]')
    for (let i=0;i<4;i++) await click('[data-pattern="1"]')
    assert(await page.isDisabled('#makeA'))
    assert.match(await page.innerText('#purchase'),/Scroll to choose a billet/)
    assert.match(await page.innerText('#catalog'),/One billet replaces two bars/)
    assert.match(await page.innerText('[data-source="wulfhamstead"]'),/Wulfhamstead billet · 1 held/)
    await page.click('[data-source="wulfhamstead"]')
    await page.click('#makeA')
    await require('./quench.cjs')(page)
    const shop = (await read()).shop
    assert.equal(shop.items[0].source,'wulfhamstead')
    assert.deepEqual(shop.billets,{acworth:1,wulfhamstead:0})
    assert.equal(shop.stock[4],0)
    assert.deepEqual(errors,[])
    console.log('Trade, source choice and forging without ordinary bars passed')
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
