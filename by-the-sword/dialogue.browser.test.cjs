const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { buildSync } = require('esbuild')
const { workshopUrl } = require('./career-fixture.cjs')
const { commissions,enquiries } = require('./customer-browser-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

;(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox']})
  const page = await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce',
    deviceScaleFactor:process.env.PASS_SHOTS?1:.5})
  const errors = []
  page.on('pageerror',e=>{errors.push(e.message); console.error(e)})
  page.setDefaultTimeout(120000)
  await page.addInitScript(installPad)
  await page.addInitScript(()=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const click = selector => page.locator(selector).click()
  const book = () => commissions(page)
  const review = async id=>{
    await click('[data-brief=personal-'+id+']')
    await click('#reviewRequest')
  }
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  try {
    await page.goto(new URL('.',workshopUrl()).href)
    await click('#newGame')
    await shot('openings')
    assert.deepEqual(await page.locator('.routes button').evaluateAll(list=>list.map(b=>b.id)),['independent','guided'])
    assert.match(await page.innerText('.routes'),/News of your work/)
    assert.doesNotMatch(await page.innerText('.routes'),/150 buyers|twelve towns/)
    await page.locator('#independent:focus').press('Enter')
    await book()
    const start = await read()
    assert.equal(start.customers.buyers.length,150)
    assert.equal(await page.locator('[data-district],[data-buyer],[data-person]').count(),0)
    assert.doesNotMatch(await page.innerText('#commissionBoard'),/Earl/)
    await shot('early')
    assert.deepEqual(await read(),start)
    // Exercise all portrait assets without presenting a directory to the smith.
    const portraits = require('./docs/CHARACTERS.json').buyers.filter(b=>b.portraitBasis!=='Proposed').map(b=>b.id)
    const seen=await page.evaluate(async ids=>{
      for(const id of ids){
        const img=new Image()
        img.src='textures/portraits/'+id+'.webp'
        await img.decode()
        if(img.naturalWidth*4!==img.naturalHeight*3)throw Error('Portrait size for '+id)
      }
      return ids.length
    },portraits)
    assert.equal(seen,150)
    assert.equal(await page.locator('[data-brief="personal-osric"]').count(),0)
    start.shop.xp = require('./progression.ts').smithingXP(10)
    await page.evaluate(c=>localStorage.setItem('makers-career-v2',JSON.stringify(c)),enquiries(start,'osric'))
    await page.goto(workshopUrl())
    await book()
    await review('osric')
    const wish = await page.innerText('.wish')
    await shot('osric')
    await click('#closeCustomers')
    await review('osric')
    assert.equal(await page.innerText('.wish'),wish)
    page.once('dialog',d=>d.accept())
    await click('#acceptRequest')
    await page.locator('.customerRequest small').filter({hasText:'Accepted'}).waitFor()
    const accepted = await read()
    const terms = accepted.customers.buyers.find(b=>b.id==='osric').accepted.terms
    assert.equal(wish,'“'+terms.need.line+'”')
    await page.goto(workshopUrl())
    await book()
    await review('osric')
    assert.equal(await page.innerText('.wish'),wish)
    assert.deepEqual((await read()).customers,accepted.customers)
    // Fill seven of Earl's orders, using the real receipts for the eighth.
    buildSync({
      stdin:{resolveDir:__dirname,contents:`
        import { smithingXP } from './progression'
        import { workshop, fill } from './replay-fixture'
        import { requestFor } from './customer-trade'
        const state = workshop(3,smithingXP(12))
        const b = state.customers.buyers.find(b=>b.id==='earl')
        for (let i=0;i<7;i++) fill(state,requestFor(state,b))
        export default state`},
      platform:'node',bundle:true,outfile:'dist/dialogue-fixture.cjs',
    })
    const returning = require('./dist/dialogue-fixture.cjs').default
    await page.evaluate(c=>localStorage.setItem('makers-career-v2',JSON.stringify(c)),enquiries(returning,'earl','osric'))
    await page.reload()
    await book()
    await review('earl')
    assert.match(await page.innerText('.wish'),/knife with a chestnut grip.*a flax grip and a short guard/)
    assert.match(await page.innerText('.customerRequest'),/From #7 · Chestnut grip → Flax grip/)
    await shot('returning')
    await page.route('**/portraits/osric.webp',route=>route.abort())
    await click('#closeCustomers')
    await review('osric')
    await page.locator('.cameo img').waitFor({state:'detached'})
    assert(await page.isVisible('.cameo svg'))
    assert.match(await page.innerText('.buyerHeading'),/Osric/)
    assert.deepEqual(errors,[])
    console.log('Independent start, 150 portrait assets, acceptance, restored speech and a remembered grip passed.')
  } finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1})
