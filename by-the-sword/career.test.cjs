const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { career, seed, openForge, resumeWork } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await browser.newPage({ deviceScaleFactor:0.35, viewport: { width: 960, height: 680 } })
    p.setDefaultTimeout(120000)
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e)
      console.error(e)
    })
    const read = () => p.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const click = (selector) => p.locator(selector).evaluate((b) => b.click())
    await p.addInitScript(() => {
      localStorage.setItem('makers-workshop-graphics', 'low')
      localStorage.setItem('makers-free-forge-1', 'dormant')
      localStorage.setItem('makers-practice-v1', 'dormant')
      sessionStorage.setItem('makers-practice-v1', 'playing')
    })
    await require('./career-fixture.cjs').legacyOpening(p)
    await p.goto(require('./career-fixture.cjs').workshopUrl('http://localhost:3000/?mode=training#free'))
    await p.waitForSelector('#shop.reading #advice')
    assert.doesNotMatch(await p.innerText('#advice'), /Osric · The working knife/)
    assert.match(await p.innerText('#advice'), /hardwood/)
    assert.equal(await p.locator('#free,#learn,#trialForge,#beginLesson,dialog[open]').count(), 0)
    await click('#help')
    assert.doesNotMatch(await p.innerText('article'), /training|free forge/i)
    await click('#close')
    await click('#next')
    await click('#ref0'); await click('#refineNow'); await click('#confirmRefine')
    await p.waitForSelector('#working', { state: 'detached' })
    assert.equal(await p.getAttribute('#shop', 'data-station'), '-1')
    assert.match(await p.innerText('#next'), /Smelt/)
    assert.match(await p.innerText('#advice'), /^Next step/i)
    const early = await read()
    assert.deepEqual(early.shop.stock, [6, 3, 5, 0, 0, 0, 0, 0, 0])
    assert.equal(early.shop.xp, 6)
    assert.deepEqual(
      await p.evaluate(() =>
        ['makers-free-forge-1', 'makers-practice-v1'].map((key) => localStorage.getItem(key)),
      ),
      ['dormant', 'dormant'],
    )
    await p.reload()
    assert.match(await p.innerText('#advice'), /Smelt/)
    assert.deepEqual(await read(), early)
    console.log('Pre-apprenticeship career and early progress passed')

    const old = career()
    Object.assign(old, {
      count: 1,
      skill: 3,
      silver: 75,
      archive: [{ m: 16, initials: '', f: 2, paid: 25, title: 'Last Crossing' }],
    })
    old.shop.serial = 7
    old.shop.items = [
      {
        id: 7,
        type: 0,
        name: 'Common Sword',
        quality: 'Common',
        tier: 1,
        parts: [1, 1, 1, 1],
        value: 85,
        m: 16,
        initials: '',
      },
    ]
    Object.assign(old.shop.shift, {
      rep: 3,
      relations: [2, 1, 0, 0],
      orders: [{ id: 0, due: 4, pay: 35 }],
    })
    await seed(p, old)
    await click('#bag')
    await click('#stockStudio')
    await click('#sellA')
    const migrated = await read()
    assert.equal(migrated.silver, 113)
    for (const k of ['count', 'skill', 'royal', 'archive', 'signature'])
      assert.deepEqual(migrated[k], old[k])
    assert.deepEqual(migrated.shop.stock, old.shop.stock)
    assert.deepEqual(migrated.shop.shift.relations, old.shop.shift.relations)
    const [order] = migrated.shop.shift.orders
    assert.equal(order.due, 4)
    assert.equal(order.pay, 35)
    assert.ok(order.orderId)
    console.log('Legacy stock sale, rank, archive and active order passed')

    await click('#leave')
    if(!await p.locator('#shop.reading').count())await click('#log')
    await p.locator('.deskNav').getByText('Overview').evaluate(b=>b.click())
    await click('#brief1')
    await click('.conversation .primary')
    await p.waitForSelector('#brief1',{state:'detached'})
    const accepted=await read()
    await openForge(p)
    for (let i = 0; i < 4; i++) await click('[data-pattern="1"]')
    await click('#makeA')
    const paid = accepted.shop.stock.slice()
    paid[1]--
    paid[4] -= 4
    async function resume(stage, stamina, completed) {
      await p.reload()
      await p.waitForSelector('#resume')
      assert.match(await p.innerText('#resume'), new RegExp(stage, 'i'))
      const { shop } = await read()
      assert.deepEqual(shop.stock, paid)
      assert.equal(shop.stamina, stamina)
      assert.equal(shop.pending[0].id, 8)
      assert.equal(shop.pending[0].stage, stage)
      assert.deepEqual(Object.keys(shop.pending[0].results), completed)
      assert.equal(shop.items.length, 0)
      await resumeWork(p)
    }
    await resume('hammer', 100, [])
    const stages = require('./quench.cjs')
    await stages.hammer(p)
    await resume('quench', 68, ['hammer'])
    await stages.heat(p)
    await resume('grind', 44, ['hammer','quench'])
    await stages.grind(p)
    await p.waitForSelector('#commission')
    await p.reload()
    const { shop } = await read()
    assert.equal(shop.items.length, 1)
    assert.equal(shop.items[0].id, 8)
    assert.equal(shop.items[0].commission.patronId, 'mara')
    assert.deepEqual(Object.keys(shop.items[0].results), ['hammer', 'quench', 'grind'])
    assert.deepEqual(shop.pending, [])
    assert.deepEqual(shop.stock, paid)
    assert.equal(shop.shift.orders[0].orderId, order.orderId)
    assert.equal(shop.shift.minute, 690)
    assert.equal(shop.stamina, 20)
    assert.deepEqual(errors, [])
    console.log('Reload at each unresolved stage, one charge and one finished piece passed')
  } finally {
    await browser.close()
  }
})()
