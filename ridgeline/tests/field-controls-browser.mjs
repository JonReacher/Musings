// Build the QA fixture first. Exercise real keyboard/fullscreen callbacks,
// the hand lens and the world lens, then look away from the centre of Siesta.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {emptyMap,item} from '../src/world.js'

const fixture=fileURLToPath(new URL('fixture.html',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:960,height:600}})
  page.setDefaultTimeout(120000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,200))})
  await page.route('https://field.test/**',r=>r.fulfill({path:fixture,contentType:'text/html'}))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    // The Classic deadzone holds the camera still through an exact .03 rad turn.
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',adaptive:false,quality:'low',
      mute:true,assetQuality:'basic',motion:false,fps:false,bodycam:false}))
  })
  await page.goto('https://field.test/')
  const run=expr=>page.evaluate(expr)
  const wait=expr=>page.waitForFunction(expr,null,{polling:100})
  await run('window.g=testGame')
  assert.deepEqual(await run('[g.settings.autoFullscreen,g.settings.aimDeadzone,g.settings.aimExpo]'),[true,0,0])
  await page.keyboard.press('ArrowDown') // Campaign is now the first option. Select Solo.
  await page.keyboard.press('Enter')
  await wait('document.fullscreenElement && g.screen==="brief"')
  const map=emptyMap()
  map.items.push(item('barrier',-9,55.2))
  await page.evaluate(map=>{
    g.input.unlocked=true
    g.squad[0]='support'
    g.start(map)
    window.p=g.sim.players[0]
    window.v=g.view
    g.input.yaw=0;g.input.pitch=0
    window.step=async(time=.1)=>{await g.update(time,time)}
  },map)
  await run('step()')
  await page.keyboard.press('Escape')
  assert.deepEqual(await run('[g.screen,!!document.fullscreenElement]'),['pause',true])
  await run('g.action("settings")')
  await run(`for(const [name,value] of [['aimDeadzone',5],['aimExpo',30]]){
    const slider=document.querySelector('[data-opt="'+name+'"]')
    slider.value=value;slider.dispatchEvent(new Event('input'))
  }`)
  assert.equal(await run('JSON.parse(localStorage.getItem("ridgeline.options")).aimDeadzone'),5)
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await run('step()')
  const offset=await run(`(async()=>{
    const start=v.camera.rotation.y
    g.input.look(.03,0)
    await step()
    return [v.camera.rotation.y-start,v.aimX,v.handcam.quaternion.y,p.yaw]
  })()`)
  assert.ok(Math.abs(offset[0])<1e-6&&offset[1]>.01&&offset[2]>0&&offset[3]===.03,JSON.stringify(offset))
  await run('g.input.mouseAim=true;step(.2)')
  assert.ok(await run('p.mountHeight>1.2 && v.gun.userData.brace===1'))
  await page.keyboard.down('Shift')
  await page.keyboard.down('a')
  await run('step(.2)')
  assert.ok(await run('p.lean===-1 && !p.mountHeight && p.x===-9 && v.camera.position.x<-9.4'))
  await page.keyboard.up('a')
  await page.keyboard.up('Shift')
  await run('g.input.mouseAim=false;step(.2)')
  await page.keyboard.press('Space')
  await run('step(.1)')
  assert.ok(await run('p.vault'))
  await run('g.pause();g.action("settings");g.action("full")')
  await wait('!document.fullscreenElement')
  assert.deepEqual(errors,[])
  console.log('Fullscreen, Escape, settings, free aim, bipod, lean and vault passed')
  // The WebGL dome is centred in a shader. At this distance the original
  // bounding sphere at (0,0,0) is entirely behind the camera.
  await run(`g.leave()
    Object.assign(g.settings,{backend:'gpu',quality:'low',aimDeadzone:0})
    g.input.unlocked=true;g.start(g.siesta)
    window.v=g.view;window.p=g.sim.players[0]
    Object.assign(p,{x:315,z:315})
    Object.assign(g.input,{pitch:.53,yaw:Math.PI*.75})
    v.remember()`)
  await wait('v.env.sky.material.uniforms.skyMap.value.image?.width')
  const sky=await run(`(()=>{
    v.render(.03,g.input.sample(.03))
    if(v.renderer.software)throw Error('Expected WebGL')
    const gl=v.renderer.getContext(),samples=new Uint8Array(4*64)
    gl.readPixels(Math.floor(v.canvas.width/2)-32,Math.floor(v.canvas.height*.8),64,1,gl.RGBA,gl.UNSIGNED_BYTE,samples)
    return samples.filter((_,i)=>i%4===2).reduce((a,b)=>a+b,0)/64
  })()`)
  assert.ok(sky>70,'Black panorama, average blue '+sky)
  assert.deepEqual(errors,[])
  console.log('Siesta outward WebGL sky passed',sky)
}finally{await browser.close()}
