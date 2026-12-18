// Exercise the journal action without depending on the Package H entry point.
const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { career } = require('./career-fixture.cjs')

const fixture = career()
fixture.silver = 10
fixture.shop.serial = 1
fixture.shop.items.push({
  id: 1,
  type: 3,
  name: 'Common Dagger',
  tier: 1,
  parts: [1, 1, 1, 1],
  value: 19,
  results: { grind: { score: 85 } },
})
const { outputFiles } = buildSync({
  stdin: {
    resolveDir: __dirname,
    contents: `
      import { mapEntry } from './regional-map'
      import { settleGifts } from './gifts'
      import { rest } from './shift'
      const state = JSON.parse(localStorage.getItem('career')) || ${JSON.stringify(fixture)}
      function save() {
        settleGifts(state)
        localStorage.setItem('career', JSON.stringify(state))
      }
      const button = document.querySelector('#journal')
      mapEntry(state, (text, open) => {
        button.textContent = text
        button.onclick = open
      }, save, () => {})
      document.querySelector('#rest').onclick = () => { rest(state); save() }
    `,
  },
  bundle: true,
  write: false,
  outfile: 'fixture.js',
})

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox'],
  })
  try {
    const page = await browser.newPage()
    await page.route('http://journal.test/', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><meta charset="utf-8">
        <style>${outputFiles.find((f) => f.path.endsWith('.css')).text}</style>
        <button id="journal"></button><button id="rest">Rest</button>
        <script>${outputFiles.find((f) => f.path.endsWith('.js')).text}</script>`,
      }),
    )
    await page.route('http://journal.test/textures/kingdoms/*', (route) => {
      const file = require('node:path').basename(route.request().url())
      return route.fulfill({
        path: require('node:path').join(__dirname, 'textures/kingdoms', file),
      })
    })
    await page.goto('http://journal.test/')
    const open = async () => {
      await page.click('#journal')
      await page.click('#openGifts')
      await page.focus('[data-region=woolford]')
      await page.keyboard.press('Enter')
    }
    await open()
    await page.selectOption('.county select', '1')
    assert.match(await page.innerText('.county'), /Give up 19 silver/)
    await page.click('[data-send]')
    await page.reload()
    await open()
    assert.match(await page.innerText('.county'), /En route/)
    await page.keyboard.press('Escape')
    await page.click('#leaveMap')
    await page.click('#rest')
    await page.reload()
    await open()
    assert.match(await page.innerText('.county'), /Lady Enid/)
    await page.click('[data-region=ashwick]')
    assert.match(await page.innerText('.county'), /recommendation/)
    const end = await page.evaluate(() => JSON.parse(localStorage.getItem('career')))
    assert.equal(end.silver, 7)
    assert.equal(end.shop.items.length, 0)
    assert.deepEqual(end.regions, { woolford: 2, ashwick: 1 })
    console.log('Keyboard dispatch, reload, overnight reply and linked destination passed')
  } finally {
    await browser.close()
  }
})()
