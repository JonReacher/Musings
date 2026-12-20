const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, seed, workshopUrl } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ viewport:{width:1280,height:720} })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
    const shot = async name => {
      if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+name+'.png'})
    }
    const portrait = async (name, screenshot = name) => {
      const img = page.locator('.conversation[open] img')
      assert.equal(await img.getAttribute('src'),'textures/portraits/'+name+'.webp')
      assert.deepEqual(await img.evaluate(async el => {
        await el.decode()
        return [el.naturalWidth,el.naturalHeight]
      }),[540,720])
      await shot(screenshot)
      return page.innerText('.conversation[open]')
    }
    const returned = async selector => {
      await page.locator('.conversation').waitFor({state:'detached'})
      await page.waitForSelector(selector+':focus')
    }
    await page.addInitScript(()=>localStorage.setItem('makers-workshop-graphics','low'))
    await require('./career-fixture.cjs').legacyOpening(page)
    await page.goto(workshopUrl())
    await page.waitForSelector('#brief0')
    const fresh = await read()
    await shot('opening')
    await page.click('#askMaster')
    assert.match(await portrait('master'), /Master Blacksmith.*Get a deposit/is)
    await page.keyboard.press('Escape')
    await returned('#askMaster')
    assert.deepEqual(await read(),fresh)
    await page.click('#brief0')
    await page.click('#askMaster')
    assert.match(await page.innerText('.conversation'), /money out of Osric/)
    await page.getByText('Back to journal',{exact:true}).click()
    await returned('#askMaster')
    assert.equal((await read()).silver,5)

    const sale = {patronId:'osric',title:'The working knife',referral:true,client:'Osric'}
    const state = {...career(),version:14,count:1,archive:[sale]}
    state.shop.xp = 120
    await seed(page,state)
    await page.waitForSelector('#walkCanvas')
    if (!await page.isVisible('#shop.reading')) await page.keyboard.press('j')
    assert.match(await page.innerText('#advice'),/Recommended by Osric/)
    assert.doesNotMatch(await page.innerText('#advice'),/chestnut grip|30 silver/)
    const before = await read()
    await page.click('#askMaster')
    await page.locator('.conversation[open]').getByRole('button',{name:'Speak to Lady Mara',exact:true}).click()
    await page.waitForSelector('.conversation[open] img[src$="mara.webp"]')
    assert.match(await portrait('mara'),/Lady Mara.*Marl Ford.*chestnut grip.*30 silver.*6 deposit/is)
    await page.getByText('Review later',{exact:true}).click()
    await returned('#brief1')
    assert.deepEqual(await read(),before)
    await page.route('**/portraits/mara.webp',route=>route.abort())
    await page.click('#brief1')
    await page.waitForSelector('.conversation.textOnly')
    await page.click('.conversation .primary')
    await page.waitForSelector('#brief1',{state:'detached'})
    const accepted = await read()
    assert.equal(accepted.active.title,'Last Crossing')
    assert.equal(accepted.silver,before.silver+6)
    assert.equal(accepted.shop.stock[1],before.shop.stock[1]+1)
    assert.equal(accepted.shop.stock[4],before.shop.stock[4]+2)
    await page.reload()
    await page.waitForSelector('#walkCanvas')
    assert.deepEqual((await read()).active,accepted.active)
    console.log('Master advice, Osric, Mara, review, art fallback, single deposit, supplies and reload passed')

    const apprentice = {...career(),version:14}
    Object.assign(apprentice.shop,{
      day:8,xp:100,serial:1,apprentice:{
        toolDays:[1,2,3],shoes:true,edwin:'declined',nextDay:7,lateKnives:0,
        first:{id:1,grind:68},asides:[],
      },
    })
    const resetLessons = async () => {
      await seed(page,apprentice)
      await page.waitForSelector('#walkCanvas')
      if (!await page.isVisible('#shop.reading')) await page.keyboard.press('j')
    }
    async function lesson(stage,hit) {
      const hammer = stage === 'hammer'
      const art = hammer?'master-teaching':'master-edge'
      await page.click('#lesson-'+stage)
      await portrait(art)
      // Drive the original timing bar and controls with an exact elapsed time.
      await page.evaluate(()=>{
        window.lessonNow = performance.now()
        performance.now = () => window.lessonNow
      })
      await page.click('.conversation[open] .primary')
      await page.waitForSelector('#scrapLesson[open] .primary:focus')
      if (!hammer) await page.keyboard.down('Space')
      await page.evaluate(()=>{window.lessonNow+=400})
      assert.match(await portrait(art,art+'-'+page.viewportSize().width),hammer?/white line crosses the gold/i:/hold it to the wheel/i)
      assert(await page.locator('#scrapLesson .likeness img').isVisible())
      assert(await page.locator('#scrapLesson').evaluate(d=>{
        const account = d.querySelector('.account')
        return d.scrollHeight<=d.clientHeight && account.scrollHeight<=account.clientHeight &&
          account.scrollWidth<=account.clientWidth
      }))
      await page.evaluate(delta=>{window.lessonNow+=delta},hit?(hammer?200:1200):0)
      if (hammer) await page.keyboard.press('Space')
      else await page.keyboard.up('Space')
      await page.waitForSelector('.conversation[open]:has-text("Learned")')
      assert.equal(await page.locator('.conversation').count(),1)
      await page.evaluate(()=>{delete performance.now})
      const expression = (hammer?'master':'master-edge')+(hit?'-proud':'-wry')
      const message = await portrait(expression,stage+(hit?'-hit':'-miss'))
      assert.match(message,hammer?(hit?/Hear that ring/:/Left of the band/):(hit?/Clean away/:/A little early/))
      assert.equal((await read()).shop.apprentice[stage],true)
      await page.keyboard.press('Escape')
      await returned('#lesson-'+stage)
    }
    await resetLessons()
    await lesson('hammer',false)
    await lesson('grind',true)
    await resetLessons()
    await page.setViewportSize({width:800,height:520})
    await lesson('hammer',true)
    await lesson('grind',false)
    await resetLessons()
    await page.route('**/portraits/master-teaching.webp',r=>r.abort())
    await page.click('#lesson-hammer')
    await page.waitForSelector('.conversation[open] img[src$="/master.webp"]')
    await portrait('master')
    // A second dialog in this document can reuse the first decoded portrait.
    await page.route('**/portraits/master.webp',r=>r.abort())
    await resetLessons()
    await page.click('#lesson-hammer')
    await page.waitForSelector('.conversation[open].textOnly')
    await page.click('.conversation[open] .primary')
    await page.waitForSelector('#scrapLesson.textOnly .primary:focus')
    assert.match(await page.innerText('#scrapLesson'),/white line crosses the gold/)
    await page.getByRole('button',{name:'Later',exact:true}).click()
    await returned('#lesson-hammer')
    assert(!(await read()).shop.apprentice.hammer)
    console.log('Both lessons, hit and miss expressions, compact layout, missing art and Later passed')
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
