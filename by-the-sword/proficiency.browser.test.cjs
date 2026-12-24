const { smithingXP } = require('./progression.ts')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, seed, openForge, workshopUrl, openPending, resumeWork } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720}, deviceScaleFactor:.5})
    const errors = []
    page.on('pageerror', e => { errors.push(e); console.error(e) })
    page.on('dialog', d => d.accept())
    page.setDefaultTimeout(90000)
    await page.addInitScript(installPad)
    await page.addInitScript(() => localStorage.setItem('makers-workshop-graphics', 'low'))
    await page.goto(workshopUrl())
    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const click = selector => page.locator(selector).evaluate(b => b.click())
    const overview = () => page.locator('.deskNav').getByText('Overview').evaluate(b => b.click())
    async function reserve(tier) {
      await openForge(page)
      for (let i = 0; i < 4; i++) await click('[data-pattern="' + tier + '"]')
      await click('#makeA')
      await page.waitForSelector('#anvil')
    }

    // Recover a dagger from empty stock, then use the sale to finance a sword.
    const empty = career()
    Object.assign(empty.shop, {xp:100, end:2, stamina:120})
    empty.shop.stock.fill(0)
    await seed(page, empty)
    const doWork = async (station,id) => {
      await click('#visit'+station)
      await click('#'+id)
      if(station===0){await click('#refineNow');await click('#confirmRefine')}
      if(station===1)await click('#meltNow')
      await page.locator('#working').waitFor({state:'detached'})
      await overview()
    }
    await doWork(2,'forage')
    assert.deepEqual((await read()).shop.stock,[0,3,1,0,0,0,0,0,0])
    await doWork(0,'ref1')
    await doWork(0,'ref2')
    assert.equal((await read()).shop.stock[4],2)
    await openForge(page)
    await click('[data-family="3"]')
    for(let i=0;i<4;i++) await click('[data-pattern="1"]')
    await click('#makeA')
    await require('./quench.cjs')(page)
    await click('#sellA')
    const funded = await read()
    assert(funded.silver >= 6)
    await page.reload()
    await doWork(4,'sleep')
    await click('#visit2')
    await click('#buy-dagger')
    await page.fill('[data-count=dagger]','2')
    await click('[data-buy]')
    await click('#buy0')
    await click('[data-buy]')
    await overview()
    await doWork(0,'ref0')
    await doWork(1,'smelt0')
    await doWork(1,'smelt0')
    assert.equal((await read()).shop.stock[4],4)
    assert.equal((await read()).silver,funded.silver-6)
    console.log('Foraging, refining and a paid dagger sale funded a sword')
    // Compare identical reservations at the novice threshold.
    const novice = await read()
    Object.assign(novice.shop,{xp:smithingXP(12)+9,stamina:120})
    novice.shop.shift.minute=420
    await seed(page,novice)
    await reserve(1)
    const paid = await read()
    assert.deepEqual(paid.shop.pending[0].challenges.hammer.timing, {version:2, fraction:.275})

    // Play the same late inputs against new and pre-change reservations. Raising
    // live XP after paying must change neither the visible brackets nor the scores.
    paid.shop.xp = smithingXP(62)
    for (const legacy of [false, true]) {
      if (legacy) for (const c of Object.values(paid.shop.pending[0].challenges)) { delete c.timing; delete c.wideWheel }
      await seed(page, paid)
      await openPending(page)
      await page.locator('#resumePiece').evaluate(b => {
        let now = performance.now()
        performance.now = () => now
        b.click()
        for (const zone of document.querySelectorAll('#anvil .zones button')) {
          zone.click()
          for (let i = 0; i < 2; i++) {
            now += 720
            const event = new MouseEvent('click')
            Object.defineProperty(event, 'timeStamp', {value: now})
            document.querySelector('#anvil .primary').dispatchEvent(event)
          }
        }
        delete performance.now
      })
      assert.equal(await page.locator('#anvil .beat i').evaluate(b => parseFloat(b.style.width)), legacy ? 30 : 8.25)
      await click('#anvil .accept')
      const gold = await page.locator('#heat').evaluate(d => {
        const span = parseFloat(d.style.getPropertyValue('--span'))
        const now = performance.now()
        for (const timeStamp of [now,now+3880]) {
          const input = new MouseEvent('click')
          Object.defineProperty(input, 'timeStamp', {value:timeStamp})
          d.querySelector(':scope > button.primary').dispatchEvent(input)
        }
        return span
      })
      assert(legacy ? gold === 16 : gold > 2.1 && gold < 2.3)
      assert.match(await page.innerText('#heat p'), legacy ? /Right on target/ : /Late by 106 ms/)
      await page.reload()
      await resumeWork(page)
      const widths = await page.locator('#grind .gauge').evaluateAll(gs => gs.map(g =>
        100 * parseFloat(getComputedStyle(g, '::before').left) / g.clientWidth))
      assert(Math.abs(widths[0] - (legacy ? 45 : 40)) < .01)
      assert(Math.abs(widths[1] - (legacy ? 45 : 47.25)) < .01)
      await page.locator('#grind').evaluate(d => {
        const start = performance.now()
        function key(type, key, at) {
          const e = new KeyboardEvent(type, {key, bubbles:true, cancelable:true})
          Object.defineProperty(e, 'timeStamp', {value:start+at})
          d.dispatchEvent(e)
        }
        for (let i = 0; i < 3; i++) {
          for (let k = 0; k < (i === 2 ? 4 : 3); k++) key('keydown', i === 1 ? 'ArrowLeft' : 'ArrowRight', 0)
          key('keydown', ' ', 0)
          key('keydown', i === 1 ? 'ArrowRight' : 'ArrowLeft', 900)
          key('keyup', ' ', 1720)
        }
      })
      assert.equal(await page.isVisible('#grind .redo'), !legacy)
      await click('#grind .accept')
      await page.reload()
      const {shop} = await read()
      assert.deepEqual(shop.stock, paid.shop.stock)
      assert.equal(shop.stamina, paid.shop.stamina - 80)
      assert.equal(shop.shift.minute, paid.shop.shift.minute + 270)
      assert.equal(shop.items[0].quality, legacy ? 'Common' : 'Rough')
      const results = shop.items[0].results
      assert.deepEqual([results.hammer.score, results.quench.score, results.grind.score],
        legacy ? [100,100,100] : [70,85,88])
    }
    console.log('New and legacy brackets, late feedback, saved grade, reload and charges passed')

    // Shortest anvil bracket (39.6 ms). Sample RT at 20 ms late and on the
    // centre beat using the normal controller poller and a controlled clock.
    const before = await read()
    await page.goto(new URL('proficiency-57.html', workshopUrl()).href)
    await reserve(4)
    await page.reload()
    await openPending(page)
    const first = await page.locator('#resumePiece').evaluate(async b => {
      await window.sample()
      let now = performance.now()
      performance.now = () => now
      b.click()
      now += 470
      await window.tap('rt')
      const result = document.querySelector('#anvil [role=status]').textContent
      now += 450
      await window.tap('rt')
      delete performance.now
      return result
    })
    assert.match(first, /1 \/ 8 strikes · Near beat/)
    assert.match(await page.innerText('#anvil [role=status]'), /2 \/ 8 strikes · On beat/)
    assert.deepEqual(await read(), before)
    assert.deepEqual(errors, [])
    console.log('Simulated controller reached the shortest novice hammer bracket')
  } finally { await browser.close() }
})()
