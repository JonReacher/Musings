const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { installPad } = require('./pad-fixture.cjs')
const { career } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox'],
  })
  const page = await browser.newPage({
    viewport:{width:1280,height:720},deviceScaleFactor:process.env.PASS_SHOTS ? 1 : .5,reducedMotion:'reduce',
  })
  const errors = []
  page.on('pageerror', error => { errors.push(error.message); console.error(error) })
  page.setDefaultTimeout(35000)
  await page.addInitScript(installPad)
  await page.addInitScript(() => {
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
  const click = selector => page.locator(selector).click()
  const wait = selector => page.locator(selector).waitFor()
  const tap = key => page.evaluate(k => window.tap(k),key)
  const pick = selector => page.evaluate(async s => { await window.seek(s); await window.tap('a') },selector)
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  const load = async (name = /Autosave/) => {
    await page.reload()
    await click('#titleLoad')
    await page.getByRole('button',{name}).click()
    if (!name.test('Autosave')) await click('#confirmStart')
    await page.locator('#titleScreen').waitFor({state:'detached'})
    await wait('#reviewOffers')
  }
  try {
    await page.goto(process.env.MAKERS_URL || 'http://127.0.0.1:3000')
    await click('#newGame')
    await click('#independent')
    await wait('#reviewOffers')
    const initial = await read()
    assert.equal(initial.customers.buyers.length,150)
    await click('#reviewOffers')
    await page.evaluate(() => sample())
    const privateBoard=async()=>{
      await wait('#commissionBoard[open]')
      assert.equal(await page.locator('#openCustomers,[data-person],[data-buyer],[data-district]').count(),0)
      assert.doesNotMatch(await page.innerText('#commissionBoard'),/Cenric|Ulf|Wulfric/)
    }
    await privateBoard()
    await shot('opening-letters')
    await tap('b')
    assert.deepEqual(await read(),initial)
    await load()
    assert.deepEqual((await read()).customers,initial.customers)
    await click('#regionalMap')
    await page.getByRole('button',{name:'Travel to Hrafnaburh',exact:true}).click()
    await click('dialog.market[open] [data-back]')
    await require('./career-fixture.cjs').returnHome(page)
    await click('#reviewOffers')
    await privateBoard()
    const travelled = await read()
    assert.deepEqual(travelled.customers,initial.customers)
    assert(!travelled.supplier && !travelled.trust)
    await click('#closeBoard')
    await click('#visit3')
    await click('#openTools')
    await click('[data-good="1"]')
    await click('#makeTools')
    await page.locator('#working').waitFor({state:'detached'})
    await click('#leave')
    await click('#bag')
    await click('#sellBatch1')
    assert.match(await page.innerText('#notice'),/^Sold 4 .*silver$/)
    assert((await read()).customers.toolDays[1])
    await shot('shoes-receipt')
    await load()
    await click('#reviewOffers')
    await privateBoard()
    console.log('Independent start, read-only book, opening regions, reload, a wharf journey and a horseshoe sale without a referral passed')

    // Pre-network independent save with an existing marked piece and an active order.
    const old = {...career(), version:14}
    old.shop.independent = {}
    old.shop.xp = 120
    old.active = {index:0,patronId:'osric',orderId:'letter-1',regionId:'river-gate',client:'Osric',
      title:'The working knife',due:4,deposit:5,fee:20,focus:['hammer'],type:5,tier:1,minimum:0}
    const item = {id:1,m:16,initials:'A',name:'Common Dagger',quality:'Common',value:19,
      type:3,tier:1,parts:[1,1,1,1],f:0,results:{hammer:{score:90},quench:{score:90},grind:{score:90}}}
    old.shop.items = [item,{...item,id:2,name:'Common Knife',type:5,value:14,commission:{orderId:'letter-1'}}]
    old.shop.serial = 2
    await page.evaluate(data => localStorage.setItem('makers-career-v2',JSON.stringify(data)),old)
    await load()
    await click('#visit4')
    await click('#saveGame')
    page.once('dialog',dialog => dialog.accept('Two markets'))
    await click('#newSave')
    await wait('#slot0')
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('makers-slots-09'))[0].data)
    assert.equal(saved.customers.seed,21)
    assert.deepEqual(saved.active,old.active)
    await click('#commissions')
    const review=async id=>{
      await click('[data-brief=personal-'+id+']')
      await click('#reviewRequest')
      await wait('#customerBook[open]')
    }
    await review('nell')
    await tap('down')
    await shot('customer-price')
    assert.equal(await page.locator('[data-quote]').count(),1)
    await pick('[data-quote]')
    await tap('b')
    await wait('[data-quote]:focus')
    assert.deepEqual((await read()).shop.items,old.shop.items)
    await tap('a')
    await pick('#confirmAction')
    await wait('#closeCustomers:focus')
    await shot('customer-deal')
    const paid = await read()
    const nell = paid.customers.buyers.find(b => b.id === 'nell')
    assert.equal(nell.sale.id,1)
    assert.equal(nell.sale.paid,paid.silver)
    assert.equal(paid.shop.shift.rep,1)
    assert.deepEqual(paid.active,old.active)
    assert.deepEqual(paid.shop.items,[old.shop.items[1]])
    assert.equal(nell.contacts.length,4)
    assert.equal(await page.locator('[data-person],.askAround,.taste').count(),0)
    await tap('b')
    await privateBoard()
    await tap('b')
    await load()
    assert.deepEqual(await read(),paid)
    await click('#library')
    await page.locator('.archive .entry').filter({hasText:'Nell'}).click()
    assert.match(await page.innerText('#panel'),/Nell the factor · deal-1/)
    await load(/Two markets/)
    const restored = await read()
    assert.deepEqual(restored.customers,saved.customers)
    assert.deepEqual(restored.shop.items,old.shop.items)
    assert.equal(restored.silver,0)
    await click('#commissions')
    await review('osric')
    page.once('dialog',dialog => dialog.accept())
    await click('[data-quote]')
    await wait('#closeCustomers:focus')
    assert.equal((await read()).customers.buyers.find(b => b.id === 'osric').sale.id,1)
    // Refill the rack from the named save before attempting a session-only sale.
    await load(/Two markets/)
    await click('#commissions')
    await review('osric')
    const before = await read()
    await page.evaluate(() => {
      Storage.prototype.setItem = () => { throw Error('Storage unavailable') }
    })
    page.once('dialog',dialog => dialog.accept())
    await click('[data-quote]')
    assert.match(await page.innerText('#customerBook .orderDetail'),/Session only/)
    assert.deepEqual(await read(),before)
    assert.deepEqual(errors,[])
    console.log('Old save, active deadline, pad cancel and sale, four ties, Collection and named restore to a different buyer passed')
  } finally { await browser.close() }
})().catch(e => { console.error(e); process.exitCode = 1 })
