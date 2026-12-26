const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { startCareer } = require('./career-fixture.cjs')
const { buildSync } = require('esbuild')

buildSync({
  stdin: { resolveDir: __dirname, contents: `
    import { smith, forge } from './campaign-fixture'
    import { takeLetter } from './commission-fixture'
    export function orchard() {
      const s = smith()
      if(!takeLetter(s,6))throw Error('Enid’s commission is missing')
      forge(s,0,[2,1,1,1],undefined,s.active)
      s.shop.shift.visitDay = s.shop.day
      return s
    }` },
  platform: 'node', bundle: true, outfile: 'dist/collection-fixture.cjs',
})
const { orchard } = require('./dist/collection-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox'] })
  try {
    const page = await browser.newPage({reducedMotion:'reduce', viewport:{ width:1280,height:720 }, deviceScaleFactor:.5 })
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.addInitScript(() => {
      localStorage.setItem('makers-workshop-graphics','low')
      localStorage.setItem('makers-sound','off')
      window.__THREE_DEVTOOLS__ = new EventTarget()
      __THREE_DEVTOOLS__.addEventListener('observe', ({detail:r}) => {
        if (r.domElement?.id !== 'scene') return
        const render = r.render.bind(r)
        r.render = (...args) => {
          render(...args)
          if (!r.getRenderTarget()) window.frame = r.domElement.toDataURL()
        }
      })
    })
    await startCareer(page,orchard())
    const click = selector => page.locator(selector).evaluate(b => b.click())
    const frame = async () => {
      await page.evaluate(() => new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
      await page.waitForFunction(() => window.frame?.length > 5000)
      return page.evaluate(() => window.frame)
    }
    await page.click('#bag')
    await frame()
    await page.click('#leave')
    // Lock the viewport of the shared renderer across changes to the receipt panel.
    await page.addStyleTag({ content: 'main #scene {width:820px;height:590px}' })
    await page.click('#commissions')
    await page.click('[data-brief="6"]')
    await page.getByRole('button',{ name:'Deliver · Review finish' }).click()
    await page.click('[title="Midnight"]')
    await page.click('#reset')
    const before = await frame()

    await click('#deliver')
    assert.match(await page.innerText('#panel'), /Blue Heron/)
    assert.equal((await frame()) === before, true, 'handover render changed')
    await page.reload()
    await page.addStyleTag({ content: 'main #scene {width:820px;height:590px}' })
    await click('#library')
    assert.match(await page.getByRole('button',{name:/Blue Heron/}).innerText(),/The Orchard · #1/)
    assert.match(await page.getByRole('button',{name:/Old letter/}).innerText(),/ID unrecorded/)
    await page.getByRole('button',{name:/Blue Heron/}).click()
    assert.match(await page.innerText('#panel'),/The Orchard/)
    assert.equal((await frame()) === before, true, 'collection render changed')
    await click('#library')
    await page.getByRole('button',{name:/Old letter/}).click()
    assert.match(await page.innerText('#panel'),/ID unrecorded/i)
    assert.match(await page.innerText('#panel'),/Finish unrecorded · Unrecorded mark/)
    assert.deepEqual(errors,[])
    console.log('Enid’s sword rendered identically at inspection, delivery and after reload')
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
