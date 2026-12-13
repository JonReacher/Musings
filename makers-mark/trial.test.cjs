const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } })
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
    await p.goto('http://localhost:3000')
    await click('skip')
    await click('log')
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
    const before = await read()
    await click('log')
    await click('visitKnight')
    await wait('#swing')
    await p.waitForTimeout(1400)
    await shot('trial')
    assert.match(await p.innerText('#trial strong'), /Sword/)
    const percent = () => p.innerText('#trial b')
    assert.equal(await percent(), '0%')
    await p.keyboard.press('Space')
    await p.waitForFunction(() =>
      document.querySelector('#trial output').textContent.includes('strike'),
    )
    assert.equal(await percent(), '33%')
    await p.waitForTimeout(1100)
    await p.keyboard.press('r')
    await p.waitForFunction(
      () => document.querySelector('#trial b').textContent === '67%',
    )
    await p.waitForTimeout(1100)
    await p.mouse.click(640, 400, { button: 'middle' })
    await p.waitForFunction(
      () => document.querySelector('#trial b').textContent === '100%',
    )
    assert.match(await p.innerText('#trial output'), /Assessment complete/)
    await p.waitForTimeout(1100)
    await p.evaluate(() => {
      document.querySelector('#drop').click()
      document.querySelector('#cycle').click()
    })
    assert.equal(await percent(), '0%')
    assert.match(await p.innerText('#trial strong'), /Axe/)
    await p.setViewportSize({ width: 390, height: 780 })
    await p.waitForTimeout(1100)
    await shot('knightMobile')
    assert.ok((await p.locator('#trial div').boundingBox()).height < 170)
    assert.equal(await percent(), '0%')
    await p.locator('#swing').click()
    await p.waitForFunction(() =>
      document.querySelector('#trial output').textContent.includes('strike'),
    )
    await p.keyboard.press('Escape')
    assert.equal(await p.isVisible('#trial'), false)
    assert.deepEqual((await read()).shop.items, before.shop.items)
    assert.equal((await read()).shop.xp, before.shop.xp)
    assert.deepEqual(errors, [])
    console.log('Knight passed')
  } finally {
    await b.close()
  }
})()
