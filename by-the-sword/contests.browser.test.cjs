const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { seed, workshopUrl } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { newCareer } from './new-career'
    import { forge } from './campaign-fixture'
    import { customerQuotes, sellToCustomer } from './customer-trade'
    import { introduce, propose } from './referrals'
    import { rest } from './shift'
    const s = newCareer('independent',22)
    s.version = 14
    s.signature = {m:16,initials:'A'}
    Object.assign(s.shop,{xp:120,stock:Array(9).fill(32)})
    forge(s,3,[1,1,1,1])
    sellToCustomer(s,customerQuotes(s,s.customers.buyers.find(b=>b.id==='nell'))[0])
    introduce(s,propose(s,'nell','leof'))
    rest(s)
    forge(s,0,[1,1,1,6],[90,89,75])
    rest(s)
    forge(s,3,[6,1,1,1])
    export default s`},
  platform:'node',bundle:true,outfile:'dist/contest-fixture.cjs',
})

;(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox']})
  const page = await browser.newPage({viewport:{width:1280,height:720},
    deviceScaleFactor:process.env.PASS_SHOTS ? 1 : .5,reducedMotion:'reduce'})
  const errors = []
  page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  page.setDefaultTimeout(45000)
  await page.addInitScript(installPad)
  await page.addInitScript(()=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const click = selector => page.locator(selector).click()
  const wait = selector => page.locator(selector).waitFor()
  const confirm = selector => { page.once('dialog',d=>d.accept()); return click(selector) }
  const tap = key => page.evaluate(k=>window.tap(k),key)
  const pick = selector => page.evaluate(async s=>{await window.seek(s);await window.tap('a')},selector)
  const inspect = async () => {
    await click('#library')
    await page.locator('.archive .entry').filter({hasText:'Stock sale · Leof'}).click()
    await wait('.ownership')
  }
  const sleep = async () => {
    await click('#sleep')
    await page.locator('#working').waitFor({state:'detached'})
    await wait('#sleep')
  }
  // A restored morning needs a real shift before the next rest.
  const workThenSleep = async () => {
    await click('#visit4')
    await wait('#sleep:disabled')
    await page.locator('.deskNav').getByText('Overview').click()
    await click('#visit0')
    await click('#ref0'); await click('#refineNow'); await click('#confirmRefine')
    await page.locator('#working').waitFor({state:'detached'})
    await page.locator('.deskNav').getByText('Overview').click()
    await click('#visit4')
    await sleep()
  }
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  const leof = s => s.customers.buyers.find(b => b.id === 'leof')
  const witness = s => s.customers.buyers.find(b => b.id === 'saewyn')
  const state = require('./dist/contest-fixture.cjs').default
  try {
    await page.goto(workshopUrl())
    await seed(page,state)
    await click('#reviewOffers')
    await click('#openCustomers')
    await wait('[data-buyer=leof]:focus')
    assert.match(await page.innerText('.contestPreview'),/Double cut.*12 silver.*Counterattack.*quench ≥ 75/is)
    assert.match(await page.innerText('[data-quote]'),/99/)
    await shot('leof-plan')
    await confirm('[data-quote]')
    await wait('.buyerNote')
    assert.match(await page.innerText('#customerBook'),/Double cut with #2.*Day 4.*10:00/is)
    await click('#closeCustomers')
    await click('#closeBoard')
    await click('#visit4')
    await sleep()
    const before = await read()
    assert.equal(before.shop.day,4)
    assert.equal(before.shop.shift.minute,420)
    assert.equal(before.customers.contests[0].result,undefined)
    await click('#saveGame')
    page.once('dialog',d=>d.accept('Before the ropes'))
    await click('#newSave')
    await wait('#slot0')
    await page.reload()
    await wait('#reviewOffers')
    assert.deepEqual((await read()).customers,before.customers)
    await click('#visit2')
    await click('#tradeMap')
    await page.getByRole('button',{name:'Travel to Wulfhamstead',exact:true}).click()
    await click('#skipJourney')
    await page.getByRole('button',{name:'Back to map',exact:true}).click()
    await require('./career-fixture.cjs').returnHome(page)
    await page.reload()
    await wait('.contestNews')
    const arrived = await read()
    assert.equal(arrived.shop.shift.minute,420+2*204)
    assert(!arrived.shop.shift.justWoke)
    assert.equal(arrived.customers.contests[0].result.witness.id,'saewyn')
    assert.equal(arrived.customers.contests[0].result.spent,12)
    assert.equal(arrived.silver,before.silver)
    assert.deepEqual(leof(arrived).sale,leof(before).sale)
    assert.match(await page.innerText('.contestNews'),/Day 4.*10:00.*Sæwyn saw Leof win.*#2/i)
    await shot('contest-journal')
    await inspect()
    assert.match(await page.innerText('.ownership'),/Sæwyn saw Leof win.*334 ms recovery.*quench 89.*grind at 75/is)
    await shot('contest-report')
    await page.evaluate(()=>sample())
    await pick('#witnessRequest')
    await wait('[data-buyer=saewyn]:focus')
    assert.match(await page.innerText('.customerRequest'),/41 silver.*Curved blade.*grind ≥ 75.*saw Leof win.*#2.*deal-2/is)
    await shot('contest-witness')
    await tap('b')
    await wait('#witnessRequest:focus')
    assert.deepEqual((await read()).customers,arrived.customers)
    console.log('Morning save, map arrival, autosave, journal and simulated Xbox visit to Sæwyn passed.')

    await page.reload()
    await click('#visit4')
    await click('#loadGame')
    await Promise.all([page.waitForNavigation(),confirm('#slot0')])
    assert.deepEqual((await read()).customers,before.customers)
    await workThenSleep()
    await page.reload()
    await wait('.contestNews')
    assert.deepEqual((await read()).customers,arrived.customers)
    await inspect()
    await click('#witnessRequest')
    await confirm('#acceptRequest')
    await wait('[data-deliver]')
    await confirm('[data-deliver]')
    await wait('.buyerNote')
    const paid = await read()
    assert.equal(witness(paid).sale.id,3)
    assert.equal(witness(paid).sale.agreement.terms.evidence.contest,true)
    assert.equal(paid.silver,before.silver+41)
    assert.deepEqual(paid.customers.contests,arrived.customers.contests)
    await page.reload()
    await inspect()
    assert.equal(await page.locator('#witnessRequest').count(),0)
    assert.match(await page.innerText('.ownership'),/Sæwyn ordered #3 · deal-3/)
    assert.deepEqual(await read(),paid)
    console.log('Named restore and sleep agreed with travel. One 41-silver payment for dagger #3 survived reload.')

    const quiet = structuredClone(before)
    quiet.customers.contests[0].budget = leof(quiet).budget = 110
    await page.setViewportSize({width:800,height:520})
    await seed(page,quiet)
    await workThenSleep()
    await page.reload()
    await wait('#reviewOffers')
    assert.equal(await page.locator('.contestNews').count(),0)
    await inspect()
    assert.equal(await page.locator('#witnessRequest').count(),0)
    assert.doesNotMatch(await page.innerText('.ownership'),/Sæwyn|win|loss|plans to compete/)
    const short = await read()
    assert.deepEqual(short.customers.contests[0].result,{outcome:'short',spent:0})
    assert.equal(short.silver,before.silver)
    assert(await page.isVisible('.ownership button'))
    assert.deepEqual(errors,[])
    console.log('At 800 × 520 the unfunded plan stayed quiet and the resale remained available.')
  } catch(error) {
    console.error(await page.locator('dialog[open],#panel:visible,#desk:visible').allInnerTexts())
    await shot('contest-failure')
    throw error
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
