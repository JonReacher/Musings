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
async function feedback(page, selector) {
  assert(await page.locator(selector).evaluate(b=>document.activeElement === b))
  const status = page.locator(selector + ' + [role=status]')
  assert.equal(await status.getAttribute('aria-atomic'),'true')
  assert(await status.evaluate(el=>new Promise(resolve=>{
    const observer = new IntersectionObserver(([entry])=>{
      observer.disconnect()
      resolve(entry.intersectionRatio > .99)
    })
    observer.observe(el)
  })), 'Download feedback should be in view')
  return status.innerText()
}
async function download(page, selector, activate = () => page.click(selector)) {
  const [file] = await Promise.all([page.waitForEvent('download'), activate()])
  assert.match(file.suggestedFilename(), /^by-the-sword-[\w-]+\.json$/)
  assert.equal(await feedback(page,selector),
    'Download requested. Check your browser’s downloads.\n' + file.suggestedFilename())
  assert.equal(await page.innerText(selector),selector === '#downloadGame' ? 'Download current game (.json)' : 'Download JSON')
  const path = await file.path()
  return {path, json:JSON.parse(await readFile(path,'utf8'))}
}
async function failDownload(page, selector) {
  const before = await read(page)
  await page.evaluate(()=>{
    const click = HTMLAnchorElement.prototype.click
    HTMLAnchorElement.prototype.click = function() {
      HTMLAnchorElement.prototype.click = click
      throw Error('Download unavailable')
    }
  })
  await page.click(selector)
  assert.match(await feedback(page,selector),/^Could not request the download/)
  assert.equal(await page.innerText(selector),'Retry download')
  assert.equal(await page.locator('a[download]').count(),0)
  assert.deepEqual(await read(page),before)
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
    await source.click('#bench')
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
    await shot(source,'current-download')
    const named = await download(source,'#downloadSlot0')
    await shot(source,'named-download')
    assert.deepEqual(named.json.data,before.slots[0].data)
    assert.equal(named.json.name,name)
    assert.equal(named.json.date,before.slots[0].date)
    await source.reload()
    await source.click('#titleLoad')
    await shot(source,'save-list')
    await source.evaluate(async()=>{await sample();await tap('right')})
    assert.equal(await source.locator(':focus').textContent(),'Download JSON')
    const auto = await download(source,'#loadSave0 + button',()=>source.evaluate(()=>tap('a')))
    assert.deepEqual(auto.json.data,before.auto)
    const slot = '#loadSave1 + button'
    await failDownload(source,slot)
    await shot(source,'retry-download')
    const titleCopy = await download(source,slot,()=>source.keyboard.press('Enter'))
    await shot(source,'title-download')
    assert.deepEqual(titleCopy.json,named.json)
    assert.deepEqual(await read(source),before)
    console.log('Rest and title requests matched the files, kept focus and retried the selected slot.')

    const target = await machine()
    await target.click('#titleLoad')
    await pick(target,named.path)
    await target.waitForSelector('#cancelStart:focus')
    assert.match(await target.innerText('.savePreview'),/Mill & <oak>\s+Day 1/)
    assert.deepEqual(await read(target),{auto:null,slots:null})
    await target.click('#confirmStart')
    await entered(target)
    assert.deepEqual(await read(target),{auto:before.slots[0].data,slots:null})
    await target.click('#bench')
    await target.click('#visit4')
    await target.click('#saveGame')
    target.once('dialog', d=>d.accept('Local copy'))
    await target.click('#newSave')
    await target.waitForSelector('#slot0')
    const local = await read(target)
    await target.reload()
    await target.click('#titleLoad')
    await pick(target,current.path)
    await target.waitForSelector('#cancelStart:focus')
    assert.match(await target.innerText('.savePreview'),/Current game\s+Day 2/)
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
    await pick(target,titleCopy.path)
    await target.waitForSelector('#cancelStart')
    await target.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('Full')}})
    await target.click('#confirmStart')
    await entered(target)
    assert.deepEqual(await read(target),restored)
    await target.click('#bench')
    assert.match(await target.innerText('.scrollDesk'),/Session only/)
    await target.click('#visit4')
    const warning = target.getByText('Session only · Storage unavailable',{exact:true})
    await failDownload(target,'#downloadGame')
    assert(await warning.isVisible())
    const recovery = await download(target,'#downloadGame',()=>target.keyboard.press('Enter'))
    assert(await warning.isVisible())
    await shot(target,'storage-download')
    assert.deepEqual(await read(target),restored)
    assert.equal(recovery.json.data.shop.day,1)
    assert.deepEqual(recovery.json.data.customers,named.json.data.customers)
    // Once storage is writable, the session-only download can recover the
    // current game without overwriting the named copy in this browser.
    await target.reload()
    await target.click('#titleLoad')
    await pick(target,recovery.path)
    await target.click('#confirmStart')
    await entered(target)
    assert.deepEqual(await read(target),{auto:recovery.json.data,slots:local.slots})
    assert.deepEqual(errors,[])
    console.log('Full storage kept the warning and previous save. A retry recovered the current game after reload.')
  } finally { await browser.close() }
})()
