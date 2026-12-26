const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, seed, startCareer, visit } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--no-sandbox','--enable-unsafe-swiftshader'],
  })
  try {
    const page = await browser.newPage({reducedMotion:'reduce',viewport:{width:1280,height:720},deviceScaleFactor:.5})
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror',e=>errors.push(e.message))
    await page.addInitScript(installPad)
    await page.addInitScript(()=>localStorage.setItem('makers-workshop-graphics','low'))
    const read = ()=>page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
    const click = selector=>page.locator(selector).click()
    const journal = async ()=>{
      await page.waitForSelector('#walkCanvas')
      if (!await page.isVisible('#shop.reading')) await click('#bench')
      await page.waitForSelector('#recipeBook')
    }
    const tap = key=>page.evaluate(k=>window.tap(k),key)
    const rows = selector=>page.locator(selector+' tbody tr').evaluateAll(list=>
      list.map(row=>Array.from(row.cells,cell=>cell.innerText.replace(/\s+/g,' '))))
    const state = career()
    state.shop.xp = 90
    state.shop.shift.visitDay = 1
    await startCareer(page,state)
    await journal()
    const before = await read()
    await page.focus('#recipeBook')
    await page.keyboard.press('Enter')
    await page.waitForSelector('.weaponCosts')
    assert.deepEqual(await rows('.weaponCosts'),[
      ['I Wrought iron','40','60','80'],['II Iron','50','70','90'],
      ['III Steel','60','80','100'],['IV Fine steel','70','90','110'],
      ['V Thamaskene steel','80','100','120'],
    ])
    assert.deepEqual(await page.locator('.weaponCosts thead th').allInnerTexts(),
      ['Tier & metal','Dagger / Knife / Polearm\n2 bars','Axe / Mace\n3 bars','Sword\n4 bars'])
    assert.match(await page.innerText('#leaf0'),/1 charcoal/)
    assert.deepEqual(await rows('#leaf0 table:last-child'),[['10 nails','1','0','8'],['4 horseshoes','2','0','11']])
    assert.match(await page.innerText('#leaf1'),/10 stamina/)
    assert.deepEqual(await rows('.refineCosts'),[
      ['3 Charcoal','2 hardwood','0','0'],['2 Crude iron','1 iron ore','1','0'],
      ['2 Wrought iron','2 crude iron','1','0'],['2 Iron','2 wrought iron','1','0'],
      ['2 Steel','2 iron','1','10'],['2 Fine steel','2 steel','1','40'],
      ['2 Thamaskene steel','2 fine steel','1','100'],['1 Steel + 1 crude iron','1 iron','1','25'],
    ])
    await page.keyboard.press('c')
    await page.waitForSelector('[aria-controls="leaf1"]:focus')
    await page.evaluate(()=>window.sample())
    await tap('lt')
    await page.waitForSelector('[aria-controls="leaf0"]:focus')
    await tap('rt')
    await page.waitForSelector('[aria-controls="leaf1"]:focus')
    await tap('lt')
    await page.waitForSelector('[aria-controls="leaf0"]:focus')
    for (const [width,height] of [[1280,720],[800,520],[390,844]]) {
      await page.setViewportSize({width,height})
      assert(await page.locator('.scrollDesk').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
    }
    await page.keyboard.press('ArrowDown')
    assert(await page.locator('.scrollDesk').evaluate(el=>el.scrollTop>0))
    assert.deepEqual(await read(),before)
    console.log('Journal tables, keyboard and Xbox navigation, narrow pages and free browsing passed')

    await page.setViewportSize({width:1280,height:720})
    state.shop.xp = 1300
    state.shop.stamina = 120
    state.shop.stock[4] = 2
    state.shop.billets = {acworth:1}
    await seed(page,state)
    await journal()
    await click('#recipeBook')
    assert.equal((await rows('.refineCosts'))[0][0],'4 Charcoal')
    assert.match(await page.innerText('#leaf1'),/5 stamina/)
    await visit(page,2)
    await page.evaluate(()=>window.sample())
    await tap('rb')
    await page.waitForSelector('#tradeBuy.lit')
    await tap('lb')
    await page.waitForSelector('#tradeInventory.lit')
    await visit(page,3)
    await click('[data-family="0"]')
    for (let i=0;i<4;i++) await click('[data-pattern="1"]')
    assert(await page.isDisabled('#makeA'))
    assert.match(await page.innerText('#purchase'),/Need 4 Wrought iron/)
    await click('[data-source="acworth"]')
    assert.match(await page.innerText('#purchase'),/Acworth billet \+ 2 Wrought iron · 1 charcoal · 80 stamina/)
    assert.deepEqual(await page.locator('#stores div').count(),4)
    await click('[data-slot="1"]')
    await click('[data-pattern="5"]')
    assert.match(await page.innerText('#purchase'),/4 Thamaskene steel · 1 charcoal · 120 stamina/)
    assert.match(await page.innerText('#stores'),/Thamaskene steel.*4 \/ 24.*Charcoal.*1 \/ 24/is)
    await click('#makeA')
    await page.waitForSelector('#anvil')
    const paid = (await read()).shop
    assert.equal(paid.stock[4],2)
    assert.equal(paid.stock[8],20)
    assert.equal(paid.stock[1],23)
    assert.equal(paid.billets.acworth,1)
    assert.deepEqual(Object.values(paid.pending[0].challenges).map(stage=>stage.stamina),[48,36,36])
    assert.deepEqual(errors,[])
    console.log('Refining perks, station return, short stock, billet quote and Tier V sword reservation passed')
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
