const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { seed, workshopUrl } = require('./career-fixture.cjs')
const { startCareer, commissions, enquiries, saveSlot, loadSlot } = require('./customer-browser-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { lateWorld, sword, regulars, allTowns } from './replay-fixture'
    import { masterworkOffer, requestFor, requirements, acceptRequest } from './customer-trade'
    import { clearUnsigned } from './commission-fixture'
    import { types } from './smithy'
    import { rest } from './shift'
    const s = lateWorld()
    const agnes = s.customers.buyers.find(b=>b.id==='agnes')
    const job = masterworkOffer(s,agnes)
    sword(s,job,0)
    rest(s)
    sword(s,job,1)
    export const late = s
    const quotes = (state,buyers)=>buyers.map(b=>{
      const request = requestFor(state,b)
      return {id:b.id,quote:request.need.line,price:request.price,
        item:types[request.need.type].toLowerCase(),parts:requirements(request)}
    })
    // A signed backlog is possible only in a career from before the board
    // limit. Recreate one to exercise the old terms, scroll and focus at
    // scale. A normal current save below gets three specific letters.
    function signed(state,buyers) {
      clearUnsigned(state)
      for (const b of buyers) {
        b.enquiry=state.shop.day
        if (!acceptRequest(state,requestFor(state,b))) throw Error('Cannot sign '+b.id)
      }
      return quotes(state,buyers)
    }
    export const legacy = structuredClone(s)
    export const expected = signed(legacy,regulars(legacy))
    export const sample = allTowns()
    export const allQuotes = signed(sample,sample.customers.buyers)`},
  platform:'node',bundle:true,outfile:'dist/replay-fixture.cjs',loader:{'.css':'empty'},
})

// Report handling and synchronous layout separately from rendering the
// workshop in software. Never fail CI on a machine-specific time limit.
async function measure(page) {
  const timing = await page.evaluate(async () => {
    const times = []
    const list = document.querySelector('#commissionBoard .orderList')
    for (let i=0; i<36; i++) {
      await new Promise(requestAnimationFrame)
      const id = ['agnes','mara','osric'][i%3]
      const button = document.querySelector('[data-brief=personal-'+id+']')
      const t = performance.now()
      button.click()
      const current = document.activeElement
      if (current.id!=='reviewRequest' || !current.getBoundingClientRect().height) throw Error('Focus lost')
      if (!list.isConnected || button.getAttribute('aria-expanded')!=='true') throw Error('Letter list replaced or selection lost')
      times.push(performance.now()-t)
    }
    return times.sort((a,b)=>a-b)[34]
  })
  console.log('36 buyer changes · click through layout p95',timing.toFixed(1),'ms')
}

;(async () => {
  const url = workshopUrl()
  const proxy = url.startsWith('https:') && process.env.HTTPS_PROXY
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    proxy:proxy ? {server:proxy} : undefined,
    args:['--enable-unsafe-swiftshader','--no-sandbox']})
  const page = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:process.env.PASS_SHOTS?1:.5,reducedMotion:'reduce'})
  const errors = []
  page.setDefaultTimeout(120000)
  page.on('pageerror',e=>{errors.push(e.message); console.error(e)})
  await page.addInitScript(installPad)
  await page.addInitScript(()=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const click = selector => page.locator(selector).click()
  const confirm = selector => { page.once('dialog',d=>d.accept()); return click(selector) }
  const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const book = async (details=true) => {
    if (await page.locator('#later').isVisible()) await click('#later')
    await commissions(page)
    if(!details)return
    await click('[data-brief=personal-agnes]')
    await click('#reviewRequest')
  }
  const agnes = s=>s.customers.buyers.find(b=>b.id==='agnes')
  const panel = ()=>page.innerText('.customerRequest')
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  const checkRequests = async expected => {
    assert.equal(await page.locator('[data-brief^=personal-]').count(),expected.length)
    assert.equal(await page.innerText('#boardTitle'),'Commissions · '+expected.length+' / 4')
    // Each buyer has a real repeat request in this career. Read the
    // terms immediately below each quote without choosing an agreement.
    const shown = await page.evaluate(async ids=>{
      const terms = {}
      for(const id of ids) {
        document.querySelector('[data-brief=personal-'+id+']').click()
        document.querySelector('#reviewRequest').click()
        const book = document.querySelector('#customerBook[open]')
        terms[id] = [book.querySelector('.wish').innerText, book.querySelector('.wish + .customerRequest').innerText]
        const closed=new Promise(resolve=>book.addEventListener('close',resolve,{once:true}))
        book.close()
        await closed
      }
      return terms
    },expected.map(b=>b.id))
    assert.equal(Object.keys(shown).length,expected.length)
    for (const {id,quote,price,item,parts} of expected) {
      const [line,terms] = shown[id]
      assert.equal(line,'“'+quote+'”')
      assert.match(terms,/Accepted · Day/i)
      assert(terms.includes(price+' silver on delivery'),id)
      assert(terms.includes('One signed '+item) && terms.includes(parts),id)
      assert.match(terms,/Make for stock.*Deliver here at River Gate.*No deadline/s)
    }
  }
  try {
    const {late,legacy,sample,expected,allQuotes} = require('./dist/replay-fixture.cjs')
    await startCareer(page,legacy)
    console.log('Testing',await page.locator('script[src*="app.js"]').getAttribute('src'))
    await book(false)
    const original = await read()
    assert.equal(original.dealSerial,135)
    assert.equal(expected.length,15)
    await checkRequests(expected)
    assert.deepEqual(await read(),original)
    console.log('15 repeat customers’ quotes, requested items, fittings, scores, prices and handovers passed.')
    await seed(page,enquiries(late,'agnes','osric','mara'))
    await book(false)
    assert.equal(await page.locator('[data-brief^=personal-]').count(),3)
    const before = await read()
    await measure(page)
    await click('[data-brief=personal-agnes]')
    await page.evaluate(async ()=>{await window.sample(); await window.tap('left')})
    assert(await page.locator('[data-brief=personal-agnes]:focus').count())
    await page.evaluate(async ()=>{await window.tap('right'); await window.tap('a')})
    assert.match(await panel(),/139 silver.*Plain guard.*Flax grip.*#124/is)
    assert.match(await page.innerText('#compareRequest'),/184 silver/)
    await page.evaluate(async ()=>{await window.seek('#compareRequest'); await window.tap('a')})
    await page.locator('#compareRequest:focus').waitFor()
    assert.match(await panel(),/184 silver.*Masterwork.*length ≥ 86 cm.*#137.*cm.*Meets the request.*#136.*cm.*Needs length/is)
    await shot('masterwork')
    await click('#compareRequest')
    assert.match(await panel(),/139 silver/)
    await click('#compareRequest')
    assert.deepEqual(await read(),before)
    await confirm('#acceptRequest')
    const accepted = await read()
    assert.equal(agnes(accepted).accepted.terms.masterwork,'reach')
    assert.equal(accepted.silver,before.silver)
    assert.equal(await page.locator('[data-deliver]').count(),1)
    await page.reload()
    await book()
    assert.deepEqual((await read()).customers,accepted.customers)
    assert.match(await panel(),/Accepted.*184 silver.*length ≥ 86 cm/is)
    await click('#closeCustomers')
    await click('#closeBoard')
    await saveSlot(page,'The far cut',0)
    await book()
    await confirm('#declineRequest')
    assert(!agnes(await read()).accepted)
    await page.reload()
    await loadSlot(page,0)
    await book()
    assert.deepEqual((await read()).customers,accepted.customers)
    await confirm('[data-deliver]')
    await page.reload()
    const paid = await read()
    assert.deepEqual(agnes(paid).repeats.at(-1).agreement,agnes(accepted).accepted)
    assert.equal(paid.silver,before.silver+184)
    assert.deepEqual(paid.shop.items.map(i=>i.id),[136])
    assert.equal(paid.dealSerial,136)
    console.log('150 buyers · compared both prices on pad, restored both saves, delivered #137 once and kept #136.')
    await seed(page,sample)
    await book(false)
    const large = await read()
    assert.equal(large.customers.buyers.length,150)
    assert.equal(large.dealSerial,301)
    assert.equal(allQuotes.length,150)
    await checkRequests(allQuotes)
    await measure(page)
    await page.locator('[data-brief^=personal-]').last().click()
    await page.evaluate(()=>window.tap('left'))
    await shot('large-book')
    assert(await page.locator('[data-brief]:focus').evaluate(el=>{
      const {top,bottom} = el.getBoundingClientRect()
      const list = el.parentElement.getBoundingClientRect()
      return top>=list.top-1 && bottom<=list.bottom+1 && top>=0 && bottom<=innerHeight
    }))
    assert.deepEqual(await read(),large)
    console.log('150 buyers · 300 personal sales, 150 repeat quotes, offer change, focus and read-only comparison passed.')
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
