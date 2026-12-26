const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { career, seed, startCareer } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try {
    const page = await browser.newPage({reducedMotion:'reduce',viewport:{width:1280,height:720},deviceScaleFactor:.5})
    page.setDefaultTimeout(90000)
    await page.addInitScript(()=>localStorage.setItem('makers-workshop-graphics','low'))
    const errors = []
    page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
    await page.addInitScript(installPad)
    const s = career()
    s.regions = { woolford:4 }
    s.mail = { day:1, letters:[], pair:1 }
    s.shop.xp = 120
    s.shop.items = [1,2].map(id=>({
      id,type:3,parts:[1,1,id===1?1:6,1],quality:id===1?'Common':'Fine',tier:1,
      m:16,name:'Dagger',value:40,stats:[1,2,3,4,1.5,2],
    }))
    s.shop.equipped = 1
    const click = selector => page.locator(selector).click()
    const trade = async()=>{
      await click('#commissions')
      await click('[data-brief=pair]')
      await click('#pairCommission')
    }
    const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
    await startCareer(page,s)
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
    assert.equal(await page.locator('#sell0,#sellA').count(),0)
    assert.equal((await read()).shop.equipped,null)
    await click('#manageSets')
    await page.waitForSelector('#setBook section img[src]')
    assert.match(await page.innerText('#setBook'),/Swallows/)
    await page.click('[data-review]')
    assert(await page.isDisabled('[data-price="110"]'))
    assert(await page.isEnabled('[data-price="100"]'))
    assert.match(await page.innerText('#setBook'),/#1 is Common/)
    if (process.env.SET_SHOT) await page.screenshot({path:process.env.SET_SHOT})
    await page.click('[aria-label="Inspect #2"]')
    assert.equal(await page.locator('#sellA,#commission').count(),0)
    assert.match(await page.innerText('#purchase'),/Reserved · Swallows/)
    await page.click('#manageSets')
    page.once('dialog',d=>d.accept())
    await page.click('[data-release]')
    assert.equal((await read()).shop.sets.length,0)
    assert.equal((await read()).shop.items.length,2)
    assert.equal((await read()).silver,0)
    assert.equal(await page.locator('[data-contract]').count(),0)
    await click('#closeSets')
    await click('#leave')
    await trade()
    assert.match(await page.innerText('#setBook'), /Aldith wants two daggers with matching guards.*Review offers.*Deliver here.*No deadline/s)
    await page.click('[data-contract="100"]')
    assert.match(await page.innerText('#setBook'), /100 silver · Common or better on both.*Deliver here.*No deadline/s)
    assert.equal((await read()).pairOrder.price,100)
    await page.evaluate(async()=>{
      await window.sample()
      await window.seek('[data-member="1"]')
      await window.tap('a')
      await window.seek('[data-member="2"]')
      await window.tap('a')
      await window.seek('#nameSet')
      await window.tap('a')
      await window.tap('a')
      await window.tap('y')
    })
    await page.waitForSelector('[data-review]')
    await page.click('[data-review]')
    page.once('dialog',d=>d.accept())
    await page.click('[data-price="100"]')
    assert.equal((await read()).silver,100)
    await page.reload()
    await page.click('#library')
    assert.equal(await page.locator('.entry').count(),2)
    await page.locator('.entry').first().click()
    assert.match(await page.innerText('#panel'),/sold together · 100 silver total/)
    assert.equal((await read()).setSales.length,1)
    // A finished sword can weigh less than its generic pattern rating.
    Object.assign(s.shop.items[1],{
      type:0,name:'Sword',stats:[17,51,41,50,'1.30',34],
      plan:{intent:0,values:[77,1.10,8,.086]},finished:{values:[77,1.10,8,.086],temper:100},
    })
    await seed(page,s)
    await trade()
    assert.match(await page.innerText('[data-member="2"]'),/1\.10 kg/)
    await page.evaluate(()=>{
      const original = Storage.prototype.setItem
      Storage.prototype.setItem = function(key,value) {
        if (key === 'makers-career-v2') throw new DOMException('Full','QuotaExceededError')
        return original.call(this,key,value)
      }
    })
    assert.match(await page.innerText('#setBook'), /Aldith wants two daggers with matching guards.*Review offers.*Deliver here.*No deadline/s)
    await page.click('[data-contract="100"]')
    assert.match(await page.innerText('#setBook'), /100 silver · Common or better on both.*Deliver here.*No deadline/s)
    assert.match(await page.innerText('#setBook [role=alert]'),/session only/)
    assert.equal((await read()).pairOrder,undefined)
    assert.deepEqual(errors,[])
    console.log('Named set, artwork, reserved Stock, dismantling, pad entry, sale and storage failure passed')
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
