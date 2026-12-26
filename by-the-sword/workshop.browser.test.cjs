const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { career } = require('./career-fixture.cjs')

// Only this browser receives the alternate layout. Keep the real scene,
// career, station actions and camera, including on a full page reload.
const fixture = buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: `
      const { riverGate } = require('./riverGate')
      const mount = riverGate.mount
      riverGate.equipment = {
        ...riverGate.equipment,
        forge: { at: [-.55, 1.32, 5.9], stand: [-.53, 7.29], obstacle: [-1.45, .07, 5.46, 6.34] },
      }
      delete riverGate.equipment.knight
      window.mounts = 0
      riverGate.mount = context => {
        window.mounts++
        window.view = context
        return mount(context)
      }
      require('./main')
    `,
  },
  loader: { '.css': 'empty' },
  bundle: true,
  minify: true,
  write: false,
}).outputFiles[0].text

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ deviceScaleFactor: .35, viewport: { width: 960, height: 620 } })
    // Normal camera motion here, including on a software WebGL runner.
    page.setDefaultTimeout(120000)
    const errors = []
    page.on('pageerror', error => { console.error(error); errors.push(error.message) })
    await page.addInitScript(require('./pad-fixture.cjs').installPad)
    await page.route('**/app.js*', route => route.fulfill({ body: fixture, contentType: 'text/javascript' }))
    const state = career()
    state.shop.xp = 150
    state.travel = { destinations: ['Wulfhamstead', 'Acworth'] }
    await page.addInitScript(data => {
      localStorage.setItem('makers-workshop-graphics', 'low')
      if (!localStorage.getItem('makers-career-v2'))
        localStorage.setItem('makers-career-v2', JSON.stringify(data))
    }, state)
    const click = id => page.locator('#' + id).evaluate(b => b.click())
    const forge = page.locator('#atelier.crafting:not([hidden]) #toolsFamily')
    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const position = () => page.evaluate(() => window.view.camera.position.toArray())
    await page.goto(require('./career-fixture.cjs').workshopUrl())
    await click('bench')
    await page.waitForSelector('#visit3')
    assert.equal(await page.locator('#visitKnight, #walk9, #trial').count(), 0)
    await click('shut')
    const pins = page.locator('#places .pin:visible')
    await page.waitForSelector('#walkCanvas')
    assert.equal(await pins.count(),0)
    assert(await page.isVisible('#aim'))
    assert(await page.isHidden('#lookHelp'))
    assert.deepEqual(await page.locator('#meters span').allTextContents(),['0 silver','River Gate 0/100'])
    assert.equal(await page.locator('#meters :is(button,[tabindex]),#purse').count(),0)
    assert.deepEqual(await position(), [-1.48, 1.59, 10.43])

    // Header navigation never sets a walking destination, even in a different room.
    assert.deepEqual(await page.locator('header nav button').allTextContents(),['Workshop','Commissions','Assistants','Collection','Journal','Inventory','Perks','Menu'])
    await page.evaluate(async () => {
      await window.sample()
      await window.sample('axes',[.12,0,-.13,.1])
      await window.sample('axes',[0,0,0,0])
    })
    assert.deepEqual(await position(), [-1.48, 1.59, 10.43])
    const tap = k => page.evaluate(key => window.tap(key),k)
    for (const [key,id] of [['lb','help'],['rb','bench'],['rb','commissions'],['rb','assistants'],['rb','library'],['rb','log'],['rb','bag'],['rb','skills'],['rb','help'],['rb','bench'],['lb','help']]) {
      await tap(key)
      assert.equal(await page.locator('header nav .active:focus').getAttribute('id'),id)
      assert(await page.isHidden('#use'))
    }
    await tap('b')
    assert.equal(await page.locator('header nav .active').getAttribute('id'),'bench')
    await tap('rb')
    await tap('lb')
    await tap('a')
    await page.waitForSelector('#visit3')
    await tap('b')
    assert.equal(await page.locator('header nav.choosing, dialog[open], #shop.reading').count(),0)
    await tap('rt')
    assert.deepEqual(await position(), [-1.48, 1.59, 10.43])
    assert(await page.isHidden('#use'))
    await tap('rb')
    await page.evaluate(async () => {
      await window.sample('axes',[0,0,.7,-.5])
      await window.sample('axes',[0,0,0,0])
    })
    assert.equal(await page.locator('header nav .active').getAttribute('id'),'bench')
    await page.evaluate(() => window.tap('up'))
    assert(await page.locator('body.usingPad').count())
    await page.waitForSelector('#walk3')
    assert.equal(await page.locator('#tips,#padHint').count(),0)
    await page.keyboard.press('h')
    assert(!await page.locator('body.usingPad').count())
    assert.equal(await pins.count(),0)
    assert(await page.isVisible('#aim'))
    assert(await page.isHidden('#lookHelp'))
    assert.deepEqual(await page.locator('#meters span').allTextContents(),['0 silver','River Gate 0/100'])
    assert.equal(await page.locator('#meters :is(button,[tabindex]),#purse').count(),0)
    // Interrupt a real workshop walk after it has begun. A released key or
    // centred stick must not resume it, open Trade or leave Walking visible.
    const axes = values => page.evaluate(v => window.sample('axes',v),values)
    const still = [0,0,0,0]
    async function walkToTrade() {
      // On software WebGL each cancellation can be several metres farther
      // along the route. Restart from the gate before running out of road.
      const [x,,z] = await position()
      if(Math.hypot(x-3.28,z+2.18)<7){
        await page.reload()
        await page.waitForSelector('#walkCanvas')
      }
      await click('bench')
      await click('visit2')
      await page.waitForFunction(() => {
        const use = document.querySelector('#use:disabled')
        return use?.checkVisibility() && use.textContent.includes('Walking to Trade')
      })
    }
    for (const action of ['d','ArrowLeft','Escape','left stick','right stick','B']) {
      await walkToTrade()
      if (action === 'B') await tap('b')
      else if (action.endsWith('stick')) {
        await axes(action === 'left stick' ? [.8,0,0,0] : [0,0,.8,0])
        await axes(still)
      } else {
        await page.keyboard.down(action)
        await page.waitForSelector('#use:disabled:visible',{state:'detached'})
        await page.keyboard.up(action)
      }
      await page.waitForSelector('#use:disabled:visible',{state:'detached'})
      const [x,,z] = await position()
      await page.evaluate(async () => {
        for (let i=0; i<5; i++) await new Promise(requestAnimationFrame)
      })
      const [afterX,,afterZ] = await position()
      assert(Math.hypot(afterX-x,afterZ-z)<.04,action+' resumed a route')
      assert.equal(await page.locator('#shop.reading').count(),0,action+' failed to cancel the walk')
    }
    // Reload during a walk returns to the gate with the career intact.
    await walkToTrade()
    const beforeWalkReload = await read()
    await page.reload()
    await page.waitForSelector('#walkCanvas')
    assert.equal(await pins.count(),0)
    assert.deepEqual(await position(), [-1.48, 1.59, 10.43])
    assert.deepEqual(await read(),beforeWalkReload)
    assert(await page.isHidden('#use'))

    // Walk straight from the gate. The original anvil is inside the shed.
    await page.keyboard.down('w')
    await page.waitForFunction(() => {
      const use = document.querySelector('#use')
      return !use.hidden && use.textContent.includes('Forge')
    })
    await page.keyboard.up('w')
    assert((await position())[2] > 6.5)
    await page.keyboard.press('e')
    await forge.waitFor()
    await click('toolsFamily')
    await click('makeTools')
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('makers-career-v2')).shop.shift.goods[0] === 10)
    const paid = await read()
    assert.deepEqual(paid.travel, state.travel)

    await page.reload()
    await page.keyboard.press('h')
    await page.waitForSelector('#walk3')
    await page.locator('#walk3').press('Enter')
    await forge.waitFor()
    assert.deepEqual(await page.evaluate(() => window.view.player().stock), paid.shop.stock)

    // Start at the gate again. Workshop must walk to the moved stand,
    // even if the original Forge panel would have offered the same actions.
    await page.reload()
    await click('bench')
    await click('visit3')
    assert.equal(await pins.count(),0)
    await page.keyboard.press('Shift')
    await forge.waitFor()
    const [x, , z] = await position()
    assert(Math.hypot(x + .53, z - 7.29) < .03, 'workshop missed the moved forge')
    assert.deepEqual((await read()).shop, paid.shop)
    assert.deepEqual(await page.evaluate(() => window.view.player().stock), paid.shop.stock)

    // Returning to play preserves the same camera and interaction target.
    await page.keyboard.press('Escape')
    await page.waitForSelector('#shop:not(.reading):not([hidden])')
    for(let i=0;i<3;i++){
      await page.keyboard.press('e')
      await forge.waitFor()
      await click('leave')
      await page.waitForSelector('#shop:not(.reading):not([hidden])')
      const [afterX,,afterZ]=await position()
      assert(Math.hypot(afterX-x,afterZ-z)<.04)
    }
    assert.equal(await page.evaluate(()=>window.mounts),1)
    await page.evaluate(() => {
      window.opens = 0
      new MutationObserver(records => window.opens += records.filter(r=>r.oldValue!==null).length)
        .observe(document.querySelector('#atelier'), { attributeFilter: ['hidden'],attributeOldValue:true })
    })
    await page.keyboard.press('e')
    await forge.waitFor()
    assert.equal(await page.evaluate(() => window.opens), 1)
    // A held across arrival must not begin work or change family.
    await page.evaluate(async () => {
      await window.tap('b')
      await window.sample()
      await window.sample('a')
      for(let i=0;i<5;i++) await window.sample()
    })
    assert(await forge.isVisible())
    assert.equal(await page.evaluate(() => window.opens), 2)
    await page.evaluate(() => window.sample('a', 0))
    assert.deepEqual((await read()).travel, state.travel)
    assert.deepEqual(await page.evaluate(() => {
      dispatchEvent(new PageTransitionEvent('pagehide'))
      return [window.view.signal.aborted, window.view.scene.children.length, !!document.querySelector('#walkCanvas')]
    }), [true, 0, false])
    assert.deepEqual(errors, [])
    console.log('Header cycling, keyboard and pad route takeover, moved Forge, manual, pin and workshop access, reload, viewer returns and room teardown passed')
  } finally {
    await browser.close()
  }
})()
