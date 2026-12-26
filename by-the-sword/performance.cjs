// Run against a local development build. The Playwright profile owns its save.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const path = require('node:path')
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
      const {width,height} = renderer.domElement
      draws.push({ calls, triangles, at: performance.now(), buffer: width+'×'+height })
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
  const result = await page.evaluate(async legacy => {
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
        if (document.hidden || !document.hasFocus()) throw Error('Keep the benchmark tab visible and focused')
        if (now > deadline) throw Error(key + ' did not finish')
      }
      lastFrame[key] = last
    }
    async function visit(stop, panel, leg, stage = 'walk') {
      if (legacy) {
        click(get('#shop.reading') ? '.deskNav button' : '#log')
      } else {
        if (get('#atelier:not([hidden])')) click('#leave')
        if (get('#shop.reading')) click('#shut')
        click('#bench')
      }
      const first = draws.length
      click('#visit' + stop)
      await sample(stage, () => get(!legacy && panel === 3
        ? '#atelier.crafting:not([hidden])'
        : '#shop.reading[data-station="' + panel + '"]'))
      // Measure actual workshop submissions too. Omit the partial interval
      // before each first draw and any time spent in the menus between legs.
      if (draws.length - first < 2) throw Error('Missing workshop frames on route to ' + stop)
      const times = intervals[leg] = []
      for (let i = first + 1; i < draws.length; i++) times.push(draws[i].at - draws[i - 1].at)
      intervals.activeRoute.push(...times)
    }
    intervals.activeRoute = []
    const first = draws.length
    await visit('2', 2, 'gateToTrade')
    await visit('3', 3, 'tradeToForge')
    await visit('Display', 12, 'forgeToDisplay')
    if (document.querySelectorAll('#desk .stockLine').length !== 10)
      throw Error('Expected five swords and five daggers at Display')
    const walking = draws.slice(first)
    await visit('3', 3, 'displayToForge', 'return')
    const buffers = [...new Set(draws.slice(first).map(frame => frame.buffer))]
    const before = performance.now()
    if (legacy) click('#forgeStudio')
    if (!get('[data-family="0"].lit')) click('[data-family="0"]')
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
    const sword = shop.items.find(item => item.id === 11)
    if (shop.items.length !== 11 || sword?.type !== 0 || sword.tier !== 1)
      throw Error('Expected a new Tier I sword')
    const scores = ['hammer', 'quench', 'grind'].map(key => sword.results[key].score)
    const stats = {}
    for (const [stage, values] of Object.entries(intervals)) {
      values.sort((a, b) => a - b)
      const within = values.filter(ms => ms <= 1000 / 30).length
      stats[stage] = {
        frames: values.length, p95: Math.round(values[Math.ceil(values.length * .95) - 1] * 10) / 10,
        fps: +(1000 * values.length / values.reduce((a, b) => a + b, 0)).toFixed(1),
        within30fpsPct: +(100 * within / values.length).toFixed(1), metTarget: within >= .95 * values.length,
        over50: values.filter(ms => ms > 50).length, max: Math.round(values.at(-1)),
      }
    }
    const mean = key => Math.round(walking.reduce((sum, d) => sum + d[key], 0) / walking.length)
    return { stats, buffers, calls: mean('calls'), triangles: mean('triangles'), designMs, settledMs,
      coveredDraws: draws.length - covered, scores, stamina: shop.stamina, minute: shop.shift.minute }
  }, process.env.LEGACY_FORGE === '1')
  return { start, result }
}

async function benchmark(url, headed) {
  const runs = Number(process.env.RUNS || 4)
  assert(Number.isInteger(runs) && runs > 0, 'RUNS must be a positive integer')
  const linuxChrome = '/usr/bin/chromium'
  const executablePath = process.env.CHROMIUM_PATH || (existsSync(linuxChrome) ? linuxChrome : undefined)
  const browser = await chromium.launch({
    executablePath,
    channel: executablePath || !headed ? undefined : process.platform === 'win32' ? 'msedge' : 'chrome',
    headless: !headed,
    args: headed ? [] : ['--enable-unsafe-swiftshader'],
  })
  try {
    console.log('Chromium', browser.version())
    console.log('1280 × 720 Performance. Target ≥95% of intervals ≤1000/30 ms.')
    console.log('activeRoute and its four legs use workshop draws. Walk, return and forging use animation callbacks.')
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })
    const errors = []
    page.on('pageerror', e => { errors.push(e.message); console.error(e.message) })
    page.setDefaultTimeout(90000)
    await page.addInitScript(observe, stock())
    const report = []
    for (let i = 0; i < runs; i++) {
      const { start, result } = await run(page, url)
      const label = i ? 'Warm ' + i : 'Cold'
      console.log(label, result)
      assert.deepEqual(result.scores, [100, 100, 100])
      assert.equal(result.minute, 690)
      assert.equal(result.stamina, process.env.LEGACY_FORGE === '1' ? 80 : 40)
      assert.equal(result.coveredDraws, 0)
      assert.deepEqual(errors, [])
      const { fps, p95, within30fpsPct, metTarget } = result.stats.activeRoute
      report.push({ run: label, fps, p95, within30fpsPct, metTarget, buffers: result.buffers.join(' → ') })
      if (!i && (!start.gpu || /swiftshader|llvmpipe|softpipe|software|basic render driver/i.test(start.gpu)))
        console.warn('Software or unidentified renderer. This run cannot verify laptop GPU performance.')
    }
    console.log('River Gate • active workshop frames • p95 in milliseconds')
    console.table(report)
  } finally { await browser.close() }
}

// On a laptop, serve the built game on an unused loopback port for the
// lifetime of the test. No persistent profile or separate server required.
;(async () => {
  const laptop = process.argv.includes('--laptop')
  const headed = laptop ? process.env.HEADED !== '0' : process.env.HEADED === '1'
  if (!laptop || process.env.MAKERS_URL)
    return benchmark(process.env.MAKERS_URL || 'http://127.0.0.1:3000', headed)
  const context = await require('esbuild').context({ write: false })
  try {
    const host = '127.0.0.1'
    const { port } = await context.serve({ host, port: 0, servedir: path.join(__dirname, 'dist') })
    await benchmark('http://' + host + ':' + port, headed)
  } finally { await context.dispose() }
})()
