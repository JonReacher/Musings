const assert = require('node:assert/strict')
const { buildSync } = require('esbuild')
const { chromium } = require('playwright')

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox'],
  })
  try {
    const page = await browser.newPage()
    const bundle = buildSync({
      entryPoints: ['heat.ts'], bundle: true, globalName: 'heatTest',
      outfile: 'heat.js', write: false,
    })
    await page.addScriptTag({ content: bundle.outputFiles.find(f => f.path.endsWith('.js')).text })
    // Control frame delivery and input timestamps independently of the machine's speed.
    const run = (fps, elapsed, pause = 0) => page.evaluate(({ fps, elapsed, pause }) => {
      let now = 0, frame, hidden = false
      performance.now = () => now
      window.requestAnimationFrame = callback => { frame = callback; return 1 }
      window.cancelAnimationFrame = () => { frame = null }
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden })
      const stage = document.createElement('section')
      document.body.append(stage)
      const commits = []
      heatTest.treatment(stage, 'Test', 0, {ceiling:1, timing:{version:1, fraction:.55}}, () => {}, position => {
        commits.push(position)
        return 'Saved'
      }, () => {})
      const button = document.querySelector('#heat button')
      function click(timeStamp) {
        const event = new MouseEvent('click')
        Object.defineProperty(event, 'timeStamp', { value: timeStamp })
        button.dispatchEvent(event)
      }
      click(0)
      const submit = button.onclick
      const pressMouse = (stamp,detail) => {
        const down = new PointerEvent('pointerdown',{bubbles:true,button:0,isPrimary:true,pointerType:'mouse'})
        Object.defineProperty(down,'timeStamp',{value:stamp})
        button.dispatchEvent(down)
        button.dispatchEvent(new MouseEvent('mousedown',{detail,bubbles:true}))
      }
      pressMouse(100,2)
      button.dispatchEvent(new MouseEvent('click',{detail:2,bubbles:true}))
      if (commits.length) throw Error('Double-click on Heat Treat quenched the piece')
      const repeat = new KeyboardEvent('keydown', {
        key: 'Enter', repeat: true, bubbles: true, cancelable: true,
      })
      button.dispatchEvent(repeat)
      for (let i = 1; i * 1000 / fps < elapsed; i++) {
        now = i * 1000 / fps
        frame()
      }
      const cue = document.querySelector('#heat').classList.contains('approaching')
      if (pause) {
        hidden = true
        document.dispatchEvent(new Event('visibilitychange'))
        now += pause
        click(now)
        hidden = false
        document.dispatchEvent(new Event('visibilitychange'))
      }
      now = elapsed + pause + 120 // simulate a busy main thread
      pressMouse(elapsed+pause,1)
      if (!commits.length) throw Error('Quench waited for release')
      button.dispatchEvent(new MouseEvent('click',{detail:1,bubbles:true}))
      if (!button.isConnected) throw Error('Release skipped review')
      submit({ timeStamp: now, detail: 1 })
      const feedback = document.querySelector('#heat p').textContent
      button.click()
      stage.remove()
      return { commits, feedback, cue, repeatBlocked: repeat.defaultPrevented }
    }, { fps, elapsed, pause })

    const target = await run(120, 3760)
    assert.equal(target.commits.length, 1)
    assert.match(target.feedback, /Right on target/)
    assert(target.repeatBlocked)
    assert.deepEqual(await run(2, 3760, 10000).then(r => r.commits), target.commits)
    const early = await run(30, 3400)
    assert(early.cue)
    assert.match(early.feedback, /Early by \d+ ms/)
    assert.match((await run(30, 4100)).feedback, /Late by \d+ ms/)
    assert.match((await run(30, 4400)).feedback, /Time ran out/)
    console.log('Quench frame rates, pause, feedback, repeat and duplicate submission passed')
  } finally {
    await browser.close()
  }
})()
