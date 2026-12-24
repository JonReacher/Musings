const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { seed, workshopUrl } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

// A knife, a dagger and two different swords. All choices about witnesses,
// service, sales and reparation are made through the player controls.
buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { smithingXP } from './progression'
    import { workshop } from './replay-fixture'
    import { forge } from './campaign-fixture'
    import { guardOf, showDraw } from './contacts'
    import { rest } from './shift'
    const s = workshop(22,smithingXP(12))
    s.silver = 12
    s.customers.toolDays = {1:1}
    forge(s,5,[1,1,1,1])
    const dagger = forge(s,3,[1,6,1,1])
    showDraw(s,dagger.id,guardOf(dagger))
    rest(s)
    forge(s,0,[1,6,1,1])
    rest(s)
    forge(s,0,[1,1,1,6])
    // Edwin has actually visited. Selling shoes alone cannot reveal a customer.
    s.shop.shift.orders=[{id:1,patronId:'edwin',seen:true,pay:9}]
    export default s`},
  platform:'node',bundle:true,outfile:'dist/influence-fixture.cjs',loader:{'.css':'empty'},
})

;(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox']})
  const page = await browser.newPage({viewport:{width:1280,height:720},
    deviceScaleFactor:process.env.PASS_SHOTS ? 1 : .5,reducedMotion:'reduce'})
  const errors = []
  page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  page.setDefaultTimeout(60000)
  await page.addInitScript(installPad)
  await page.addInitScript(()=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const click = selector => page.locator(selector).click()
  const wait = selector => page.locator(selector).waitFor()
  const overview = async () => {
    if (await page.isVisible('#later')) await click('#later')
    if (!await page.isVisible('#shop.reading')) await click('#log')
    if (!await page.isVisible('#visit4')) await click('#desk .categoryBar button:first-child')
  }
  const book = async () => {
    await overview()
    await click('#reviewOffers')
  }
  const review=async id=>{
    if(await page.isVisible('#customerBook[open]'))await click('#closeCustomers')
    await click('[data-brief=personal-'+id+']')
    await click('#reviewRequest')
  }
  const close = async () => { await click('#closeCustomers'); await click('#closeBoard') }
  const tap = key => page.evaluate(k=>window.tap(k),key)
  const pick = selector => page.evaluate(async s=>{await window.seek(s);await window.tap('a')},selector)
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  const confirm = selector => { page.once('dialog',d=>d.accept()); return click(selector) }
  const mara = s=>s.customers.buyers.find(b=>b.id==='mara')
  try {
    await page.goto(workshopUrl())
    await seed(page,require('./dist/influence-fixture.cjs').default)
    await book()
    await review('edwin')
    const before = await read()
    assert.doesNotMatch(await page.innerText('#witness'),/Osric|Matthias|Wren|Mara/)
    await page.selectOption('#witness','0')
    assert.match(await page.innerText('#audienceNote'),/at no charge/)
    await page.selectOption('#witness','2')
    assert.match(await page.innerText('#audienceNote'),/12 silver/)
    await page.locator('#audienceNote').scrollIntoViewIfNeeded()
    await shot('showing')
    page.once('dialog',d=>d.dismiss())
    await click('[data-quote="0"]')
    assert.deepEqual(await read(),before)
    await confirm('[data-quote="0"]')
    const sold = await read()
    assert.equal(sold.silver,20)
    assert.equal(sold.accounts.expenses,-12)
    await review('wren')
    assert.match(await page.innerText('.serviceOffer'),/56 silver.*grind ≥ 90/s)
    await review('mara')
    assert.match(await page.innerText('.serviceOffer'),/Lady Mara heard.*148 silver.*quench ≥ 90/s)
    assert.match(await page.innerText('.customerRequest'),/133 silver/)
    await shot('service')
    await page.evaluate(()=>sample())
    await pick('#takeService')
    await tap('b')
    await wait('#takeService:focus')
    assert.deepEqual(await read(),sold)
    await tap('a')
    await pick('#confirmAction')
    await wait('[data-deliver]')
    const sworn = await read()
    assert.equal(mara(sworn).accepted.terms.service,'deal-1')
    await page.reload()
    await wait('#reviewOffers')
    assert.deepEqual((await read()).customers,sworn.customers)
    await click('#visit4')
    await click('#saveGame')
    page.once('dialog',d=>d.accept('First call'))
    await click('#newSave')
    await wait('#slot0')
    await click('#commissions')
    await review('wren')
    assert.equal(await page.locator('#takeService').count(),0)
    assert.equal(await page.inputValue('#witness'),'')
    await confirm('[data-quote]')
    const quiet = await read()
    assert.equal(quiet.customers.showings.length,1)
    await review('mara')
    assert.match(await page.innerText('.serviceOffer'),/First call/)
    console.log('Cancelled sponsorship, one charge, both offers, controller pledge, autosave and private sale passed.')

    await close()
    await overview()
    await click('#visit4')
    await click('#loadGame')
    await Promise.all([page.waitForNavigation(),confirm('#slot0')])
    await book()
    assert.deepEqual((await read()).customers,sworn.customers)
    await review('wren')
    // The second local witness in this saved career reports to Mara.
    await page.selectOption('#witness','1')
    assert.match(await page.innerText('#audienceNote'),/breaks your promise to Lady Mara/)
    await page.locator('#audienceNote').scrollIntoViewIfNeeded()
    await shot('warning')
    await confirm('[data-quote]')
    const heard = await read()
    assert.equal(heard.silver,quiet.silver)
    assert.deepEqual(mara(heard).accepted,mara(sworn).accepted)
    assert.equal(heard.customers.showings[1].reports[0].broken,'deal-1')
    await close()
    assert.match(await page.innerText('#desk'),/Lady Mara learned of #2/)
    await book()
    await review('mara')
    assert.match(await page.innerText('.serviceOffer'),/Trust broken.*Lady Mara.*#2.*Wren.*regular request.*quench ≥ 90/s)
    await shot('repair')
    assert.equal(await page.locator('[data-showing]').count(),0)
    await review('mara')
    await confirm('[data-deliver]')
    assert.equal((await read()).silver,heard.silver+148)
    await close()
    await overview()
    await click('#visit4')
    await click('#sleep')
    await page.locator('#working').waitFor({state:'detached'})
    await page.reload()
    await book()
    await review('mara')
    await confirm('#acceptRequest')
    await confirm('[data-deliver]')
    assert.match(await page.innerText('#customerBook .orderDetail'),/Household trust restored/)
    const repaired = await read()
    assert.equal(repaired.customers.showings[1].reports[0].repairedBy,'deal-4')
    assert.equal(mara(repaired).repeats[0].id,4)
    assert.equal(repaired.dealSerial,4)
    assert.equal(repaired.accounts.expenses,-12)
    assert.equal(repaired.shop.items.length,0)
    assert.deepEqual(errors,[])
    console.log('Named restore, warning, journal, price protection and a hand-forged repeat to repair trust passed.')
  } finally {
    await browser.close()
  }
})().catch(err=>{console.error(err);process.exitCode=1})
