const assert=require('node:assert/strict')
const {buildSync}=require('esbuild')
const {chromium}=require('playwright')
const {workshopUrl,visit,seed}=require('./career-fixture.cjs')

buildSync({stdin:{resolveDir:__dirname,contents:`
  import {newCareer} from './new-career'
  import {localOffers} from './exchange'
  import {smithingXP} from './progression'
  let n=0
  while(!localOffers(newCareer('independent',n)).some(q=>q.goods)) n++
  export const s=newCareer('independent',n)
  s.version=14
  s.silver=120
  s.signature={m:16,initials:'A'}
  s.shop.xp=smithingXP(12)
  export const skilled=smithingXP(50)
`},bundle:true,platform:'node',outfile:'dist/exchange-test.cjs'})

;(async()=>{
  const {s,skilled}=require('./dist/exchange-test.cjs')
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:.65,reducedMotion:'reduce'})
  page.setDefaultTimeout(75000)
  const errors=[]
  page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const click=sel=>page.locator(sel).click()
  const wait=sel=>page.waitForSelector(sel)
  const shot=async name=>{if(process.env.PASS_SHOTS)await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})}
  const confirm=async sel=>{page.once('dialog',d=>d.accept());await click(sel)}
  const map=async()=>{await wait('#shop:not([hidden])');await page.keyboard.press('m');await wait('#townExchange')}
  try{
    await page.addInitScript(require('./pad-fixture.cjs').installPad)
    await page.addInitScript(()=>localStorage.setItem('makers-workshop-graphics','low'))
    await page.goto(workshopUrl())
    await seed(page,s)
    await map()
    assert.equal(await page.locator('.town[aria-label^="Trading rights"]').count(),10)
    await click('[data-seat="Brackenford"]')
    await wait('#exchangeBook[open]')
    assert.equal((await read()).travel?.underway,undefined)
    await shot('charters')
    await confirm('[data-charter="Brackenford"]')
    assert.equal((await read()).silver,84)
    await click('#exitExchange')
    await wait('[data-seat="Brackenford"][aria-label="Travel to Brackenford"]')
    await click('#townExchange')
    await wait('#offer-shipment')
    assert(await page.locator('.exchangeTabs').evaluate(el=>
      el.getBoundingClientRect().bottom<=el.nextElementSibling.getBoundingClientRect().top+1))
    const local='.blueprint:has(img[src="textures/blueprints/5-0-7.webp"])'
    const checkImage=async sel=>page.locator(sel).evaluate(async img=>{
      await img.decode()
      return img.naturalWidth===384 && img.naturalHeight===341
    })
    assert(await checkImage(local+' img'))
    assert(await checkImage('article:has(#offer-visitor) .blueprint img'))
    assert.equal(await page.locator('article:has(#offer-shipment) img').count(),0)
    await shot('exchange')
    await click(local)
    assert(await checkImage('.blueprintView img'))
    await shot('enlarged')
    await page.keyboard.press('Escape')
    await page.locator('.blueprintView').waitFor({state:'detached'})
    assert.equal((await read()).silver,84)
    await click('#exchangeTab1')
    assert.equal(await page.locator('.drawingGrid img').count(),42)
    assert.equal(await page.locator(local).count(),0)
    await click('#exchangeTab0')
    await confirm('#offer-local')
    await confirm('#offer-shipment')
    assert.equal(await page.locator('#offer-shipment').count(),0)
    assert.equal((await read()).silver,44)
    await page.evaluate(()=>window.tap('rb'))
    await wait('#exchangeTab1[aria-pressed=true]')
    assert.match(await page.innerText('.exchangeScroll'),/Smithing 50/)
    assert.equal(await page.locator('.drawingGrid img').count(),43)
    assert(await checkImage(local+' img'))
    assert.match(await page.innerText(local),/Day 1 · Osric · Acworth/)
    assert.match(await page.innerText(local),/Smithing 50/)
    await shot('blueprints')
    await page.selectOption('.archiveHeading select','5')
    assert.equal(await page.locator('.drawingGrid img').count(),9)
    assert.equal(await page.locator('img[src$="/5-0-2.webp"]').count(),0)
    await click(local)
    await page.evaluate(()=>window.tap('b'))
    await page.locator('.blueprintView').waitFor({state:'detached'})
    assert(await page.locator(local).evaluate(el=>el===document.activeElement))
    await page.evaluate(()=>window.tap('b'))
    await page.locator('#exchangeBook').waitFor({state:'detached'})
    await page.keyboard.press('Escape')
    await page.locator('.county').waitFor({state:'detached'})
    console.log('Two seats, blocked route, charter purchase, local drawing, one-lot stock and archive passed')
    await visit(page,3)
    await click('[data-family="5"]')
    const designs=()=>page.locator('[data-pattern]').evaluateAll(rows=>rows.map(r=>r.dataset.pattern))
    assert.deepEqual(await designs(),['1','6'])
    assert.equal(await page.locator('[data-tier],.motifs .lock').count(),0)
    await click('[data-extra="wire"]')
    assert.match(await page.innerText('#catalog'),/difficulty/)
    await shot('treatment')
    const saved=await read()
    saved.shop.xp=skilled
    await seed(page,saved)
    await visit(page,3)
    await click('[data-family="5"]')
    assert.deepEqual(await designs(),['1','6','7'])
    assert.equal(await page.locator('[data-tier="3"]').count(),0)
    await click('#leave')
    await map()
    await click('[data-seat="Brackenford"]')
    await wait('#townExchange')
    await wait('.market[open]')
    await page.keyboard.press('Escape')
    await click('#townExchange')
    assert.match(await page.innerText('.exchangeScroll'),/Barge hooks/)
    await page.setViewportSize({width:390,height:844})
    assert(await page.locator('#exchangeBook').evaluate(d=>d.scrollWidth<=d.clientWidth &&
      d.querySelector('.exchangeScroll').scrollWidth<=d.querySelector('.exchangeScroll').clientWidth))
    await shot('narrow')
    await click('#exchangeTab1')
    assert.match(await page.innerText(local),/Ready/)
    await page.setViewportSize({width:320,height:700})
    assert(await checkImage(local+' img'))
    assert(await page.locator('.exchangeScroll').evaluate(el=>el.scrollWidth<=el.clientWidth))
    await shot('narrow-archive')
    assert.deepEqual(errors,[])
    console.log('Usable-only patterns, tier filters, material choice, reload and physical travel passed')
  }catch(e){await shot('failure');throw e}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
