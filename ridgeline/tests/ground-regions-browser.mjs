// Run against tests/fixture.html from build.mjs --qa. A fixed seed, camera,
// elevation and roster isolate changes to the rendering from the scenario.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {emptyMap,item} from '../src/world.js'
import {environmentDefaults} from '../src/environment.js'
import {regionNames,theaterDefaults} from '../src/theater.js'

const map={...emptyMap(),version:4,environment:{...environmentDefaults,backdrop:'open'},
  theater:theaterDefaults,landform:{size:160,base:'flat',seed:511,relief:80}}
map.items[0]=item('alpha',0,35)
map.items.push(item('fir',10,21),item('fir',-12,16),item('bush',6,22))
const roads=[[{x:0,z:76},{x:0,z:8},{x:33,z:-40}],[{x:-66,z:14},{x:66,z:14}]]
const regions=Object.keys(regionNames).filter(r=>r!=='classic')

// Point straight down at open turf. At 640 × 360 and this altitude the
// previous six-metre texture period covered about 200 px. Differences
// across three pixels isolate grain from light and moisture changes.
function turfDetail(){
  const {camera,gun,renderer:r,canvas,env:{cover}}=v
  const {width:w,height:h}=canvas,observer=camera.clone(),visible=cover.grass.visible
  observer.updateMatrixWorld=function(force){
    this.position.set(54.91,8.333,41.71)
    this.rotation.set(-Math.PI/2,0,0,'YXZ')
    camera.updateMatrixWorld.call(this,force)
  }
  const gunVisibility=Object.getOwnPropertyDescriptor(gun,'visible')
  try{
    v.camera=observer
    Object.defineProperty(gun,'visible',{get:()=>false,set(){},configurable:true})
    cover.grass.visible=false
    draw()
    let pixels=r.rgb
    if(!r.software){
      const gl=r.getContext()
      pixels=new Uint32Array(w*h)
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(pixels.buffer))
      if(gl.getError())throw Error('GL error')
    }
    const light=c=>((c&255)+2*(c>>8&255)+(c>>16&255))*.25
    const diff=new Float32Array(pixels.length)
    let energy=0,peak=0,shift=0
    for(let i=0;i<w*h-3;i++){
      diff[i]=light(pixels[i])-light(pixels[i+3])
      if(i%w<w-3)energy+=diff[i]**2
    }
    // Probe both axes. Skip nearby offsets where blades still overlap.
    for(const horizontal of [true,false])for(let n=40;n<=248;n++){
      const dx=horizontal?n:0,dy=horizontal?0:n
      let aa=0,bb=0,ab=0
      for(let y=0;y<h-dy;y+=4)for(let x=0;x<w-dx-3;x+=4){
        const a=diff[y*w+x],b=diff[(y+dy)*w+x+dx]
        aa+=a*a;bb+=b*b;ab+=a*b
      }
      const repeat=ab/Math.sqrt(aa*bb)
      if(repeat>peak){peak=repeat;shift=[dx,dy]}
    }
    return {rms:Math.sqrt(energy/((w-3)*h)),peak,shift}
  }finally{
    v.camera=camera
    Object.defineProperty(gun,'visible',gunVisibility)
    cover.grass.visible=visible
  }
}

const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  for(const path of ['wasm','js','gpu']){
    const errors=[],page=await browser.newPage({viewport:{width:640,height:360}})
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.route('https://ground.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
    await page.addInitScript(path=>{
      window.requestAnimationFrame=()=>0
      Object.defineProperty(navigator,'hardwareConcurrency',{value:8})
      if(path==='js')window.WebAssembly=undefined
    },path)
    await page.goto('https://ground.test/')
    await page.evaluate(({path,map,roads})=>{
      const g=window.g=testGame
      g.input.unlocked=true
      Object.assign(g.settings,{backend:path==='gpu'?'gpu':'cpu',quality:'native',adaptive:false,motion:false,mute:true})
      window.load=({legacy,earth,shore,grove,lake,region='classic',street,detail='high',assetQuality='high',sky='alpine',backdrop='open',grass=100})=>{
        g.settings.assetQuality=assetQuality
        const raw={...structuredClone(map),roads:street?roads:[]}
        raw.environment={...map.environment,sky,backdrop}
        raw.theater={...map.theater,region,roads:street||'trail',detail}
        raw.landform.grassDensity=grass
        if(lake){
          raw.landform.size=512
          raw.landform.waterBodies=[{kind:'lake',x:0,z:13,radius:23,seed:443,level:-.32}]
        }
        if(legacy){raw.version=3;delete raw.theater}
        if(earth)raw.items.push({k:'crater',x:0,z:29,s:.87,r:0},{k:'redoubt',x:0,z:17,s:.74,r:0})
        if(grove)raw.items.push({k:'hedge',x:0,z:27,s:1,r:1},{k:'oak',x:7,z:25,s:1,r:0},{k:'poplar',x:-8,z:27,s:1,r:3})
        if(shore)raw.items[0].z=-70
        g.start(raw)
        window.v=g.view
        g.input.yaw=0;g.input.pitch=shore?-.04:-.26
      }
      window.draw=(parallel=false)=>v.render(0,g.input.sample(0),0,0,1,parallel)
      window.observe=(x,z,parallel=false)=>{
        // Freeze the observer before culling. Leave the actors where they
        // were so two different cameras can share the same simulation.
        const cam=v.camera,update=cam.updateMatrixWorld
        cam.updateMatrixWorld=function(force){
          this.position.set(x,1.72,z)
          this.rotation.set(-.19,0,0,'YXZ')
          update.call(this,force)
        }
        try{return draw(parallel)}finally{cam.updateMatrixWorld=update}
      }
      window.pixels=()=>{
        const r=v.renderer,{width:w,height:h}=v.canvas
        let pixels=r.rgb
        if(!r.software){
          pixels=new Uint32Array(w*h)
          const gl=r.getContext()
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(pixels.buffer))
          if(gl.getError())throw Error('GL error')
        }
        let hash=0,upper=0,sum=0,n=0,blue=0
        for(let y=0;y<h;y++){
          const row=r.software?y:h-y-1
          for(let x=0;x<w;x++){
            const c=pixels[row*w+x],red=c&255,green=c>>8&255,b=c>>16&255
            // The split rasterizer starts by handing the upper half of
            // the image to its worker. Sample the road on both sides.
            if(x>.38*w&&x<.56*w&&y>.4*h&&y<.47*h)upper=(Math.imul(upper,31)+c)|0
            if(y>.47*h&&y<.55*h&&b>red+29&&green>red+19)blue++
            if(x>.36*w&&x<.54*w&&y>.54*h&&y<.68*h){
              hash=(Math.imul(hash,31)+c)|0
              sum+=(red+2*green+b)/4;n++
            }
          }
        }
        const e=v.env,world=g.sim.world
        return {hash,upper,mean:sum/n,blue,arid:e.uniforms.aridTerrain.value,
          js:!!r.software&&!r.fast,cpu:!!r.software,mode:r.fieldMode,
          trees:e.cover.pines.geometry.attributes.position.count,
          grass:e.cover.grass.children.reduce((n,t)=>n+(t.visible?t.geometry.drawRange.count:0),0),
          solids:world.solids.length,ground:[world.height(0,29),world.height(0,17)],
          extent:world.bound}
      }
    },{path,map,roads})
    const js=source=>page.evaluate(source)
    async function frame(options={}){
      await page.evaluate(o=>window.load(o),options)
      await page.waitForFunction('v.env.surface.userData.ready&&v.env.uniforms.fieldAtlas.value.userData.ready&&v.env.cover.pines.material.uniforms.map.value.image?.width&&v.env.sky.material.uniforms.skyMap.value.image?.width&&v.env.terrain.material.uniforms.ground.value.image?.width',null,{polling:50})
      const frame=await js('draw();draw();pixels()')
      assert.deepEqual(errors,[])
      assert.equal(frame.cpu,path!=='gpu')
      assert.equal(frame.js,path==='js')
      assert.equal(frame.arid,false)
      assert.equal(frame.extent,options.lake?256:80)
      assert.ok(frame.mean>5)
      if(path!=='gpu')assert.equal(frame.mode,options.street?2:1)
      return frame
    }
    const legacy=await frame({legacy:true}),original=await frame()
    assert.deepEqual(legacy,original)
    const local={}
    for(const region of regions){
      const f=local[region]=await frame({region})
      assert.equal(f.trees,original.trees)
      assert.equal(f.solids,original.solids)
      assert.deepEqual(f.ground,original.ground)
    }
    assert.equal(new Set(regions.map(r=>local[r].hash)).size,regions.length)
    assert.ok(local.snow.mean>local.forest.mean*1.5&&local.desert.mean>local.industry.mean)
    assert.ok(local.forest.grass>local.snow.grass&&local.tropical.grass>local.desert.grass)
    const basic=await frame({region:'tropical',detail:'basic'})
    assert.ok(basic.grass<local.tropical.grass&&basic.solids===local.tropical.solids)
    // One bush, an odd hedge count, an oak and a poplar. Keep the map
    // decoration fixed across the two card sets and check culled indices.
    const groves=[]
    for(const [assetQuality,cards] of [['basic',4+12+24+24],['high',4+20+32+32]]){
      const grove=await frame({region:'country',grove:true,assetQuality})
      assert.equal(await js('v.env.assetQuality'),assetQuality)
      assert.ok(grove.solids>local.country.solids)
      const buffer=await js('v.env.cover.scrub.geometry.index.count')
      assert.equal(buffer,6*cards)
      assert.ok(await js(`(()=>{
        const {index,attributes,drawRange}=v.env.cover.scrub.geometry
        return drawRange.count<=index.count&&index.array.every(i=>i<attributes.position.count)
      })()`))
      groves.push(grove)
    }
    assert.equal(groves[0].solids,groves[1].solids)
    assert.deepEqual(groves[0].ground,groves[1].ground)
    const coast=await frame({region:'coast',shore:true,backdrop:'pines',sky:'desert'})
    assert.ok(coast.blue>640,JSON.stringify(coast))
    assert.ok(coast.trees>original.trees)
    const town={region:'europe'}
    const setts=await frame({...town,street:'cobbles'})
    const paved=await frame({...town,street:'paved'})
    const broken=await frame({...town,street:'broken'})
    assert.equal(new Set([setts,paved,broken,local.europe].map(f=>f.hash)).size,4)
    assert.ok(setts.mean>paved.mean,JSON.stringify({setts,paved}))
    assert.equal(paved.solids,original.solids)
    assert.deepEqual(paved.ground,original.ground)
    if(path==='wasm'&&await js('v.renderer.simd')){
      await js('draw(true)')
      await page.waitForFunction('v.renderer.background?.ready',null,{polling:50})
      await js('g.input.yaw=.02;draw(true)')
      assert.ok(await js('v.renderer.parallelFrame'))
      const worker=await js('pixels()')
      const single=await js("v.renderer.lastCam='';draw();pixels()")
      assert.equal(worker.upper,single.upper)
      assert.equal(worker.hash,single.hash)
    }
    const pit=await frame({...town,street:'broken',earth:true})
    assert.ok(pit.ground[0]<0&&pit.ground[1]>0)
    assert.notEqual(pit.hash,broken.hash)
    // Exercise changing grass buffers on a large field and both sides
    // of the worker split with water visible. Cover is visual only.
    const off=await frame({region:'forest',grass:0})
    assert.equal(off.grass,0)
    assert.equal(off.solids,local.forest.solids)
    const detail=await page.evaluate(turfDetail)
    assert.ok(detail.rms>1.5,'Missing fine ground detail '+JSON.stringify(detail))
    assert.ok(detail.peak<.25,'Repeating ground grain '+JSON.stringify(detail))
    console.log(path,'forest grain',detail)
    const lake=await frame({region:'forest',lake:true,grass:150})
    assert.ok(lake.ground[1]<-.5)
    assert.notEqual(lake.hash,local.forest.hash)
    assert.ok(await js('v.env.scenery.some(m=>m.userData.water&&m.visible)'))
    // Read the WebGL back buffer in the same task, before presentation.
    const bank=await js('observe(0,35);pixels()')
    const far=await js('observe(-180,180);pixels()')
    assert.ok(far.grass>0&&far.hash!==bank.hash,JSON.stringify({bank,far}))
    assert.deepEqual(await js('observe(0,35);pixels()'),bank,'returning to the lake must restore the original tufts')
    if(path==='wasm'&&await js('v.renderer.simd')){
      await js('observe(0,35,true)')
      await page.waitForFunction('v.renderer.background?.ready',null,{polling:50})
      for(const pos of ['165,185','0,35','-180,180']){
        await js('observe('+pos+',true)')
        assert.ok(await js('v.renderer.parallelFrame'))
        const worker=await js('pixels()')
        await js("v.renderer.lastCam='';observe("+pos+")")
        assert.deepEqual(await js('pixels()'),worker,'worker and local scenery after replacing grass tiles')
      }
    }
    if(path==='gpu'){
      assert.equal(await js('v.env.water.uniforms.shoreProfile.value'),null,'Native should skip the reflection bake')
      const still=await js("g.settings.quality='enhanced';observe(0,35);pixels()")
      assert.ok(await js('window.bankProfile=v.env.water.uniforms.shoreProfile.value;bankProfile.image.height===3'))
      assert.notEqual((await js('v.clock+=2;observe(0,35);pixels()')).hash,still.hash,'ripples should respond to the clock')
      assert.ok(await js('bankProfile===v.env.water.uniforms.shoreProfile.value'))
      await js("g.settings.quality='native'")
    }
    assert.deepEqual(errors,[])
    const lowLake=await frame({region:'forest',lake:true,assetQuality:'basic'})
    assert.deepEqual(lowLake.ground,lake.ground)
    assert.ok(lowLake.grass>0&&lowLake.grass<lake.grass)
    if(path==='gpu'){
      const enhanced=await js("g.settings.quality='enhanced';draw();pixels()")
      assert.ok(!enhanced.cpu&&enhanced.mean>5)
      assert.equal(await js('v.env.water.uniforms.shoreProfile.value'),null,'Basic should skip the reflection bake')
      assert.deepEqual(errors,[])
      await js("g.settings.quality='native'")
    }
    assert.deepEqual(await frame(),original,'Texture and worker state must reset after a region change')
    console.log(path,'snow/forest',Math.round(local.snow.mean),Math.round(local.forest.mean),
      'cobbles/paved',Math.round(setts.mean),Math.round(paved.mean),'sea pixels',coast.blue)
    await page.close()
  }
}finally{await browser.close()}
