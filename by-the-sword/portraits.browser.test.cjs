const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const stages = require('./quench.cjs')
const { career, seed, openForge, workshopUrl } = require('./career-fixture.cjs')
const { workshop, commissions } = require('./customer-browser-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    const page = await browser.newPage({ viewport:{width:1280,height:720},
      deviceScaleFactor:process.env.PASS_SHOTS?1:.5,reducedMotion:'reduce' })
    page.setDefaultTimeout(120000)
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
    const overview = async () => {
      await workshop(page)
      await page.click('#bench')
      await page.waitForSelector('#askMaster')
    }
    await page.addInitScript(()=>{
      localStorage.setItem('makers-workshop-graphics','low')
      localStorage.setItem('makers-sound','off')
    })
    const mail=index=>({day:1,letters:[{index,day:1}]})
    await require('./career-fixture.cjs').legacyOpening(page,true,mail(0))
    await page.goto(workshopUrl())
    await overview()
    const fresh = await read()
    await shot('opening')
    await page.click('#askMaster')
    assert.match(await portrait('master'), /Master Blacksmith.*Get a deposit/is)
    await page.keyboard.press('Escape')
    await returned('#askMaster')
    assert.deepEqual(await read(),fresh)
    await commissions(page)
    await page.click('[data-brief="0"]')
    await page.click('#startOrder')
    await overview()
    await page.click('#askMaster')
    assert.match(await page.innerText('.conversation'), /money out of Osric/)
    await page.getByText('Back to workshop',{exact:true}).click()
    await returned('#askMaster')
    const knife = await read()
    assert.equal(knife.silver,5)
    assert.deepEqual(knife.shop.stock,[8,0,5,0,0,0,0,0,0]) // Legacy starting stock only.
    await page.reload()
    await page.waitForSelector('#walkCanvas')
    assert.deepEqual((await read()).shop.stock,knife.shop.stock)

    const sale = {patronId:'osric',title:'The working knife',referral:true,client:'Osric'}
    const state = {...career(),version:14,count:1,archive:[sale],mail:mail(1)}
    state.shop.xp = 120
    await seed(page,state)
    await overview()
    const before = await read()
    await page.click('#askMaster')
    const advice=await portrait('master','mara-advice')
    assert.match(advice,/Lady Mara/)
    assert.doesNotMatch(advice,/chestnut grip|30 silver/)
    await page.keyboard.press('Escape')
    await returned('#askMaster')
    await commissions(page)
    await page.click('[data-brief="1"]')
    assert.match(await page.innerText('.orderDetail'),/Recommended by Osric/)
    await page.click('#meetMara')
    await page.waitForSelector('.conversation[open] img[src$="mara.webp"]')
    assert.match(await portrait('mara'),/Lady Mara.*Marl Ford.*chestnut grip.*30 silver.*6 deposit/is)
    await page.getByText('Review later',{exact:true}).click()
    await returned('#meetMara')
    assert.deepEqual(await read(),before)
    await page.route('**/portraits/mara.webp',route=>route.abort())
    await page.click('#meetMara')
    await page.waitForSelector('.conversation.textOnly')
    await page.click('.conversation .primary')
    await page.waitForSelector('#commissionBoard',{state:'detached'})
    const accepted = await read()
    assert.equal(accepted.active.title,'Last Crossing')
    assert.equal(accepted.silver,before.silver+6)
    assert.equal(accepted.shop.stock[1],before.shop.stock[1])
    assert.equal(accepted.shop.stock[4],before.shop.stock[4])
    await page.reload()
    await page.waitForSelector('#walkCanvas')
    const restored = await read()
    assert.deepEqual(restored.active,accepted.active)
    assert.deepEqual(restored.shop.stock,accepted.shop.stock)
    console.log('Master advice, Osric, Mara, review, art fallback, single deposit, unchanged supplies and reload passed')

    const apprentice = {...career(),version:14}
    Object.assign(apprentice.shop,{
      day:8,xpCurve:1,handForged:0,xp:require('./progression.ts').smithingXP(10),apprentice:{
        toolDays:[1,2,3],shoes:true,edwin:'declined',nextDay:7,lateKnives:0,
        asides:[],
      },
    })
    const resetLessons = async () => {
      await seed(page,apprentice)
      await overview()
    }
    const resources = ({silver,count,shop:s}) => [silver,count,s.stock,s.stamina,s.xp,
      s.day,s.shift.minute,s.shift.rep,s.items,s.serial,s.apprentice]
    const sizes = {}
    const geometry = id => page.locator(id).evaluate(d=>{
      const parts = d.id==='anvil' ? '.blank,.smithHammer,.zones button,.beat,.beat i,.primary' :
        d.id==='heat' ? '.metalView,#scene,.track,.track em,.track i,.primary' :
        '.passes,.scene,.gauge,.keys button'
      return [...d.querySelectorAll(parts)].map(el=>{
        const style = getComputedStyle(el)
        return [style.width,style.height,...['--inset','--safe','--safe-span','--ideal','--span'].map(k=>style.getPropertyValue(k))]
      })
    })
    async function visitLesson(stage) {
      await page.click('#lesson-'+stage)
      await page.waitForSelector('#atelier.crafting:visible')
      await page.waitForSelector('.conversation[open] .primary:focus')
    }
    async function leftForge() {
      await page.waitForSelector('#atelier',{state:'hidden'})
      await page.waitForSelector('#walkCanvas')
      assert.equal(await page.locator('dialog[open],#shop.reading').count(),0)
    }
    async function lesson(stage,hit) {
      const hammer = stage === 'hammer'
      const art = hammer?'master-teaching':'master-edge'
      const id = hammer?'#anvil':'#grind'
      const before = await read()
      await visitLesson(stage)
      await portrait(art)
      // Use the same event timestamps as paid work, even on a slow software renderer.
      await page.evaluate(()=>{
        window.lessonNow = performance.now()
        performance.now = () => window.lessonNow
        window.markLesson = event => {
          if (event.target.closest('dialog.training')) Object.defineProperty(event,'timeStamp',{value:window.lessonNow})
        }
        for(const key of ['keydown','keyup']) document.addEventListener(key,window.markLesson,true)
      })
      const advance = ms => page.evaluate(ms=>{window.lessonNow+=ms},ms)
      await page.click('.conversation[open] .primary')
      await page.waitForSelector(id+'.training[open]')
      const practice = page.locator(id)
      await practice.locator('img').evaluate(img=>img.decode())
      assert.equal(await practice.locator('img').getAttribute('src'),'textures/portraits/'+art+'.webp')
      assert(await practice.locator('.likeness img').isVisible())
      assert(await practice.evaluate(d=>d.scrollHeight<=d.clientHeight && d.scrollWidth<=d.clientWidth))
      assert.deepEqual(await read(),before)
      sizes[id] = await geometry(id)
      if (hammer) {
        await page.waitForSelector('#anvil .primary:focus')
        assert.match(await practice.innerText(),/white line crosses the gold/)
        assert.equal(await practice.locator('.zones button').count(),3)
        assert(await practice.locator('.work .smithHammer').isVisible())
        await page.keyboard.press('2')
        assert.match(await practice.locator('.primary').innerText(),/Base/i)
        await page.keyboard.press('1')
        await advance(400)
      } else {
        const contact = practice.locator('.keys .primary')
        assert(await contact.isDisabled())
        await page.keyboard.press('Space')
        assert.equal(await page.locator('#grind.holding').count(),0)
        assert.match(await practice.locator('.angle-text').innerText(),/12°/)
        assert(await practice.locator('.scene canvas').isVisible())
        assert.equal(await practice.locator('.gauge').count(),2)
        assert.match(await practice.locator('#lessonTip').innerText(),/angle/)
        await shot('angle-'+page.viewportSize().width)
        for(let i=0;i<3;i++) await page.keyboard.press('ArrowRight')
        assert.match(await practice.locator('.angle-text').innerText(),/18° · Aligned/)
        assert(await contact.isEnabled())
        assert.match(await practice.locator('#lessonTip').innerText(),/Lift reaches 50/)
        await page.keyboard.down('Space')
        await page.waitForSelector('#grind.holding')
        await advance(800)
        await page.keyboard.press('ArrowLeft')
      }
      await shot(art+'-'+page.viewportSize().width)
      if (hit) await advance(hammer?200:800)
      if (hammer) await page.keyboard.press('Space')
      else await page.keyboard.up('Space')
      const advanceButton = practice.locator('.lessonAction')
      const expression = (hammer?'master':'master-edge')+(hit?'-proud':'-wry')
      await practice.locator('img[src$="'+expression+'.webp"]').evaluate(img=>img.decode())
      assert.equal(await page.locator('.conversation').count(),0)
      const message = await practice.innerText()
      assert.match(message,hammer?(hit?/Hear that ring/:/Left of the bracket/):(hit?/Clean away/:/A little early/))
      assert(await practice.evaluate(d=>d.scrollHeight<=d.clientHeight && d.scrollWidth<=d.clientWidth))
      await shot(stage+(hit?'-hit':'-miss')+'-'+page.viewportSize().width)
      assert(!(await read()).shop.apprentice[stage])
      if (!hit) {
        assert.deepEqual(await read(),before)
        assert.equal(await advanceButton.textContent(),'Try again')
      }
      await page.keyboard.press('Escape')
      assert(await practice.isVisible())
      await advanceButton.click()
      if (!hammer) {
        // Even a perfectly timed lift cannot rescue a pass outside bronze.
        for(let i=0;i<5;i++) await page.keyboard.press(hit?'ArrowLeft':'ArrowRight')
        await page.keyboard.down('Space')
        await page.evaluate(()=>window.dispatchEvent(new Event('blur')))
        await page.keyboard.up('Space')
        assert.match(await practice.locator('[role=status]').innerText(),/Contact interrupted/)
        await page.keyboard.down('Space')
        await advance(1600)
        await page.keyboard.up('Space')
        assert.match(await practice.innerText(),/spine slipped/)
        assert.equal(await advanceButton.textContent(),'Try again')
        await advanceButton.click()
      }
      for (let i=Number(hit);i<3;i++) {
        if (hammer) {
          await advance(600)
          await page.keyboard.press('Space')
        } else {
          const right = i!==1
          for(let k=0;k<(i===2?4:3);k++)await page.keyboard.press(right?'ArrowRight':'ArrowLeft')
          await page.keyboard.down('Space')
          await advance(800)
          await page.keyboard.press(right?'ArrowLeft':'ArrowRight')
          await advance(800)
          await page.keyboard.up('Space')
        }
        assert.equal(await practice.locator('.passed').count(),i+1)
        await advanceButton.click()
      }
      await leftForge()
      before.shop.apprentice[stage] = true
      const earned = await read()
      assert.deepEqual(resources(earned),resources(before))
      await page.evaluate(()=>{
        delete performance.now
        for(const key of ['keydown','keyup']) document.removeEventListener(key,window.markLesson,true)
      })
      await overview()
      await visitLesson(stage)
      await page.getByRole('button',{name:'Practise again'}).click()
      await page.waitForSelector(id+'.training[open]')
      await page.keyboard.press('Escape')
      await leftForge()
      assert.deepEqual(await read(),earned)
      await overview()
    }
    const heatClock = () => page.evaluate(()=>{
      window.lessonNow = performance.now()
      performance.now = () => window.lessonNow
      window.heatPress = ms => {
        const e = new MouseEvent('click')
        Object.defineProperty(e,'timeStamp',{value:window.lessonNow+=ms})
        document.querySelector('#heat .primary').dispatchEvent(e)
      }
    })
    const plunge = ms=>page.evaluate(ms=>window.heatPress(ms),ms)
    const restoreClock = () => page.evaluate(()=>{delete performance.now;delete window.heatPress})
    async function heating() {
      await plunge(0)
      await page.evaluate(()=>{window.lessonNow+=3500})
      await page.waitForSelector('#heat.approaching')
      return page.locator('#heat').evaluate(d=>[
        d.querySelector('strong').style.left,d.querySelector('.metalView').style.getPropertyValue('--heat'),
        d.querySelector('.primary').dataset.pad,
      ])
    }
    async function quenchLesson(fromForge=false) {
      const entry = '#makeA'
      const before = await read()
      const design = () => page.locator('#catalog [data-slot] span').allTextContents()
      const parts = await design()
      const dialog = page.locator('#heat.training')
      const width = page.viewportSize().width
      const fits = () => dialog.evaluate(d=>d.scrollHeight<=d.clientHeight && d.scrollWidth<=d.clientWidth)
      if(fromForge) assert.match(await page.innerText(entry),/Learn · The quench/)
      if(fromForge) await page.click(entry)
      else await visitLesson('quench')
      await portrait('master-edge','quench-intro-'+width)
      await page.click('.conversation[open] .primary')
      await page.waitForSelector('#heat.training .primary:focus')
      assert.match(await dialog.innerText(),/92 ms.*100 ms/)
      assert(await dialog.locator('#scene').isVisible())
      assert(!await dialog.locator('#parts').isVisible())
      assert(await fits())
      await dialog.locator('img').evaluate(img=>img.decode())
      sizes['#heat'] = await geometry('#heat')
      await shot('quench-'+width)
      await heatClock()
      const again = async () => {
        await dialog.getByRole('button',{name:'Try again',exact:true}).click()
        await page.waitForSelector('#heat.training .primary:focus')
      }
      await plunge(0)
      await page.evaluate(()=>{window.lessonNow+=4401})
      await page.waitForSelector('#heat .cooled')
      assert.match(await dialog.innerText(),/Time ran out/)
      assert.deepEqual(resources(await read()),resources(before))
      await again()
      for(const [ms,side] of [[3200,'Early'],[4100,'Late']]){
        await plunge(0)
        await plunge(ms)
        assert.match(await dialog.innerText(),new RegExp(side+' by .*Aim for gold','s'))
        await dialog.locator('img[src$="master-edge-wry.webp"]').evaluate(img=>img.decode())
        assert.deepEqual(resources(await read()),resources(before))
        await shot('quench-'+side+'-'+width)
        await again()
      }
      sizes.heating = await heating()
      assert(await fits())
      await shot('heating-'+width)
      await plunge(260)
      assert.match(await dialog.innerText(),/Right on target.*Excellent quench.*Lesson complete/s)
      await dialog.locator('img[src$="master-edge-proud.webp"]').evaluate(img=>img.decode())
      before.shop.apprentice.quench = true
      assert.deepEqual(resources(await read()),resources(before))
      await shot('quench-hit-'+width)
      await restoreClock()
      await dialog.locator('.lessonAction').click()
      if (fromForge) await returned(entry)
      else await leftForge()
      assert.equal(await page.locator('#heat').count(),0)
      assert.equal(await page.locator((fromForge?'#display':'main')+' > section #scene').count(),1)
      if(fromForge) {
        assert.match(await page.innerText(entry),/Forge Dagger/)
        assert.equal(parts.length,4)
        assert.deepEqual(await design(),parts)
        assert(await page.isEnabled('#makeA'))
      } else await overview()
      assert.deepEqual(resources(await read()),resources(before))
    }
    await resetLessons()
    const beforeGuide = await read()
    await page.click('#benchGuide')
    const guide = page.locator('.conversation[open]')
    for (const [i,line] of [/Day 8 · Smithing 10/,/24 hardwood · 24 charcoal · 24 wrought iron/,/Mark chosen/,/Lessons passed · 0 of 3/,/Trade → Commissions/].entries()) {
      await page.waitForSelector('.conversation[open] small:has-text("'+(i+1)+' of 5")')
      assert.match(await guide.innerText(),line)
      await guide.locator('img').evaluate(img=>img.decode())
      await shot('guide-'+i)
      if(i<4)await guide.locator('.primary').click()
    }
    await guide.getByRole('button',{name:'Previous'}).click()
    await page.waitForSelector('.conversation[open] h3:has-text("From anvil to wheel")')
    await page.keyboard.press('Escape')
    await returned('#benchGuide')
    assert.deepEqual(await read(),beforeGuide)
    console.log('The master reviewed supplies, tools, mark, design, lessons, sale and delivery without changing the save')
    await lesson('hammer',false)
    await quenchLesson()
    await lesson('grind',true)
    // Compare against a paid plain dagger at the same skill, before any work XP.
    await openForge(page)
    await page.click('[data-family="3"]')
    for(let i=0;i<4;i++)await page.locator('[data-pattern="1"]').evaluate(b=>b.click())
    await page.click('#makeA')
    await page.waitForSelector('#anvil:not(.training)')
    assert.deepEqual(await geometry('#anvil'),sizes['#anvil'])
    await shot('paid-anvil')
    await stages.hammer(page)
    await page.waitForSelector('#heat:not(.training) #scene')
    assert.deepEqual(await geometry('#heat'),sizes['#heat'])
    await shot('paid-heat')
    await heatClock()
    assert.deepEqual(await heating(),sizes.heating)
    await shot('paid-heating')
    await plunge(260)
    await restoreClock()
    assert.match(await page.innerText('#heat'),/Right on target/)
    await page.click('#heat .primary')
    await page.waitForSelector('#grind:not(.training)')
    assert.deepEqual(await geometry('#grind'),sizes['#grind'])
    await shot('paid-wheel')
    console.log('Practice and paid scenes, zones, brackets, gauges and buttons match at 1280 × 720')
    await resetLessons()
    await page.setViewportSize({width:800,height:520})
    await lesson('hammer',true)
    await lesson('grind',false)
    await openForge(page)
    await page.click('[data-family="3"]')
    for(const style of [6,1,6,1])await page.locator('[data-pattern="'+style+'"]').evaluate(b=>b.click())
    await quenchLesson(true)
    console.log('Quench on scrap, timeout, both misses, ideal, design retention and stage restoration passed')
    // The workshop cue loads the teaching portrait before the conversation.
    await page.route('**/portraits/master-teaching.webp',r=>r.abort())
    await resetLessons()
    await page.locator('#trainingCue img[src$="/master.webp"]').evaluate(img=>img.decode())
    await visitLesson('hammer')
    await page.waitForSelector('.conversation[open] img[src$="/master.webp"]')
    await portrait('master')
    // A second dialog in this document can reuse the first decoded portrait.
    await page.route('**/portraits/master.webp',r=>r.abort())
    await resetLessons()
    await visitLesson('hammer')
    await page.waitForSelector('.conversation[open].textOnly')
    await page.click('.conversation[open] .primary')
    await page.waitForSelector('#anvil .coach.textOnly')
    await page.waitForSelector('#anvil .primary:focus')
    assert.match(await page.innerText('#anvil'),/white line crosses the gold/)
    await page.keyboard.press('Escape')
    assert(await page.isVisible('#anvil.training'))
    assert(!(await read()).shop.apprentice.hammer)
    console.log('All three lessons, hit and miss expressions, compact layout, missing art and required practice passed')
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1})
