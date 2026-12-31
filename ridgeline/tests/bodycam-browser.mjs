// npm run build:qa, then node tests/bodycam-browser.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {chromium} from 'playwright'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1152,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const html=await readFile(new URL('fixture.html',import.meta.url),'utf8')
  await page.route('https://field.test/**',r=>r.fulfill({contentType:'text/html',
    body:html.replace('<html lang="en">','<html lang="en" data-bodycam>')}))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    localStorage.setItem('ridgeline.options',JSON.stringify({mute:true,autoFullscreen:false,quality:'low',hudMode:'full'}))
  })
  const run=expr=>page.evaluate(expr)
  const shot=async name=>{
    if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+name+'.png'})
  }
  await page.goto('https://field.test/')
  await run('document.fonts.ready.then(()=>true)')
  await shot('bodycam-menu')
  await run('window.g=testGame;g.input.unlocked=true')
  await page.keyboard.press('Enter')
  assert.deepEqual(await run('[g.screen,g.sim.map.name,g.settings.hudMode,g.settings.bodycam]'),['game','Cinder Lane','simple',true])
  await run(`window.i=g.input;window.v=g.view;window.p=g.sim.players[0]
    window.step=async(dt=1/30)=>{await g.update(dt,dt)}
    window.look=x=>i.mouseMove({movementX:x,movementY:0,timeStamp:performance.now()})
    i.unlocked=false;i.locked=true;step(.1)`)
  await shot('bodycam-start')
  // An actual mouse nudge moves the submitted aim before the camera.
  const response=await run(`(async()=>{
    const y=p.yaw,c=v.camera.rotation.y
    look(16)
    await step()
    const gun=p.yaw-y,head=c-v.camera.rotation.y
    await step()
    const follow=p.yaw-y
    look(250)
    await step(.08)
    return {gun,head,follow,turn:c-v.camera.rotation.y,aimX:v.aimX,hand:v.handcam.quaternion.y}
  })()`)
  console.log('Mouse response',response)
  // At 200% inertia the first frame covers roughly a quarter of the nudge.
  assert(response.gun>.007&&response.gun<.01&&Math.abs(response.head)<response.gun*.2)
  assert(response.follow>2*response.gun&&response.turn>.18&&response.turn<.24)
  assert(response.aimX>.04&&response.hand>0)
  await shot('bodycam-sweep')
  await page.mouse.down({button:'right'})
  await run('step(.18)')
  assert(await run('v.aim>.8&&Math.abs(v.aimX)<.04'))
  await shot('bodycam-sight')
  await page.mouse.down()
  await run('step()')
  await page.mouse.up()
  assert(await run('g.sim.stats.shots===1&&v.kick>0&&p.rise>0'))
  await shot('bodycam-shot')
  await page.mouse.up({button:'right'})
  await page.keyboard.down('w')
  await run('step(.2)')
  await page.keyboard.up('w')
  await run('step()')
  assert(await run('p.moving>0&&p.moving<3.95'))
  await page.keyboard.press('k')
  await run('step()')
  assert(await run('!g.settings.bodycam&&!i.shoulder&&p.moving===0&&v.aimX===0&&v.aimY===0'))
  await page.keyboard.press('p')
  assert.equal(await run('g.screen'),'pause')
  await run('document.querySelector("[data-do=toggle-bodycam]").click()')
  await run('step()')
  assert(await run('g.screen==="game"&&g.settings.bodycam&&i.shoulder&&p.moving===0'))
  await page.keyboard.press('b')
  await run('step()')
  assert(await run('p.zoom&&!i.shoulder&&v.aimX===0'))
  await page.keyboard.press('b')
  await run('step()')
  assert(await run('!p.zoom&&!!i.shoulder'))
  await run('g.persist("sens")')
  assert.equal(await run('JSON.parse(localStorage.getItem("ridgeline.options")).hudMode'),'full')
  assert.deepEqual(errors,[])
  console.log('Cinder Lane, ADS, recoil, coast, both comparisons, binoculars and settings passed')
}finally{
  await browser.close()
}
