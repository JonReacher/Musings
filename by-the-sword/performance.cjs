// Run against a local development build. The Playwright profile owns its save.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { career } = require('./career-fixture.cjs')

function stock() {
  const data = career()
  Object.assign(data, { version: 14, count: 1, skill: 1 })
  Object.assign(data.shop, { xp: 120, end: 2, stamina: 120, serial: 10 })
  data.shop.items = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1, type: i < 5 ? 0 : 3, name: i < 5 ? 'Sword' : 'Dagger',
    parts: [1 + i % 5, 1, 1, 1], m: 16, tier: 1, value: 50 + i, quality: 'Common',
  }))
  return data
}

function observe(data) {
  localStorage.setItem('makers-career-v2', JSON.stringify(data))
  localStorage.setItem('makers-sound', 'off')
  localStorage.setItem('makers-start-display', 'windowed')
  localStorage.setItem('makers-workshop-graphics', 'low')
  window.__THREE_DEVTOOLS__ = new EventTarget()
  __THREE_DEVTOOLS__.addEventListener('observe', ({ detail: renderer }) => {
    if (renderer.domElement?.id !== 'walkCanvas') return
    window.workshop = renderer
    const draw = renderer.render.bind(renderer)
    window.draws = []
    renderer.render = (scene, camera) => {
      draw(scene, camera)
      const { calls, triangles } = renderer.info.render
      draws.push({ calls, triangles, at: performance.now() })
    }
  })
}

async function run(page, url) {
  await page.goto(url)
  await page.locator('#titleLoad').evaluate(b => b.click())
  await page.locator('article button').first().evaluate(b => {
    window.launch = performance.now()
    b.click()
  })
  await page.waitForFunction(() => !document.querySelector('#titleScreen'))
  const start = await page.evaluate(() => {
    const gl = workshop.getContext()
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const assets = performance.getEntriesByType('resource')
    return {
      gpu: info && gl.getParameter(info.UNMASKED_RENDERER_WEBGL),
      dpr: devicePixelRatio, buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
      entryMs: Math.round(performance.now() - launch),
      bytes: assets.reduce((n, r) => n + r.transferSize, 0),
      unexpected: assets.filter(r => /kingdoms|encounters|workshop\.glb/.test(r.name)).map(r => r.name),
      gate: draws[0], ...workshop.info.memory,
    }
  })
  assert.deepEqual(start.unexpected, [])
  console.log('Entry', start)
  return page.evaluate(async () => {
    const get = selector => document.querySelector(selector)
    const click = selector => get(selector).click()
    const frame = () => new Promise(requestAnimationFrame)
    const intervals = {}, lastFrame = {}
    async function sample(key, until) {
      const times = intervals[key] ??= []
      // Keep adjacent samples in the same stage continuous across input handlers.
      let last = lastFrame[key] ?? performance.now()
      const deadline = last + 90000
      while (!until()) {
        await frame()
        const now = performance.now()
        times.push(now - last)
        last = now
        if (document.hidden) throw Error('Keep the benchmark tab visible')
        if (now > deadline) throw Error(key + ' did not finish')
      }
      lastFrame[key] = last
    }
    function overview() {
      if (get('#shop.reading')) click('.deskNav button')
      else click('#log')
    }
    const first = draws.length
    for (const stop of ['2', '3', 'Display']) {
      overview()
      click('#visit' + stop)
      await sample('walk', () => get('#shop.reading'))
    }
    const walking = draws.slice(first)
    overview()
    click('#visit3')
    await sample('return', () => get('#shop.reading'))
    const before = performance.now()
    click('#forgeStudio')
    for (let i = 0; i < 4; i++) click('[data-pattern="1"]')
    const designMs = Math.round(performance.now() - before)
    while (get('#atelier img[data-portrait]')) {
      if (performance.now() - before > 30000) throw Error('Gallery images did not load')
      await frame()
    }
    await Promise.all([...document.querySelectorAll('#atelier img')].map(img => img.decode()))
    const settledMs = Math.round(performance.now() - before)
    const covered = draws.length
    // Keep real animation frames. Supply exact input times during dispatch only
    // so a late test callback cannot change the score or the following workload.
    const now = performance.now.bind(performance)
    async function wait(stage, stamp) {
      await sample(stage, () => now() >= stamp)
    }
    function press(selector, stamp) {
      performance.now = () => stamp
      try { input(selector, 'click', '', stamp) } finally { delete performance.now }
    }
    let beat = now()
    press('#makeA', beat)
    for (let n = 0; n < 6; n++) {
      beat += 600
      await wait('hammer', beat)
      press('#anvil .primary', beat)
    }
    click('#anvil .accept')
    function input(selector, type, key, timeStamp) {
      const event = type === 'click' ? new MouseEvent(type, { bubbles: true }) : new KeyboardEvent(type, { key })
      Object.defineProperty(event, 'timeStamp', { value: timeStamp })
      get(selector).dispatchEvent(event)
    }
    const heat = now()
    input('#heat .primary', 'click', '', heat)
    await wait('heat', heat + 3760)
    input('#heat .primary', 'click', '', heat + 3760)
    click('#heat .primary')
    for (let i = 0; i < 3; i++) {
      const start = now()
      const steer = i === 1 ? 'ArrowLeft' : 'ArrowRight'
      for (let j = 0; j < (i === 2 ? 4 : 3); j++) input('#grind', 'keydown', steer, start)
      input('#grind', 'keydown', ' ', start)
      await wait('grind', start + 800)
      input('#grind', 'keydown', i === 1 ? 'ArrowRight' : 'ArrowLeft', start + 800)
      await wait('grind', start + 1600)
      input('#grind', 'keyup', ' ', start + 1600)
    }
    click('#grind .accept')
    const { shop } = JSON.parse(localStorage.getItem('makers-career-v2'))
    const scores = ['hammer', 'quench', 'grind'].map(key => shop.items[0].results[key].score)
    const stats = {}
    for (const [stage, values] of Object.entries(intervals)) {
      values.sort((a, b) => a - b)
      stats[stage] = {
        frames: values.length, p95: Math.round(values[Math.ceil(values.length * .95) - 1] * 10) / 10,
        over50: values.filter(ms => ms > 50).length, max: Math.round(values.at(-1)),
      }
    }
    const mean = key => Math.round(walking.reduce((sum, d) => sum + d[key], 0) / walking.length)
    return { stats, calls: mean('calls'), triangles: mean('triangles'), designMs, settledMs,
      coveredDraws: draws.length - covered, scores, stamina: shop.stamina, minute: shop.shift.minute }
  })
}

;(async () => {
  const headed = process.env.HEADED === '1'
  const runs = Number(process.env.RUNS || 4)
  assert(Number.isInteger(runs) && runs > 0, 'RUNS must be a positive integer')
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    headless: !headed,
    args: headed ? [] : ['--enable-unsafe-swiftshader'],
  })
  try {
    console.log('Chromium', browser.version())
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })
    const errors = []
    page.on('pageerror', e => { errors.push(e.message); console.error(e.message) })
    page.setDefaultTimeout(90000)
    await page.addInitScript(observe, stock())
    for (let i = 0; i < runs; i++) {
      const result = await run(page, process.env.MAKERS_URL || 'http://127.0.0.1:3000')
      console.log(i ? 'Warm ' + i : 'Cold', result)
      assert.deepEqual(result.scores, [100, 100, 100])
      assert.equal(result.minute, 690)
      assert.equal(result.stamina, process.env.LEGACY_FORGE === '1' ? 80 : 40)
      assert.equal(result.coveredDraws, 0)
      assert.deepEqual(errors, [])
    }
  } finally { await browser.close() }
})()
