// Sample the game canvas before the independent HUD. Keep the poses and
// light fixed so even a single stale, heat-tagged frame can be detected.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {defaultMap,item} from '../src/world.js'
import {practiceMap} from '../src/practice.js'
import {configure} from '../src/arsenal.js'
import {NORMAL,NIGHT,THERMAL} from '../src/vision.js'

const map=practiceMap(defaultMap())
map.items.push(item('shed',0,18)) // Occlude just the two middle guards.
const fixture=fileURLToPath(new URL('./fixture.html',import.meta.url))
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  for(const path of ['cpu','js','gpu']){
    const page=await browser.newPage({viewport:{width:800,height:450}})
    page.setDefaultTimeout(120000)
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.addInitScript(path=>{
      window.requestAnimationFrame=()=>0
      Object.defineProperty(navigator,'hardwareConcurrency',{value:8})
      if(path==='js')window.WebAssembly=undefined
    },path)
    await page.route('https://game.test/',r=>r.fulfill({path:fixture,contentType:'text/html'}))
    await page.goto('https://game.test/')
    const js=code=>page.evaluate(code),key=button=>page.keyboard.press(button)
    await page.evaluate(({path,map})=>{
      window.g=testGame;g.input.unlocked=true
      const quality={cpu:'native',js:'low',gpu:'enhanced'}[path]
      Object.assign(g.settings,{backend:path==='gpu'?'gpu':'cpu',quality,mute:true,adaptive:false,motion:false})
      g.practice=map
      g.start(map)
      window.v=g.view
      g.input.yaw=0;g.input.pitch=-.1
      window.draw=()=>v.render(0,g.input.sample(0))
      window.sample=(redraw=true)=>{
        if(redraw)draw()
        const {width:w,height:h}=v.canvas,r=v.renderer
        let pixels=r.rgb
        if(!r.software){
          const gl=r.getContext()
          pixels=new Uint32Array(w*h)
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(pixels.buffer))
        }
        let green=0,grey=0,opaque=0,hash=0,light=0,warm=0
        for(let i=0;i<pixels.length;i+=11){
          const c=pixels[i],red=c&255,g=c>>8&255,b=c>>16&255
          if(g>red+10&&g>b+10)green++
          if(red===g&&g===b)grey++
          light+=(red+2*g+b)/4
          if(red>161&&red>1.3*b&&g>93)warm++
          if(c>>>24===255)opaque++
          hash=(Math.imul(hash,31)+c)|0
        }
        const hot=g.sim.guards.map(o=>{
          const p=v.project(o.x,g.sim.world.height(o.x,o.z)+1,o.z)
          const x=Math.round(p.x*w/v.w),y=Math.round(p.y*h/v.h)
          let count=0
          for(let j=y-10;j<=y+10;j++)for(let i=x-7;i<=x+7;i++)
            if((pixels[(r.software?j:h-1-j)*w+i]&255)>168)count++
          return count
        })
        // Compare the same points on the glass in visible light and LWIR.
        // Offset from the centre so the crossbars don't mask the sample.
        const panes=[]
        for(const l of v.env.night?.lights||[])if(l.kind==='window'){
          const p=v.project(l.x+l.nz*.22,l.y-.22,l.z-l.nx*.22)
          if(!p||p.x<0||p.y<0||p.x>=v.w||p.y>=v.h)continue
          const x=Math.floor(p.x*w/v.w),y=Math.floor(p.y*h/v.h)
          panes.push(pixels[(r.software?y:h-1-y)*w+x]&255)
        }
        const n=Math.ceil(w*h/11)
        return {mode:v.vision,cpu:!!r.software,green:green/n,grey:grey/n,opaque:opaque/n,hot,hash,light:light/n,warm,panes}
      }
    },{path,map})
    await page.waitForFunction('v.env.surface.userData.ready && v.env.cover.pines.material.uniforms.map.value.image?.width && v.env.sky.material.uniforms.skyMap.value.image?.width && v.env.uniforms.fieldAtlas.value.userData.ready',null,{polling:100})
    assert.deepEqual(errors,[])
    const plain=await js('draw();sample()')
    assert.equal(plain.cpu,path!=='gpu')
    assert.equal(plain.mode,NORMAL)
    if(path!=='gpu')assert.equal(await js('!!v.renderer.fast'),path==='cpu')
    await page.keyboard.down('o')
    await page.keyboard.down('o')
    await page.keyboard.up('o')
    const night=await js('sample()')
    assert.equal(night.mode,NIGHT)
    assert(night.green>.88&&night.opaque===1,JSON.stringify(night))
    await js('g.pause()');await key('o')
    assert.deepEqual(await js('[g.screen,v.vision]'),['pause',NIGHT])
    await js('g.resume()')
    await key('Tab');await key('o');await key('Tab')
    assert.deepEqual(await js('[g.screen,v.vision]'),['game',NIGHT])
    await key('o')
    const thermal=await js('sample()')
    const check=frame=>{
      assert.equal(frame.mode,THERMAL)
      assert.equal(frame.grey,1)
      assert.equal(frame.opaque,1)
      assert.deepEqual(frame.hot.map(n=>n>10),[true,false,false,true],JSON.stringify(frame))
    }
    check(thermal)
    // Use the same camera and depth buffers. Distant heat must fade in fog.
    const fog=await js('g.sim.fogOverride=25;v.updateWeather();sample()')
    assert(fog.hot[0]<thermal.hot[0]&&fog.hot[3]<thermal.hot[3],JSON.stringify({path,fog,thermal}))
    await js('g.sim.fogOverride=null;v.updateWeather()')
    assert.deepEqual(await js('[g.sim.sync[0].targets.length,g.sim.stats.commands]'),[0,0])
    await key('o')
    assert.deepEqual(await js('sample()'),plain)
    // Change only time of day, keeping the camera, map and guard poses.
    assert(!await js('v.env.night'))
    const dark=await js(`g.night=true;g.start(g.sim.map);g.input.yaw=0;g.input.pitch=-.1
      draw();window.nightScene=v.env;sample()`)
    assert.equal(dark.cpu,plain.cpu)
    assert(dark.light<plain.light*.45&&dark.warm>12&&dark.opaque===1,JSON.stringify(dark))
    await key('o')
    const amplified=await js('sample()')
    assert(amplified.green>.85&&amplified.light>dark.light*1.6,JSON.stringify(amplified))
    await key('o')
    const infrared=await js('sample()')
    check(infrared)
    const glass=infrared.panes.filter((_,i)=>dark.panes[i]>215)
    assert(glass.length>=2&&glass.every(x=>x<150),JSON.stringify({path,glass}))
    await key('o')
    assert.deepEqual(await js('sample()'),dark)
    await page.evaluate(weapon=>{
      const p=g.sim.players[0]
      window.issue=p.primary
      p.primary=weapon
    },configure('carbine',{rail:'scout'}))
    const lit=await js('sample()')
    assert(await js('v.env.night.torch'))
    assert(lit.light>dark.light+.15,JSON.stringify({lit,dark}))
    await js('g.sim.players[0].primary=issue')
    if(path==='gpu'){
      const low=await js("g.settings.quality='low';sample()")
      assert(!low.cpu&&low.light<plain.light*.45&&low.warm>12,JSON.stringify(low))
      assert(await js('!!v.resolve'))
    }
    await js('g.night=false;g.restart()')
    assert(await js('g.sim.night&&v.env===nightScene'))
    await js('g.start(g.sim.map);g.input.yaw=0;g.input.pitch=-.1')
    assert(await js('!v.env.night&&!g.sim.night&&v.env!==nightScene'))
    await key('o');await key('o')
    if(path==='gpu'){
      check(await js("g.settings.quality='low';sample()"))
      assert(!await js('v.renderer.software'))
      await key('o')
      // Inferno retains the last render target for later flashes. Check
      // where the rifle and terrain actually draw while the pass is idle.
      const direct=await page.evaluate(()=>{
        const renderer=v.renderer,render=renderer.render,draws=[]
        renderer.render=function(scene,camera){
          if(scene===v.hands||scene===v.scene)
            draws.push([scene===v.hands?'rifle':'world',this.getRenderTarget()===null])
          return render.call(this,scene,camera)
        }
        try{draw()}finally{renderer.render=render}
        return draws
      })
      assert.deepEqual(direct,[['rifle',true],['world',true],['rifle',true]],'Normal low quality should draw straight to the canvas')
      await key('o');await key('o')
      await js("v.canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true}))")
      const recovered=await js('sample()')
      check(recovered)
      assert(recovered.cpu)
    }else if(path==='cpu'){
      await js('window.turn=()=>v.render(0,g.input.sample(0),0,0,1,true);turn()')
      await page.waitForFunction('v.renderer.background?.ready',null,{polling:100})
      await js('g.input.yaw=.01;turn()')
      assert(await js('v.renderer.parallelFrame'))
      check(await js('sample(false)'))
      check(await js('g.input.yaw=0;sample()'))
    }
    await js('g.restart()')
    assert.equal(await js('g.view.vision'),NORMAL)
    assert.deepEqual(errors,[])
    console.log('Vision',path,'passed. Visible heat samples',thermal.hot)
    await page.close()
  }
}finally{await browser.close()}
