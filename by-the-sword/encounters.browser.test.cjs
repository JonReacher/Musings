const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, seed, openForge, mara } = require('./career-fixture.cjs')
const url = process.env.MAKERS_URL || 'http://localhost:3000'

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
  })
  try {
    const page = await browser.newPage({ viewport: { width: 1024, height: 860 }, deviceScaleFactor: 0.65 })
    const errors = [],
      requests = []
    page.setDefaultTimeout(15000)
    page.on('pageerror', (e) => {
      console.error(e)
      errors.push(e.message)
    })
    page.on('response', (r) => {
      if (r.url().includes('/encounters/assets/')) {
        assert.equal(r.status(), 200)
        requests.push(r.url())
      }
    })
    const click = (sel) =>
      page
        .locator(sel)
        .first()
        .evaluate((b) => b.click())
    const button = (s) => '[data-a="' + s + '"]'
    const watch = () => page.locator(button('watch')).click()
    const get = (sel) => page.innerText(sel)
    const capture = async (name) => {
      if (process.env.FIGHT_SHOTS)
        await page.screenshot({ path: process.env.FIGHT_SHOTS + '/' + name + '.jpg' })
    }
    await page.goto(url + '/encounters/')
    await watch()
    await page.waitForSelector('.award')
    assert.equal(await get('#standing'), '7')
    assert.match(await get('blockquote'), /tell my men what fine work you do.*send Sir Hugh to your forge/)
    await capture('demo')
    await watch()
    await page.click(button('play'))
    await page.fill('#movie', '2795')
    await page.click(button('sound'))
    await click(button('skip'))
    assert.equal(await get('#standing'), '7')
    await click(button('next'))
    assert.match(await get('#h-bottom'), /Referred by Sir Aldred/i)
    await click(button('spec'))
    await page.fill('#input0', '80')
    await click(button('apply'))
    await click(button('smith'))
    await click(button('mode'))
    for (const value of [57, 36, 66, 60, 46]) {
      await page.fill('#manual', String(value))
      await click(button('hit'))
    }
    await watch()
    await page.waitForSelector('.award')
    assert.match(await get('#h-bottom'), /Lost the final/i)
    assert.match(await get('blockquote'), /send Adam Cooper/)
    await click(button('next'))
    await page.setViewportSize({ width: 320, height: 770 })
    await click(button('auto'))
    await watch()
    await page.fill('#movie', '1515')
    await capture('town')
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await click(button('skip'))
    assert.equal(await page.evaluate(() => localStorage.getItem('makers-career-v2')), null)
    console.log('Demo, referral after a loss, untimed forging, replay, scrubbing and narrow layout passed')

    await page.setViewportSize({ width: 1180, height: 900 })
    await page.addInitScript(() => localStorage.setItem('makers-workshop-graphics', 'low'))
    requests.length = 0
    await page.goto(require('./career-fixture.cjs').workshopUrl(url))
    const data = career()
    Object.assign(data, { version: 14, count: 1, active: mara() })
    const result = { score: 95, reasons: ['automatic'], disposition: 'continue' }
    const item = {
      id: 1,
      type: 0,
      name: 'Masterwork sword',
      quality: 'Masterwork',
      wear: 0.03,
      value: 35,
      tier: 2,
      material: 5,
      parts: [7, 2, 7, 2],
      ...data.signature,
      results: { hammer: result, quench: result, grind: result },
    }
    Object.assign(data.shop, { serial: 1, items: [item] })
    await seed(page, data)
    await click('#bag')
    await click('#stockStudio')
    await click('#commission')
    await click('#deliver')
    assert.match(await get('#panel'), /recommend you to Quartermaster Iven/)
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const before = await saved()
    assert.equal(before.archive[0].referral, true)
    assert.equal(requests.length, 0)
    await page.click('#watchEncounter')
    await page.waitForSelector('#runFilm:enabled')
    await page.fill('.encounter input', '1515')
    await capture('career')
    assert.equal(requests.length, 3)
    await page.click('#runFilm')
    await page.waitForSelector('.boutResult')
    assert.match(await get('.boutResult'), /Mara|Iven/)
    await capture('result')
    await page.keyboard.press('Escape')
    await page.waitForSelector('dialog', { state: 'hidden' })
    assert.deepEqual((await saved()).archive, before.archive)
    assert.equal((await saved()).shop.shift.rep, before.shop.shift.rep)
    await page.reload()
    await click('#library')
    await click('.archive .entry')
    await page.setViewportSize({ width: 360, height: 780 })
    await click('#watchEncounter')
    await page.waitForSelector('#runFilm:enabled')
    await click('#showResult')
    await capture('collection')
    await click('#close')
    const archived = before.archive[0]
    assert.equal(archived.finished, undefined)
    const fallen = {
      ...archived, patronId: 'iven', client: 'Quartermaster Iven', title: 'First Light',
      plan: {intent: 0, values: [77, 1.1, 8, .086]},
      finished: {values: [77, 1.1, 8, .086], temper: 100},
      referral: false, promise: 'I’ll tell the watch what fine work you do.',
      verdict: 'The blade falls short. I’ll tell the watch what fine work you do.',
    }
    await seed(page, {
      ...before,
      archive: [
        {
          ...archived,
          patronId: 'iven',
          client: 'Quartermaster Iven',
          title: 'First Light',
          verdict: 'I’ll recommend your forge to the guild.',
        },
        fallen,
      ],
    })
    await click('#library')
    await click('.archive .entry')
    await click('#watchEncounter')
    await page.waitForSelector('#runFilm:enabled')
    await click('#showResult')
    assert.match(await get('.encounter'), /Blackthorn Wood/i)
    assert.match(await get('.boutResult'), /patrolman/i)
    await click('#close')
    await click('#back')
    await click('#library')
    await page.locator('.archive .entry').last().click()
    await click('#watchEncounter')
    await page.waitForSelector('#runFilm:enabled')
    await click('#showResult')
    assert.match(await get('.boutResult p'), /fell.*surviving scout/i)
    assert.match(await get('.boutResult .standing'), /standing/)
    assert.doesNotMatch(await get('.boutResult'), /fine work|tell the watch|referral|recommend/i)
    assert.deepEqual((await saved()).archive[1], fallen)
    await click('#close')

    // The same imperfect blade can still keep a patrolman alive.
    const patrol = {...career(),version:14,count:2}
    const values = [86,1.24,11,.132]
    Object.assign(patrol.shop, {serial:1,items:[{
      ...item, parts:[1,6,6,6], plan:{intent:1,values}, finished:{values,temper:82},
      results:{hammer:{...result,score:62},quench:{...result,score:82},
        grind:{...result,score:70,reasons:['base-late']}},
    }]})
    await page.setViewportSize({width:1180,height:800})
    await seed(page,patrol)
    await page.waitForSelector('#walkCanvas')
    if (!await page.isVisible('#shop.reading')) await page.keyboard.press('j')
    await click('#brief2')
    await click('.conversation .primary')
    await page.waitForSelector('#releaseBrief')
    await click('#bag')
    await click('#stockStudio')
    await click('#commission')
    await click('#deliver')
    const delivered = await saved()
    assert.equal(delivered.archive[0].verdict,'I’ll take it. Next time, keep the shape more even.')
    assert.doesNotMatch(await get('#panel'),/fine work|tell the watch|lingered/i)
    assert.equal(delivered.archive[0].standing,1)
    assert.equal(delivered.silver,42+5+item.value)
    await capture('iven-delivery')
    await click('#watchEncounter')
    await page.waitForSelector('#runFilm:enabled')
    await click('#showResult')
    assert.match(await get('.boutResult'),/patrolman survived.*kept the rebel at the end of his blade.*tell the watch what fine work you do.*Edge dulled.*\+1 standing/is)
    await capture('iven-survived')
    await click('#close')
    assert.deepEqual((await saved()).archive,delivered.archive)
    assert.equal((await saved()).silver,delivered.silver)
    assert.equal((await saved()).shop.shift.rep,delivered.shop.shift.rep)
    assert.deepEqual(errors, [])
    console.log(
      'Career delivery, lazy loading, replay, close, rewards, saved Collection, patrol and tournament passed',
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
