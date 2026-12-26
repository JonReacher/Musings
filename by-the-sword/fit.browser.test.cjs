const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { visit, startCareer, resumeWork } = require('./career-fixture.cjs')
const { buildSync } = require('esbuild')

buildSync({
  stdin: { resolveDir: __dirname, contents: `
    import { smith, forge } from './campaign-fixture'
    import { takePair } from './commission-fixture'
    import { beginWork, resolveStage, timed } from './workpiece'
    const state = smith(), s = state.shop
    state.regions = {woolford:4}
    if(!takePair(state,true))throw Error('Aldith did not accept the higher price')
    const parts = [1,1,1,1]
    forge(state,3,parts,[80,80,80])
    beginWork(s,3,parts,state.signature,1,()=>{})
    for (const stage of ['hammer','quench']) resolveStage(state,2,stage,timed,undefined,()=>{})
    s.shift.minute = 1230
    s.shift.orders = []
    s.shift.visitDay = 1
    export default state` },
  platform:'node',bundle:true,outfile:'dist/fit-fixture.cjs',
})
const data = require('./dist/fit-fixture.cjs').default

;(async () => {
  const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try {
    const page = await browser.newPage({reducedMotion:'reduce',viewport:{width:1280,height:720},deviceScaleFactor:.5})
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
    page.on('dialog',d=>d.accept(d.type()==='prompt'?'Herons':undefined))
    await page.addInitScript(()=>{localStorage.setItem('makers-workshop-graphics','low');localStorage.setItem('makers-sound','off')})
    const click = selector => page.locator(selector).click()
    const offers = async()=>{
      await page.click('#leave')
      await page.click('#commissions')
      await page.click('[data-brief=pair]')
      await page.click('#pairCommission')
      await page.click('[data-review]')
    }
    const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
    const pass = (i,rushed=false) => page.locator('#grind').evaluate((dialog,{i,rushed})=>{
      const start = performance.now()
      function send(type,key,ms) {
        const e = new KeyboardEvent(type,{key,bubbles:true,cancelable:true})
        Object.defineProperty(e,'timeStamp',{value:start+ms})
        dialog.dispatchEvent(e)
      }
      for (let n=0;n<(i===2?4:3);n++) send('keydown',i===1?'ArrowLeft':'ArrowRight',0)
      send('keydown',' ',0)
      if (!rushed) send('keydown',i===1?'ArrowRight':'ArrowLeft',800)
      send('keyup',' ',rushed?540:1600)
    },{i,rushed})
    await startCareer(page,data)
    await resumeWork(page)
    await pass(0)
    await pass(1)
    await pass(2,true)
    assert.match(await page.innerText('#grind .accept'),/22:00/)
    assert.match(await page.innerText('#grind .redo'),/D2 07:45/)
    await click('#grind .accept')
    assert.equal((await read()).shop.shift.minute,1320)
    await click('#leave')
    await click('#bag')
    await click('#manageSets')
    for (const id of [1,2]) await page.click('[data-member="'+id+'"]')
    await page.click('#nameSet')
    await page.click('#closeSets')
    await offers()
    assert(await page.isDisabled('[data-price="110"]'))
    await page.click('#closeSets')
    await visit(page,4)
    await click('#saveGame')
    await click('#newSave')
    await page.waitForSelector('#slot0')
    await click('#loadGame')
    await Promise.all([page.waitForEvent('load'),page.click('#slot0')])
    await click('#bag')
    const restored = await read()
    await page.click('#regrind')
    await page.waitForSelector('#grind .setAside')
    assert(await page.isVisible('#atelier.crafting'))
    await page.click('#grind .setAside')
    assert.equal(await page.locator('#grind').count(),0)
    assert.deepEqual(await read(),restored)
    await page.click('#leave')
    await click('#bag')
    await click('#manageSets')
    await page.click('[data-regrind="2"]')
    await page.waitForSelector('#grind .setAside')
    assert.deepEqual(await read(),restored)
    assert.match(await page.innerText('#grind [role=status]'),/Tip pass/)
    await pass(2)
    await offers()
    assert(await page.isEnabled('[data-price="110"]'))
    const after = await read()
    assert.equal(after.shop.day,2)
    assert.equal(after.shop.shift.minute,465)
    assert.equal(after.shop.items[0].quality,'Fine')
    assert.equal(after.shop.items[0].id,2)
    assert.equal(await page.locator('[data-regrind="2"]').count(),0)
    await page.click('[data-price="110"]')
    await page.reload()
    const sold = await read()
    assert.equal(sold.silver,210)
    assert.equal(sold.setSales.length,1)
    assert.equal(sold.shop.items.length,0)
    assert.deepEqual(errors,[])
    console.log('Named restore, closing forecast, one tip pass and 110 silver on reload passed')
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
