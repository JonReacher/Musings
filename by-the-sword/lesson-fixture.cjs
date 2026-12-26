const { visit } = require('./career-fixture.cjs')
const { workshop, commissions } = require('./customer-browser-fixture.cjs')

// Leave a catalogue or open page before asking the master for the next walk.
// The board also opens from Trade itself, with no second trip to its counter.
module.exports = function lessons(page) {
  const click = selector=>page.locator(selector).click()
  const wait = selector=>page.locator(selector).waitFor()
  const read = ()=>page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
  async function closeBoard() {
    if (await page.isVisible('#commissionBoard[open]')) {
      await click('#closeBoard')
      await page.locator('#commissionBoard').waitFor({state:'detached'})
    }
  }
  async function home() {
    await closeBoard()
    await workshop(page)
    await wait('#shop:not(.reading)')
  }
  async function route() {
    await home()
    await click('#masterRoute')
  }
  async function board() {
    if (await page.isVisible('#commissionBoard[open]')) return
    if (await page.isVisible('#reviewOffers')) await click('#reviewOffers')
    else await commissions(page)
    await wait('#commissionBoard[open]')
  }
  async function brief(id) {
    await board()
    await click('[data-brief="'+id+'"]')
  }
  async function buy(id,quantity=1) {
    await closeBoard()
    if (!await page.isVisible('#tradeBuy')) await visit(page,2)
    await click('#tradeBuy')
    await click('#buy'+id)
    if (quantity!==1) await page.fill('[data-count='+(id===2?'ore':'charcoal')+']',String(quantity))
    await click('[data-buy]')
    await page.locator('dialog.market').waitFor({state:'detached'})
  }
  async function work(id) {
    await click('#'+id)
    if (id.startsWith('ref')) { await click('#refineNow'); await click('#confirmRefine') }
    await page.locator('#working').waitFor({state:'detached'})
  }
  return {click,wait,read,home,route,board,brief,buy,work}
}
