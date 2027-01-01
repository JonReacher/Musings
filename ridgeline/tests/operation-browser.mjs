// Use real menu events, held movement keys and interactions, but advance
// the simulation clock in fixed steps so slow rasterizers do not change a run.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
const junction=JSON.parse(readFileSync(new URL('../../ghost-studio/examples/iron-junction.json',import.meta.url)))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
try{
  const errors=[]
  const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.route('https://junction.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
  await page.addInitScript(map=>{
    window.requestAnimationFrame=()=>0
    // This scripted route follows the street centreline with W alone.
    localStorage['ridgeline.options']=JSON.stringify({mute:true,volume:0,quality:'low',bodycam:false})
    localStorage['ridgeline.maps']=JSON.stringify([map])
  },junction)
  await page.goto('https://junction.test/',{timeout:120000})
  const js=source=>page.evaluate(source)
  const button=id=>page.locator('[data-do="'+id+'"]')
  const click=async id=>{await button(id).evaluate(b=>b.click());assert.deepEqual(errors,[])}
  const select=async (id,value)=>page.evaluate(({id,value})=>{
    const field=document.getElementById(id)
    field.value=value;field.dispatchEvent(new Event('change',{bubbles:true}))
  },{id,value})
  const seed=n=>select('op-seed',String(n))
  const state=()=>js(`[g.screen,g.sim.operation?.seed,g.sim.night,g.sim.operation?.stage,g.sim.operation?.visibility,g.sim.difficulty]`)
  await js(`window.g=testGame
    g.input.unlocked=true
    window.advance=seconds=>{
      const sim=g.sim
      for(let i=0;i<Math.round(seconds*30)&&sim.status==='live';i++){
        sim.inputs[0]=g.input.sample(1/30)
        sim.step(1/30)
      }
      return Math.round(sim.players[0].z)
    }`)
  await click('solo')
  await select('maps','1')
  assert.equal(await page.locator('#op-index').inputValue(),'1')
  assert.equal(await page.locator('#op-seed').inputValue(),'42')
  assert.equal(await js('g.briefMap.operation.name'),'Paper Trail')
  assert.equal(await js('g.night'),false)
  assert.equal(await js('document.querySelectorAll("#op-index option").length'),6)
  for(const [width,height] of [[1366,768],[1024,620],[780,900],[375,667],[320,568]]){
    await page.setViewportSize({width,height})
    const overflow=await js(`document.querySelector('#screen').scrollWidth-innerWidth`)
    assert.ok(overflow<=1,'briefing overflow by '+overflow+' at '+width)
  }
  await page.setViewportSize({width:1280,height:720})
  await select('difficulty','veteran')
  await click('controls');await click('back')
  assert.equal(await page.locator('#difficulty').inputValue(),'veteran')
  assert.equal(await js('g.settings.difficulty'),'regular')
  await seed(0)
  assert.equal(await js('g.night'),true)
  assert.equal(await page.locator('#difficulty').inputValue(),'veteran')
  await seed(4294967295)
  assert.equal(await js('g.selection.seed'),4294967295)
  for(const invalid of ['-1','1.4','1e3','4294967296','']){
    await seed(invalid)
    assert.equal(await page.locator('#op-seed').inputValue(),'4294967295')
  }
  await click('op-roll')
  assert.notEqual(await js('g.selection.seed'),4294967295)
  await select('op-index','2')
  assert.equal(await js('g.briefMap.operation.name'),'Anchor Watch')
  assert.equal(await page.locator('#difficulty').inputValue(),'regular')
  await select('op-index','1');await seed(42)
  await click('deploy')
  assert.deepEqual(await state(),['game',42,false,0,0,'scout'])
  const press=key=>page.keyboard.press(key)
  const walk=async seconds=>{
    await page.keyboard.down('w')
    const z=await js('advance('+seconds+')')
    await page.keyboard.up('w')
    return z
  }
  assert.equal(await walk(8.6),32)
  await press('e')
  await js('advance(3.2)')
  assert.deepEqual(await state(),['game',42,false,1,80,'scout'])
  const snapshot=await js('g.sim.checkpoint.state.time')
  await walk(3)
  await press('Escape')
  // A display change leaves the current mission alone until the next load.
  await click('settings')
  await page.locator('[data-opt=assetQuality]').selectOption('basic')
  // The settings screen also has a Done button with the same action.
  await button('back').and(page.locator('.back')).evaluate(b=>b.click())
  assert.deepEqual(errors,[])
  assert.equal(await js('g.view.env.assetQuality'),'high')
  await click('op-retry')
  assert.equal(await js('g.view.env.assetQuality'),'basic')
  assert.equal(await js('g.sim.time'),snapshot)
  assert.equal(await js('Math.round(g.sim.players[0].z)'),32)
  assert.deepEqual(await state(),['game',42,false,1,80,'scout'])
  await walk(8)
  await js('advance(5.1)')
  assert.deepEqual(await state(),['game',42,false,2,0,'scout'])
  await walk(15.8)
  await js('advance(2.1);g.update(0,0)')
  assert.deepEqual(await state(),['debrief',42,false,2,0,'scout'])
  assert.equal(await page.locator('.op-report .hero').innerText().then(v=>v.toLowerCase()),'operation complete')
  assert.equal(await button('op-retry').count(),0)
  await click('restart')
  assert.equal(await js('g.view.env.assetQuality'),'basic')
  assert.deepEqual(await state(),['game',42,false,0,0,'scout'])
  await press('Escape');await click('op-new')
  const fresh=await js('g.sim.operation.seed')
  assert.notEqual(fresh,42)
  await press('Escape');await click('op-brief')
  assert.equal(await page.locator('#op-seed').inputValue(),String(fresh))
  await select('op-index','0')
  assert.equal(await page.locator('#op-seed').count(),0)
  await select('time-of-day','night')
  await click('deploy')
  assert.equal(await js('g.sim.night && !!g.sim.prisoner && !g.sim.operation'),true)
  await press('Escape');await click('op-brief')
  await select('op-index','3');await seed(0)
  await click('deploy')
  assert.equal(await js('g.sim.operation.name'),'Cold Iron')
  assert.equal(await js('g.sim.night'),true)
  await js('g.sim.friendlies.forEach(u=>{u.hp=0});g.update(.05,.05)')
  assert.equal(await js('g.sim.operation.reason'),'team')
  assert.match(await page.locator('.op-report').textContent(),/Squad down/)
  await click('leave')
  assert.equal(await js('g.screen'),'menu')
  assert.deepEqual(await js('JSON.parse(localStorage["ridgeline.maps"])[0]'),junction)
  assert.deepEqual(errors,[])
  console.log('Iron Junction · all selectors, walking, E, checkpoint, debrief, replay, new seed, classic and failure passed')
}finally{await browser.close()}
