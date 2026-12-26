const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await browser.newPage({
      deviceScaleFactor: 0.35,
      viewport: { width: 1050, height: 780 },
    })
    p.setDefaultTimeout(90000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e))
    const state = require('./career-fixture.cjs').career()
    Object.assign(state.shop, {
      xp: 150,
      serial: 1,
      items: [
        {
          id: 1,
          type: 3,
          name: 'Common Dagger',
          parts: [1, 1, 1, 1],
          tier: 1,
          value: 19,
          results: { grind: { score: 85 } },
        },
      ],
    })
    state.silver = 10
    await p.addInitScript(require('./pad-fixture.cjs').installPad)
    const tap = k => p.evaluate(k => window.tap(k), k)
    await p.addInitScript((s) => {
      if (!localStorage.getItem('makers-career-v2'))
        localStorage.setItem('makers-career-v2', JSON.stringify(s))
      localStorage.setItem('makers-workshop-graphics', 'low')
    }, state)
    await p.goto(require('./career-fixture.cjs').workshopUrl())
    const read = () => p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const checkScreen = async () => {
      assert.deepEqual(await p.locator('#viewport').boundingBox(), {
        x: 0,
        y: 0,
        ...p.viewportSize(),
      })
    }
    const open = async () => {
      if (!await p.isVisible('.county[open]')) await p.keyboard.press('m')
      await checkScreen()
      await p.click('#openGifts')
      await p.focus('[data-region=woolford]')
      await p.keyboard.press('Enter')
    }
    await p.keyboard.press('m')
    await checkScreen()
    const desktop = p.viewportSize()
    for (const width of [320,390]) {
      await p.setViewportSize({width,height:844})
      const label = p.locator('#names textPath[href="#nameAcworth"]')
      const bounds = await label.evaluate(async el => {
        await document.fonts.ready
        await new Promise(resolve => requestAnimationFrame(resolve))
        const {left,right} = el.getBoundingClientRect()
        return {left,right}
      })
      assert(bounds.left >= 8 && bounds.right <= width - 8 && bounds.right > bounds.left,
        'Acworth must fit inside the map border at ' + width + 'px')
    }
    await p.setViewportSize(desktop)
    assert.equal(await p.locator('.town').count(), 12)
    assert.equal(await p.locator('#roads .track').count(), 19)
    assert.equal(await p.locator('[data-stop]').count(), 5)
    for (const attr of ['aria-label','title'])
      assert.equal(await p.getAttribute('[data-stop=ashwick]',attr),'Ashwick · Gifts and letters')
    assert.equal(await p.innerText('#current'), 'Acworth')
    assert.equal(await p.getAttribute('.town.rebel','data-seat'), 'Bastards Haven')
    await p.getByRole('button', { name: 'Travel to Eorlstan' }).click()
    await p.click('#pauseJourney')
    assert.equal(await p.locator('#highlight .track').count(), 3)
    await p.click('#leaveMap')
    assert(await p.isVisible('#pauseJourney:focus'))
    await p.reload()
    assert.equal(await p.innerText('#target'), 'Eorlstan')
    assert.equal(await p.getAttribute('#pauseJourney', 'aria-label'), 'Resume')
    await p.click('#skipJourney')
    assert.equal(await p.innerText('#current'), 'Eorlstan')
    await p.locator('dialog.market[open][aria-label="Eorlstan market"]').waitFor()
    await p.click('dialog.market [data-back]')
    assert.equal((await read()).silver, 10)
    await p.click('[data-stop=woolford]')
    assert.equal(await p.getAttribute('[data-region=woolford]', 'aria-pressed'), 'true')
    await p.selectOption('.county select', '1')
    await p.click('[data-send]')
    assert.equal((await read()).silver, 7)
    await p.reload()
    await open()
    assert.match(await p.innerText('.county'), /En route/)
    await p.click('[data-back]')
    assert.equal(await p.innerText('#current'), 'Eorlstan')
    await p.click('#journalOpen')
    assert.match(
      await p.innerText('#journalPage'),
      /Acworth → Dunstanmere → Ashwold Keep → Eorlstan/,
    )
    await p.keyboard.press('Escape')
    await require('./career-fixture.cjs').returnHome(p)
    assert.equal((await read()).shop.day,2)
    await p.click('#bench')
    await p.click('#visit4')
    await p.click('#sleep')
    await p.waitForFunction(() => JSON.parse(localStorage.getItem('makers-career-v2')).shop.shift.justWoke)
    await p.reload()
    await open()
    assert.match(await p.innerText('.county'), /Lady Enid/)
    assert.match(await p.getAttribute('[data-stop=ashwick]', 'aria-label'), /Lady Enid/)
    await p.click('[data-region=ashwick]')
    assert.match(await p.innerText('.county'), /recommendation/)
    await p.setViewportSize({ width: 375, height: 670 })
    await checkScreen()
    assert(await p.locator('.couriers').evaluate((e) => e.scrollWidth <= e.clientWidth))
    await p.keyboard.press('Escape')
    await p.locator('.couriers[open]').waitFor({ state: 'detached' })
    await p.click('#journalOpen')
    await p.click('#townIndex')
    await p.getByRole('button', { name: /Travel to Stanburh,/ }).click()
    await p.click('#skipJourney')
    assert.equal(await p.innerText('#current'), 'Stanburh')
    await p.locator('dialog.market[open][aria-label="Stanburh market"]').waitFor()
    await p.keyboard.press('Escape')
    await p.locator('dialog.market').waitFor({state:'detached'})
    await p.keyboard.press('Escape')
    await p.click('#stayHere')
    assert.equal(await p.innerText('#current'),'Stanburh')
    const end = await read()
    assert.equal(end.silver, 7)
    assert.equal(end.shop.items.length, 0)
    assert.deepEqual(end.regions, { woolford: 2, ashwick: 1 })
    await p.setViewportSize({width:1280,height:720})
    assert.match(await p.innerText('#townMarket'),/Buy supplies/)
    await p.getByRole('button',{name:'Travel to Acworth',exact:true}).click()
    await p.click('#skipJourney')
    await p.locator('.county').waitFor({state:'detached'})
    await p.keyboard.press('m')
    assert.match(await p.innerText('#townMarket'),/Trade at River Gate/)
    await p.click('#townMarket')
    await p.click('#tradeBuy')
    await p.locator('#buy2').waitFor()
    assert.equal((await read()).silver,7)
    // Both legs to Nell survive a deliberate pause and a page reload.
    const {seed,career} = require('./career-fixture.cjs')
    const opening = career()
    opening.shop.xp = 150
    opening.silver = 10
    await seed(p,opening)
    const escape = () => p.keyboard.press('Escape')
    const awayOnly = async () => {
      assert(await p.isVisible('dialog.county[open]'))
      // Shortcuts and keyboard focus cannot pass through the modal to the workshop.
      for (const key of ['g','j','e']) await p.keyboard.press(key)
      await p.focus('#bench')
      assert(!await p.isVisible('#bench:focus'))
      assert(!await p.isVisible('#shop[data-station="0"]'))
    }
    const pauseAndFinish = async (target) => {
      await p.click('#pauseJourney')
      const paused = (await read()).travel
      assert(paused.underway.paused)
      assert.equal(paused.underway.target,target)
      for (const leave of [escape,()=>tap('b'),()=>p.click('#leaveMap')]) {
        await leave()
        await awayOnly()
        assert.equal(await p.getAttribute('#pauseJourney','aria-label'),'Resume')
        assert.deepEqual((await read()).travel,paused)
      }
      await p.reload()
      await awayOnly()
      assert.deepEqual((await read()).travel,paused)
      await p.click('#pauseJourney')
      assert.equal(await p.getAttribute('#pauseJourney','aria-label'),'Pause')
      await p.click('#skipJourney')
      if (target === 'Acworth') await p.locator('.county').waitFor({state:'detached'})
      else assert.equal(await p.innerText('#current'),target)
    }
    await p.keyboard.press('m')
    await p.getByRole('button',{name:'Travel to Wulfhamstead',exact:true}).click()
    await pauseAndFinish('Wulfhamstead')
    await p.waitForSelector('.conversation .primary:focus')
    await tap('b')
    await p.waitForSelector('.town.here:focus')
    await p.click('#townMarket')
    await p.click('[data-add=ore]')
    await p.click('[data-buy]')
    await p.waitForSelector('#collected')
    const paid = await read()
    assert.deepEqual(paid.travel,{destinations:['Wulfhamstead']})
    assert.equal(paid.shop.shift.minute,420+204+15)
    assert.equal(paid.marketVisit,1)
    await p.reload()
    await awayOnly()
    assert.equal(await p.locator('.conversation,dialog.market').count(),0)
    assert(await p.isHidden('#townMarket'))
    // Controller discovery after reload requires one neutral frame before Y.
    await p.evaluate(() => window.sample())
    await tap('y')
    await p.waitForSelector('#journal[open]')
    await tap('b')
    assert(!await p.isVisible('#returnTrip'))
    await tap('x')
    await tap('b')
    assert(!await p.isVisible('#returnTrip'))
    for (const [leave,stay] of [[escape,escape],[()=>tap('b'),()=>tap('b')],[()=>p.click('#leaveMap'),()=>p.click('#stayHere')]]) {
      await leave()
      await p.waitForSelector('#stayHere:focus')
      assert.match(await p.innerText('#returnTime'),/68 mi .*14:03/)
      await stay()
      await awayOnly()
      assert.deepEqual((await read()).travel,paid.travel)
    }
    await tap('b')
    await tap('down')
    await p.waitForSelector('#travelHome:focus')
    await tap('a')
    await pauseAndFinish('Acworth')
    await p.waitForSelector('#shop:not(.reading) #walkCanvas:focus')
    const returned = await read()
    assert.deepEqual(returned.travel,{destinations:['Wulfhamstead','Acworth']})
    assert.equal(returned.shop.shift.minute,420+408+15)
    assert.equal(returned.silver,9)
    assert.equal(returned.shop.stock[2],opening.shop.stock[2]+1)
    assert.deepEqual(returned.accounts,paid.accounts)
    assert.equal(returned.marketVisit,1)
    assert.equal(returned.shop.stamina,opening.shop.stamina)

    // An older away save returns through midnight. No duplicate wage or missed order.
    const late = structuredClone(paid)
    late.shop.helper = true
    Object.assign(late.shop.shift,{minute:1260,orders:[{id:0,due:2}],rep:2})
    await seed(p,late)
    await escape()
    assert.match(await p.innerText('#returnTime'),/D2 00:24/)
    await p.click('#travelHome')
    await p.click('#leaveMap')
    assert.equal(await p.getAttribute('#pauseJourney','aria-label'),'Resume')
    await p.reload()
    await p.click('#skipJourney')
    await p.waitForSelector('#shop:not(.reading) #walkCanvas:focus')
    await p.reload()
    const night = await read()
    assert.deepEqual(night.travel,returned.travel)
    assert.deepEqual([night.shop.day,night.shop.shift.minute,night.silver,night.shop.stamina],[2,24,5,late.shop.stamina])
    assert.deepEqual([night.shop.shift.rep,night.shop.shift.relations[0],night.shop.shift.orders.length],[1,-1,0])
    assert.equal(night.accounts.recent.filter(entry=>entry.label.includes('wages')).length,1)
    assert.deepEqual(errors, [])
    console.log(
      'Full-screen map, travel, resume, journal, gifts, reload, sleep and narrow viewport passed',
    )
  } finally {
    await browser.close()
  }
})()
