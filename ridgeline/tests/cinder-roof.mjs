// Run with the QA build. Use real fixed-step input to climb South Battery,
// then render samples throughout a hands-off battle. This is not an FPS test.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const seconds=Number(process.env.SECONDS_TO_WATCH||310)
// Seed 47 can finish the hold in under three minutes. Use the profile
// seed to keep the full five-minute observation and survival check.
const seed=Number(process.env.SEED||7)
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage','--enable-precise-memory-info','--autoplay-policy=no-user-gesture-required','--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.addInitScript(gpu=>{
    localStorage['ridgeline.options']=JSON.stringify({backend:gpu?'gpu':'cpu',quality:'low',assetQuality:'basic',mute:false})
    window.requestAnimationFrame=()=>0
  },process.argv.includes('--gpu'))
  const url='https://cinder.test/?mission=cinder-inferno'
  await page.route(url,r=>r.fulfill({path:fileURLToPath(new URL('fixture.html',import.meta.url)),contentType:'text/html'}))
  await page.goto(url)
  await page.evaluate(async seed=>{
    const g=testGame
    g.sound.start()
    g.input.unlocked=true
    // The battle seed is drawn on deployment. All later rolls are the
    // engine's independent streams and every projectile is still simulated.
    const rand=Math.random
    try{Math.random=()=>seed/4294967296;g.action('deploy')}finally{Math.random=rand}
    const {sim:s,view:v}=g,p=s.players[0]
    await g.sound.ctx.resume()
    const roof={x:0,z:60}
    for(const q of s.world.nav.path(p,roof)){
      let attempts=0
      while(Math.hypot(p.x-q.x,p.z-q.z)>.12){
        if(++attempts>400)throw Error('Blocked rooftop approach')
        s.inputs[0].yaw=Math.atan2(q.x-p.x,p.z-q.z)
        s.inputs[0].z=1
        s.step(1/30)
      }
    }
    s.inputs[0].z=0
    g.input.yaw=0;g.input.pitch=-.072
    if(s.world.height(p.x,p.z)<4.75)throw Error('Did not reach the roof')
    window.peak={voices:0,tracers:0,particles:0,lights:0,smoke:0,scars:0,plumes:0,infantry:0,vehicles:0}
    window.sample=async until=>{
      const b=s.battlefield,fx=v.inferno
      while(s.status==='live'&&s.time<until){
        for(let i=0;i<14;i++)s.step(1/30)
        await g.update(1/30,1/30)
        const observed={voices:g.sound.voices.size,tracers:v.effects.traces.geometry.instanceCount,
          particles:v.effects.cloud.geometry.instanceCount,lights:fx.lights.count,smoke:s.world.smoke.length,
          scars:fx.marks.scars.used,plumes:fx.environment.plumes.count,
          infantry:s.territory.active[0]+s.territory.active[1],vehicles:b.vehicles.filter(u=>u.active&&u.hp).length}
        for(const k in observed)peak[k]=Math.max(peak[k],observed[k])
      }
      return {seed:b.seed,status:s.status,at:s.time,standing:p.hp,shots:s.stats.shots,peak,counts:s.territory.counts,
        stock:s.territory.reserves,heapMiB:Math.round(performance.memory.usedJSHeapSize/1048576),stats:b.stats}
    }
  },seed)
  let result
  for(const mark of [...new Set([12,55,150,seconds].filter(t=>t<=seconds))]){
    result=await page.evaluate(t=>sample(t),mark)
    console.log(JSON.stringify(result))
    if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'-'+mark+'.png'})
    if(result.status!=='live')break
  }
  assert.deepEqual(errors,[])
  assert.equal(result.shots,0)
  assert.ok(result.stats.shots.every(n=>n>0))
  if(seconds>=310){
    assert.ok(result.standing>0&&result.at>=310,'The commander did not survive five minutes on the roof')
  }
  if(seconds>=60){
    assert.ok(result.stats.waves.every(n=>n>0))
    assert.ok(result.peak.voices&&result.peak.tracers&&result.peak.particles)
    assert.ok(result.stats.vehicles.tank&&result.stats.impacts.mortar)
  }
}finally{await browser.close()}
