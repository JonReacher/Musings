const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { seed, workshopUrl } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { smithingXP } from './progression'
    import { newCareer } from './new-career'
    import { smith, forge } from './campaign-fixture'
    import { customerWorld } from './customers'
    import { customerQuotes, sellToCustomer } from './customer-trade'
    import { acceptCommission, deliver } from './career'
    import { introduce, propose } from './referrals'
    import { rest } from './shift'
    export function watch() {
      const s = newCareer('independent',22)
      s.version = 14
      s.signature = {m:16,initials:'A'}
      Object.assign(s.shop,{xp:smithingXP(12),stock:Array(9).fill(32)})
      forge(s,3,[1,1,1,1])
      sellToCustomer(s,customerQuotes(s,s.customers.buyers.find(b=>b.id==='nell'))[0])
      introduce(s,propose(s,'nell','leof'))
      rest(s)
      forge(s,0,[1,1,1,6],[90,89,75])
      rest(s)
      forge(s,0,[1,1,1,6])
      rest(s)
      forge(s,0,[1,1,1,1])
      // Load the existing sale. A bare referral cannot open a buyer in the UI.
      const leof=s.customers.buyers.find(b=>b.id==='leof')
      const bid=customerQuotes(s,leof).find(q=>q.id===2)
      if(!sellToCustomer(s,bid))throw Error('Missing sale')
      return s
    }
    export function orchard() {
      const s = smith()
      s.shop.independent = {}
      s.customers = customerWorld(22)
      acceptCommission(s,6)
      const sword = forge(s,0,[2,1,1,1],undefined,s.active)
      Object.assign(s,deliver(s,false,sword))
      rest(s)
      s.shop.shift.visitDay = s.shop.day
      return s
    }`},
  platform:'node',bundle:true,outfile:'dist/ownership-fixture.cjs',
})
const { watch, orchard } = require('./dist/ownership-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox']})
  const page = await browser.newPage({viewport:{width:1280,height:720},
    deviceScaleFactor:process.env.PASS_SHOTS ? 1 : .5,reducedMotion:'reduce'})
  const errors = []
  page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  page.setDefaultTimeout(30000)
  await page.addInitScript(installPad)
  await page.addInitScript(()=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const click = selector => page.locator(selector).click()
  const wait = selector => page.locator(selector).waitFor()
  const confirm = selector => { page.once('dialog',d=>d.accept()); return click(selector) }
  const book = async () => { await click('#reviewOffers'); await click('[data-brief=personal-iven]'); await click('#reviewRequest') }
  const close = async () => { await click('#closeCustomers'); await click('#closeBoard') }
  const inspect = async title => {
    await click('#library')
    await page.locator('.archive .entry').filter({hasText:title}).click()
    await wait('#panel')
  }
  const tap = key => page.evaluate(k=>window.tap(k),key)
  const pick = selector => page.evaluate(async s=>{await window.seek(s);await window.tap('a')},selector)
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  const leof = s => s.customers.buyers.find(b => b.id === 'leof')
  const iven = s => s.customers.buyers.find(b => b.id === 'iven')
  const bid = '.ownership button:not(#matchingRequest)'
  try {
    await page.goto(workshopUrl())
    await seed(page,watch())
    const paid = await read()
    assert.equal(leof(paid).sale.id,2)
    assert.equal(paid.silver,124)
    await click('#visit4')
    await click('#sleep')
    await page.locator('#working').waitFor({state:'detached'})
    await page.reload()
    await inspect('Stock sale · Leof')
    assert.match(await page.innerText('.ownership'),/Carried by Leof.*Leof paid you 99.*Iven.*straight blade.*105 silver/is)
    await shot('resale-bid')
    await page.evaluate(()=>sample())
    await pick(bid)
    await tap('b')
    await wait(bid+':focus')
    assert.deepEqual((await read()).customers,paid.customers)
    await tap('a')
    await pick('#confirmAction')
    await wait('#matchingRequest:focus')
    assert.equal(await page.locator('#panel').evaluate(p=>p.scrollTop),0)
    assert.match(await page.innerText('.ownership'),/Carried by Quartermaster Iven.*deal-3.*Iven paid Leof 105 silver.*matching sword/is)
    await shot('resale-receipt')
    await tap('a')
    await wait('#closeCustomers:focus')
    assert.match(await page.innerText('.customerRequest'),/deal-3/)
    await tap('b')
    await wait('#matchingRequest:focus')
    const resold = await read()
    assert.equal(resold.silver,paid.silver)
    assert.equal(resold.customers.resales.length,1)
    assert.deepEqual(leof(resold).sale,leof(paid).sale)
    assert.equal(iven(resold).sale,undefined)
    assert.deepEqual(iven(resold).copyOffer.copy.parts,leof(paid).sale.parts)
    await page.reload()
    await wait('#reviewOffers')
    assert.deepEqual((await read()).customers,resold.customers)
    assert.match(await page.innerText('#desk'),/Iven bought #2 from Leof.*matching sword/)
    await book()
    await wait('#closeCustomers:focus')
    assert.match(await page.innerText('.customerRequest'),/Matching sword.*139 silver.*Stepped pommel.*hammer ≥ 90.*deal-3.*Iven bought sword #2 from Leof.*#4.*Needs Stepped pommel.*#3.*Meets/is)
    await shot('match-request')
    await confirm('#acceptRequest')
    await close()
    await click('#visit3')
    await click('#forgeStudio')
    for (const [slot,part] of leof(paid).sale.parts.entries()) {
      await click('[data-slot="'+slot+'"]')
      await wait('[data-pattern="'+part+'"][data-requested]')
    }
    await shot('match-forge')
    await page.reload()
    await click('#visit4')
    await click('#saveGame')
    page.once('dialog',d=>d.accept('Two watches'))
    await click('#newSave')
    await wait('#slot0')
    const promised = await read()
    await click('#commissions')
    await click('[data-brief=personal-iven]'); await click('#reviewRequest')
    await confirm('#declineRequest')
    assert(!iven(await read()).copyOffer)
    assert.equal((await read()).customers.resales.length,1)
    console.log('Leof sale, pad cancellation and resale, autosave, cause, four requested parts and release passed.')

    await page.reload()
    await click('#visit4')
    await click('#loadGame')
    await Promise.all([page.waitForNavigation(),confirm('#slot0')])
    await book()
    assert.deepEqual((await read()).customers,promised.customers)
    await confirm('[data-deliver]')
    const delivered = await read()
    assert.equal(delivered.silver,paid.silver+139)
    assert.equal(iven(delivered).sale.id,3)
    assert.equal(iven(delivered).sale.dealId,'deal-4')
    assert.deepEqual(leof(delivered).sale,leof(paid).sale)
    await page.reload()
    await inspect('Matching sword')
    assert.match(await page.innerText('#panel'),/Match sword #2.*After #2 · deal-3/i)
    await inspect('Stock sale · Leof')
    assert.match(await page.innerText('#panel'),/Matching sword · #3 · deal-4/)
    assert.equal(await page.locator(bid).count(),0)
    assert.deepEqual((await read()).customers,delivered.customers)
    console.log('Named restore, one copy payment, two linked receipts and no duplicate bid after reload passed.')

    await seed(page,orchard())
    await inspect('Blue Heron')
    await page.addStyleTag({content:'main #scene {width:820px;height:590px}'})
    const frame = () => page.locator('#scene').screenshot()
    const initial = await frame()
    const original = await read()
    await confirm(bid)
    assert.match(await page.innerText('#panel'),/Carried by Agnes.*Lady Enid paid you.*Agnes paid Lady Enid.*Blue Heron · Rank 35/is)
    assert.deepEqual((await read()).archive,original.archive)
    assert.equal((await read()).silver,original.silver)
    assert(initial.equals(await frame()),'Resale changed the rendered sword')
    await shot('blue-heron')
    await page.reload()
    await inspect('Blue Heron')
    assert.match(await page.innerText('#panel'),/Carried by Agnes/)
    assert.equal(await page.locator(bid).count(),0)

    await seed(page,orchard())
    await inspect('Blue Heron')
    await page.evaluate(()=>{ Storage.prototype.setItem = () => { throw Error('Full') } })
    await confirm(bid)
    assert.match(await page.innerText('.ownership'),/Session only/)
    assert.deepEqual(await read(),original)
    assert.deepEqual(errors,[])
    console.log('Blue Heron retained its render, name and history. Failed storage left the saved career untouched.')
  } catch(error) {
    console.error(await page.locator('dialog[open],#panel:visible').allInnerTexts())
    await shot('failure')
    throw error
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
