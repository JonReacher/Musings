// Check the shipped artwork and both portrait loaders independently of menu navigation.
const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { workshopUrl } = require('./career-fixture.cjs')
const { buyers } = require('./docs/CHARACTERS.json')

const source = buildSync({
  stdin: { resolveDir: __dirname, contents: `
    export { houses } from './houses'
    export { pupils } from './guild-record'
    export { buyerPortrait, loadBuyerPortraits, supportingPortrait } from './buyer-portraits'
    export { loadPortrait } from './conversation'
    export { assistants } from './assistants'
  ` },
  bundle: true, write: false, globalName: 'art', loader: { '.css': 'empty' },
}).outputFiles[0].text

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox'],
  })
  try {
    const page = await browser.newPage()
    const url = new URL('portrait-check.html', workshopUrl()).href
    await page.route(url, route => route.fulfill({ contentType: 'text/html', body: '<main></main>' }))
    await page.goto(url)
    await page.addScriptTag({ content: source })
    const count = await page.evaluate(async roster => {
      const root = document.querySelector('main')
      const seen = new Set()
      async function check(img, id, width) {
        await img.decode()
        if (img.getAttribute('src') !== 'textures/portraits/' + id + '.webp' ||
            img.naturalWidth !== width || img.naturalHeight !== width * 4 / 3)
          throw Error('Wrong portrait or size for ' + id)
        seen.add(id)
      }
      root.innerHTML = roster.map(b => art.buyerPortrait(b.id)).join('')
      art.loadBuyerPortraits(root)
      await Promise.all(roster.map(({id, portraitBasis}, i) =>
        check(root.children[i], id, portraitBasis === 'Sheet 10' ? 540 : 252)))
      for (const {id} of art.assistants) {
        const img = new Image()
        img.src = 'textures/portraits/' + id + '.webp'
        await check(img, id, 540)
      }
      for (const id of ['master', 'master-teaching', 'master-proud', 'master-wry',
        'master-edge', 'master-edge-proud', 'master-edge-wry']) {
        root.innerHTML = '<img>'
        art.loadPortrait(root, id)
        await check(root.firstElementChild, id, 540)
      }
      const roles=[
        ...Object.values(art.houses).map(h=>'rival-'+h.smith.toLowerCase()),
        ...Object.values(art.pupils).map(p=>'pupil-'+p.name.toLowerCase()),
        'clerk','scout','eadric',
      ]
      root.innerHTML = roles.map(art.supportingPortrait).join('')
      art.loadBuyerPortraits(root)
      await Promise.all(roles.map((id,i)=>check(root.children[i], id, 540)))
      return seen.size
    }, buyers.map(({id, portraitBasis}) => ({id, portraitBasis})))
    assert.equal(count, 190)

    // A fresh document cannot reuse decoded images from the successful loads.
    await page.reload()
    await page.addScriptTag({ content: source })
    await page.route('**/portraits/master-teaching.webp', route => route.abort())
    await page.route('**/portraits/osric.webp', route => route.abort())
    await page.evaluate(() => {
      const root = document.querySelector('main')
      root.innerHTML = '<img>' + art.buyerPortrait('osric')
      art.loadPortrait(root, 'master-teaching')
      art.loadBuyerPortraits(root)
    })
    await page.waitForFunction(() =>
      !document.querySelector('[data-buyer-portrait]') &&
      document.querySelector('main img[src$="/master.webp"]')?.naturalWidth === 540)
    console.log('All 190 character portraits decoded at the expected sizes. Both fallbacks passed.')
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
