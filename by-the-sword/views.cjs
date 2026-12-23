const { chromium } = require('playwright')
;(async () => {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    for (const [view, pos, yaw, pitch] of [
      ['hall', '0,1.59,3.51', 0, -0.09],
      ['fire', '1.32,1.59,-.64', 0.46, -0.1],
      ['gate', '-1.48,1.59,10.43', -0.202, -0.058],
    ]) {
      const p = await browser.newPage({ viewport: { width: 960, height: 620 } })
      p.on('pageerror', console.error)
      p.on('console', (m) => {
        if (m.type() === 'error') console.log(m.text())
      })
      await p.addInitScript(() =>
        localStorage.setItem('makers-workshop-graphics', 'high'),
      )
      await p.route('**/app.js', async (route) => {
        const response = await route.fetch(),
          code =
            process.argv[2] === 'pass1'
              ? require('child_process').execFileSync(
                  'git',
                  ['show', '90fa80f:makers-mark/app.js'],
                  { encoding: 'utf8', maxBuffer: 2000000 },
                )
              : await response.text()
        if (!code.includes('-1.48,1.59,10.43')) throw Error('camera missing')
        await route.fulfill({
          response,
          body: code
            .replace('-1.48,1.59,10.43', pos)
            .replace('=-.202,', '=' + yaw + ',')
            .replace('=-.058,', '=' + pitch + ',')
            .replace('yaw:-.202,pitch:-.058', 'yaw:' + yaw + ',pitch:' + pitch),
        })
      })
      await p.goto(require('./career-fixture.cjs').workshopUrl())
      await p.locator('#shut').evaluate((el) => el.click())
      await p.waitForSelector('#walkCanvas')
      // Match the same unobstructed view across builds with different label defaults.
      await p.addStyleTag({content:'#places, #aim, #lookHelp {display:none !important}'})
      await p.waitForTimeout(1800)
      console.log(
        view,
        await p.evaluate(async () => {
          let a = []
          for (let i = 0; i < 6; i++)
            a.push(await new Promise(requestAnimationFrame))
          return (a[5] - a[0]) / 5
        }),
      )
      await p.screenshot({
        path: 'docs/' + process.argv[2] + '-' + view + '.jpg',
        quality: 93,
        timeout: 90000,
      })
      await p.close()
    }
  } finally {
    await browser.close()
  }
})()
