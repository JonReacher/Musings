const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await b.newPage({ deviceScaleFactor:0.35, viewport: { width: 1280, height: 800 } })
    const errors = []
    p.on('pageerror', (e) => {
      console.log(e)
      errors.push(e)
    })
    p.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text().slice(0, 280))
    })
    p.setDefaultTimeout(70000)
    const click = (id) => p.locator('#' + id).evaluate((el) => el.click())
    const wait = async (sel) => {
      console.log('waiting', sel)
      await p.waitForSelector(sel)
      console.log('found', sel)
    }
    const shot = (name) => p.screenshot({ path: '/tmp/' + name + '.png' })
    const key = 'makers-career-v2',
      read = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key)
    await p.goto(require('./career-fixture.cjs').workshopUrl())
    assert.match(await p.innerText('#desk'), /Smithing 30/)
    await click('orders')
    assert.equal(await p.locator('#accept0').count(), 0)
    await p.evaluate((k) => {
      const items = [0, 1, 2, 4, 0, 0, 3, 3, 3, 3, 3, 3].map((type, i) => ({
        id: i + 1,
        type,
        m: 16,
        initials: 'A',
        parts: type === 0 || type === 3 ? [1, 2, 1, 1] : [1, 2, 1],
        tier: 2,
        quality: 'Common',
        name: 'Common ' + ['Sword', 'Axe', 'Polearm', 'Dagger', 'Mace'][type],
        value: 10 + i,
      }))
      localStorage.setItem(
        k,
        JSON.stringify({
          signature: { m: 16, initials: '' },
          silver: 100,
          count: 0,
          archive: [],
          royal: false,
          skill: 0,
          finish: 0,
          shop: {
            stamina: 48,
            end: 2,
            xp: 295,
            stock: [8, 0, 5, 0, 0, 0, 0, 0, 0],
            practice: 1,
            day: 1,
            helper: false,
            helperXP: 0,
            energy: 100,
            items,
            serial: 12,
            parts: [4, 3, 3, 4, 3].map((n) =>
              Array.from({ length: n }, () => [1]),
            ),
          },
        }),
      )
    }, key)
    await p.reload()
    assert.equal(await p.locator('dialog[open]').count(), 0)
    const route = async (id, t) => {
      console.log(id)
      if(!await p.locator('#shop.reading').count())await click('log')
      await click(id)
      await wait('#shop.reading[data-station="' + t + '"]')
    }
    await route('visit0', 0)
    await click('ref0'); await click('refineNow'); await click('confirmRefine')
    await wait('#working')
    const sizes = await p.evaluate(async () => {
      const d = document.querySelector('#working'),
        w = []
      while (d.isConnected) {
        w.push([d.offsetWidth, d.offsetHeight, d.clientWidth])
        await new Promise((r) => setTimeout(r, 60))
      }
      return new Set(w.map(String)).size
    })
    assert.equal(sizes, 1)
    await wait('#visitor')
    await shot('visitor')
    await click('accept0')
    assert((await read()).shop.shift.orders[0].due)
    await click('shut')
    await route('visitFood', 11)
    await click('meal0')
    await click('meal1')
    assert.equal((await read()).shop.stamina, 61)
    assert.equal((await read()).silver, 97)
    await shot('lunch')
    await click('shut')
    await route('visitMarket', 10)
    await shot('rates')
    await click('shut')
    await route('visitDisplay', 12)
    assert.equal(await p.locator('#desk .stockLine').count(), 10)
    await shot('exhibit')
    await click('shut')
    await shot('rack')
    await p.setViewportSize({ width: 375, height: 780 })
    await require('./career-fixture.cjs').openForge(p)
    await wait('#forgeSkill')
    await shot('skill11')
    assert.equal(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    )
    assert.deepEqual(errors, [])
    console.log('Hall passed')
  } finally {
    await b.close()
  }
})()
