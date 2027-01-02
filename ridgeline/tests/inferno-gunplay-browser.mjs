// Exercise the DOM battle strip and canvas HUD together. A preset change,
// a temporary reveal or an incoming round must take effect on the next frame.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage','--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    if(!localStorage['ridgeline.options'])
      localStorage['ridgeline.options']=JSON.stringify({backend:'cpu',quality:'low',assetQuality:'basic'})
    window.labels=[]
    const write=CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText=function(t,...args){
      if(this.canvas.id==='hud')labels.push(String(t))
      return write.call(this,t,...args)
    }
    window.tick=async()=>{labels.length=0;await testGame.update(1/30,1/30)}
  })
  const path=fileURLToPath(new URL('fixture.html',import.meta.url))
  await page.route('https://front.test/**',r=>r.fulfill({path,contentType:'text/html'}))
  const js=code=>page.evaluate(code)
  const click=selector=>page.locator(selector).first().evaluate(el=>el.click())
  const front=page.locator('#battle-line')
  async function deploy(map){
    await page.goto('https://front.test/?mission='+map)
    await js('window.g=testGame;g.input.unlocked=true')
    await click('[data-do=deploy]')
    await js('window.s=g.sim;window.p=s.players[0];tick()')
    assert.equal(await js('g.screen'),'game')
  }
  const hud=async()=>{
    await page.keyboard.press('p')
    await click('[data-do=settings]')
    await click('[data-do=hud]')
  }
  const resume=()=>js('g.back();g.resume();tick()')
  await deploy('cinder-inferno')
  assert.equal(await front.getAttribute('class'),'territory')
  assert.match(await front.innerText(),/Reserves/i)
  assert.doesNotMatch(await js('labels.join(" ")'),/PRISONER|EXTRACT|LEDGER/i)
  await hud()
  await page.setViewportSize({width:390,height:780})
  assert(await js('document.querySelector("#screen").scrollWidth<=innerWidth'))
  await page.setViewportSize({width:1280,height:720})
  await click('[data-hud=off]')
  await resume()
  assert(await front.isHidden())
  assert.deepEqual(await js('labels'),[])
  await page.keyboard.down('j')
  await js('tick()')
  assert(await front.isVisible())
  assert.match(await front.innerText(),/Reserves/i)
  assert(await js('labels.includes("M4A1")'))
  await page.keyboard.up('j')
  await js('tick()')
  assert(await front.isHidden())
  assert.deepEqual(await js('labels'),[])
  await hud()
  await click('[data-part=front][data-level=simple]')
  await resume()
  assert.equal(await front.getAttribute('class'),'simple zone')
  assert.match(await front.innerText(),/\d+\s+\/\s+\d+/)
  assert.doesNotMatch(await front.innerText(),/Reserves/i)
  assert.deepEqual(await js('labels'),[])
  // The same saved component has different content in a three-point battle.
  await deploy('inferno')
  assert.equal(await front.getAttribute('class'),'simple')
  assert.match(await front.innerText(),/Rangers \d+\s+\/\s+Hostiles \d+/i)
  assert.deepEqual(await js('labels'),[])
  await hud()
  await click('[data-hud=simple]')
  await click('[data-part=front][data-level=off]')
  await click('[data-do=settings]')
  await page.selectOption('[data-opt=humanSuppression]','half')
  await resume()
  assert(await front.isHidden())
  assert(await js('labels.length>0'))
  await js(`window.incoming=async()=>{
    const b=s.battlefield,v=b.vehicles.find(v=>v.f===1&&v.kind==='mg')
    const start={x:p.x+.55,y:s.world.height(p.x,p.z)+1.62,z:p.z+2}
    for(let i=0;i<3;i++)b.salvos.push({v,start,end:{...start,z:p.z-2},arrival:s.time,cannon:false})
    await tick()
  };incoming()`)
  assert.equal(await js('p.suppression'),.5)
  assert.equal(await js('g.view.canvas.style.filter'),'')
  assert(await js('Math.abs(p.pressureYaw)>2.5'))
  await page.keyboard.press('p')
  await click('[data-do=settings]')
  await page.selectOption('[data-opt=humanSuppression]','off')
  await resume()
  await js('incoming()')
  assert.deepEqual(await js('[p.suppression,g.view.feedback.suppression,g.view.canvas.style.filter,s.aiSuppression]'),[0,0,'','full'])
  assert.deepEqual(errors,[])
  console.log('Inferno battle HUD, Supremacy reveal, independent settings and mounted fire passed.')
}finally{await browser.close()}
