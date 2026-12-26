const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROMIUM_PATH ||
      (require('node:fs').existsSync('/usr/bin/chromium')
        ? '/usr/bin/chromium'
        : undefined),
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  const server = await require('esbuild').context({ write: false })
  try {
    const { port } = await server.serve({
      host: '127.0.0.1',
      servedir: __dirname + '/dist',
    })
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } })
    const errors = []
    p.on('pageerror', (e) => {
      console.log(e)
      errors.push(e)
    })
    p.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text().slice(0, 280))
      if (/THREE\.WebGLProgram|WebGL: INVALID_/.test(m.text())) errors.push(m.text())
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
    await require('./career-fixture.cjs').legacyOpening(p)
    await p.goto(require('./career-fixture.cjs').workshopUrl(`http://127.0.0.1:${port}/`))
    // A starting smith has no bulk nail order. The current Commissions
    // button walks to Trade before presenting the available briefs.
    await click('commissions')
    await wait('#commissionBoard[open]')
    assert.match(await p.innerText('#commissionBoard'), /No current orders/i)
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
            xpCurve: 1,
            handForged: 0,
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
    await click('bench')
    await click('visitKnight')
    await wait('#swing')
    await p.waitForTimeout(1400)
    await shot('trial')
    assert.match(await p.innerText('#trial strong'), /Sword/)
    const percent = () => p.innerText('#trial b')
    assert.equal(await percent(), '0%')
    const contact = async (input, expected, label) => {
      await input()
      await p.waitForFunction(
        (value) => document.querySelector('#testingProgress').value === value,
        expected,
      )
      assert.equal(await percent(), Math.round((expected * 100) / 3) + '%')
      assert.match(await p.innerText('#trial output'), label)
      await p.waitForSelector('#trial[aria-busy="false"]')
    }
    const keypress = (key) => () => p.keyboard.press(key)
    const mouse = (button) => () => p.locator('#walkCanvas').click({ button })
    await p.keyboard.down('s')
    await p.waitForFunction(() =>
      document.querySelector('#trial .range').classList.contains('far'),
    )
    await p.keyboard.press('Space')
    await p.waitForFunction(() =>
      document
        .querySelector('#trial output')
        .textContent.includes('Out of range'),
    )
    await p.keyboard.up('s')
    await p.waitForSelector('#trial[aria-busy="false"]')
    assert.equal(await percent(), '0%')
    await p.keyboard.down('w')
    await p.waitForFunction(
      () => !document.querySelector('#trial .range').classList.contains('far'),
    )
    await contact(keypress('Space'), 1, /Sweep strike/)
    await p.keyboard.up('w')
    assert.match(await p.innerText('#trial .range'), /1.4 m/)
    await contact(keypress('r'), 2, /Rise strike/)
    await contact(mouse('middle'), 3, /Assessment complete.*Common/)
    console.log('Assessment complete, retesting the same item')
    await contact(mouse('right'), 3, /Assessment complete/)
    await contact(keypress('f'), 3, /Assessment complete/)
    await contact(mouse('left'), 3, /Assessment complete/)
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
    await contact(() => p.locator('#swing').click(), 1, /Sweep strike/)
    await contact(() => p.locator('#rise').click(), 2, /Rise strike/)
    await contact(() => p.locator('#drop').click(), 3, /Assessment complete/)
    await p.keyboard.press('Escape')
    assert.equal(await p.isVisible('#trial'), false)
    const saved = (await read()).shop.items
    assert.deepEqual(
      saved.map(({ trialHits, ...item }) => item),
      before.shop.items,
    )
    assert.deepEqual(
      saved.slice(0, 2).map((a) => a.trialHits),
      [3, 3],
    )
    await p.reload()
    await click('bag')
    await click('manageInventory')
    await p.waitForSelector('#testPiece1')
    assert.equal(await p.innerText('#testPiece1'), 'Practice')
    assert.equal(await p.innerText('#testPiece3'), 'Test')
    await click('testPiece2')
    await wait('#swing')
    assert.match(await p.innerText('#trial strong'), /Axe/)
    assert.equal(await percent(), '100%')
    assert.match(await p.innerText('#trial output'), /Assessment complete/)
    assert.equal((await read()).shop.xp, before.shop.xp)
    assert.deepEqual(errors, [])
    console.log('Knight passed')
  } finally {
    await server.dispose()
    await b.close()
  }
})()
