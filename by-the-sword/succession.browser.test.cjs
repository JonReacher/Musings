const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { seed } = require('./career-fixture.cjs')
const { startCareer,workshop,accounts,commissions,saveSlot,loadSlot } = require('./customer-browser-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

buildSync({stdin:{resolveDir:__dirname,contents:`
  import assert from 'node:assert/strict'
  import {lateShift as staff} from './succession-fixture'
  import {restoreDiscovery} from './discovery'
  import {clearUnsigned} from './commission-fixture'
  import {supplyChoices} from './contract-offers'
  import {receiveContract,priceContract,sealContract} from './contracts'
  export {returned} from './succession-fixture'
  export function lateShift(){
    const c=staff()
    restoreDiscovery(c)
    clearUnsigned(c)
    const {offer}=supplyChoices(c,new Set()).find(v=>v.offer.patronId==='aldous')
    receiveContract(c,offer)
    const terms=priceContract(offer,c.shop.day,{size:'trial',minimum:offer.minimum,method:'cash'})
    assert(sealContract(c,terms))
    return c
  }`},bundle:true,platform:'node',outfile:'dist/succession-fixture.cjs'})
const { returned, lateShift } = require('./dist/succession-fixture.cjs')

;(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader']})
  const page = await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce',
    deviceScaleFactor:process.env.PASS_SHOTS ? 1 : .35})
  const errors = []
  page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  page.setDefaultTimeout(120000)
  await page.addInitScript(installPad)
  await page.addInitScript(()=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const read = ()=>page.evaluate(()=>({
    auto:JSON.parse(localStorage.getItem('makers-career-v2')),
    slots:JSON.parse(localStorage.getItem('makers-slots-09') ?? '[]'),
  }))
  const wait = selector=>page.locator(selector).waitFor()
  const click = selector=>page.locator(selector).click()
  const confirm = selector=>{page.once('dialog',d=>d.accept());return click(selector)}
  const pick = selector=>page.evaluate(async s=>{await window.seek(s);await window.tap('a')},selector)
  const shot = async name=>{
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  const review = async()=>{await accounts(page);await click('#succession')}
  try {
    await startCareer(page,lateShift())
    await review()
    const before = await read()
    assert.match(await page.innerText('.spread'),/Blue Heron #1.*Rank 35.*Delta · A.*Agnes.*141.*146 owed.*Master’s hammer/is)
    assert.match(await page.innerText('.obligations'),/Midnight payroll · 24.*Mira.*Horse & wagon.*Last Crossing #2.*Aldwin.*Hild.*Godric.*Edith.*Leofric/is)
    const signed=before.auto.contracts.current.terms
    assert.match(await page.innerText('.obligations'),
      new RegExp('Sir Aldous.*Next lot by day '+signed.firstDue+'.*'+signed.deposit+' silver advanced','s'))
    assert(await page.locator('.obligations').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
    await page.waitForFunction(()=>document.querySelector('.bequest img').naturalWidth)
    await shot('staff')
    await click('#staySmith')
    assert.deepEqual(await read(),before)
    await page.evaluate(()=>sample())
    await pick('#succession')
    await pick('#passForge')
    await wait('#declineAction:focus')
    await page.evaluate(()=>tap('b'))
    await wait('#passForge:focus')
    assert.deepEqual(await read(),before)
    assert(await page.locator('#passForge').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight))
    await shot('decision')
    await page.evaluate(()=>tap('a'))
    await pick('#confirmAction')
    await wait('.heirLetter')
    const letter = await page.innerText('.heirLetter')
    assert.match(letter,/Eadric.*Blue Heron.*credit.*141 silver.*146.*Agnes/is)
    await shot('letter')
    const inherited = await read()
    const former = inherited.slots[0]
    assert.equal(former.name,'Before Eadric · Day 4')
    assert.deepEqual(former.data.shop.shift,before.auto.shop.shift)
    assert.deepEqual(inherited.auto.shop.shift,former.data.shop.shift)
    assert.deepEqual(inherited.auto.contracts,before.auto.contracts)
    assert.deepEqual(former.data.contracts,before.auto.contracts)
    assert.deepEqual(inherited.auto.archive,former.data.archive)
    assert.deepEqual(inherited.auto.signature,{m:17,initials:''})
    assert.equal(inherited.auto.succession.balance,146)
    await page.reload()
    await review()
    assert.equal(await page.innerText('.heirLetter'),letter)
    assert.equal(await page.locator('#passForge').count(),0)
    assert.match(await page.innerText('.spread'),/Review received offers at Trade.*Commissions/)
    await commissions(page)
    await click('[data-brief=personal-agnes]')
    await click('#reviewRequest')
    assert.match(await page.innerText('.customerRequest'),/Matching sword.*206 silver.*hammer ≥ 90/is)
    await confirm('#acceptRequest')
    await click('#closeCustomers')
    await click('#closeBoard')
    const accepted = await read()
    assert.deepEqual(accepted.auto.customers.buyers.find(b=>b.id==='agnes').accepted.terms,
      former.data.customers.buyers.find(b=>b.id==='agnes').copyOffer)
    await saveSlot(page,'The new smith',1)
    const library = (await read()).slots
    await loadSlot(page,0)
    await review()
    await wait('#passForge')
    assert.deepEqual((await read()).auto,former.data)
    await loadSlot(page,1)
    await review()
    assert.equal(await page.innerText('.heirLetter'),letter)
    assert.deepEqual((await read()).auto,library[1].data)
    await commissions(page)
    await click('[data-brief=personal-agnes]')
    await click('#reviewRequest')
    assert.match(await page.innerText('.buyerHeading'),/Agnes/)
    assert.match(await page.innerText('.customerRequest'),/Accepted.*206 silver/s)
    await click('#closeCustomers')
    await click('#closeBoard')
    await workshop(page)
    await click('#library')
    await page.locator('.archive .entry').filter({hasText:'Blue Heron'}).first().click()
    assert.match(await page.innerText('.returnOffer'),/deal-3.*Agnes.*deal-4.*Eadric inherited #1/is)
    await shot('history')
    console.log('Simulated Xbox cancel and confirm, recovery, both restores, six workers, the original letter and matching order passed.')

    await seed(page,returned())
    await accounts(page)
    await click('#hammerTrade')
    await click('#tradeBuy')
    await page.getByRole('button',{name:/Improve bench.*45 silver.*hammer/i}).click()
    assert.equal((await read()).auto.silver,285)
    await review()
    await click('#heirMark17')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    assert.equal(await page.getAttribute('#heirMark18','aria-pressed'),'true')
    const unchanged = await read()
    await page.evaluate(()=>{
      const write = Storage.prototype.setItem
      Storage.prototype.setItem = function(key,value) {
        if (key==='makers-slots-09') throw new DOMException('Full','QuotaExceededError')
        return write.call(this,key,value)
      }
    })
    await confirm('#passForge')
    assert.match(await page.innerText('#notice'),/Could not secure a recovery save/)
    assert.deepEqual(await read(),unchanged)
    await page.reload()
    await accounts(page)
    await confirm('#repay1')
    await click('#succession')
    await click('#heirMark18')
    await shot('settled')
    await confirm('#passForge')
    assert.match(await page.innerText('.heirLetter'),/cleared the last 146/)
    const clear = await read()
    assert.deepEqual(clear.slots.slice(0,2),library)
    assert.equal(clear.auto.signature.m,18)
    assert.equal(clear.auto.succession.balance,0)
    await page.goto(process.env.MAKERS_URL || 'http://localhost:3000')
    await click('#titleLoad')
    assert.match(await page.innerText('#loadSave0'),/Eadric/)
    await click('#loadSave3')
    await click('#confirmStart')
    await page.locator('#titleScreen').waitFor({state:'detached'})
    await review()
    await wait('#passForge')
    assert.deepEqual((await read()).auto,clear.slots[2].data)
    assert.deepEqual(errors,[])
    console.log('Full storage stopped the transfer. Paying first changed the letter. The title restored the previous smith.')
  } catch (error) {
    await shot('failure')
    throw error
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
