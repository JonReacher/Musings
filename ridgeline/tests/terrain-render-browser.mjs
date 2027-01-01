// End-to-end WebGL checks for a graded valley with open water, small props,
// high-detail moving operators, and fully occluded scope edges.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'

const path=file=>fileURLToPath(new URL(file,import.meta.url))
const mission=JSON.parse(readFileSync(path('../../ghost-studio/examples/larkspur-pass/larkspur-pass.json')))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})

try{
  for(const fallback of [false,true]){
    const page=await browser.newPage({viewport:{width:832,height:471},deviceScaleFactor:1.25})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
    await page.route('https://ridgeline.test/',r=>r.fulfill({path:path('fixture.html'),contentType:'text/html'}))
    await page.addInitScript(fallback=>{
      window.requestAnimationFrame=()=>0
      if(!fallback)return
      const p=WebGL2RenderingContext.prototype,get=p.getExtension
      p.getExtension=function(name){
        if(name==='WEBGL_multi_draw'||name==='EXT_disjoint_timer_query_webgl2')return null
        return get.call(this,name)
      }
    },fallback)
    await page.goto('https://ridgeline.test/')
    await page.evaluate(mission=>{
      const g=window.g=testGame
      Object.assign(g.settings,{backend:'gpu',quality:'enhanced',adaptive:false,assetQuality:'high',motion:false,mute:true})
      g.input.unlocked=true
      g.playtest=true
      g.squad[0]='recon'
      g.start(mission)
      const v=window.v=g.view,r=window.r=v.renderer,s=window.s=g.sim
      if(r.software)throw Error('Expected WebGL 2')
      const p=window.p=s.players[0]
      s.friendlies.filter(u=>u!==p&&u!==s.prisoner).forEach((u,i)=>{
        Object.assign(u,{x:p.x+(i%2===0?-1:1),z:p.z-2-i,yaw:.24*i,moving:.7})
      })
      p.yaw=g.input.yaw=0
      p.pitch=g.input.pitch=-.14
      v.remember()
      window.gl=r.getContext()
    },mission)
    await page.waitForFunction(()=>v.env.surface.userData.ready&&v.env.uniforms.fieldAtlas.value.userData.ready&&
      v.env.sky.material.uniforms.skyMap.value.image?.width&&v.env.terrain.material.uniforms.ground.value.image?.width,
      undefined,{polling:50,timeout:30000})
    // Weather overrides must be reversible without swapping out the valley.
    // Test the equal-distance case as well as an explicit Off setting.
    const air=await page.evaluate(()=>{
      const scene=v.env,terrain=scene.terrain,rows=[]
      for(const choice of [null,120,0,240,null]){
        s.fogOverride=choice
        v.updateWeather()
        rows.push([v.visibility,v.env.air?.visibility??null])
        if(v.env!==scene||v.env.terrain!==terrain)throw Error('Weather rebuilt the terrain')
      }
      return rows
    })
    assert.deepEqual(air,[[240,0],[120,120],[0,null],[240,240],[240,0]])
    const stats=await page.evaluate(()=>{
      const submit=()=>{
        g.bench.frame(performance.now())
        g.update(1/60,1/60)
        if(v.renderer!==r)throw Error('Renderer changed')
      }
      submit()
      const write=gl.bufferSubData.bind(gl)
      let bytes=0
      gl.bufferSubData=(target,offset,data,start,count)=>{
        bytes+=count?count*data.BYTES_PER_ELEMENT:data.byteLength
        return write(target,offset,data,start,count)
      }
      submit()
      const {calls,triangles}=r.info.render,drawBytes=bytes
      const actors=v.people.filter(a=>a.casting)
      const poses=actors.map(a=>a.levels[0].geometry.attributes.joints?.count||0)
      const terrain=v.env.terrain.geometry
      const result={calls,triangles,drawBytes,poses,stats:g.bench.play.report(),selected:terrain.drawRange.count,
        full:terrain.index.count,multi:!!gl.getExtension('WEBGL_multi_draw'),pages:v.env.pages.length}
      // A second sun bake must render every cell and return to the same
      // compacted camera range, even when the camera has not moved.
      const original=r.renderBufferDirect.bind(r)
      r.renderBufferDirect=(cam,scene,geo,...rest)=>{
        if(geo===terrain&&cam!==v.camera)result.sunFull=geo.drawRange.count===Infinity
        return original(cam,scene,geo,...rest)
      }
      v.env.bake=-1
      v.render(0,g.input.sample(0))
      r.renderBufferDirect=original
      result.again=terrain.drawRange.count
      result.error=gl.getError()
      return result
    })
    assert.equal(stats.error,0)
    assert.ok(stats.poses.length>1&&stats.poses.every(n=>n>0))
    assert.ok(stats.pages>0&&stats.triangles>80000)
    assert.ok(stats.selected>0&&stats.selected<stats.full)
    assert.equal(stats.sunFull,true)
    assert.equal(stats.again,stats.selected)
    assert.ok(stats.drawBytes<500000,'unexpected per-frame mesh upload')
    assert.ok(stats.stats.shadowTriangles.max>0)
    assert.ok(stats.stats.hudMs&&stats.stats.simulationMs)
    assert.ok(stats.stats.windows[0].camera.fovDegrees>0)
    if(fallback){
      assert.equal(stats.multi,false)
      assert.equal(stats.stats.gpuTimer,'unsupported')
      assert.equal(stats.stats.gpuFrameMs.samples,0)
    }else{
      for(const [zoom,freeYaw,vision,menu] of [[0,0,0,false],[4,0,1,false],[0,.05,2,true]]){
        const capture=await page.evaluate(({zoom,freeYaw,vision,menu})=>{
          v.settings.aimDeadzone=6
          v.aim=1
          p.zoom=zoom
          v.vision=vision
          const input={...g.input.sample(0),aim:!zoom,freeYaw,freePitch:freeYaw*.5}
          v.render(.05,input,0,0,1,true,true)
          if(!v.masked||r.getScissorTest())throw Error('Invalid scissor state')
          g.hud.draw(0)
          const c=document.createElement('canvas')
          const w=c.width=v.canvas.width,h=c.height=v.canvas.height
          const ctx=c.getContext('2d',{willReadFrequently:true})
          const composite=()=>{
            ctx.drawImage(v.canvas,0,0,w,h)
            ctx.drawImage(g.hud.canvas,0,0,w,h)
            return ctx.getImageData(0,0,w,h).data
          }
          const clipped=composite()
          if(menu)g.show('pause')
          else v.revealWorld()
          const full=composite()
          return {identical:full.every((v,i)=>v===clipped[i]),masked:v.masked,scissor:r.getScissorTest(),error:gl.getError()}
        },{zoom,freeYaw,vision,menu})
        assert.deepEqual(capture,{identical:true,masked:false,scissor:false,error:0})
      }
    }
    const cpu=await page.evaluate(()=>{
      p.zoom=0
      v.aim=v.vision=0
      v.useSoftware('Testing recovery')
      v.render(.033,g.input.sample(0))
      const a=v.people.find(a=>a.root.visible&&a.level===0)
      return !!a&&!a.levels[0].geometry.attributes.joints&&v.renderer.software&&
        v.env.terrain.geometry.drawRange.count===Infinity&&!v.env.pages&&
        v.env.scenery.every(m=>m.parent===v.scene)&&v.renderer.info.render.triangles>0
    })
    assert.equal(cpu,true)
    assert.deepEqual(errors,[])
    console.log('High valley, '+(stats.multi?'multi-draw':'indexed draws')+', '+stats.calls+' calls, '+stats.triangles+' triangles, '+stats.drawBytes+' bytes uploaded. Software recovery passed.')
    await page.close()
  }
}finally{await browser.close()}
