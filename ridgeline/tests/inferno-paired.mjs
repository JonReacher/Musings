// On a shared CPU two complete serial trials can see very different load.
// Interleave equal, deterministic Crossfire segments in two isolated pages.
import {chromium} from 'playwright'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {battlefield,command} from './battlefield-scenarios.mjs'

const path=file=>fileURLToPath(new URL(file,import.meta.url))
const baseline=process.argv[2]
assert(baseline,'Pass the absolute path to a second QA HTML file')
const code=(await build({entryPoints:[path('profile-page.mjs')],format:'iife',bundle:true,write:false})).outputFiles[0].text
const scene=battlefield('battle'),options={width:960,height:540,assets:'high',backend:'worker',warmup:24,frames:144}
const inputs=Array.from({length:options.frames},(_,i)=>[command(scene.id,i),command(scene.id,i,1)])
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--disable-dev-shm-usage']})
const pages=[]
try{
  for(const file of [baseline,path('fixture.html')]){
    const page=await browser.newPage({viewport:{width:options.width,height:options.height}})
    pages.push(page)
    const cdp=await page.context().newCDPSession(page)
    await cdp.send('Emulation.setHardwareConcurrencyOverride',{hardwareConcurrency:4})
    await page.route('https://trial.test/',r=>r.fulfill({path:file,contentType:'text/html',
      headers:{'Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp'}}))
    await page.addInitScript(()=>{
      window.requestAnimationFrame=()=>0
      let seed=5830147
      Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    })
    await page.goto('https://trial.test/')
    await page.addScriptTag({content:code})
    await page.evaluate(args=>routeTest.start(args),{scene,options,inputs})
    await page.waitForFunction(()=>testGame.view.env.surface.userData.ready&&testGame.view.env.uniforms.fieldAtlas.value.userData.ready,null,{polling:25})
    await page.evaluate(()=>routeTest.warm())
  }
  for(let i=0;i<options.frames;i+=12){
    const state=[]
    for(const k of i%24?[1,0]:[0,1]){
      const page=pages[k]
      await page.bringToFront()
      state[k]=await page.evaluate(async start=>{
        await routeTest.run(start,12,true)
        const {actors,stats,rounds,status}=routeTest.capture(false)
        return {actors,stats,rounds,status}
      },i)
    }
    assert.deepEqual(state[0],state[1])
  }
  for(const [i,page] of pages.entries()){
    const times=await page.evaluate(()=>routeTest.finish().stats.map(s=>s.ms))
    times.sort((a,b)=>a-b)
    console.log(i?'Current':'Baseline',Math.round(10000*times.length/times.reduce((a,b)=>a+b,0))/10,
      'FPS, P95',times[Math.ceil(times.length*.95)-1].toFixed(1),'ms')
  }
}finally{await browser.close()}
