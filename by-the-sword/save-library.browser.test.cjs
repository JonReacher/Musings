const assert=require('node:assert/strict')
const {readFile}=require('node:fs/promises')
const {buildSync}=require('esbuild')
const {chromium}=require('playwright')
const {visit,startCareer,workshopUrl}=require('./career-fixture.cjs')
const {saveSlot}=require('./customer-browser-fixture.cjs')
buildSync({entryPoints:['long-career-fixture.ts'],bundle:true,platform:'node',outfile:'dist/library-fixture.cjs'})
const {supplierYears,portable,unpackSave}=require('./dist/library-fixture.cjs')
const base=new URL('.',workshopUrl()).href

;(async()=>{
  const data=process.env.SHELF_FILE?portable(JSON.parse(await readFile(process.env.SHELF_FILE,'utf8'))):supplierYears()
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
  const page=await browser.newPage({deviceScaleFactor:.4,viewport:{width:1280,height:720},reducedMotion:'reduce'})
  const errors=[]
  page.setDefaultTimeout(100000)
  page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
  const click=s=>page.locator(s).click()
  const wait=s=>page.waitForSelector(s)
  const source=async key=>unpackSave(await page.evaluate(k=>localStorage.getItem(k),key))
  const index=async()=>JSON.parse(await source('makers-slots-09')||'[]')
  const active=async()=>JSON.parse(await source('makers-career-v2'))
  const download=async s=>{
    const [d]=await Promise.all([page.waitForEvent('download'),click(s)])
    return JSON.parse(await readFile(await d.path(),'utf8'))
  }
  const volumes=()=>page.evaluate(async()=>{
    const db=await new Promise((done,fail)=>{
      const req=indexedDB.open('by-the-sword')
      req.onsuccess=()=>done(req.result)
      req.onerror=()=>fail(req.error)
    })
    try {
      return await new Promise((done,fail)=>{
        const keys=db.transaction('careers').objectStore('careers').getAllKeys()
        keys.onsuccess=()=>done(keys.result)
        keys.onerror=()=>fail(keys.error)
      })
    } finally {db.close()}
  })
  try {
    await page.addInitScript(()=>{
      localStorage.setItem('makers-workshop-graphics','low')
      localStorage.setItem('makers-sound','off')
      localStorage.setItem('makers-start-display','windowed')
    })
    const name='Elms & Oaks'
    await startCareer(page,data)
    await saveSlot(page,name,0)
    const first=await index()
    assert(first[0].volume && !first[0].data)
    assert.equal(first[0].name,name)
    assert(JSON.stringify(first).length<1024)
    assert.deepEqual(await volumes(),[first[0].volume])
    const json=await download('#downloadSlot0')
    assert.deepEqual(json.data.archive,data.archive)
    assert.deepEqual(json.data.echoes.letters,data.echoes.letters)
    assert.equal(json.date,first[0].date)
    assert.equal(json.name,name)
    portable(json.data)
    console.log('Saved',json.data.archive.length,'receipts in IndexedDB. The local index is',JSON.stringify(first).length,'characters.')
    await page.evaluate(()=>{
      const write=Storage.prototype.setItem
      Storage.prototype.setItem=function(key,value) {
        if(key==='makers-slots-09') {
          window.failedIndex=true
          throw new DOMException('No room','QuotaExceededError')
        }
        return write.call(this,key,value)
      }
      window.restore=()=>Storage.prototype.setItem=write
    })
    page.once('dialog',d=>d.accept())
    await click('#slot0')
    await page.waitForFunction(()=>window.failedIndex)
    await page.evaluate(()=>window.restore())
    assert.deepEqual(await index(),first)
    assert.deepEqual(await download('#downloadSlot0'),json)
    assert.deepEqual(await volumes(),[first[0].volume])
    page.once('dialog',d=>d.accept())
    await click('#slot0')
    await page.waitForFunction(id=>JSON.parse(localStorage.getItem('makers-slots-09'))[0].volume!==id,first[0].volume)
    const fresh=(await index())[0]
    const next=await download('#downloadSlot0')
    assert.equal(next.date,fresh.date)
    assert.deepEqual(await volumes(),[fresh.volume])
    console.log('Interrupted commit retained the old volume. A confirmed replacement retired just that copy.')
    await page.goto(base)
    await click('#titleLoad')
    assert.match(await page.innerText('#loadSave1'),/Elms & Oaks/)
    const copy=await download('#loadSave1 + button')
    assert.deepEqual(copy,next)
    await click('#loadSave1')
    await click('#confirmStart')
    await wait('#commissions')
    assert.deepEqual((await active()).archive,next.data.archive)
    await visit(page,4)
    await click('#loadGame')
    page.once('dialog',d=>d.accept())
    await Promise.all([page.waitForNavigation(),click('#slot0')])
    await wait('#commissions')
    assert.deepEqual((await active()).contracts,next.data.contracts)
    await visit(page,4)
    await click('#loadGame')
    page.once('dialog',d=>d.accept())
    await click('#delete0')
    await page.waitForSelector('#slot0',{state:'detached'})
    assert.deepEqual(await index(),[])
    assert.deepEqual(await volumes(),[])
    assert.deepEqual((await active()).echoes.letters,next.data.echoes.letters)
    assert.deepEqual(errors,[])
    console.log('Export, title, Rest, reload and delete retained the active game and removed the retired volume.')
  } catch (e) {
    console.error((await page.innerText('body')).slice(-1200))
    throw e
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
