"""Controlled-clock High · Fast checks at the target laptop dimensions."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

fixture = Path(__file__).with_name("fixture.html").read_text()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
                                headless=True, args=["--enable-unsafe-swiftshader", "--disable-dev-shm-usage"])
    tab = browser.new_page(viewport={"width":1920,"height":974})
    errors=[]
    tab.on("pageerror",lambda e:errors.append(str(e)))
    tab.on("console",lambda m:errors.append(m.text[:1600]) if m.type=="error" else None)
    tab.add_init_script("""
      window.requestAnimationFrame=()=>0
      localStorage.setItem('ridgeline.options',JSON.stringify({quality:'high',backend:'gpu',adaptive:true}))
      const get=WebGL2RenderingContext.prototype.getExtension
      WebGL2RenderingContext.prototype.getExtension=function(id){
        return id==='WEBGL_debug_renderer_info'?null:get.call(this,id)
      }
    """)
    tab.route("https://ridgeline.test/**",lambda r:r.fulfill(body=fixture,content_type="text/html; charset=utf-8"))
    tab.goto("https://ridgeline.test/?profile=native")
    options=tab.evaluate("""()=>{
      window.g=testGame
      g.action('mute')
      const saved=JSON.parse(localStorage.getItem('ridgeline.options'))
      g.action('settings')
      const label=document.querySelector('[data-opt=quality] option:checked').textContent
      g.bench.camera('overlook',true)
      window.v=g.view
      return [g.settings.backend,g.settings.adaptive,g.settings.fps,label,saved.quality,saved.backend,saved.adaptive]
    }""")
    assert options==['auto',False,True,'High · Fast','high','gpu',True],options
    tab.wait_for_function("v.env.surface.userData.ready && v.env.relief.userData.ready && v.env.cover.pines.material.uniforms.map.value.image?.width",polling=100)
    poses=tab.evaluate("""()=>{
      const gl=v.renderer.getContext()
      const dot=new Uint8Array(4)
      window.aim={...g.bench.poseInput,aim:true}
      window.draw=(quality,delta)=>{
        g.settings.quality=quality
        v.render(delta,aim)
        if(v.renderer.software)return ['cpu',v.canvas.width,v.canvas.height,v.budget.factor,v.renderer.simd]
        gl.readPixels(960,487,1,1,gl.RGBA,gl.UNSIGNED_BYTE,dot)
        return ['gpu',v.canvas.width,v.canvas.height,v.budget.factor,!!v.env.terrain.material.defines.NATIVE_FAST,
          !!v.resolve,gl.getError(),Array.from(gl.getParameter(gl.DEPTH_RANGE)),Array.from(dot)]
      }
      v.aim=1
      return [draw('native',.016),draw('high',.016),draw('native',.016)]
    }""")
    assert not errors,errors
    for row,fast in zip(poses,[True,False,True]):
        assert row[:-1]==['gpu',1920,974,1,fast,True,0,[0,1]],row
        red,green,blue,_=row[-1]
        assert red>green+60 and red>blue+60,row
    fallback=tab.evaluate("""()=>{
      draw('native',.016)  // First interval after changing quality warms the new frame budget.
      draw('native',1.7)
      draw('native',1.7)
      return draw('native',.059)
    }""")
    assert fallback==['cpu',1920,974,1,True],fallback
    assert not errors,errors
    print('Full resolution, graphics preferences, optic, depth range, preset changes and stall recovery passed.',poses,fallback)
    tab.set_viewport_size({"width":1920,"height":1080})
    tab.add_init_script("""
      window.glRequests=0
      Object.defineProperty(navigator,'hardwareConcurrency',{value:4})
      const context=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(id,...args){
        if(id.startsWith('webgl'))window.glRequests++
        return context.call(this,id,...args)
      }
    """)
    tab.goto("https://ridgeline.test/?profile=laptop")
    trial=tab.evaluate("""()=>{
      window.g=testGame
      g.action('mute')
      const saved=JSON.parse(localStorage.getItem('ridgeline.options'))
      g.action('settings')
      g.bench.camera('overlook',true)
      window.v=g.view
      return [g.settings.quality,g.settings.backend,g.settings.adaptive,v.renderer.simd,
        v.canvas.width,v.canvas.height,saved.quality,saved.backend,saved.adaptive]
    }""")
    assert trial==['native','cpu',True,True,896,504,'high','gpu',True],trial
    tab.wait_for_function("v.env.surface.userData.ready && v.env.cover.pines.material.uniforms.map.value.image?.width && v.env.sky.material.uniforms.skyMap.value.image?.width",polling=100)
    state=tab.evaluate("""()=>{
      const draw=()=>v.render(1/60,g.bench.poseInput)
      for(let i=0;i<105;i++)draw()
      const cached=[v.renderer.reusedScene,v.canvas.width,v.canvas.height]
      g.settings.adaptive=false
      draw()
      const locked=[v.canvas.width,v.canvas.height]
      g.settings.adaptive=true
      draw()
      return [cached,locked,[v.canvas.width,v.canvas.height],glRequests]
    }""")
    assert state==[[True,896,504],[1920,1080],[896,504],0],state
    assert not errors,errors
    print('Laptop trial starts in Wasm, preserves preferences, skips WebGL and holds resolution at rest.',state)
    tab.wait_for_function("v.env.terrain.material.uniforms.ground.value.image?.width",polling=100)
    tab.evaluate("""()=>{
      window.r=v.renderer
      window.drawMoving=(yaw,aim=false)=>{
        r.previousKey='turn';r.lastCam='';r.moving=true
        v.aim=aim?1:0
        return v.render(0,{...g.bench.poseInput,yaw,aim},0,0,1,true)
      }
      drawMoving(.1)
    }""")
    tab.wait_for_function('r.background?.ready',polling=50,timeout=6000)
    checks=tab.evaluate("""async()=>{
      // The weapon, actors, wires, near-plane clips, index updates and
      // world must agree right across the split, including odd lengths.
      let frames=0
      for(const pose of ['overlook','valley','detail']){
        g.bench.selectPose(pose)
        for(const width of [896,959]){
          v.budget.factor=width/1920;v.resize(true)
          for(const off of [0,.13,-.65,.58,.063]){
            await drawMoving(g.bench.poseInput.yaw+off,off===.13)
            if(!r.parallelFrame)continue
            frames++
            const color=r.rgb.slice(),depth=r.depth.slice()
            r.previousKey='turn';r.lastCam='';r.moving=true;r.clear()
            r.renderScene(v,false)
            for(let i=0;i<color.length;i++){
              if(color[i]!==r.rgb[i]||depth[i]!==r.depth[i])throw Error('Mismatch at '+[pose,width,off,i])
            }
          }
        }
      }
      // Hold one real reply through the deadline. Keep drawing locally,
      // then release it after the camera moves. The old image must never
      // appear and the following turn should use the worker again.
      const worker=r.background.worker,deliver=worker.onmessage
      let late
      worker.onmessage=e=>{late=e}
      await drawMoving(.01)
      if(!late||r.parallelFrame||r.background.ready)throw Error('Expected a delayed reply')
      if(drawMoving(.19))throw Error('Submitted work before the delayed reply')
      const rgb=r.rgb.slice(),z=r.depth.slice()
      worker.onmessage=deliver
      deliver(late)
      if(!r.background.ready||r.parallelFrame)throw Error('Missed recovery')
      for(let i=0;i<rgb.length;i++){
        if(rgb[i]!==r.rgb[i]||z[i]!==r.depth[i])throw Error('Stale frame displayed')
      }
      await drawMoving(.31)
      if(!r.parallelFrame)throw Error('Parallel rendering did not resume')
      // Drop a reply in flight. The game must finish the same frame on
      // the main thread and keep rendering when the player turns again.
      r.background.worker.onmessage=()=>{}
      const pending=drawMoving(.05)
      if(!pending)throw Error('Missing parallel frame')
      await pending
      const valid=r.rgb.every(p=>p>>>24===255)
      const local=drawMoving(.08)
      return [frames,valid,!local,!r.parallelFrame,!r.background.ready,glRequests]
    }""")
    assert checks[0]>=24 and checks[1:]==[True,True,True,True,0],checks
    assert not errors,errors
    print('Parallel color and depth agree. One delayed reply recovers, a second timeout stays local.',checks)
    # Restart can reuse the same viewport, renderer, environment and frame
    # counter. Only the mission changes while a worker reply is in flight.
    tab.evaluate("""()=>{
      g.bench.stop()
      g.start(g.original)
      window.v=g.view;window.r=v.renderer
      drawMoving(.15)
    }""")
    tab.wait_for_function('r.background?.ready',polling=50,timeout=6000)
    restart=tab.evaluate("""async()=>{
      const scene=v.env,sim=v.sim,finish=r.finish
      let displayed=0
      r.finish=function(){displayed++;finish.call(this)}
      const pending=drawMoving(.3)
      if(!pending)throw Error('No in-flight frame')
      g.restart()
      await pending
      const stale=[displayed,v.drawMs]
      await drawMoving(.4)
      return [scene===v.env,sim!==v.sim,...stale,displayed,glRequests]
    }""")
    assert restart==[True,True,0,0,1,0],restart
    assert not errors,errors
    print('A pending frame cannot overwrite a restarted mission.',restart)
    tab.add_init_script('window.WebAssembly=undefined')
    tab.goto("https://ridgeline.test/?profile=laptop")
    compatible=tab.evaluate("""()=>{
      const g=testGame
      g.action('settings')
      g.bench.camera('overlook',true)
      const v=g.view
      return [v.renderer.software,!!v.renderer.fast,v.canvas.width,v.canvas.height,glRequests]
    }""")
    assert compatible==[True,False,512,288,0],compatible
    assert not errors,errors
    print('Laptop trial with WebAssembly blocked starts within its JavaScript budget.',compatible)
    browser.close()
