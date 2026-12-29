// Build fixture.html with --qa. Use a small, moonlit street so that the
// blacked-out scene has no other warm emitters to mask a missing fire pass.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap,item} from '../src/world.js'
import {STREAK} from '../src/embers.js'
import {environmentDefaults} from '../src/environment.js'
import {theaterDefaults} from '../src/theater.js'

const map={...emptyMap(),version:4,environment:{...environmentDefaults,time:'night',fixtures:false},
  theater:{...theaterDefaults,region:'europe',roads:'broken',skyline:true},
  landform:{size:160,base:'flat',seed:51,relief:80},roads:[[{x:0,z:55},{x:0,z:5},{x:0,z:-40}]]}
map.items[0]=item('alpha',0,14)
map.items.push(item('blaze',-.8,5,0,1.3),item('lampPost',-3.6,7),item('terraceRuin',-10,4))
const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  for(const path of ['wasm','js','gpu']){
    const page=await browser.newPage({viewport:{width:640,height:360}}),errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.route('https://fire.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
    await page.addInitScript(path=>{
      window.requestAnimationFrame=()=>0
      Object.defineProperty(navigator,'hardwareConcurrency',{value:8})
      if(path==='js')window.WebAssembly=undefined
    },path)
    await page.goto('https://fire.test/')
    await page.evaluate(({path,map})=>{
      const g=window.g=testGame
      g.input.unlocked=true
      Object.assign(g.settings,{backend:path==='gpu'?'gpu':'cpu',quality:'native',adaptive:false,motion:false,mute:true})
      window.deploy=(fire,fixtures=false,time='night')=>{
        g.start({...map,theater:{...map.theater,fire},environment:{...map.environment,fixtures,time}})
        window.v=g.view
        g.input.yaw=0;g.input.pitch=.09;v.clock=1.75
      }
      window.draw=(parallel=false)=>v.render(0,g.input.sample(0),0,0,1,parallel)
      window.sample=(image=false)=>{
        const r=v.renderer,{width:w,height:h}=v.canvas
        let pixels=r.rgb
        if(!r.software){
          const gl=r.getContext()
          pixels=new Uint32Array(w*h)
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(pixels.buffer))
          if(gl.getError())throw Error('WebGL error')
        }
        if(image)return pixels.slice()
        let hash=0,warm=0,hot=0
        for(let i=0;i<pixels.length;i+=3){
          const c=pixels[i],red=c&255,green=c>>8&255,blue=c>>16&255
          if(red>158&&green>55&&red>blue*2)warm++
          if(red>230&&red===green&&red===blue)hot++
          hash=(Math.imul(hash,31)+c)|0
        }
        return {hash,warm,hot,quality:v.quality,path:r.software?r.fast?'wasm':'js':'gpu',
          lamps:v.env.night?.lights.length??0,sites:v.env.fire?.sites.length??0}
      }
    },{path,map})
    const run=source=>page.evaluate(source)
    await run("deploy('off')")
    await page.waitForFunction('v.env.surface.userData.ready&&v.env.uniforms.fieldAtlas.value.userData.ready&&v.env.cover.pines.material.uniforms.map.value.image?.width&&v.env.sky.material.uniforms.skyMap.value.image?.width',null,{polling:50})
    const off=await run('draw();draw();sample()')
    assert.equal(off.sites,0)
    const fire=await run("deploy('night');draw();draw();sample()")
    assert.equal(fire.path,path)
    assert.equal(fire.lamps,0)
    assert.equal(fire.sites,1)
    assert(fire.warm>off.warm+250,JSON.stringify({off,fire}))
    assert.notEqual((await run('v.clock+=.4;draw();sample()')).warm,fire.warm)
    assert.equal((await run('v.clock=1.75;draw();sample()')).warm,fire.warm)
    if(path==='wasm'&&await run('v.renderer.simd')){
      await run('draw(true)')
      await page.waitForFunction('v.renderer.background?.ready',null,{polling:50})
      await run('g.input.yaw=.018;draw(true)')
      assert(await run('v.renderer.parallelFrame'))
      const split=await run('sample()')
      assert.deepEqual(await run("v.renderer.lastCam='';draw();sample()"),split)
      const verified=await page.evaluate(async()=>{
        const r=v.renderer,bg=r.background,send=bg.send.bind(bg)
        let jobs=0,dropped=false
        bg.send=(data,transfer)=>{
          if(data.moon&&data.fire){
            jobs++
            if(data.updates.length)throw Error('Reuploaded static light field')
          }
          return send(data,transfer)
        }
        async function compare(vision,yaw){
          v.vision=vision;g.input.yaw=yaw
          r.previousKey='turn';r.lastCam='';r.moving=true
          await draw(true)
          const rgb=r.rgb.slice(),depth=r.depth.slice()
          r.previousKey='turn';r.lastCam='';r.moving=true
          r.clear(vision)
          r.renderScene(v,false)
          for(let i=0;i<rgb.length;i++){
            if(rgb[i]!==r.rgb[i]||depth[i]!==r.depth[i])throw Error('Light split mismatch at '+[vision,yaw,i])
          }
        }
        await compare(0,-.14)
        await compare(1,.02)
        await compare(2,.07)
        // Drop only the lighting reply. Redraw the unlit rows locally
        // without applying flicker or exposure twice to the other half.
        const accept=bg.worker.onmessage
        bg.worker.onmessage=e=>{
          if(e.data.packet&&e.data.work===undefined){dropped=true;return}
          accept(e)
        }
        await compare(0,.06)
        return {jobs,dropped,closed:!bg.ready}
      })
      assert.deepEqual(verified,{jobs:3,dropped:true,closed:true})
    }
    for(const quality of path==='gpu'?['low','enhanced']:['low']){
      const frame=await page.evaluate(q=>{g.settings.quality=q;draw();return sample()},quality)
      assert.equal(frame.path,path)
      assert.equal(frame.quality,quality)
      assert(frame.warm>250)
    }
    // Hold every other particle fixed and blank just the stroke gains.
    // This catches a missing shader branch even if the flame is visible.
    const trails=await page.evaluate(streak=>{
      const fire=v.env.fire,prepare=fire.prepare
      const pitch=g.input.pitch,original=v.vision
      let mute=false,projected=0
      fire.prepare=function(...args){
        prepare.apply(this,args)
        projected=0
        for(let i=0;i<this.count*12;i+=12)if(this.particles[i+5]===streak){
          projected++
          if(mute)this.particles[i+6]=0
        }
      }
      try{
        g.input.pitch=.27
        return [0,1,2].map(vision=>{
          v.vision=vision
          mute=false;draw();const on=sample(true)
          mute=true;draw();const off=sample(true)
          let light=0
          for(let i=0;i<on.length;i++)if(on[i]!==off[i])light++
          return [projected,light]
        })
      }finally{delete fire.prepare;g.input.pitch=pitch;v.vision=original}
    },STREAK)
    assert(trails[0][0]>10&&trails[0][1]>25,JSON.stringify(trails))
    assert(trails[1][0]>10&&trails[1][1]>10,JSON.stringify(trails))
    assert.deepEqual(trails[2],[0,0])
    console.log(path,'ember strokes and changed pixels, normal / night vision / thermal',trails)
    const thermal=await run('v.vision=2;draw();sample()')
    assert.equal(thermal.warm,0)
    assert(thermal.hot>60,JSON.stringify(thermal))
    const powered=await run("deploy('night',true);draw();sample()")
    assert(powered.lamps>0&&powered.sites===1)
    const day=await run("deploy('night',true,'day');draw();sample()")
    assert.equal(day.sites,0)
    const burning=await run("deploy('always',true,'day');draw();sample()")
    assert(burning.sites===1&&burning.hash!==day.hash&&burning.path===path)
    assert.deepEqual(errors,[])
    console.log(path,'warm samples without/with fire',off.warm,fire.warm,'thermal hot',thermal.hot)
    await page.close()
  }
}finally{await browser.close()}
