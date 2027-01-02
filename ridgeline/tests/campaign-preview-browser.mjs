// Exercise the release HTML with no external media and no QA shortcuts.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage','--autoplay-policy=document-user-activation-required']})
try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const path=fileURLToPath(new URL('../index.html',import.meta.url))
  await page.route('**/*',r=>r.request().url()==='https://ridgeline.test/'?
    r.fulfill({path,contentType:'text/html'}):r.abort())
  await page.addInitScript(()=>{
    const connect=AudioNode.prototype.connect
    AudioNode.prototype.connect=function(dest,...args){
      if(dest===this.context.destination){
        const meter=this.context.createAnalyser()
        meter.fftSize=16384
        connect.call(this,meter)
        window.rms=()=>{
          const samples=new Float32Array(meter.fftSize)
          meter.getFloatTimeDomainData(samples)
          return Math.sqrt(samples.reduce((sum,v)=>sum+v*v,0)/samples.length)
        }
      }
      return connect.call(this,dest,...args)
    }
  })
  await page.goto('https://ridgeline.test/')
  const preview=page.locator('[data-do=campaign-preview]')
  const seek=page.locator('.gc-seek:enabled')
  const jump=value=>seek.evaluate((el,time)=>{
    el.value=time
    el.dispatchEvent(new Event('input',{bubbles:true}))
  },value)
  const menu=async()=>{
    await preview.waitFor()
    assert.equal(await page.locator('.gc-film').count(),0)
    assert.equal(await page.evaluate(()=>localStorage.getItem('ridgeline.gazprimov.v1')),null)
  }
  await menu()
  assert.equal((await preview.textContent()).trim(),'Campaign preview')
  assert.equal(await page.locator('.menu-option.active').getAttribute('data-do'),'solo')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await seek.waitFor()
  await page.waitForFunction(()=>rms()>.025)
  await page.keyboard.press('Space')
  await jump(102)
  await page.keyboard.press('ArrowRight')
  assert.equal(await seek.inputValue(),'107')
  assert.ok(await page.locator('[data-scene=title]').isVisible())
  await page.waitForFunction(()=>rms()<.00001)
  await page.keyboard.press('Space')
  // The voice is silent over the title. Check the score and local mute.
  await page.waitForFunction(()=>rms()>.005)
  await page.keyboard.press('m')
  await page.waitForFunction(()=>rms()<.00001)
  await page.keyboard.press('Escape')
  await menu()
  await preview.click()
  await page.waitForFunction(()=>rms()>.025)
  assert.ok(+await seek.inputValue()<5)
  await jump(150)
  await menu()
  await preview.click()
  await page.click('[data-do=gc-skip]')
  await menu()
  await page.click('[data-do=solo]')
  await page.waitForSelector('#app[data-screen=brief]')
  assert.deepEqual(errors,[])
  console.log('Campaign preview playback, music, seek, mute, exit, replay, completion and Solo passed.')
}finally{await browser.close()}
