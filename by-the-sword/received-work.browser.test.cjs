const assert = require('node:assert/strict')
const {buildSync} = require('esbuild')
const {chromium} = require('playwright')
const {workshopUrl} = require('./career-fixture.cjs')
const {installPad} = require('./pad-fixture.cjs')

buildSync({stdin:{resolveDir:__dirname,contents:`
  import { smithingXP } from './progression'
  import {newCareer} from './new-career'
  import {requestFor,acceptRequest,customerQuotes,sellToCustomer} from './customer-trade'
  import {introduce,propose} from './referrals'
  import {forge} from './campaign-fixture'
  import {rest} from './shift'
  const s=newCareer('independent',22)
  s.version=14
  s.signature={m:16,initials:'A'}
  Object.assign(s.shop,{xp:smithingXP(12),stock:Array(9).fill(24)})
  forge(s,3,[1,1,1,1])
  const buyer=id=>s.customers.buyers.find(b=>b.id===id)
  sellToCustomer(s,customerQuotes(s,buyer('nell'))[0])
  introduce(s,propose(s,'nell','leof'))
  rest(s)
  forge(s,0,[1,6,1,6],[90,90,74])
  export const pending=structuredClone(s)
  if(!acceptRequest(s,requestFor(s,buyer('leof')))) throw Error('missing agreement')
  export const agreed=s`},bundle:true,platform:'node',outfile:'dist/received.cjs'})

;(async()=>{
  const {pending,agreed}=require('./dist/received.cjs')
  const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:.35})
    page.setDefaultTimeout(60000)
    const errors=[]
    page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
    await page.addInitScript(installPad)
    await page.addInitScript(()=>localStorage.setItem('makers-workshop-graphics','low'))
    const click=s=>page.locator(s).click()
    const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('makers-career-v2')))
    await page.goto(workshopUrl())
    const open=async data=>{
      await page.evaluate(d=>localStorage.setItem('makers-career-v2',JSON.stringify(d)),data)
      await page.reload()
      if(data===pending){
        await page.waitForSelector('#commissionNotice img')
        const first=await page.getAttribute('#commissionNotice img','data-buyer-portrait')
        await page.waitForFunction(first=>document.querySelector('#commissionNotice img')?.dataset.buyerPortrait &&
          document.querySelector('#commissionNotice img').dataset.buyerPortrait!==first,first)
        for(const key of (await read()).announced)assert.doesNotMatch(key,/leof|earl|cenric/)
        await click('#log')
        assert.doesNotMatch(await page.innerText('#desk'),/Leof|Earl|Cenric/)
        await click('#shut')
      }
      await click('#commissions')
      await page.waitForSelector('#commissionBoard[open]')
      assert.equal(await page.locator('#openCustomers,[data-person],[data-buyer],[data-district],.askAround').count(),0)
    }
    await open(pending)
    assert.doesNotMatch(await page.innerText('#commissionBoard'),/Leof|Earl|Cenric/)
    assert.equal((await read()).customers.buyers.length,150)
    await open(agreed)
    await click('[data-brief=personal-leof]')
    assert.match(await page.innerText('.orderDetail'),/Stepped pommel.*quench ≥ 90.*Matching stock/is)
    await page.evaluate(async()=>{await window.sample();await window.tap('a')})
    await page.waitForSelector('#customerBook[open]')
    assert.equal(await page.locator('#customerBook [data-person],#customerBook [data-ask],#customerBook .districts').count(),0)
    page.once('dialog',d=>d.accept())
    await click('[data-deliver]')
    await click('#closeCustomers')
    await click('#pastOrders')
    assert.match(await page.innerText('#commissionBoard .orderDetail'),/Leof.*138 silver/is)
    assert.equal(await page.locator('.orderDetail button').count(),0)
    const after=await read()
    assert.equal(after.silver,agreed.silver+138)
    await page.reload()
    await click('#commissions')
    await page.waitForSelector('#commissionBoard[open]')
    assert.equal(await page.locator('[data-brief=personal-leof]').count(),0)
    assert.equal((await read()).silver,after.silver)
    assert.deepEqual(errors,[])
    console.log('Pending contact private, old agreement, pad focus, delivery, read-only history and reload passed')
  }finally{await browser.close()}
})()
