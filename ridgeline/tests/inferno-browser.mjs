// Exercise real equipment and input in the QA build, and smoke-test Pages
// separately against the bytes in the checked-in releases.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {readFile,mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import cues from '../assets/weapon-cues.json' with {type:'json'}
const file=name=>fileURLToPath(new URL(name,import.meta.url))
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
const folder=process.env.INFERNO_OUT||'reports/inferno'
await mkdir(folder,{recursive:true})
const release=process.argv.includes('--release')
const live=release||process.argv.includes('--live'),gpu=process.argv.includes('--gpu')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  const page=await browser.newPage({viewport:{width:1024,height:576}})
  page.setDefaultTimeout(90000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,400))})
  const snap=name=>page.screenshot({path:folder+'/'+(live?'live-':gpu?'gpu-':'cpu-')+name+'.png'})
  await page.addInitScript(({live,gpu})=>{
    localStorage.setItem('ridgeline.squad',JSON.stringify(['engineer','rifleman','support','recon','engineer']))
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:gpu?'gpu':'cpu',adaptive:false,quality:'native',fps:false}))
    if(!live)window.requestAnimationFrame=()=>0
    // Inspect real Web Audio start calls without changing their routing.
    window.sfx=[]
    const start=AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start=function(...args){
      if(this.buffer&&sfx.length<250)sfx.push([this.buffer.sampleRate,this.buffer.duration,this.loop,args[1],args[2]])
      return start.apply(this,args)
    }
    window.labels=[]
    const draw=CanvasRenderingContext2D.prototype.fillText
    CanvasRenderingContext2D.prototype.fillText=function(text,...args){
      if(this.canvas.id==='hud'&&labels.length<5000)labels.push(String(text))
      return draw.call(this,text,...args)
    }
  },{live,gpu})
  if(live){
    const base='https://jonragland.com/'
    for(const [name,path] of [['ghost-studio','../../ghost-studio/index.html'],['ridgeline','../index.html']]){
      const wanted=hash(await readFile(file(path)))
      const url=base+name+'/?'+(name==='ridgeline'?'practice=kit&':'')+'rev='+wanted.slice(0,12)
      // Headless Chromium may lack the host CA. Use the verified system
      // connection and pass the actual published bytes into Chromium.
      const served=release?new Response(await readFile(file(path))):await fetch(url,{cache:'no-store'})
      assert.equal(served.status,200)
      const html=Buffer.from(await served.arrayBuffer())
      assert.equal(hash(html),wanted,name+' deployment')
      await page.route(url,route=>route.fulfill({body:html,contentType:'text/html; charset=utf-8'}))
      const response=await page.goto(url)
      assert.equal(response.status(),200)
      console.log(name,wanted)
      if(name==='ghost-studio')await page.waitForSelector('#app[data-screen="editor"]')
    }
    await page.locator('[data-do=deploy]').click()
    await page.waitForSelector('#app[data-screen="game"]')
    await page.waitForFunction(()=>labels.length>8)
    await page.keyboard.press('x')
    await page.keyboard.press('Enter')
    await page.waitForFunction(()=>labels.some(s=>s.toLowerCase().includes('disabled')))
    await snap('motor-pool')
    // The truck plays its long wreck cue first. A delayed, smaller
    // secondary uses the pressure cue. Wait on actual audio starts.
    await page.waitForFunction(({wreck,pressure})=>{
      const start=sfx.findIndex(voice=>voice[4]===wreck)
      return start>=0&&sfx.slice(start+1).some(voice=>voice[4]===pressure)
    },{wreck:cues.wreck[2]/1000,pressure:cues.pressure[2]/1000})
    await snap('secondary')
    console.log('Live wreck and delayed pressure cues started in sequence')
    await page.keyboard.down('w')
    await page.keyboard.down('Enter')
    await page.waitForTimeout(1100)
    await page.keyboard.up('Enter')
    await page.keyboard.up('w')
    const audio=await page.evaluate(()=>({
      machines:sfx.some(([rate,duration,loop])=>loop&&rate===16000),
      ordnance:sfx.some(([rate,duration,loop])=>!loop&&rate===22050),
      samples:sfx.length
    }))
    console.log('Live audio',audio)
    assert(audio.machines&&audio.ordnance)
    await page.keyboard.press('p')
    await page.waitForSelector('#app[data-screen="pause"]')
    console.log('Live Motor Pool deployed, disabled a truck, fired, moved and paused')
  }else{
    await page.route('https://inferno.test/**',route=>route.fulfill({path:file('fixture.html'),contentType:'text/html'}))
    await page.goto('https://inferno.test/?practice=kit')
    await page.evaluate(async()=>{
      window.g=testGame
      g.input.unlocked=true
      g.action('deploy')
      window.framesOf=async n=>{for(let i=0;i<n;i++)await g.update(1/30,1/30)}
      await framesOf(2)
    })
    assert.deepEqual(errors,[])
    const tick=n=>page.evaluate(n=>framesOf(n),n)
    await page.keyboard.press('x')
    await page.keyboard.press('Enter')
    await tick(4)
    assert.equal(await page.evaluate(()=>g.sim.shells.length),1)
    await snap('launch')
    await tick(6)
    const blast=await page.evaluate(()=>({
      disabled:g.sim.vehicles.some(v=>v.integrity===0),
      particles:g.view.effects.cloud.geometry.instanceCount,light:g.view.inferno.lights.count,
      ring:g.view.inferno.lights.waveCount,software:!!g.view.renderer.software
    }))
    console.log('Motor Pool',blast)
    assert.deepEqual(errors,[])
    assert(blast.disabled&&blast.particles>=20&&blast.ring>0&&blast.light>0)
    assert.equal(blast.software,!gpu)
    await snap('blast')
    if(!gpu){
      const sound=await page.evaluate(()=>({
        // The stopped frame clock lets machine voices expire after 740 ms
        // of real time. Inspect actual Web Audio starts as in the live run.
        loops:sfx.filter(([rate,,loop])=>loop&&rate===16000),
        samples:[...g.sound.samples.keys()]
      }))
      console.log('Motor Pool sounds',sound)
      assert(sound.loops.length&&sound.samples.includes('audio.artillery'))
    }
    await tick(9)
    await snap('plume')
    await page.evaluate(()=>{g.restart()})
    assert.equal(await page.evaluate(()=>g.view.inferno.lights.active||g.view.effects.bursts.count),0)
    if(!gpu){
      const map=JSON.parse(await readFile(file('../../ghost-studio/examples/cinder-lane.json')))
      const before=await page.evaluate(async map=>{
        g.start(map)
        await framesOf(2)
        return g.sim.players[0].z
      },map)
      await page.keyboard.down('w')
      await page.keyboard.down('Enter')
      await tick(34)
      await page.keyboard.up('Enter')
      await page.keyboard.up('w')
      await snap('cinder')
      assert(await page.evaluate(z=>g.sim.players[0].z!==z&&g.sim.night&&g.sim.stats.shots>1,before))
      await page.keyboard.press('Tab')
      assert.equal(await page.evaluate(()=>g.screen),'map')
      await tick(3)
      await page.keyboard.press('Tab')
      assert.equal(await page.evaluate(()=>g.screen),'game')
      assert.equal(await page.evaluate(()=>g.view.effects.rounds.count+g.view.inferno.lights.count),0)
      console.log('Cinder Lane movement, shooting, tactical map and resume passed')
    }
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
