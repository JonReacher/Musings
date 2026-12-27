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
    browser.close()
