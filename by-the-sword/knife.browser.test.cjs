const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { buildSync } = require('esbuild')
const { workshopUrl, openForge } = require('./career-fixture.cjs')
const stages = require('./quench.cjs')

// Isolate the first XP at which a knife is possible, with iron ready.
buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { newCareer } from './new-career'
    import { scheduleLetter } from './commission-fixture'
    import { smithingXP } from './progression'
    const state = newCareer('independent',22)
    state.signature = {m:16, initials:'A'}
    state.shop.xp = smithingXP(7)
    state.shop.stock[1] = 1
    state.shop.stock[4] = 2
    scheduleLetter(state,0)
    export default state`},
  platform:'node',bundle:true,outfile:'dist/knife-fixture.cjs',
})
const data = require('./dist/knife-fixture.cjs').default

;(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:process.env.PASS_SHOTS?1:.5})
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
    await page.addInitScript(state=>{
      localStorage.setItem('makers-workshop-graphics','low')
      if(!localStorage.getItem('makers-career-v2'))localStorage.setItem('makers-career-v2',JSON.stringify(state))
    },data)
    const read = ()=>page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
    const click = selector=>page.locator(selector).click()
    const fit = async()=>{for(let i=0;i<4;i++)await click('[data-pattern="1"]')}
    await page.goto(workshopUrl())
    await click('#commissions')
    await click('[data-brief="0"]')
    assert.match(await page.innerText('.orderDetail'),/The working knife.*one signed knife.*Smithing 7/is)
    assert.equal(await page.locator('[data-brief="4"]').count(),0)
    await click('#startOrder')
    await page.waitForSelector('#orderCue')
    assert.equal((await read()).active.type,5)
    await openForge(page)
    assert.deepEqual(await page.locator('#families button').allTextContents(),
      ['Knife','Tools'])
    assert(await page.isVisible('[data-family="5"].lit'))
    assert.equal(await page.locator('[data-tier],.motifs .lock').count(),0)
    assert.deepEqual(await page.locator('[data-pattern]').evaluateAll(rows=>rows.map(r=>r.dataset.pattern)),['1','6'])
    await click('[data-family="5"]')
    await fit()
    assert.match(await page.innerText('#makeA'),/Forge Knife/)
    await page.waitForSelector('#drawing img[src]')
    if(process.env.PASS_SHOTS)await page.screenshot({path:process.env.PASS_SHOTS+'/knife.png'})
    await click('#makeA')
    await stages(page)
    await page.waitForSelector('#returnForge')
    assert.equal((await read()).shop.items.length,1)
    await click('#leave')
    await click('#commissions')
    await click('[data-brief="0"]')
    await page.getByRole('button',{name:'Deliver · Review finish'}).click()
    await click('#deliver')
    const paid = await read()
    assert.equal(paid.archive[0].type,5)
    assert.equal(paid.archive[0].title,'The working knife')
    assert.equal(paid.shop.xp,161)
    assert.equal(paid.shop.items.length,0)
    assert.deepEqual(errors,[])
    console.log('Smithing 7, knife first, advanced families hidden, three stages and paid working knife passed')
  } finally { await browser.close() }
})()
