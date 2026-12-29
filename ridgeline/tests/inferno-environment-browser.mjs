// Play an actual launcher hit on Cinder Lane and a vehicle kill at Motor
// Pool. Retain captured frames for comparison across both renderer paths.
import assert from 'node:assert/strict'
import {readFile,mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
const file=name=>fileURLToPath(new URL(name,import.meta.url))
const gpu=process.argv.includes('--gpu'),backend=gpu?'gpu':'cpu'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
const directory='reports/inferno'
await mkdir(directory,{recursive:true})
try{
  const page=await browser.newPage({viewport:gpu?{width:768,height:432}:{width:1024,height:576}})
  page.setDefaultTimeout(180000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,300))})
  await page.addInitScript(backend=>{
    localStorage.setItem('ridgeline.squad',JSON.stringify(['engineer','rifleman','support','recon','engineer']))
    localStorage.setItem('ridgeline.options',JSON.stringify({backend,adaptive:false,quality:'native',windSpeed:12,windDirection:'2',fps:false}))
    window.requestAnimationFrame=()=>0
  },backend)
  await page.route('https://inferno.test/**',r=>r.fulfill({path:file('fixture.html'),contentType:'text/html'}))
  await page.goto('https://inferno.test/?practice=kit')
  const snap=id=>page.screenshot({path:directory+'/'+backend+'-'+id+'.png'})
  const tick=n=>page.evaluate(n=>framesOf(n),n)
  const fire=async()=>{
    await page.keyboard.press('x')
    await page.keyboard.press('Enter')
    await page.evaluate(()=>skip(3))
  }
  const state=()=>page.evaluate(()=>{
    const {sim,view}=g,env=view.inferno.environment,d=env.damage
    return {sites:sim.environmentFx.sites.map(s=>[s.kind,s.x,s.y,s.z]),shards:d.shards.count,
      power:d.grid.count,panes:d.panes.used,particles:env.plumes.count,lights:view.inferno.lights.count,
      smoke:sim.world.smoke.length,fire:env.burning.size,secondary:window.events.filter(e=>e==='cookoff').length,
      cpu:!!view.renderer.software}
  })
  await page.evaluate(async()=>{
    window.g=testGame
    g.input.unlocked=true
    g.action('deploy')
    window.events=[]
    const event=g.view.event.bind(g.view)
    g.view.event=e=>{events.push(e.type);event(e)}
    window.framesOf=async n=>{for(let i=0;i<n;i++)await g.update(1/30,1/30)}
    // Advance several full simulation ticks before drawing each frame.
    window.skip=async n=>{
      for(let i=0;i<n;i++){
        if(i%5===0||i===n-1)await g.update(.1,.1)
        else for(let j=0;j<3;j++)g.sim.step(1/30)
      }
    }
    await framesOf(2)
  })
  await fire()
  await page.evaluate(()=>skip(21))
  const wreck=await state()
  console.log('Motor Pool',wreck)
  await snap('wreck')
  assert.equal(wreck.cpu,!gpu)
  assert(wreck.fire&&wreck.smoke&&wreck.secondary===1&&wreck.particles>0)
  if(!gpu){
    await page.evaluate(async()=>{
      for(let i=0;i<155;i++)g.sim.step(1/30)
      await framesOf(2)
    })
    const after=await state()
    assert(!after.smoke&&after.fire&&after.secondary===1)
    await snap('aftermath')
  }
  const map=JSON.parse(await readFile(file('../../ghost-studio/examples/cinder-lane.json')))
  await page.evaluate(async map=>{
    g.start(map)
    g.input.yaw=.56
    g.input.pitch=.06
    await framesOf(3)
  },map)
  await snap('before')
  await fire()
  await snap('hit')
  const hit=await state()
  console.log('Cinder Lane hit',hit)
  await page.evaluate(async()=>{
    g.input.pitch=.26
    await skip(12)
  })
  await snap('street')
  const street=await state()
  console.log('Cinder Lane',street)
  assert.deepEqual(errors,[])
  assert(street.smoke&&street.lights&&street.particles&&street.sites.some(s=>s[0]==='structure'))
  assert(street.sites.some(s=>s[0]==='flare')&&street.panes&&street.power)
  await page.evaluate(async()=>{
    g.settings.combatEffects=0
    await framesOf(2)
  })
  const reduced=await state()
  assert(reduced.smoke&&reduced.particles&&!reduced.lights)
  await page.evaluate(()=>g.restart())
  const fresh=await state()
  assert(!fresh.smoke&&!fresh.panes&&!fresh.power&&!fresh.fire&&!fresh.lights)
  assert.deepEqual(errors,[])
  console.log(backend,'secondary, wind, smoke, fire, flare, windows, power, visual setting and restart passed')
}finally{await browser.close()}
