const {visit,startCareer}=require('./career-fixture.cjs')

// Today's workshop opens at the door. Trade and Rest are real walks. The
// Trade button in the header returns to the same four-slot commission board.
async function workshop(page) {
  if (await page.isVisible('#back')) await page.click('#back')
  if (await page.isVisible('#atelier')) await page.click('#leave')
  if (await page.isVisible('#shop.reading')) await page.click('#shut')
  await page.waitForSelector('#commissions')
}
async function accounts(page) {
  await workshop(page)
  await page.click('#bench')
  await page.click('#accounts')
  await page.waitForSelector('#shop.reading[data-station="14"]')
}
async function inspectReceipt(page,title,index=0) {
  await workshop(page)
  await page.click('#library')
  await page.locator('.archive .entry').filter({hasText:title}).nth(index).click()
  await page.waitForSelector('#panel')
}
async function commissions(page) {
  if (await page.isVisible('#commissionBoard[open]')) return
  await workshop(page)
  await page.click('#commissions')
  await page.waitForSelector('#commissionBoard[open]')
}
async function reviewTerms(page,id) {
  await commissions(page)
  await page.click('[data-brief=personal-'+id+']')
  const terms=await page.innerText('#commissionBoard .orderDetail')
  await page.click('#closeBoard')
  await page.waitForSelector('#commissionBoard',{state:'detached'})
  return terms
}
// A loose-stock purchase can only come from a specific received bid in
// Inventory. Opening the corresponding commission shows the work agreement.
async function bid(page,index,buyer) {
  await workshop(page)
  await page.click('#bag')
  await page.click('[data-stock="'+index+'"]')
  await page.click('#sell'+index)
  const option=page.locator('#directBid option').filter({hasText:buyer})
  if (await option.count()!==1)
    throw Error('Expected a single bid from '+buyer+'. Found '+await page.innerText('#stallAside'))
  await page.selectOption('#directBid',await option.getAttribute('value'))
  await page.click('#findBuyer')
  await page.waitForSelector('#customerBook[open] [data-quote]')
}
async function closeBid(page) {
  await page.click('#closeCustomers')
  await page.click('#closeStalls')
  await page.click('#leave')
}
async function saveSlot(page,name,number) {
  await visit(page,4)
  await page.click('#saveGame')
  page.once('dialog',d=>d.accept(name))
  await page.click('#newSave')
  await page.waitForSelector('#slot'+number)
}
async function loadSlot(page,number) {
  await visit(page,4)
  await page.click('#loadGame')
  page.once('dialog',d=>d.accept())
  await Promise.all([page.waitForNavigation(),page.click('#slot'+number)])
  await page.waitForSelector('#commissions')
}

// A known customer no longer implies a visible offer. These interaction
// tests arrange one specific eligible day's mail. Arrival odds, slots and
// private introductions have independent calendar coverage.
let arrange
function enquiries(data,...ids) {
  if (arrange) return arrange(structuredClone(data),ids)
  const {buildSync}=require('esbuild')
  const file=require('node:path').join(__dirname,'dist','customer-visits-'+process.pid+'.cjs')
  buildSync({stdin:{resolveDir:__dirname,contents:`
    import assert from 'node:assert/strict'
    import {clearUnsigned} from './commission-fixture'
    import {hasRoom,received} from './commission-slots'
    import {requestFor} from './customer-trade'
    import {openToWork} from './referrals'
    export function arrange(c,ids) {
      clearUnsigned(c)
      for(const id of ids) {
        const b=c.customers.buyers.find(b=>b.id===id)
        assert(b && hasRoom(c) && !received(b) && openToWork(c,id) && requestFor(c,b),
          'Ineligible personal visitor '+id)
        b.enquiry=c.shop.day
      }
      return c
    }`},bundle:true,platform:'node',outfile:file,loader:{'.css':'empty'}})
  try { arrange=require(file).arrange }
  finally { require('node:fs').unlinkSync(file) }
  return arrange(structuredClone(data),ids)
}
module.exports={startCareer,workshop,accounts,inspectReceipt,commissions,reviewTerms,bid,closeBid,saveSlot,loadSlot,enquiries}
