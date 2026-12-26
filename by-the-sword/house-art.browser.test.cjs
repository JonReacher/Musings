// Serve the built game as usual. Mount only the house book, without the 3D workshop.
const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { workshopUrl } = require('./career-fixture.cjs')

const bundle = (contents, platform) => buildSync({
  stdin: { resolveDir: __dirname, contents }, platform, bundle: true, write: false,
  loader: { '.css': 'empty' }, ...(platform === 'node' ? { format: 'esm' } : { globalName: 'ui' }),
}).outputFiles[0]

;(async () => {
  const fixtures = bundle(`
    export { founder, lease } from './estate-fixture'
    export { caller } from './visitors-fixture'
    export { funded } from './proving-fixture'
    export { advanceMinutes } from './shift'
  `, 'node')
  const { founder, lease, caller, funded, advanceMinutes } =
    await import('data:text/javascript;base64,' + Buffer.from(fixtures.contents).toString('base64'))
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', args: ['--no-sandbox'],
  })
  try {
    const p = await browser.newPage()
    const errors = []
    p.on('pageerror', e => errors.push(e.message))
    const url = new URL('house-art-check.html', workshopUrl()).href
    await p.route(url, r => r.fulfill({ contentType: 'text/html', body: '<!doctype html><link rel="stylesheet" href="app.css"><body>' }))
    await p.goto(url)
    await p.addScriptTag({ content: bundle("export { houseBook } from './house-book'", 'browser').text })
    const open = async (state, local) => {
      if (await p.isVisible('#exitHouse')) {
        await p.click('#exitHouse')
        await p.locator('#ironHouse').waitFor({ state: 'detached' })
      }
      await p.evaluate(([state, local]) => {
        ui.houseBook({ state, save: () => true, picture: () => '', tone() {}, walk() {}, done() {} }, local)
      }, [state, local])
    }
    const check = async (tab, art) => {
      if (tab) await p.click('#house-' + tab)
      const portrait = art.startsWith('portraits/')
      const img = p.locator(portrait ? `#ironHouse img[src="textures/${art}.webp"]` : '#ironHouse figure > img')
      assert.equal(await img.count(), 1, art)
      if (!portrait) assert.equal(await img.getAttribute('src'), 'textures/estates/' + art + '.webp')
      await img.evaluate(i => i.decode())
      for (const width of [320, 1280]) {
        await p.setViewportSize({ width, height: width === 320 ? 844 : 720 })
        await p.evaluate(() => document.fonts.ready)
        assert(await img.isVisible(), art)
        const overflow = await p.locator('#ironHouse, .houseScroll, .houseEntries').evaluateAll(nodes =>
          nodes.filter(n => n.scrollWidth > n.clientWidth + 1 || n.getBoundingClientRect().right > innerWidth + 1)
            .map(n => n.id || n.className))
        assert.deepEqual(overflow, [], art + ' at ' + width)
      }
    }
    const smith = founder()
    await open(smith)
    await check(null, 'gate')
    const deeds = await p.locator('.houseDeed img').evaluateAll(images => images.map(i => i.getAttribute('src')))
    assert.deepEqual(deeds, ['textures/estates/hammer.webp', 'textures/estates/hall.webp'])
    await open(smith, 'Acworth')
    await check(null, 'portraits/rival-hemma')
    lease(smith, 'Wulfhamstead', false)
    await open(smith, 'Wulfhamstead')
    await check(null, 'portraits/rival-cuthred')
    await check('shop', 'shops')
    await p.click('#house-routes')
    await p.selectOption('#houseFrom', 'River Gate')
    assert.equal(await p.inputValue('#houseFrom'), 'River Gate')
    assert.equal(await p.inputValue('#houseTo'), 'Wulfhamstead')
    assert(await p.isVisible('#houseLot'))
    await check(null, 'carriage')

    await open(caller(true))
    await check('guests', 'portraits/matthias')
    await check('hall', 'hall')
    await check('ledger', 'ledger')

    const school = funded(23)
    await open(school)
    await p.click('#house-guild')
    assert.equal(await p.locator('#ironHouse img[src*="/pupil-"]').count(), 0)
    advanceMinutes(school, (school.house.guild.proofs[0].school.letter - school.shop.day) * 1440)
    await open(school)
    await check('guild', 'portraits/pupil-bess')
    assert.deepEqual(errors, [])
    console.log('House plates, rivals, visitor, pupil letter and carriage passed at 320 and 1280 px.')
  } finally {
    await browser.close()
  }
})().catch(e => { console.error(e); process.exitCode = 1 })
