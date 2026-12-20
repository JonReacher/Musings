// Real stage controls with deterministic input times on software WebGL.
async function hammer(page) {
  await page.locator('#anvil').evaluate((dialog) => {
    const original = performance.now.bind(performance)
    let now = original()
    performance.now = () => now
    try {
      for (const zone of dialog.querySelectorAll('.zones button')) {
        zone.click()
        const target = Number(zone.querySelector('span').textContent.match(/\/(\d+)/)[1])
        for (let n = 0; n < target; n++) {
          now += 600
          dialog.querySelector('.primary').click()
        }
      }
      dialog.querySelector('.accept').click()
    } finally {
      performance.now = original
    }
  })
}
async function heat(page) {
  await page.locator('#heat .primary').evaluate((button) => {
    const now = performance.now()
    for (const timeStamp of [now, now + 3760]) {
      const event = new MouseEvent('click')
      Object.defineProperty(event, 'timeStamp', { value: timeStamp })
      button.dispatchEvent(event)
    }
    button.click()
  })
}
async function grind(page, demo = '') {
  await page.locator('#grind').evaluate((dialog, demo) => {
    const save = demo ? sessionStorage.getItem(demo + '/makers-career-v2') : localStorage.getItem('makers-career-v2')
    const settings = JSON.parse(save).shop.pending[0].challenges.grind
    const half = settings.timing?.version === 1 ? 1600 : 1800 - 100 * Math.max(0, settings.ceiling - 1)
    for (let i = 0; i < 3; i++) {
      const now = performance.now()
      function key(type, key, ms) {
        const e = new KeyboardEvent(type, { key, bubbles: true, cancelable: true })
        Object.defineProperty(e, 'timeStamp', { value: now + ms })
        dialog.dispatchEvent(e)
      }
      for (let k = 0; k < (i === 2 ? 4 : 3); k++)
        key('keydown', i === 1 ? 'ArrowLeft' : 'ArrowRight', 0)
      key('keydown', ' ', 0)
      key('keydown', i === 1 ? 'ArrowRight' : 'ArrowLeft', half / 2)
      key('keyup', ' ', half)
    }
    dialog.querySelector('.accept').click()
  }, demo)
}
module.exports = Object.assign(
  async (page) => {
    await hammer(page)
    await heat(page)
    await grind(page)
  },
  { hammer, heat, grind },
)
