// Render the real mixer, including the embedded banks, at 48 kHz. Step the
// listener across a doorway during an active decay and verify recovery.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap} from '../src/world.js'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    window.requestAnimationFrame=()=>0
    localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low',volume:100}))
  })
  const path=fileURLToPath(new URL('./fixture.html',import.meta.url))
  await page.route('https://inferno.test/',r=>r.fulfill({path,contentType:'text/html'}))
  await page.goto('https://inferno.test/')
  const metrics=await page.evaluate(async map=>{
    const g=testGame
    g.start(map)
    const sim=g.sim,p=sim.players[0],rate=48000,ctx=new OfflineAudioContext(2,rate*5,rate)
    const room={k:'house'}
    sim.world.roomAt=x=>x<0?room:null
    Object.assign(p,{x:0,z:0,yaw:0})
    const Audio=window.AudioContext
    window.AudioContext=function(){return ctx}
    const s=new g.sound.constructor(g)
    try{s.start()}finally{window.AudioContext=Audio}
    for(let i=0;i<400&&!(s.shouts&&s.loop&&s.buffers.muzzle&&s.buffers.ordnance);i++)
      await new Promise(resolve=>setTimeout(resolve,20))
    s.loop.stop()
    Object.defineProperty(s,'audible',{value:true})
    const b=s.battle,h=b.hearing
    const e={x:1,y:1.5,z:0}
    const ids=['snap','echo','cannon','debris','mortar','artillery']
    const played=ids.filter(id=>b.trigger('audio.'+id,e)).length
    b.events([{...e,type:'blast',kind:'armor'}],sim,p)
    const triggered=h.until
    const tone=h.tone
    b.events([{...e,type:'blast',kind:'grenade'}],sim,p)
    const once=tone===h.tone&&h.until===triggered
    const voice=s.line(0,1,.75,{at:e,pan:1,shout:'friendly.engage'})
    for(let i=0;i<5;i++)s.cue('lmg',.82,{pan:1,delay:.06+i*.077,priority:2})
    const early=ctx.suspend(.21),late=ctx.suspend(3.1),inside=ctx.suspend(3.55),outside=ctx.suspend(3.95)
    const rendered=ctx.startRendering()
    await early
    const impact=[h.filter.frequency.value,h.volume.gain.value,h.ring.gain.value]
    await ctx.resume()
    await late
    const restored=[h.filter.frequency.value,h.volume.gain.value]
    const right=b.trigger('audio.artillery',e)
    const v=Array.from(s.voices).find(v=>v.source===right)
    p.x=-.1
    s.frame(p,1/30)
    const interior=s.cue('carbine',.75,{at:{x:-2,z:0},pan:-1,cutoff:9900})
    const clear=Array.from(s.voices).find(v=>v.source===interior).frequency.value
    await ctx.resume()
    await inside
    const damp=v.gain.value/v.level
    p.x=0
    s.frame(p,1/30)
    await ctx.resume()
    await outside
    const dry=v.gain.value/v.level
    g.settings.blastHearing=false;s.set()
    const disabled=!b.trigger('audio.concussion',e)
    g.settings.weaponVolume=0;s.set()
    const reset=!s.voices.size&&!b.machines.voices.size&&!b.trigger('audio.snap',e)
    await ctx.resume()
    const buf=await rendered
    const measure=i=>{
      let peak=0,total=0
      for(const x of buf.getChannelData(i).subarray(0,rate)){peak=Math.max(peak,Math.abs(x));total+=x*x}
      return [peak,Math.sqrt(total/rate)]
    }
    return {played,bank:voice?.buffer===s.shoutBank,once,triggered,impact,restored,clear,damp,dry,
      disabled,reset,cache:s.samples.size,left:measure(0),right:measure(1)}
  },emptyMap())
  console.log(metrics)
  const {played,bank,once,triggered,impact,restored,clear,damp,dry,disabled,reset,cache,left,right}=metrics
  assert(played===6&&cache===6&&bank&&once&&triggered>2)
  assert(impact[0]<900&&impact[1]<.55&&impact[2]>.01)
  assert.deepEqual(restored,[24000,1])
  assert(clear===9900&&Math.abs(damp-.56)<.01&&dry>.99)
  assert(disabled&&reset&&right[0]<.95&&left[0]<.95&&right[1]>.02&&right[1]>left[1])
  assert.deepEqual(errors,[])
}finally{await browser.close()}
