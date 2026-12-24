const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')
const { seed, workshopUrl } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

buildSync({
  stdin:{resolveDir:__dirname,contents:`
    import { lateWorld, sword, regulars, allTowns } from './replay-fixture'
    import { masterworkOffer, requestFor, requirements } from './customer-trade'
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
    export const expected = quotes(s,regulars(s))
    export const sample = allTowns()
    export const allQuotes = quotes(sample,sample.customers.buyers)`},
  platform:'node',bundle:true,outfile:'dist/replay-fixture.cjs',loader:{'.css':'empty'},
})

// Report handling and synchronous layout separately from rendering the
// workshop in software. Never fail CI on a machine-specific time limit.
async function measure(page) {
  const timing = await page.evaluate(async () => {
    const times = []
    for (let i=0; i<36; i++) {
      await new Promise(requestAnimationFrame)
      const id = ['agnes','mara','osric'][i%3]
      const button = document.querySelector('[data-buyer='+id+']')
      const t = performance.now()
      button.click()
      const current = document.activeElement
      if (current.dataset.buyer!==id || !current.getBoundingClientRect().height) throw Error('Focus lost')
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
  page.setDefaultTimeout(45000)
  page.on('pageerror',e=>{errors.push(e.message); console.error(e)})
  await page.addInitScript(installPad)
  await page.addInitScript(()=>{
    localStorage.setItem('makers-workshop-graphics','low')
    localStorage.setItem('makers-sound','off')
  })
  const click = selector => page.locator(selector).click()
  const confirm = selector => { page.once('dialog',d=>d.accept()); return click(selector) }
  const read = () => page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  const journal = async () => {
    if (await page.locator('#later').isVisible()) await click('#later')
    if (!await page.locator('#shop.reading').count()) await click('#log')
  }
  const book = async () => {
    await journal()
    await click('#reviewOffers')
    await click('#openCustomers')
  }
  const agnes = s=>s.customers.buyers.find(b=>b.id==='agnes')
  const panel = ()=>page.innerText('.customerRequest')
  const shot = async name => {
    if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
  }
  const checkRequests = async expected => {
    // Each buyer has a real repeat request in this career. Read the
    // terms immediately below each quote without choosing an agreement.
    const shown = await page.evaluate(regulars=>{
      const book = document.querySelector('#customerBook')
      const terms = {}
      for (let i=0; i<book.querySelectorAll('[data-district]').length; i++) {
        book.querySelector('[data-district="'+i+'"]').click()
        const ids = [...book.querySelectorAll('[data-buyer]')].map(el=>el.dataset.buyer)
        for (const id of ids.filter(id=>regulars.includes(id))) {
          book.querySelector('[data-buyer="'+id+'"]').click()
          terms[id] = [book.querySelector('.wish').innerText, book.querySelector('.wish + .customerRequest').innerText]
        }
      }
      book.querySelector('[data-district="0"]').click()
      return terms
    },expected.map(b=>b.id))
    assert.equal(Object.keys(shown).length,expected.length)
    for (const {id,quote,price,item,parts} of expected) {
      const [line,terms] = shown[id]
      assert.equal(line,'“'+quote+'”')
      assert(terms.includes(price+' silver on delivery'),id)
      assert(terms.includes('One signed '+item) && terms.includes(parts),id)
      assert.match(terms,/Make for stock.*Deliver here in Customers.*No deadline/s)
    }
  }
  try {
    const {late,sample,expected,allQuotes} = require('./dist/replay-fixture.cjs')
    await page.goto(url)
    console.log('Testing',await page.locator('script[src*="app.js"]').getAttribute('src'))
    await seed(page,late)
    await book()
    const before = await read()
    assert.equal(before.dealSerial,135)
    await checkRequests(expected)
    assert.deepEqual(await read(),before)
    console.log('15 repeat customers’ quotes, requested items, fittings, scores, prices and handovers passed.')
    await measure(page)
    assert.match(await page.innerText('[data-buyer=agnes]'),/Masterwork/i)
    assert.match(await page.innerText('[data-buyer=agnes]'),/Sword · 139 or 184 silver/)
    await click('[data-buyer=agnes]')
    assert.match(await panel(),/139 silver.*Plain guard.*Flax grip.*#124/is)
    await page.evaluate(async ()=>{await window.sample(); await window.tap('right')})
    assert(await page.locator('.orderDetail :focus').count())
    await page.evaluate(()=>window.tap('left'))
    assert(await page.locator('[data-buyer=agnes]:focus').count())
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
    await click('#visit4')
    await click('#saveGame')
    page.once('dialog',d=>d.accept('The far cut'))
    await click('#newSave')
    await page.locator('#slot0').waitFor()
    await click('#commissions')
    await click('#openCustomers')
    await confirm('#declineRequest')
    assert(!agnes(await read()).accepted)
    await page.reload()
    await journal()
    await click('#visit4')
    await click('#loadGame')
    await Promise.all([page.waitForNavigation(),confirm('#slot0')])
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
    await book()
    const large = await read()
    assert.equal(large.customers.buyers.length,150)
    assert.equal(large.dealSerial,301)
    await checkRequests(allQuotes)
    await measure(page)
    await click('[data-district="2"]')
    await page.locator('[data-buyer]').last().click()
    await shot('large-book')
    assert(await page.locator('[data-buyer]:focus').evaluate(el=>{
      const {top,bottom} = el.getBoundingClientRect()
      const list = el.parentElement.getBoundingClientRect()
      return top>=list.top-1 && bottom<=list.bottom+1 && top>=0 && bottom<=innerHeight
    }))
    assert.deepEqual(await read(),large)
    console.log('150 buyers · 300 personal sales, 150 repeat quotes, town change, focus and read-only comparison passed.')
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
