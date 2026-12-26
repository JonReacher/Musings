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
// Enter a fresh browser in the test career without first mounting a throwaway
// workshop. Reloads and named restores must keep the player's current save.
exports.startCareer = async (page, data = exports.career()) => {
  await page.addInitScript(c => {
    if (!localStorage.getItem('makers-career-v2')) localStorage.setItem('makers-career-v2',JSON.stringify(c))
  }, data)
  await page.goto(exports.workshopUrl())
}
exports.visit = async (page,id) => {
  if(await page.isVisible('#atelier'))await page.click('#leave')
  if(await page.isVisible('#shop.reading'))await page.click('#shut')
  await page.click('#bench')
  await page.click('#visit'+id)
  await page.waitForSelector(id===3?'#atelier.crafting:not([hidden]),main:not([hidden]) #sign':'#shop.reading')
}
exports.openForge = async page => exports.visit(page,3)

exports.sellFirstNails = async page => {
  const reply = name => page.getByRole('button',{name,exact:true}).click()
  await reply('Take the hammer')
  await reply('Take the job')
  await page.click('#masterRoute')
  await page.click('#makeTools')
  await reply('Open Inventory')
  await page.click('#sellTools')
  await page.waitForSelector('#trainingCue:has-text("horseshoes")')
}

// Walk using Workshop, then open the Forge before any timed input.
exports.openPending = async page => {
  await exports.openForge(page)
  await page.waitForSelector('#resumePiece')
}

exports.resumeWork = async page => {
  await exports.openPending(page)
  await page.click('#resumePiece')
}

// A migrated sword commission for stage-only regressions.
exports.mara = () => ({
  index:1, type:0, tier:1, material:4, orderId:'letter-1', patronId:'mara',
  client:'Lady Mara', title:'Last Crossing', brief:'A plain sword.', regionId:'river-gate',
  due:4, focus:['hammer','quench'], minimum:0, fee:30, deposit:6, finish:2,
})

// Focused workshop checks enter the current career on navigation and reload.
// The title screen itself is exercised through the normal URL in title.browser.test.cjs.
exports.workshopUrl = (base = process.env.MAKERS_URL || 'http://localhost:3000') => {
  const url = new URL(base)
  url.searchParams.set('career', '1')
  return url.href
}

// Restore the previous release's day-one career for control regressions.
// Tests of Osric's letter need a smith already qualified to receive it.
exports.legacyOpening = (page, qualified = false, mail) => page.addInitScript(({shop,mail}) => {
  const key = 'makers-career-v2'
  if (!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({
    version:14, signature:null, skill:0, silver:0, count:0, archive:[], finish:0, royal:false, shop, mail,
  }))
}, {mail,shop:qualified ? {
  ...exports.career().shop, xpCurve:1, handForged:0, xp:require('./progression.ts').smithingXP(10),
  end:2, stamina:120, practice:0, stock:[8,0,5,0,0,0,0,0,0],
  items:[{type:0,tier:2,name:'River watch relic'},{type:1,tier:2,name:'Abandoned axe'}],
} : undefined})

// Choose the real apprenticeship. Subsequent reloads resume at the bench.
exports.startGuided = async page => {
  const url = new URL(exports.workshopUrl())
  const title = new URL(url)
  title.searchParams.delete('career')
  await page.goto(title.href)
  await page.click('#newGame')
  if (await page.isVisible('#confirmStart')) await page.click('#confirmStart')
  await page.click('#guided')
  await page.waitForSelector('.conversation[data-required]')
  await page.evaluate(href => history.replaceState(history.state,'',href),url.href)
}

exports.returnHome = async page => {
  await page.click('#leaveMap')
  await page.click('#travelHome')
  await page.click('#skipJourney')
  await page.locator('.county').waitFor({state:'detached'})
}
