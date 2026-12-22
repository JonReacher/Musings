const assert = require('node:assert/strict')
const { readFile } = require('node:fs/promises')
const { chromium } = require('playwright')
const { installPad } = require('./pad-fixture.cjs')

const url = process.env.MAKERS_URL || 'http://127.0.0.1:3000'
const proxy = url.startsWith('https:') && process.env.HTTPS_PROXY
const name = 'Mill & <oak>'
const read = page => page.evaluate(() => ({
  auto: JSON.parse(localStorage.getItem('makers-career-v2')),
  slots: JSON.parse(localStorage.getItem('makers-slots-09')),
}))
const entered = page => page.locator('#titleScreen').waitFor({state:'detached'})
async function download(page, selector) {
  const [file] = await Promise.all([page.waitForEvent('download'), page.click(selector)])
  assert.match(file.suggestedFilename(), /^by-the-sword-[\w-]+\.json$/)
  const path = await file.path()
  return {path, json:JSON.parse(await readFile(path,'utf8'))}
}
async function pick(page, file) {
  const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.click('#importSave')])
  await chooser.setFiles(file)
}
async function shot(page, label) {
  if (process.env.PASS_SHOTS) await page.screenshot({path:process.env.PASS_SHOTS+'/'+label+'.png'})
}

;(async()=>{
  const browser = await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    proxy:proxy ? {server:proxy} : undefined,
    args:['--no-sandbox','--enable-unsafe-swiftshader'],
  })
  const errors = []
  async function machine() {
    const page = await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
    page.setDefaultTimeout(45000)
    page.on('pageerror',e=>errors.push(e.message))
    await page.addInitScript(installPad)
    await page.addInitScript(()=>{
      localStorage.setItem('makers-workshop-graphics','low')
      localStorage.setItem('makers-sound','off')
    })
    await page.goto(url)
    return page
  }
  try {
    const source = await machine()
    await source.click('#newGame')
    await source.click('#independent')
    await entered(source)
    await source.click('#visit4')
    await source.click('#saveGame')
    source.once('dialog', d=>d.accept(name))
    await source.click('#newSave')
    await source.waitForSelector('#slot0')
    await shot(source,'rest')
    await source.click('#sleep')
    await source.locator('#working').waitFor({state:'detached'})
    const before = await read(source)
    assert.equal(before.auto.shop.day,2)
    assert.equal(before.slots[0].data.shop.day,1)
    const current = await download(source,'#downloadGame')
    assert.deepEqual(current.json.data,before.auto)
    const named = await download(source,'#downloadSlot0')
    assert.deepEqual(named.json.data,before.slots[0].data)
    assert.equal(named.json.name,name)
    assert.equal(named.json.date,before.slots[0].date)
    await source.reload()
    await source.click('#titleLoad')
    await shot(source,'save-list')
    await source.evaluate(async()=>{await sample();await tap('right')})
    assert.equal(await source.locator(':focus').textContent(),'Download JSON')
    const auto = await download(source,'.saveRow:first-child button:last-child')
    assert.deepEqual(auto.json.data,before.auto)
    const titleCopy = await download(source,'.saveRow:last-child button:last-child')
    assert.deepEqual(titleCopy.json,named.json)
    assert.deepEqual(await read(source),before)
    console.log('Rest and title downloads preserved the selected day, name, date and full career.')

    const target = await machine()
    await target.click('#titleLoad')
    await pick(target,named.path)
    await target.waitForSelector('#cancelStart:focus')
    assert.match(await target.innerText('.savePreview'),/Mill & <oak>\s+Day 1/)
    assert.deepEqual(await read(target),{auto:null,slots:null})
    await target.click('#confirmStart')
    await entered(target)
    assert.deepEqual(await read(target),{auto:before.slots[0].data,slots:null})
    await target.click('#visit4')
    await target.click('#saveGame')
    target.once('dialog', d=>d.accept('Local copy'))
    await target.click('#newSave')
    await target.waitForSelector('#slot0')
    const local = await read(target)
    await target.reload()
    await target.click('#titleLoad')
    await pick(target,auto.path)
    await target.waitForSelector('#cancelStart:focus')
    await shot(target,'confirm-import')
    await target.click('#cancelStart')
    assert.deepEqual(await read(target),local)
    const bad = {name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"game":')}
    await pick(target,bad)
    await target.waitForSelector('article [role=alert]')
    assert.equal(await target.locator('#confirmStart').count(),0)
    assert.deepEqual(await read(target),local)
    await pick(target,auto.path)
    await target.click('#confirmStart')
    await entered(target)
    const restored = {auto:before.auto,slots:local.slots}
    assert.deepEqual(await read(target),restored)
    await target.reload()
    await target.click('#titleLoad')
    await target.click('#loadSave0')
    await entered(target)
    assert.deepEqual(await read(target),restored)
    assert.deepEqual(await read(source),before)
    console.log('A clean profile restored day one. Cancel, malformed input, replacement and reload kept the local slot.')

    await target.reload()
    await target.click('#titleLoad')
    await pick(target,named.path)
    await target.waitForSelector('#cancelStart')
    await target.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('Full')}})
    await target.click('#confirmStart')
    await entered(target)
    assert.match(await target.innerText('.scrollDesk'),/Session only/)
    assert.deepEqual(await read(target),restored)
    await target.click('#visit4')
    const recovery = await download(target,'#downloadGame')
    assert.equal(recovery.json.data.shop.day,1)
    assert.deepEqual(recovery.json.data.customers,named.json.data.customers)
    assert.deepEqual(errors,[])
    console.log('Storage failure kept the previous save, showed a warning and allowed a new download.')
  } finally { await browser.close() }
})()
