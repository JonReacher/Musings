const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { buildSync } = require('esbuild')
const { workshopUrl } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

// Bind the same failing sword as fit.test.ts to a signed Tide Line brief.
// Unsuitable loose stock is never offered for delivery.
buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { smith, forge } from './campaign-fixture'
    import { takeLetter } from './commission-fixture'
    const state = smith()
    state.shop.shift.orders = []
    if (!takeLetter(state,3)) throw Error('Missing letter for Tide Line')
    forge(state,0,[1,1,1,1],[80,80,55],state.active)
    export default state`},
  platform:'node',bundle:true,outfile:'dist/guide-fixture.cjs',
})

;(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce',deviceScaleFactor:.5})
    const errors = []
    page.on('pageerror',e=>errors.push(e.message))
    page.setDefaultTimeout(120000)
    await page.addInitScript(installPad)
    await page.addInitScript(state=>{
      if (!localStorage.getItem('makers-career-v2')) localStorage.setItem('makers-career-v2',JSON.stringify(state))
      localStorage.setItem('makers-workshop-graphics','low')
      localStorage.setItem('makers-sound','off')
    },require('./dist/guide-fixture.cjs').default)
    const read = ()=>page.evaluate(()=>localStorage.getItem('makers-career-v2'))
    const key = k=>page.keyboard.press(k)
    const tap = k=>page.evaluate(k=>window.tap(k),k)
    const scroll = ()=>page.locator('.startPage').evaluate(el=>el.scrollTop)
    const guide = page.locator('#startGuide')
    // Only count complete paragraphs inside the clipped reading area.
    const visible = ()=>guide.evaluate(el=>{
      const box = el.parentElement.getBoundingClientRect()
      return [...el.querySelectorAll('h2,p')].filter(node=>{
        const r = node.getBoundingClientRect()
        return r.top >= box.top-1 && r.bottom <= box.bottom+1
      }).map(node=>node.textContent).join(' ')
    })
    const topic = async name=>{
      assert.equal(await page.locator('.guideIndex [aria-current]').textContent(),name)
      assert(await page.locator('.startPage').evaluate(el=>el.scrollWidth<=el.clientWidth))
      if (process.env.PASS_SHOTS)
        await page.locator('#startMenu').screenshot({path:process.env.PASS_SHOTS+'/guide-'+name+'.png'})
    }
    await page.goto(workshopUrl())
    await page.waitForSelector('#commissions')
    const before = await read()
    await key('p')
    await key('e')
    await key('e')
    await guide.waitFor()
    await page.evaluate(()=>document.fonts.ready)
    assert.match(await visible(),/Work independently.*Forge → Tools.*Learn with the master.*Osric.*Make 10 Nails/)
    await topic('Start')
    await key('z')
    assert.equal(await scroll(),0)
    await key('ArrowDown')
    assert(await scroll()>0)
    await key('ArrowUp')
    assert.equal(await scroll(),0)
    for (const name of ['Lessons','Trade','Forge','Jobs']) {
      await key('c')
      await topic(name)
      if (name === 'Lessons') assert.match(await visible(),/20 more nails.*4 horseshoes.*Refine.*three charcoal.*open the Forge/)
      if (name === 'Trade') assert.match(await visible(),/Nell.*Wulfhamstead.*ore.*one silver.*Working independently/)
      if (name === 'Forge') assert.match(await visible(),/two wrought iron bars.*Smithing 10.*Choose your mark.*Forge Dagger/)
    }
    assert.match(await visible(),/Reading a brief.*Commissions.*[Pp]referred.*[Rr]equired.*60.*55.*five points/)
    await key('c')
    await topic('Contests')
    assert.match(await visible(),/Cutting contests.*owner pays.*12 silver.*[Jj]ournal.*Collection.*Double cut.*Far cut/)
    // Scroll back across the heading. The next shortcut follows the reader.
    await key('ArrowUp')
    await page.locator('.guideIndex [aria-current]').filter({hasText:'Jobs'}).waitFor()
    await key('c')
    await topic('Contests')
    await page.getByRole('button',{name:'Start',exact:true}).click()
    assert.equal(await scroll(),0)
    await key('Escape')
    assert.equal(await read(),before)

    await page.evaluate(()=>window.sample())
    await tap('menu')
    await tap('rb')
    await tap('rb')
    await guide.waitFor()
    assert.equal(await scroll(),0)
    await page.evaluate(async()=>{
      for (const y of [1,0]) await window.sample('axes',[0,0,0,y])
    })
    const moved = await scroll()
    assert(moved>0)
    await tap('down')
    assert(await scroll()>moved)
    for (const name of ['Lessons','Trade','Forge','Jobs','Contests','Career','Saves','Credits']) {
      await tap('rt')
      await topic(name)
    }
    await tap('rt')
    assert.match(await visible(),/Music credits/)
    await tap('lt')
    await topic('Saves')
    await tap('b')
    assert.equal(await read(),before)

    await page.click('#commissions')
    await page.click('[data-brief="3"]')
    assert.match(await page.innerText('.orderTerms'),/Required · grind ≥ 60/)
    assert.match(await page.innerText('.orderDetail'),/Tide Line.*grind 55 · minimum 60.*need 60/s)
    assert.equal(await page.getByRole('button',{name:/Deliver · Review finish/}).count(),0)
    assert.equal(await page.getByRole('button',{name:'Scrap & restart'}).count(),1)
    assert.equal(await page.locator('#deliver').count(),0)
    assert.deepEqual(errors,[])
    console.log('Guide at 1280 × 720, keyboard and Xbox topics, unchanged save and Tide Line refusal passed')
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
