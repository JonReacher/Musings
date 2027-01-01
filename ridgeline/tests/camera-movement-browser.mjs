// Build the QA fixture and exercise the normal game, without the demo flag.
import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {DEFAULT_SQUAD_RANGE} from '../src/engagement.js'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1440,height:900}})
  page.setDefaultTimeout(120000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const path=fileURLToPath(new URL('fixture.html',import.meta.url))
  await page.route('https://field.test/**',r=>r.fulfill({path,contentType:'text/html'}))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    const pad={index:0,id:'Xbox',connected:true,mapping:'standard',axes:[0,0,0,0]}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
    window.tap=key=>{
      for(const down of [key,null]){
        pad.buttons=Array.from({length:17},(_,i)=>({pressed:i===down,value:Number(i===down)}))
        testGame.input.poll(1/30)
      }
    }
    if(!localStorage.getItem('ridgeline.options'))localStorage.setItem('ridgeline.options',JSON.stringify({
      mute:true,autoFullscreen:false,sens:1.3,quality:'low',assetQuality:'basic'
    }))
  })
  const run=expr=>page.evaluate(expr)
  const click=selector=>page.evaluate(s=>document.querySelector(s).click(),selector)
  const settings=()=>click('[data-do=settings]')
  const open=()=>click('[data-do=camera-movement]')
  const defaults=[200,115,105,155,70],custom=[5,145,0,120,55]
  const values=()=>run('[...document.querySelectorAll("[data-tune]")].map(el=>el.valueAsNumber)')
  const set=values=>page.evaluate(values=>{
    document.querySelectorAll('[data-tune]').forEach((el,i)=>{
      el.value=values[i]
      el.dispatchEvent(new Event('input'))
      if(el.getAttribute('aria-valuetext')!==values[i]+'%'||el.parentElement.querySelector('output').value!==values[i]+'%')
        throw Error('Displayed value out of sync')
    })
  },values)
  async function shot(name){
    if(process.env.SHOTS){
      await run('document.fonts.ready.then(()=>true)')
      await page.waitForTimeout(300)
      await page.screenshot({path:process.env.SHOTS+'/'+name+'.png'})
    }
  }
  await page.goto('https://field.test/')
  await settings()
  await shot('settings')
  await open()
  assert.deepEqual(await values(),defaults)
  assert(await run('testGame.settings.bodycam&&document.querySelector("dialog:modal")!=null'))
  assert(await run('testGame.input.navButtons().every(el=>el.closest("#camera-movement"))'))
  await shot('camera')
  await page.setViewportSize({width:960,height:600})
  await shot('camera-short')
  await page.setViewportSize({width:375,height:730})
  assert(await run('document.querySelector("dialog").scrollWidth<=document.querySelector("dialog").clientWidth'))
  await shot('camera-mobile')
  await page.setViewportSize({width:1250,height:760})
  // D-pad left, down, right. B closes only the pop-up.
  await run('tap(14);tap(13);tap(15)')
  assert.deepEqual(await values(),[195,120,105,155,70])
  await run('tap(1)')
  assert(await run('testGame.screen==="settings"&&!document.querySelector("dialog").open'))
  await open()
  await set(custom)
  await page.keyboard.press('Escape')
  // Closing a native dialog queues its close event. The keyboard event
  // can finish before the handler has restored focus to the opener.
  await page.waitForFunction(()=>document.activeElement.dataset.do==='camera-movement',
    undefined,{polling:10,timeout:3000})
  assert(await run('testGame.screen==="settings"&&!document.querySelector("dialog").open&&document.activeElement.dataset.do==="camera-movement"'))
  await page.reload()
  await settings()
  await open()
  assert.deepEqual(await values(),custom)
  await click('#bc-enabled')
  assert(await run('!testGame.settings.bodycam&&[...document.querySelectorAll("[data-tune]")].every(el=>el.disabled)'))
  await click('#bc-reset')
  assert.deepEqual(await values(),defaults)
  assert(await run('testGame.settings.bodycam&&testGame.settings.sens===1.3'))
  await click('#camera-movement [data-do=back]')
  assert(await run('testGame.screen==="settings"&&!document.querySelector("dialog").open'))
  console.log('Five defaults, sizing, controller, Escape, persistence, classic handling and local reset passed')
  await page.keyboard.press('Escape')
  await click('[data-do=solo]')
  await run('testGame.input.unlocked=true')
  await click('[data-do=deploy]')
  await run('window.g=testGame;window.step=()=>g.update(1/30,1/30);step()')
  const active=()=>run('(()=>{const r=g.input.shoulder;return [r.inertia,r.follow,r.move.recoil,r.move.momentum,r.drift].map(n=>Math.round(n*100))})()')
  assert.deepEqual(await active(),defaults)
  await page.keyboard.press('p')
  assert(await run('g.screen==="pause"&&!document.querySelector("[data-tune]")'))
  await settings()
  await open()
  await set(custom)
  await click('#camera-movement [data-do=back]')
  await page.keyboard.press('Escape')
  assert.equal(await run('g.screen'),'pause')
  await click('[data-do=resume]')
  await run('step()')
  assert.deepEqual(await active(),custom)
  await page.keyboard.press('p')
  await settings()
  await click('[data-do=resetSettings]')
  const expected={assetQuality:'high',quality:'enhanced',backend:'gpu',adaptive:false,fov:67,
    motion:true,fps:true,autoFullscreen:true,combatEffects:1,shake:1,humanSuppression:'full',aiSuppression:'full',
    sens:1,pad:1,deadzone:17,invert:false,aimExpo:0,aimDeadzone:0,rumble:'strong',squadRange:DEFAULT_SQUAD_RANGE,
    cyclePairs:false,toggle:false,wheelSlow:true,bodycam:true}
  const options=await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,testGame.settings[k]])),Object.keys(expected))
  assert.deepEqual(options,expected)
  assert.equal(await run('g.input.label("quick",true)'),'RS')
  await open()
  assert.deepEqual(await values(),defaults)
  await run('g.back();g.back();g.back();step()')
  assert.deepEqual(await active(),defaults)
  const testPose=await run(`(()=>{
    const i=g.input
    i.yaw=.05;i.pitch=-.01
    const pose=i.sample(0)
    i.sample(.4)
    g.pause();g.resume()
    const after=i.sample(0)
    return [pose.yaw,pose.pitch,after.yaw,after.pitch]
  })()`)
  assert.deepEqual(testPose,[.05,-.01,.05,-.01])
  await run('g.start(g.sim.map,0,true);step()')
  assert(await run('!!g.input.shoulder&&g.sim.inputs[0].bodycamMove===undefined'))
  await run('g.pause()')
  await settings()
  await open()
  assert.deepEqual(await run('[...document.querySelectorAll("[data-tune]:disabled")].map(el=>el.dataset.tune)'),['recoil','momentum'])
  assert.deepEqual(errors,[])
  console.log('Normal deployment, pause, resume, live tuning, global reset and shared co-op rules passed')
}finally{await browser.close()}
