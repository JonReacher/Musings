const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { career, seed, workshopUrl, returnHome, visit } = require('./career-fixture.cjs')
const { installPad } = require('./pad-fixture.cjs')

function shift(minute, away = false) {
  const data = career()
  data.silver = 12
  Object.assign(data.shop, { xp: 150, helper: true, stamina: 46 })
  Object.assign(data.shop.shift, { minute, rep: 2, orders: [{ id: 0, due: 2 }] })
  if (away) data.travel = { destinations: ['Wulfhamstead'] }
  return data
}

// Observe the game camera and lighting on actual workshop draws, including HDR.
function observe({ mode, data }) {
  localStorage.setItem('makers-workshop-graphics', mode)
  localStorage.setItem('makers-sound', 'off')
  if (!localStorage.getItem('makers-career-v2'))
    localStorage.setItem('makers-career-v2', JSON.stringify(data))
  window.__THREE_DEVTOOLS__ = new EventTarget()
  window.views = []
  __THREE_DEVTOOLS__.addEventListener('observe', ({ detail: renderer }) => {
    if (renderer.domElement?.id !== 'walkCanvas') return
    const draw = renderer.render.bind(renderer)
    renderer.render = (scene, camera) => {
      draw(scene, camera)
      if (!scene.fog || !camera.isPerspectiveCamera) return
      const ground = scene.children.find(o => o.material?.map?.image?.src?.endsWith('/dirt_floorDiffuse.jpg'))
      if (!ground) return
      // Inspect the actual ground draw. The clock changes the skylight
      // uniform while the contact, window and lamp mask stays on the GPU.
      const { uniforms } = renderer.properties.get(ground.material)
      const curtain = document.querySelector('#working.dawn')
      const sky = scene.background.getHexString()
      const fog = scene.fog.color.getHexString()
      const outside = uniforms.outside.value
      const mask = uniforms.localLight.value
      const { x, y, z } = camera.position
      const { x: pitch, y: yaw } = camera.rotation
      views.push({ x, y, z, pitch, yaw, light: sky + '/' + fog + '/' + outside.getHexString(),
        daylight: outside.g, mask: [mask.uuid, mask.version],
        fade: curtain ? Number(getComputedStyle(curtain).opacity) : null,
        day: JSON.parse(localStorage.getItem('makers-career-v2')).shop.day })
    }
  })
}

function oneMidnight(data, minute, stamina) {
  const { shop, silver, accounts } = data
  assert.deepEqual([shop.day, shop.shift.minute, shop.stamina, silver], [2, minute, stamina, 8])
  assert.deepEqual([shop.shift.rep, shop.shift.relations[0], shop.shift.orders.length], [1, -1, 0])
  assert.equal(accounts.recent.filter(e => e.label.includes('wages')).length, 1)
}

async function check(browser, mode) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: .35 })
  page.setDefaultTimeout(120000)
  const errors = []
  page.on('pageerror', e => { console.error(e); errors.push(e.message) })
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await page.addInitScript(installPad)
  await page.addInitScript(observe, { mode, data: shift(780) })
  const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('makers-career-v2')))
  const click = id => page.click('#' + id)
  async function view() {
    await page.evaluate(() => { views.length = 0 })
    await page.waitForFunction(() => views.length)
    return page.evaluate(() => views.at(-1))
  }
  const done = () => page.locator('#working').waitFor({ state: 'detached' })

  await page.goto(workshopUrl())
  const afternoon = (await view()).light
  await seed(page, shift(1143))
  await visit(page, 0)
  const beforeWork = await view()
  await click('ref0'); await click('refineNow'); await click('confirmRefine')
  await done()
  const afterWork = await view()
  const dusk = afterWork.light
  assert.ok(afterWork.daylight < beforeWork.daylight)
  assert.deepEqual(afterWork.mask, beforeWork.mask)
  assert.notEqual(dusk, afternoon)
  const worked = await read()
  assert.equal(worked.shop.shift.minute, 1173)
  assert.match(await page.getAttribute('#log','title'), /19:33 · Evening/)
  assert.equal(await page.locator('#world').evaluate(el => getComputedStyle(el).filter), 'none')
  await page.reload()
  assert.equal((await view()).light, dusk)
  // Reading the Journal is separate from choosing a route in Workshop.
  await click('bench')
  assert(await page.isVisible('#visit4'))
  await click('shut')
  await click('log')
  await page.waitForSelector('#shop.reading[data-station="-1"] .records')
  assert.equal(await page.innerText('#deskTime'), 'D1 · 19:33')
  assert.equal((await view()).light, dusk)
  assert.equal((await read()).shop.shift.minute, 1173)

  await seed(page, shift(969, true))
  await returnHome(page)
  assert.equal((await read()).shop.shift.minute, 1173)
  assert.equal((await view()).light, dusk)
  console.log(mode, '19:33 from refining, reload and travel', dusk)

  await visit(page, 4)
  await click('sleep')
  await page.waitForFunction(() => views.some(f => f.fade !== null && f.y < 1.54))
  await page.reload()
  assert.equal((await read()).shop.day, 1)
  assert.equal((await read()).silver, 12)
  await visit(page, 4)
  await page.waitForSelector('#sleep:enabled')
  const standing = await view()
  await page.evaluate(() => {
    const rest = document.querySelector('#sleep')
    rest.click()
    rest.click()
    window.dispatchEvent(new Event('blur'))
    window.dispatchEvent(new Event('focus'))
  })
  await page.keyboard.press('Enter')
  await page.keyboard.press('Escape')
  await page.evaluate(async () => { await sample(); await tap('a') })
  await done()
  const motion = await page.evaluate(() => views.filter(f => f.fade !== null))
  const morning = await view()
  assert(motion.some(f => f.y < 1.3 && f.pitch < standing.pitch && f.fade > 0 && f.fade < 1))
  assert(motion.some(f => f.day === 1 && f.fade === 1 && f.light === dusk))
  const dawn = motion.find(f => f.day === 2)
  assert.equal(dawn.fade, 1)
  assert.notEqual(dawn.light, dusk)
  assert.notEqual(dawn.light, afternoon)
  assert(motion.some(f => f.day === 2 && f.y > dawn.y && f.fade > 0 && f.fade < 1))
  assert.equal(morning.light, dawn.light)
  assert.ok(morning.daylight > standing.daylight)
  assert.deepEqual(morning.mask, standing.mask)
  assert.deepEqual([morning.x, morning.y, morning.z], [2.68, 1.59, 1.19])
  assert(morning.yaw > .8 && morning.yaw < 1.6)
  oneMidnight(await read(), 420, 120)
  assert(await page.isDisabled('#sleep'))
  await click('shut')
  assert.equal(await page.locator('#places .pin:visible').count(), 0)
  await page.keyboard.down('w')
  await page.waitForFunction(x => views.at(-1).x < x - .15, morning.x)
  await page.keyboard.up('w')
  await page.reload()
  assert.equal((await view()).light, morning.light)
  oneMidnight(await read(), 420, 120)
  console.log(mode, 'interruption, descent, blackout, one payroll, sunrise, walking and reload passed')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await seed(page, shift(1260, true))
  await returnHome(page)
  oneMidnight(await read(), 24, 46)
  const night = (await view()).light
  assert.notEqual(night, dusk)
  assert.notEqual(night, morning.light)
  await page.reload()
  assert.equal((await view()).light, night)
  await visit(page, 4)
  await click('sleep')
  await done()
  const fade = await page.evaluate(() => views.filter(f => f.fade !== null))
  assert(fade.some(f => f.fade === 1 && f.light === night))
  assert(fade.some(f => f.fade === 1 && f.light === morning.light))
  assert(fade.every(f => f.y === 1.59))
  oneMidnight(await read(), 420, 120)
  assert.deepEqual(errors, [])
  console.log(mode, 'overnight travel, short stationary fade and same-day recovery passed')
  await page.close()
  return [afternoon, dusk, night, morning.light]
}

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader','--no-sandbox'],
  })
  try {
    const low = await check(browser, 'low')
    assert.deepEqual(await check(browser, 'high'), low)
  } finally { await browser.close() }
})()
