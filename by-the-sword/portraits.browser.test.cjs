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
    const portrait = async name => {
      const img = page.locator('.conversation[open] img')
      assert.equal(await img.getAttribute('src'),'textures/portraits/'+name+'.webp')
      assert.deepEqual(await img.evaluate(async el => {
        await el.decode()
        return [el.naturalWidth,el.naturalHeight]
      }),[540,720])
      await shot(name)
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
    assert.deepEqual(errors,[])
    console.log('Master advice, Osric, Mara, review, art fallback, single deposit, supplies and reload passed')
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
