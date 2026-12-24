const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { buildSync } = require('esbuild')
const { workshopUrl } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

;(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox']})
  const page = await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  const errors = []
  page.on('pageerror',e=>{errors.push(e.message); console.error(e)})
  page.setDefaultTimeout(45000)
  await page.addInitScript(installPad)
  await page.addInitScript(()=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const click = selector => page.locator(selector).click()
  const book = async () => {
    if (await page.locator('#later').isVisible()) await click('#later')
    if (!await page.locator('#shop.reading').count()) await click('#log')
    await click('#reviewOffers')
    await click('#openCustomers')
  }
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  try {
    await page.goto(new URL('.',workshopUrl()).href)
    await click('#newGame')
    await shot('openings')
    assert.deepEqual(await page.locator('.routes button').evaluateAll(list=>list.map(b=>b.id)),['independent','guided'])
    assert.match(await page.innerText('.routes'),/150 buyers across twelve towns/)
    await page.locator('#independent:focus').press('Enter')
    await page.locator('#reviewOffers').waitFor()
    await book()
    const start = await read()
    assert.equal(start.customers.buyers.length,150)
    assert.equal(await page.locator('[data-district]').count(),12)
    await click('[data-buyer=earl]')
    assert.match(await page.innerText('.buyerNote'),/Smithing 10/)
    await shot('early')
    await page.evaluate(async()=>{await window.sample();await window.tap('lb')})
    await page.locator('[data-district="11"][aria-pressed=true]').waitFor()
    assert.deepEqual(await read(),start)

    // Isolate dialogue from the time spent travelling and learning the recipes.
    const late = structuredClone(start)
    late.shop.xp = 2110 // Smithing 70
    late.shop.shift.visitsStarted = true
    late.travel = {destinations:[...new Set(late.customers.buyers.map(b=>b.town)),'Acworth']}
    await page.evaluate(c=>localStorage.setItem('makers-career-v2',JSON.stringify(c)),late)
    await page.goto(workshopUrl())
    await book()
    const before = await read()
    const portraits = require('./docs/CHARACTERS.json').buyers.filter(b=>b.portraitBasis!=='Proposed').map(b=>b.id)
    const seen = await page.evaluate(async portraits=>{
      const root = document.querySelector('#customerBook')
      const ids = new Set()
      for (let i=0;i<12;i++) {
        root.querySelector('[data-district="'+i+'"]').click()
        for (const button of [...root.querySelectorAll('[data-buyer]')]) {
          const id = button.dataset.buyer
          root.querySelector('[data-buyer="'+id+'"]').click()
          if (root.scrollWidth > root.clientWidth+1 || root.innerText.includes('undefined')) throw Error(id)
          if (root.querySelector('.customerRequest') && !root.querySelector('.wish')) throw Error('Missing speech '+id)
          const img = root.querySelector('.cameo img')
          if (!!img !== portraits.includes(id)) throw Error('Unexpected portrait state for '+id)
          if (img) {
            if (img.getAttribute('src') !== 'textures/portraits/'+id+'.webp') throw Error('Wrong portrait for '+id)
            await img.decode()
            if (img.naturalWidth*4 !== img.naturalHeight*3 || !img.clientWidth) throw Error('Portrait size for '+id)
          }
          ids.add(id)
        }
      }
      return ids.size
    },portraits)
    assert.equal(seen,150)
    console.log(portraits.length,'customer portraits decoded across all twelve towns')
    assert.deepEqual(await read(),before)
    await click('[data-district="0"]')
    await click('[data-buyer=earl]')
    const wish = await page.innerText('.wish')
    await shot('earl')
    await click('[data-buyer=osric]')
    await click('[data-buyer=earl]')
    assert.equal(await page.innerText('.wish'),wish)
    page.once('dialog',d=>d.accept())
    await click('#acceptRequest')
    await page.locator('.customerRequest small').filter({hasText:'Accepted'}).waitFor()
    const accepted = await read()
    const terms = accepted.customers.buyers.find(b=>b.id==='earl').accepted.terms
    assert.equal(wish,'“'+terms.need.line+'”')
    await page.reload()
    await book()
    assert.equal(await page.innerText('.wish'),wish)
    assert.deepEqual((await read()).customers,accepted.customers)
    // Fill seven of Earl's orders, using the real receipts for the eighth.
    buildSync({
      stdin:{resolveDir:__dirname,contents:`
        import { workshop, fill } from './replay-fixture'
        import { requestFor } from './customer-trade'
        const state = workshop(3,120)
        const b = state.customers.buyers.find(b=>b.id==='earl')
        for (let i=0;i<7;i++) fill(state,requestFor(state,b))
        export default state`},
      platform:'node',bundle:true,outfile:'dist/dialogue-fixture.cjs',
    })
    const returning = require('./dist/dialogue-fixture.cjs').default
    await page.evaluate(c=>localStorage.setItem('makers-career-v2',JSON.stringify(c)),returning)
    await page.reload()
    await book()
    await click('[data-buyer=earl]')
    assert.match(await page.innerText('.wish'),/dagger with a chestnut grip.*a flax grip and a short guard/)
    assert.match(await page.innerText('.customerRequest'),/From #7 · Chestnut grip → Flax grip/)
    await shot('returning')
    await page.route('**/portraits/osric.webp',route=>route.abort())
    await click('[data-buyer=osric]')
    await page.locator('.cameo img').waitFor({state:'detached'})
    assert(await page.isVisible('.cameo svg'))
    assert.match(await page.innerText('.buyerHeading'),/Osric/)
    assert.deepEqual(errors,[])
    console.log('Two openings, independent start, controller wrap, 12 towns, 150 profiles, acceptance, restored speech and a remembered grip passed.')
  } finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1})
