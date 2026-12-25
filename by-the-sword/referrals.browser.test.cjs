const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { seed, workshopUrl } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

// The same seed and real station receipts as the simulation. From here
// on, the UI may show the sale but must never reveal the pending introduction.
buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { smithingXP } from './progression'
    import { newCareer } from './new-career'
    import { forge } from './campaign-fixture'
    const s = newCareer('independent',22)
    s.version = 14
    s.signature = {m:16,initials:'A'}
    Object.assign(s.shop,{xp:smithingXP(12),stock:Array(9).fill(24)})
    for (let n=0;n<3;n++) forge(s,3,[1,1,1,1])
    import { customerQuotes, sellToCustomer } from './customer-trade'
    import { introduce, propose } from './referrals'
    const buyer=id=>s.customers.buyers.find(b=>b.id===id)
    const first=customerQuotes(s,buyer('nell')).find(q=>q.id===1)
    sellToCustomer(s,first)
    export const one=structuredClone(s)
    introduce(s,propose(s,'nell','leof'))
    export const pending=s`},
  platform:'node',bundle:true,outfile:'dist/referral-fixture.cjs',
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
  const accept = () => page.once('dialog',d=>d.accept())
  async function save(name,slot) {
    await click('#visit4')
    await click('#saveGame')
    page.once('dialog',d=>d.accept(name))
    await click('#newSave')
    await wait('#slot'+slot)
  }
  async function restore(slot) {
    await click('#visit4')
    await click('#loadGame')
    accept()
    await Promise.all([page.waitForNavigation(),click('#slot'+slot)])
    await wait('#reviewOffers')
  }
  try {
    await page.goto(workshopUrl())
    const {one,pending}=require('./dist/referral-fixture.cjs')
    assert.equal(pending.customers.invitations.length,1)
    const snapshots=[]
    for(const [slot,data] of [one,pending].entries()){
      await seed(page,data)
      await save('Private '+slot,slot)
      await click('#commissions')
      const before=await read()
      snapshots.push(before.customers)
      assert.deepEqual(before.customers.invitations,data.customers.invitations)
      assert.equal(before.silver,25)
      assert.equal(await page.locator('[data-ask],[data-person],#passInvitation,[data-district],#openCustomers').count(),0)
      assert.doesNotMatch(await page.innerText('#commissionBoard'),/Wulfric|Leof/)
      await click('#pastOrders')
      assert.match(await page.innerText('#commissionBoard .orderDetail'),/Nell.*25 silver/s)
      assert.deepEqual(await read(),before)
    }
    for(const slot of [1,0]){
      await page.reload()
      await restore(slot)
      assert.deepEqual((await read()).customers,snapshots[slot])
      assert.doesNotMatch(await page.innerText('#desk'),/Leof/)
    }
    assert.deepEqual(errors,[])
    console.log('Hidden word of mouth, paid receipt and both named restores passed')
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
