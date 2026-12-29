// Compare rendered pixels on a fixed camera across the three playback paths.
// Build tests/fixture.html first. Identical inputs must also survive a scene
// rebuild, including a change to only the fog, exposure or sky.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {environmentDefaults} from '../src/environment.js'

const map=JSON.parse(readFileSync(new URL('../../ghost-studio/examples/lantern-pass.json',import.meta.url)))
const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  for(const path of ['wasm','js','gpu']){
    const errors=[],page=await browser.newPage({viewport:{width:640,height:360}})
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.route('https://field.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
    await page.addInitScript(path=>{
      window.requestAnimationFrame=()=>0
      Object.defineProperty(navigator,'hardwareConcurrency',{value:8})
      if(path==='js')window.WebAssembly=undefined
    },path)
    await page.goto('https://field.test/')
    await page.evaluate(({map,defaults,path})=>{
      const g=window.g=testGame
      g.input.unlocked=true
      Object.assign(g.settings,{backend:path==='gpu'?'gpu':'cpu',quality:'native',adaptive:false,motion:false,mute:true})
      window.load=overrides=>{
        const raw={...map,environment:{...defaults,...overrides}}
        if(overrides?.legacy){raw.version=2;delete raw.environment}
        g.start(raw)
        window.v=g.view
        g.input.yaw=0;g.input.pitch=.01
      }
      window.draw=(parallel=false)=>v.render(0,g.input.sample(0),0,0,1,parallel)
      window.pixels=()=>{
        const r=v.renderer,{width:w,height:h}=v.canvas
        let pixels=r.rgb
        if(!r.software){
          pixels=new Uint32Array(w*h)
          const gl=r.getContext()
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(pixels.buffer))
          if(gl.getError())throw Error('GL error')
        }
        let sum=0,sum2=0,count=0,hash=0,warm=0
        for(let i=0;i<pixels.length;i+=7){
          const c=pixels[i],red=c&255,green=c>>8&255,blue=c>>16&255
          const gray=(red+2*green+blue)/4
          hash=(Math.imul(hash,31)+c)|0
          sum+=gray;sum2+=gray*gray;count++
          if(red>138&&red>1.4*blue&&green>76)warm++
        }
        const e=v.env
        return {light:sum/count,contrast:Math.sqrt(sum2/count-(sum/count)**2),hash,warm,
          lamps:e.night?.lights.length??null,night:g.sim.night,trees:e.cover.pines.geometry.attributes.position.count,
          ground:e.uniforms.aridTerrain.value,js:!!r.software&&!r.fast,cpu:!!r.software,
          solidCount:g.sim.world.solids.length,extent:g.sim.world.bound}
      }
    },{map,defaults:environmentDefaults,path})
    const js=source=>page.evaluate(source)
    async function frame(o={}){
      await page.evaluate(o=>window.load(o),o)
      await page.waitForFunction('v.env.surface.userData.ready&&v.env.uniforms.fieldAtlas.value.userData.ready&&v.env.cover.pines.material.uniforms.map.value.image?.width&&v.env.sky.material.uniforms.skyMap.value.image?.width',null,{polling:50})
      const f=await js('draw();draw();pixels()')
      assert.deepEqual(errors,[])
      assert.equal(f.cpu,path!=='gpu')
      assert.equal(f.js,path==='js')
      assert.equal(f.ground,false)
      assert.equal(f.extent,80)
      return f
    }
    const legacy=await frame({legacy:true}),day=await frame()
    assert.deepEqual(legacy,day)
    const dim=await frame({exposure:60})
    assert.ok(dim.light<day.light*.72)
    const near=await frame({visibility:25}),far=await frame({visibility:500})
    assert.ok(near.contrast<far.contrast,JSON.stringify({near,far}))
    const sky=await frame({sky:'desert'})
    assert.notEqual(sky.hash,day.hash)
    const open=await frame({backdrop:'open'})
    assert.ok(open.trees>0&&open.trees<day.trees)
    assert.equal(open.solidCount,day.solidCount)
    const dark=await frame({time:'night',fixtures:false})
    assert.equal(dark.lamps,0)
    const night=await frame({time:'night'})
    assert.ok(night.night&&night.lamps>10&&night.light<day.light*.56)
    assert.ok(night.light>dark.light&&night.warm>dark.warm,JSON.stringify({night,dark}))
    const fog=await frame(map.environment)
    assert.notEqual(night.hash,fog.hash)
    if(path==='wasm'&&await js('v.renderer.simd')){
      await js('draw(true)')
      await page.waitForFunction('v.renderer.background?.ready',null,{polling:50})
      await js('g.input.yaw=.02;draw(true)')
      assert.ok(await js('v.renderer.parallelFrame'))
    }
    for(const quality of ['low','medium','high','native',...(path==='gpu'?['enhanced']:[])]){
      const f=await page.evaluate(q=>{g.settings.quality=q;draw();return pixels()},quality)
      assert.equal(f.cpu,path!=='gpu')
      assert.ok(f.light>3&&f.light<day.light*.8&&f.contrast>3)
      assert.deepEqual(errors,[])
    }
    await js("g.settings.quality='native'")
    assert.deepEqual(await frame(),day,'A prior deployment should leave no visible changes')
    console.log(path,'day/night/blackout luminance',...[day,night,dark].map(f=>f.light.toFixed(1)),
      'near/far contrast',...[near,far].map(f=>f.contrast.toFixed(1)),'fixtures',night.lamps)
    await page.close()
  }
}finally{await browser.close()}
