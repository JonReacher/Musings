// Exercise the checked-in single file with no web server or network access.
// Use Playwright's Chromium or a locally installed Chromium via CHROMIUM_PATH.
import {chromium} from 'playwright'
import {existsSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {historyKey} from '../src/metrics.js'

const html=readFileSync(new URL('../../index.html',import.meta.url))
const url='https://ghostengine.invalid/GhostEngine/'
const executablePath=process.env.CHROMIUM_PATH||(
  !existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
const browser=await chromium.launch({executablePath,args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
const errors=[],unexpected=[]
async function open(restricted=false){
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  page.setDefaultTimeout(15000)
  page.on('pageerror',err=>errors.push(err.message))
  await page.route('**/*',route=>{
    const request=route.request()
    if(request.url()===url&&request.isNavigationRequest())return route.fulfill({contentType:'text/html; charset=utf-8',body:html})
    unexpected.push(request.url())
    return route.abort()
  })
  await page.addInitScript(blocked=>{
    window.contextAttempts=0
    const original=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(kind,options){
      if(kind==='webgl2'){
        window.contextAttempts++
        if(blocked)return null
      }
      return original.call(this,kind,options)
    }
    if(blocked){
      Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage denied')}})
      window.WebAssembly=undefined
    }else localStorage.setItem('game.settings','original')
  },restricted)
  await page.goto(url)
  await page.waitForFunction(()=>document.querySelector('#fps')?.textContent.match(/^\d/))
  await page.evaluate(()=>document.fonts.ready)
  return page
}
async function frames(page,count=2){
  await page.evaluate(n=>new Promise(done=>{
    function next(){if(--n<=0)done();else requestAnimationFrame(next)}
    requestAnimationFrame(next)
  }),count)
}
async function world(page){
  await frames(page)
  return page.evaluate(()=>{
    const c=document.getElementById('world'),ctx=c.getContext('2d')
    const data=ctx.getImageData(0,0,c.width,c.height).data
    let count=0,hash=0
    for(let i=0;i<data.length;i+=28){
      if(data[i+3])count++
      hash=Math.imul(hash^data[i],16777619)
    }
    return {count,hash}
  })
}
async function download(page,button){
  const event=page.waitForEvent('download')
  await page.click(button)
  const file=await event
  assert.equal(await file.failure(),null)
  return readFileSync(await file.path())
}
async function layout(page){
  for(const [width,height] of [[320,640],[390,844],[768,1024],[820,860],[990,800],[1440,900],[1280,720]]){
    await page.setViewportSize({width,height})
    await frames(page)
    const sizes=await page.evaluate(()=>{
      const q=s=>document.querySelector(s)
      return {
        overflow:document.documentElement.scrollWidth-innerWidth,
        inspector:q('.inspector').scrollHeight-q('.inspector').clientHeight,
        scene:q('#scene').clientHeight,
        graph:q('#graph').clientHeight,
        bottom:q('#dashboard').getBoundingClientRect().bottom
      }
    })
    assert.equal(sizes.overflow,0,'Page width at '+width)
    assert.ok(sizes.scene>=275&&sizes.graph>=60,JSON.stringify({width,sizes}))
    if(width>770){
      assert.ok(sizes.bottom<=height,'Dashboard height at '+width)
      assert.ok(sizes.inspector<=1,'Inspector overflow at '+width+': '+sizes.inspector)
    }
  }
  console.log('Responsive layouts from 320 to 1440 px')
}
async function inspect(page){
  assert.match(await page.textContent('#engineState'),/Wasm/)
  assert.equal(await page.evaluate(()=>window.contextAttempts),0)
  await page.click('#motion')
  const start=await world(page)
  assert.ok(start.count>1000)
  assert.deepEqual(await world(page),start)
  const scene=page.locator('#scene')
  await scene.press('ArrowRight')
  assert.notDeepEqual(await world(page),start)
  await scene.press('r')
  assert.deepEqual(await world(page),start)
  const rect=await scene.boundingBox()
  await page.mouse.move(rect.x+90,rect.y+150)
  await page.mouse.down()
  await page.mouse.move(rect.x+220,rect.y+200,{steps:4})
  await page.mouse.up()
  await page.mouse.wheel(0,-240)
  assert.notDeepEqual(await world(page),start)
  await page.click('#home')
  assert.deepEqual(await world(page),start)
  await page.click('#full')
  await page.waitForFunction(()=>document.fullscreenElement||document.querySelector('.wide'))
  await page.click('#full')
  await page.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('.wide'))
  const shot=await download(page,'#shot')
  assert.equal(shot.toString('hex',0,8),'89504e470d0a1a0a')
  assert.ok(shot.length>5000)
  const fullCount=await page.textContent('#tris')
  await page.locator('#trees').fill('0')
  await frames(page)
  assert.notEqual(await page.textContent('#tris'),fullCount)
  await page.locator('#fog').fill('23')
  assert.equal(await page.textContent('#fogValue'),'23%')
  await page.selectOption('#whichScene','wind')
  await frames(page)
  assert.equal(await page.textContent('#sceneTitle'),'Windward Pass')
  assert.ok(await page.isChecked('[value=day]'))
  await page.selectOption('#whichScene','signal')
  await frames(page)
  assert.ok(await page.isChecked('[value=night]'))
  await page.check('[value=dawn]')
  await frames(page)
  const dull=await world(page)
  await page.check('#wire')
  assert.notDeepEqual(await world(page),dull)
  await page.selectOption('#quality','low')
  assert.equal(await page.inputValue('#profile'),'custom')
  await page.selectOption('#metric','cpu')
  await page.selectOption('#range','30')
  await page.click('#reset')
  assert.equal(await page.inputValue('#profile'),'laptop')
  await page.click('#help')
  assert.ok(await page.isVisible('#shortcuts'))
  await page.keyboard.press('Escape')
  assert.ok(!await page.isVisible('#shortcuts'))
  console.log('Software scene, camera, screenshot, lighting, quality, geometry and shortcuts')
}
async function gpu(page){
  await page.selectOption('#profile','enhanced')
  await frames(page)
  assert.match(await page.textContent('#engineState'),/WebGL 2/)
  assert.ok(await page.evaluate(()=>!!document.querySelector('#world').getContext('webgl2')))
  // Readback on SwiftShader can take long enough to trigger the real
  // 4-second stall guard. Start the loss test with a fresh explicit trial.
  const event=page.waitForEvent('download')
  await page.evaluate(()=>document.querySelector('#shot').click())
  const file=await event
  assert.ok(readFileSync(await file.path()).length>5000)
  await page.selectOption('#profile','high')
  await frames(page,1)
  await page.evaluate(()=>{
    document.querySelector('#run').click()
    document.querySelector('#start').click()
    document.querySelector('#world').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()
  })
  await page.waitForFunction(()=>document.querySelector('#engineState').textContent.startsWith('Software'))
  assert.ok(await page.isHidden('#progress'))
  assert.match(await page.textContent('#reason'),/context lost/i)
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),historyKey),null)
  await page.click('#retry')
  await frames(page)
  assert.match(await page.textContent('#engineState'),/WebGL 2/)
  await page.click('#reset')
  await page.click('nav [href="#system"]')
  await page.click('#probe')
  assert.match(await page.textContent('#probeResult'),/WebGL 2 is available/)
  await page.click('nav [href="#dashboard"]')
  console.log('WebGL 2, context loss during benchmark, recovery, retry and diagnostics')
}

async function benchmark(page){
  const begin=async()=>{
    await page.click('#run')
    await page.click('#start')
    await page.waitForSelector('#progress')
    assert.ok(await page.isDisabled('#quality'))
  }
  await page.uncheck('#adaptive')
  await page.click('#run')
  await page.selectOption('#target','1080p')
  await page.click('#start')
  await page.waitForFunction(()=>document.querySelector('#world').width===1920)
  assert.equal(await page.locator('#world').evaluate(c=>c.height),1080)
  await page.keyboard.press('Escape')
  assert.ok(await page.isHidden('#progress'))
  await begin()
  await page.setViewportSize({width:1260,height:720})
  await page.waitForSelector('#progress',{state:'hidden'})
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),historyKey),null)
  await page.click('#run')
  await page.selectOption('#target','720p')
  await page.click('#start')
  await page.waitForSelector('#results',{timeout:40000})
  const report=JSON.parse(await download(page,'#export'))
  assert.equal(report.duration,15)
  assert.equal(report.target,'720p')
  assert.deepEqual(report.minSize,[1280,720])
  assert.deepEqual(report.maxSize,[1280,720])
  assert.ok(report.elapsedMs>=15000&&report.frames>10)
  assert.equal(report.fps,report.frames*1000/report.elapsedMs)
  assert.equal(report.gpu,null)
  assert.equal(report.frame.samples,report.frames)
  assert.equal(report.points.at(-1).at,report.elapsedMs)
  assert.equal(report.settings.scene,'lookout')
  assert.equal(await page.evaluate(()=>localStorage.getItem('game.settings')),'original')
  await page.reload()
  await page.waitForSelector('#results')
  assert.equal(await page.locator('#records tr').count(),1)
  await page.click('#load')
  assert.equal(await page.inputValue('#whichScene'),'lookout')
  assert.equal(await page.inputValue('#target'),'720p')
  await page.click('nav [href="#benchmarks"]')
  await page.click('#clear')
  await page.click('#erase')
  assert.ok(await page.isVisible('#empty'))
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),historyKey),null)
  assert.equal(await page.evaluate(()=>localStorage.getItem('game.settings')),'original')
  console.log('Timed flight, cancel, resize, report, JSON export, local history, reload and clear')
}

async function fallback(page){
  assert.match(await page.textContent('#engineState'),/Software · JS/)
  assert.ok((await world(page)).count>1000)
  await page.selectOption('#profile','enhanced')
  assert.match(await page.textContent('#reason'),/unavailable/)
  assert.match(await page.textContent('#runtime'),/High · Fast/)
  assert.ok((await world(page)).count>1000)
  await page.click('nav [href="#benchmarks"]')
  assert.ok(await page.isVisible('#empty'))
  console.log('Blocked storage, WebAssembly and WebGL')
}

try{
  const page=await open()
  await layout(page)
  await inspect(page)
  await gpu(page)
  await benchmark(page)
  await page.close()
  const limited=await open(true)
  await fallback(limited)
  await limited.close()
  assert.deepEqual(errors,[])
  assert.deepEqual(unexpected,[])
  console.log('No external requests or uncaught errors')
}finally{
  if(errors.length)console.error(errors.slice(0,4))
  await browser.close()
}
