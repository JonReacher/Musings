// Run after npm run build:qa. Let a real battle drive the Part 1 presentation
// hooks. Render every tenth tick, preserving all queued contacts and cues.
import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const backend=process.argv.includes('--gpu')?'gpu':'cpu'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']})
try{
  const page=await browser.newPage({viewport:{width:960,height:540}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,240))})
  await page.addInitScript(backend=>{
    localStorage['ridgeline.options']=JSON.stringify({backend,adaptive:false,quality:'low',volume:80,mute:false,assetQuality:'basic'})
    window.requestAnimationFrame=()=>0
  },backend)
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://inferno.test/**',route=>route.fulfill({path,contentType:'text/html'}))
  await page.goto('https://inferno.test/?mission=inferno&time=night')
  const metrics=await page.evaluate(async()=>{
    const g=testGame
    g.sound.start()
    g.input.unlocked=true
    g.night=true
    g.action('deploy')
    const {view:v,sim:s,sound}=g,fx=v.inferno,env=fx.environment
    await sound.ctx.resume()
    const m={reason:v.renderer.fallbackReason,seed:s.battlefield.seed,cpu:!!v.renderer.software,pressure:0,pan:0,fire:0,smoke:0,
      lights:0,traces:0,impacts:0,flames:0,damage:0,voices:0,contacts:0,marks:0}
    const add=id=>m[id]=(m[id]||0)+1
    const trigger=fx.trigger.bind(fx)
    fx.trigger=(id,e,scale)=>{
      const result=trigger(id,e,scale)
      if(result)add(id)
      return result
    }
    const sample=sound.sample.bind(sound)
    sound.sample=(id,...args)=>{
      const source=sample(id,...args)
      if(source&&id.startsWith('audio.'))add(id)
      return source
    }
    const event=v.event.bind(v)
    v.event=e=>{
      event(e)
      if(e.type==='battle'){
        add(e.event)
        if(e.event==='vehicle.round'&&e.solid)m.contacts++
      }
      if(e.type==='impact'&&e.solid&&e.id==null)m.impacts++
      if(e.type==='blast'&&v.feedback.pressure>m.pressure){
        m.pressure=v.feedback.pressure
        m.pan=v.feedback.pan
      }
    }
    for(let i=0;i<110;i++){
      for(let j=0;j<8;j++)s.step(1/30)
      await g.update(2/30,2/30)
      m.traces=Math.max(m.traces,v.effects.traces.geometry.instanceCount)
      m.smoke=Math.max(m.smoke,s.world.smoke.length)
      m.fire=Math.max(m.fire,s.environmentFx.sites.filter(e=>e.kind==='wreck'||e.kind==='structure').length)
      m.flames=Math.max(m.flames,env.plumes.count)
      m.lights=Math.max(m.lights,fx.lights.count)
      m.damage=Math.max(m.damage,env.damage.grid.count)
      m.marks=Math.max(m.marks,fx.marks.scars.used)
      m.voices=Math.max(m.voices,sound.voices.size)
    }
    return {...m,shots:s.stats.shots,status:s.status,stats:s.battlefield.stats}
  })
  console.log(backend,metrics)
  assert.deepEqual(errors,[])
  assert.equal(metrics.cpu,backend==='cpu')
  assert.equal(metrics.shots,0)
  assert.equal(metrics.status,'live')
  assert.equal(metrics.impacts,metrics.contacts)
  for(const key of ['combat.muzzle','combat.round','combat.blast','vehicle.fire','vehicle.hit','vehicle.loss',
    'vehicle.round','audio.cannon','audio.mortar','audio.artillery','traces','contacts','lights','smoke','fire',
    'flames','marks','voices','pressure'])assert(metrics[key]>0,key)
  assert(metrics.pan!==0&&Math.abs(metrics.pan)<=1)
  assert(metrics.stats.impacts.mortar&&metrics.stats.impacts.artillery&&metrics.stats.vehicles.tank)
}finally{await browser.close()}
