const assert=require('node:assert/strict')
const {buildSync}=require('esbuild')
const {chromium}=require('playwright')
const {workshopUrl,seed}=require('./career-fixture.cjs')

buildSync({entryPoints:['household-fixture.ts'],bundle:true,platform:'node',outfile:'dist/household-browser.cjs'})
const {returnOfEdwin,buyer}=require('./dist/household-browser.cjs')

;(async()=>{
  const gift=returnOfEdwin('gift'), rumour=returnOfEdwin('rumour')
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try {
    const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:process.env.PASS_SHOTS ? .75 : .35,reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
    page.setDefaultTimeout(75000)
    await page.addInitScript(c=>{
      localStorage.setItem('makers-workshop-graphics','low')
      localStorage.setItem('makers-sound','off')
      if (!localStorage.getItem('makers-career-v2')) localStorage.setItem('makers-career-v2',JSON.stringify(c))
    },gift)
    const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
    const click=sel=>page.locator(sel).click()
    const text=sel=>page.locator(sel).innerText()
    const shot=async name=>{if(process.env.PASS_SHOTS)await page.screenshot({path:process.env.PASS_SHOTS+'/household-'+name+'.png'})}
    const open=async state=>{
      await click('#commissions')
      await click('[data-brief="personal-edwin"]')
      const expected=buyer(state,'edwin').visit.line
      assert((await text('#commissionBoard .orderDetail')).includes(expected))
      await click('#reviewRequest')
      await page.waitForSelector('#customerBook[open]')
      assert.equal(await text('#customerBook .patronWord'),'“'+expected+'”')
      assert.equal(await page.locator('[data-buyer],[data-person],[data-ask],.askAround').count(),0)
    }
    const confirm=async (selector,accept)=>{
      const question=page.waitForEvent('dialog')
      const press=page.locator(selector).press('Enter')
      const dialog=await question
      assert.match(dialog.message(),/silver and one lot of Copper wire/)
      if (accept) await dialog.accept()
      else await dialog.dismiss()
      await press
    }
    await page.goto(workshopUrl())
    await open(gift)
    assert.match(await text('#customerBook'),/One lot of Copper wire/)
    await shot('pledge')
    await confirm('#acceptRequest',false)
    assert.equal((await read()).shop.discovery.supplies.wire,undefined)
    await confirm('#acceptRequest',true)
    const terms=buyer(await read(),'edwin').accepted.terms
    assert.deepEqual(terms.visit,buyer(gift,'edwin').visit)
    await page.reload()
    await open(gift)
    await confirm('[data-deliver]',true)
    assert.match(await text('#customerBook'),/Delivered to Edwin.*Received Copper wire/s)
    await page.reload()
    await page.waitForSelector('#walkCanvas')
    const paid=await read()
    assert.equal(paid.silver,gift.silver+terms.price)
    assert.equal(paid.shop.discovery.supplies.wire,1)
    assert(!buyer(paid,'edwin').accepted && !buyer(paid,'edwin').enquiry)
    await seed(page,rumour)
    await open(rumour)
    const words=await text('.patronWord')
    await shot('gossip')
    await page.setViewportSize({width:390,height:780})
    assert(await page.locator('#customerBook').evaluate(d=>d.scrollWidth<=d.clientWidth))
    await shot('small')
    await page.reload()
    await open(rumour)
    assert.equal(await text('.patronWord'),words)
    const unchanged=await read()
    assert.equal(unchanged.silver,rumour.silver)
    assert.deepEqual(unchanged.shop.discovery,rumour.shop.discovery)
    assert.equal(unchanged.customers.buyers.filter(b=>b.enquiry).length,1)
    assert.deepEqual(errors,[])
    console.log('Household offer, keyboard cancellation, accepted terms, delivery, one fitting, narrow rumour and unchanged rights passed')
  } finally {
    await browser.close()
  }
})().catch(e=>{console.error(e);process.exitCode=1})
