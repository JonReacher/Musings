// Exercise a physical mouse event stream and the browser Gamepad API in
// a fresh QA profile. Sample after GC to distinguish retained round data
// from garbage generated during deployment. This measures JS heap only.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import city from '../missions/cinder-inferno.json' with {type:'json'}

const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-precise-memory-info','--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'})
  page.setDefaultTimeout(120000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  const session=await page.context().newCDPSession(page)
  const memory=async()=>{
    await session.send('HeapProfiler.collectGarbage')
    return Math.round((await session.send('Runtime.getHeapUsage')).usedSize/1048576)
  }
  await page.addInitScript(()=>{
    localStorage['ridgeline.options']=JSON.stringify({backend:'cpu',quality:'low',assetQuality:'basic'})
    const pad={index:0,id:'Xbox Wireless Controller',mapping:'standard',connected:true,
      axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
    window.stick=z=>pad.axes[1]=z
  })
  const url='https://cinder.test/?mission=cinder-inferno'
  await page.route(url,r=>r.fulfill({path:fileURLToPath(new URL('fixture.html',import.meta.url)),contentType:'text/html'}))
  await page.goto(url)
  const click=name=>page.locator('[data-do="'+name+'"]').first().click()
  const screen=s=>page.waitForSelector('#app[data-screen="'+s+'"]')
  await screen('brief')
  const brief=(await page.innerText('.brief-panel')).toLowerCase()
  for(const {reserve} of city.battlefield.territory.sides)assert.ok(brief.includes(reserve+' reserves'))
  if(process.env.BRIEF)await page.screenshot({path:process.env.BRIEF})
  await page.evaluate(()=>{testGame.input.unlocked=true})
  await click('deploy')
  const retained=[]
  for(let round=0;round<4;round++){
    await screen('game')
    await page.waitForFunction(()=>testGame.sim.time>.15)
    const state=await page.evaluate(()=>{
      const {sim:s}=testGame,t=s.territory
      return {reserves:t.reserves,shots:s.stats.shots,vehicles:t.report.vehicles,
        starting:t.starting,samples:t.report.samples.length}
    })
    assert.deepEqual(state.reserves,city.battlefield.territory.sides.map(s=>s.reserve))
    assert.deepEqual(state.starting,[40,40])
    assert.deepEqual(state.vehicles,[0,0])
    assert.equal(state.shots,0)
    assert.ok(state.samples<5)
    if(!round){
      await page.mouse.click(636,361)
      await page.waitForFunction(()=>testGame.sim.stats.shots>0)
      await page.evaluate(()=>stick(-1))
      await page.waitForFunction(()=>testGame.pad&&testGame.sim.players[0].moving>0)
      await page.evaluate(()=>stick(0))
    }
    await page.keyboard.press('p')
    await screen('pause')
    retained.push(await memory())
    console.log({round:round+1,heapMiB:retained.at(-1)})
    await click(round<3?'restart':'leave')
  }
  await screen('menu')
  assert.ok(await page.evaluate(()=>!testGame.sim&&!testGame.view.env&&!testGame.view.inferno&&!testGame.view.effects&&!testGame.cuePlayer))
  console.log({menuMiB:await memory()})
  assert.deepEqual(errors,[])
}finally{await browser.close()}
