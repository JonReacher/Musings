// The time belongs to a deployment. Exercise the actual briefing controls,
// source map, scene lifetime, shortcuts and the separate desert canvas.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:960,height:600},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.route('https://game.test/**',r=>r.fulfill({path:fixture,contentType:'text/html'}))
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0})
  const js=source=>page.evaluate(source)
  const open=async query=>{
    await page.goto('https://game.test/'+query)
    await js(`window.g=testGame;g.input.unlocked=true
      Object.assign(g.settings,{mute:true,quality:'low',backend:'cpu',motion:false});document.fonts.ready`)
  }
  const deploy=()=>page.locator('[data-do=deploy]').evaluate(el=>el.click())
  const select=page.locator('#time-of-day')
  await open('')
  await js("g.action('solo')")
  assert.equal(await select.inputValue(),'day')
  // Use the same navigation the D-pad and keyboard use in the briefing.
  await js(`document.querySelector('#time-of-day').focus();g.input.nav('Right')`)
  assert.equal(await select.inputValue(),'night')
  assert.equal(await js('g.night'),true)
  assert.match(await page.textContent('#brief-time'),/22:30/)
  const fog=page.locator('#fog')
  await js(`document.querySelector('#fog').focus();g.input.nav('Left')`)
  assert.equal(await fog.inputValue(),'65')
  assert.match(await page.textContent('#brief-time'),/Fog 65 m/)
  for(const map of ['siesta','kit','practice','range','0']){
    await page.selectOption('#maps',map)
    assert.equal(await select.inputValue(),'night')
    assert.equal(await fog.inputValue(),'map')
    await fog.selectOption('120')
    assert(await js("document.querySelector('.brief-panel').scrollWidth<=document.querySelector('.brief-panel').clientWidth"))
    assert(await js("document.querySelector('[data-do=deploy]').getBoundingClientRect().bottom<=innerHeight"))
  }
  await deploy()
  assert(await js("g.sim.night&&g.screen==='game'&&g.view.env.night.lights.some(l=>l.kind==='road')"))
  assert(await js("g.view.visibility===120&&!g.sim.map.environment"))
  await js('g.restart()')
  assert.equal(await js('g.view.visibility'),120)
  await js(`g.leave();g.action('editor');g.editor.replace(structuredClone(g.original))
    window.draft=JSON.stringify(g.editor.map);g.action('ed-test')`)
  assert.equal(await select.inputValue(),'night')
  await deploy()
  assert(await js('g.playtest&&g.sim.night'))
  await js("window.env=g.view.env;g.leave();g.action('ed-test')")
  await select.selectOption('day')
  await deploy()
  assert(await js('g.playtest&&!g.sim.night&&!g.view.env.night&&g.view.env!==env&&draft===JSON.stringify(g.editor.map)'))
  await open('?mission=siesta&time=night')
  assert(await js("g.screen==='brief'&&g.night&&!!g.map.intel"))
  await deploy()
  const sources=await js('[...new Set(g.view.env.night.lights.map(l=>l.kind))]')
  for(const kind of ['strip','sign','lantern','flood','pendant','road'])assert(sources.includes(kind),kind)
  await open('?practice=range&time=night')
  await fog.selectOption('65')
  await deploy()
  await js('window.r=g.setup.armory.range')
  assert(await js('r.sim.night&&r.sim.desert&&r.scene.night&&r.scene.visibility===65'))
  await js('r.vision=2;r.update(0)')
  assert(await js('!r.scene.night&&r.sim.night&&r.scene.visibility===0'))
  await js('r.vision=0;r.update(0)')
  assert(await js('r.scene.night'))
  await js('r.action("level");r.update(0)')
  assert(await js('!r.sim.desert&&!r.sim.night&&r.sim.fogOverride===null'))
  await js('r.action("level");r.update(0)')
  assert(await js('r.sim.desert&&r.sim.night&&r.scene.night&&r.scene.visibility===65'))
  assert(await js('r.scene.base.getContext("2d").getTransform().isIdentity'),
    'switching outdoors should keep target layers aligned with the sights')
  assert.deepEqual(errors,[])
  console.log('Night briefing, controller, editor, Siesta and desert range passed.')
}finally{await browser.close()}
