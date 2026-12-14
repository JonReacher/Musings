// A v12 career with all styles unlocked, isolated to the test browser.
exports.career = () => ({
  version: 12,
  signature: { m: 16, initials: '' },
  silver: 0,
  count: 0,
  archive: [],
  royal: false,
  skill: 0,
  finish: 0,
  shop: {
    day: 1,
    stamina: 100,
    end: 8,
    xp: 2200,
    stock: Array(9).fill(24),
    practice: 1,
    lootDay: 0,
    helper: false,
    helperXP: 0,
    energy: 100,
    items: [],
    serial: 0,
    equipped: null,
    parts: [4, 3, 3, 4, 3].map((n) => Array.from({ length: n }, () => [1, 2, 3, 4, 5])),
    shift: {
      minute: 420,
      rep: 0,
      relations: [0, 0, 0, 0],
      goods: [0, 0],
      queue: [],
      orders: [],
      visitsStarted: true,
      message: '',
      tools: false,
      debt: 0,
    },
  },
})
exports.seed = async (page, data = exports.career()) => {
  await page.evaluate((c) => localStorage.setItem('makers-career-v2', JSON.stringify(c)), data)
  await page.reload()
}
exports.openForge = async (page) => {
  if (!(await page.locator('#shop.reading').count()))
    await page.locator('#log').evaluate((b) => b.click())
  await page.locator('#visit3').evaluate((b) => b.click())
  await page.locator('#forgeStudio').evaluate((b) => b.click())
}
