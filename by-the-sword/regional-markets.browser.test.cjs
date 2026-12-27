const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { seed, workshopUrl, visit } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { smithingXP } from './progression'
    import { newCareer } from './new-career'
    import { forge } from './campaign-fixture'
    import { clearUnsigned } from './commission-fixture'
    import { admit } from './discovery'
    import { rest } from './shift'
    const s = newCareer('independent',22)
    s.version = 14
    s.signature = {m:16,initials:'A'}
    Object.assign(s.shop,{xp:smithingXP(12),stock:Array(9).fill(32)})
    forge(s,3,[1,1,1,1])
    forge(s,3,[6,1,1,1])
    rest(s)
    for (const grip of [1,6,1]) forge(s,3,[1,1,grip,1])
    clearUnsigned(s)
    s.customers.buyers.find(b=>b.id==='osric').enquiry=s.shop.day
    export default s
    export const stocked=structuredClone(s)
    admit(stocked,'Brackenford','Brackenford charter')
    stocked.silver=150
    stocked.shop.shift.minute=420`},
  platform:'node',bundle:true,outfile:'dist/market-fixture.cjs',
})

;(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox']})
  const page = await browser.newPage({viewport:{width:1280,height:720},
    deviceScaleFactor:process.env.PASS_SHOTS ? 1 : .35,reducedMotion:'reduce'})
  const errors = []
  page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  page.setDefaultTimeout(75000)
  await page.addInitScript(installPad)
  const {default:fixture,stocked}=require('./dist/market-fixture.cjs')
  await page.addInitScript(state=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
    if (!localStorage.getItem('makers-career-v2')) localStorage.setItem('makers-career-v2',JSON.stringify(state))
  },fixture)
  const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const click = selector => page.locator(selector).click()
  const wait = selector => page.locator(selector).waitFor()
  const confirm = selector => { page.once('dialog',d=>d.accept()); return click(selector) }
  const customers = async () => { await click('#commissions'); await click('[data-brief=personal-osric]'); await click('#reviewRequest') }
  const open = async () => { await visit(page,2); await click('#tradeStudio'); await click('#openMarkets') }
  const buy = async () => { await visit(page,2); await click('#tradeBuy') }
  const tap = key => page.evaluate(k=>window.tap(k),key)
  const pick = selector => page.evaluate(async s=>{await window.seek(s);await window.tap('a')},selector)
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  const home = '[data-market=river-gate]', away = '[data-market=woolford]'
  const sell = home+' button', ship = away+' button'
  const osric = s => s.customers.buyers.find(b=>b.id==='osric')
  try {
    await page.goto(workshopUrl())
    await customers()
    await confirm('#acceptRequest')
    const agreed = osric(await read()).accepted
    assert.equal(agreed.terms.price,38)
    await click('#closeCustomers')
    await click('#closeBoard')
    await open()
    await wait('#marketItem:focus')
    assert.match(await page.innerText(home),/15 silver.*20 metal lots.*20 fuel/is)
    assert.match(await page.innerText(away),/11 silver.*3 freight.*3 metal lots.*18 fuel/is)
    await shot('opening')
    await page.evaluate(()=>sample())
    await pick(sell)
    await tap('b')
    await wait(sell+':focus')
    assert.equal((await read()).customers.marketSales,undefined)
    for (const id of [5,4,3]) {
      await pick(sell)
      await pick('#confirmAction')
      await wait('#marketItem:focus')
      assert.equal((await read()).customers.marketSales.at(-1).id,id)
    }
    await tap('right')
    assert.equal(await page.inputValue('#marketItem'),'1')
    assert.match(await page.innerText(home),/9 silver.*3 sold here.*day 9.*Curved blade.*14 silver/is)
    assert.match(await page.innerText('.marketPlan'),/Straight blade.*River Gate \+1.*Woolford \+3 after freight/i)
    assert.deepEqual(await page.locator('#sampleFamily option').allTextContents(),
      ['Knife','Dagger','Sword'])
    assert.deepEqual(await page.locator('#samplePart option').evaluateAll(rows=>rows.map(r=>r.value)),['1','6'])
    await page.selectOption('#sampleFamily','5')
    assert.match(await page.innerText('.marketPlan'),/Sheepsfoot blade.*River Gate.*Woolford/i)
    await page.selectOption('#sampleFamily','3')
    await page.selectOption('#samplePart','6')
    assert.match(await page.innerText('.marketPlan'),/Curved blade.*River Gate \+6.*Woolford \+7 after freight/i)
    await shot('local-demand')
    const low = await read()
    assert.equal(low.silver,15+15+12)
    assert.equal(low.shop.shift.minute,fixture.shop.shift.minute+90)
    assert.deepEqual(osric(low).accepted,agreed)
    await tap('b')
    await wait('#openMarkets:focus')
    await page.reload()
    await visit(page,3)
    await click('[data-family="3"]')
    await click('[data-pattern="1"]')
    assert.equal(await page.locator('.marketPlan').count(),0)
    await click('[data-slot="0"]')
    await click('[data-pattern="6"]')
    assert.equal(await page.locator('.marketPlan').count(),0)
    await shot('market-forge')
    assert.deepEqual((await read()).customers,low.customers)
    await page.reload()
    await visit(page,4)
    await click('#saveGame')
    page.once('dialog',d=>d.accept('Market day'))
    await click('#newSave')
    await wait('#slot0')
    await page.reload()
    await open()
    await page.selectOption('#marketItem','1')
    assert.match(await page.innerText(home),/9 silver.*3 sold here/is)
    assert.match(await page.innerText(away),/11 silver.*3 freight/is)
    await confirm(ship)
    const sold = await read()
    assert.equal(sold.silver,low.silver+11)
    assert.deepEqual(sold.shop.items.map(i=>i.id),[2])
    assert.equal(sold.shop.shift.rep,1)
    assert.equal(sold.customers.marketSales.at(-1).dealId,'deal-4')
    await page.reload()
    await click('#library')
    await page.locator('.archive .entry').filter({hasText:'Woolford traders'}).click()
    assert.match(await page.innerText('#panel'),/14 silver − 3 freight.*11 received.*Woolford traders.*deal-4/is)
    assert.deepEqual((await read()).customers,sold.customers)
    console.log('Three local sales, pad comparison, automatic restore, one export payment and freight in Collection passed.')

    await page.reload()
    await visit(page,4)
    await click('#loadGame')
    await Promise.all([page.waitForNavigation(),confirm('#slot0')])
    await customers()
    assert.deepEqual((await read()).customers,low.customers)
    assert.match(await page.innerText('.customerRequest'),/38 silver/i)
    await confirm('[data-deliver]')
    const delivered = await read()
    assert.equal(osric(delivered).sale.id,1)
    assert.equal(delivered.silver,low.silver+38)
    assert.equal(delivered.customers.marketSales.length,3)
    assert.deepEqual(osric(delivered).sale.agreement,agreed)
    await page.reload()
    assert.deepEqual((await read()).customers,delivered.customers)
    console.log('Named restore returned the held dagger, three sales and the original agreement. Osric paid once.')

    await seed(page,stocked)
    await buy()
    await click('#tradeMap')
    await page.getByRole('button',{name:'Travel to Wulfhamstead',exact:true}).click()
    await page.getByRole('button',{name:'Buy supplies',exact:true}).click()
    for (const id of ['ore','wulfhamstead','dagger','wood']) await click('[data-add='+id+']')
    assert.match(await page.innerText('dialog.market [role=status]'),/0 metal lots and 15 fuel left/i)
    for (const id of ['ore','wulfhamstead','dagger']) assert(await page.isDisabled('[data-add='+id+']'))
    await shot('woolford-supplies')
    await click('[data-buy]')
    await click('#leaveMap')
    await click('#travelHome')
    await page.locator('.county').waitFor({state:'detached'})
    assert.deepEqual((await read()).shop.woolfordStock,{week:0,metal:0,fuel:15})
    await page.reload()
    await open()
    assert.match(await page.innerText(away),/0 metal lots.*15 fuel/i)
    await click('#closeMarkets')
    await buy()
    await click('#buy-horse')
    await click('#tradeAssistants')
    await click('[data-assistant=mira] [data-action=hire]')
    await click('[data-assistant=mira] [data-action=trade]')
    assert(await page.isDisabled('[data-lot=wulfhamstead]'))
    await page.selectOption('#tripTarget','Brackenford')
    await page.selectOption('[data-lot=supply-2]','2')
    await page.selectOption('#tripTarget','Wulfhamstead')
    assert.equal(await page.inputValue('[data-lot=supply-2]'),'0')
    assert(await page.isDisabled('[data-lot=supply-2]'))
    await page.selectOption('[data-lot=supply-1]','2')
    await click('#sendTrip')
    assert.deepEqual((await read()).shop.woolfordStock,{week:0,metal:0,fuel:13})
    console.log('The map and assistant trip shared Woolford stock across reload. Brackenford still had ore.')

    const closed = structuredClone(fixture)
    closed.shop.day = 7
    await seed(page,closed)
    await open()
    assert(await page.isDisabled(ship))
    assert.match(await page.innerText(away),/Wagon closed.*day 8/is)
    await page.setViewportSize({width:800,height:520})
    assert(await page.locator('#marketBook').evaluate(el=>el.scrollWidth<=el.clientWidth))
    await shot('closed')
    const before = await read()
    await page.evaluate(()=>{ Storage.prototype.setItem = () => { throw Error('Full') } })
    await confirm(sell)
    assert.match(await page.innerText('#marketBook [role=status]'),/Session only.*River Gate bought #5/i)
    assert.deepEqual(await read(),before)
    assert.deepEqual(errors,[])
    console.log('Wagon closure, local fallback, narrow layout and unavailable storage passed.')
  } catch(error) {
    console.error(await page.locator('dialog[open],#panel:visible').allInnerTexts())
    await shot('market-failure')
    throw error
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
