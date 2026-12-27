"""Controlled-clock renderer transitions. Do not use this test for FPS."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

fixture = Path(__file__).with_name("fixture.html").read_text()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
                                headless=True, args=["--enable-unsafe-swiftshader", "--disable-dev-shm-usage"])
    tab = browser.new_page(viewport={"width":960,"height":540})
    errors=[]
    tab.on("pageerror",lambda e:errors.append(str(e)))
    tab.on("console",lambda m:errors.append(m.text[:900]) if m.type=="error" else None)
    tab.add_init_script("""
      window.requestAnimationFrame=()=>0
      // Some browsers allow WebGL and suppress the renderer string.
      const get=WebGL2RenderingContext.prototype.getExtension
      WebGL2RenderingContext.prototype.getExtension=function(id){
        return id==='WEBGL_debug_renderer_info'?null:get.call(this,id)
      }
    """)
    tab.route("https://ridgeline.test/",lambda route:route.fulfill(body=fixture,content_type="text/html; charset=utf-8"))
    tab.goto("https://ridgeline.test/")
    tab.evaluate("""()=>{
      window.g=testGame
      Object.assign(g.settings,{quality:'medium',backend:'auto',adaptive:true,mute:true})
      g.action('solo')
    }""")
    tab.locator('[data-do="deploy"]').evaluate('button=>button.click()')
    tab.wait_for_function('g.view?.env?.surface?.userData.ready',polling=50)
    pre=tab.evaluate("""()=>{
      window.mission=g.sim;window.oldCanvas=g.view.canvas;window.environment=g.view.env
      g.update(.033,.033);g.update(.033,.62)
      g.input.yaw=.214;g.input.pitch=-.105
      return {api:!!g.view.renderer.isWebGLRenderer,screen:g.screen,locked:g.input.locked,driver:g.view.renderer.driver}
    }""")
    assert pre['api'] and pre['screen']=='game',pre
    post=tab.evaluate("""()=>{
      g.update(.033,.62);g.update(.033,.016)
      g.bench.toggle();g.update(.033,.016)
      const v=g.view
      return {cpu:!!v.renderer.software,wasm:!!v.renderer.fast,reason:v.renderer.fallbackReason,
        driver:v.renderer.previousDriver,size:[v.canvas.width,v.canvas.height],
        preserved:g.sim===mission&&v.env===environment&&g.sim.time>.1&&g.screen==='game',
        yaw:v.camera.rotation.y,pitch:v.camera.rotation.x,locked:g.input.locked,
        swapped:!oldCanvas.isConnected&&document.querySelector('#world')===v.canvas,
        shadow:v.env.atlas==null&&v.shadows.count>0&&v.shadows.count<=g.sim.units.length&&v.shadows.instanceMatrix.count===g.sim.units.length,
        info:document.querySelector('#bench-diag').textContent}
    }""")
    assert post['cpu'] and post['wasm'] and post['preserved'] and post['swapped'] and post['shadow'],post
    assert post['driver']==pre['driver'] and post['size']==[816,459],post
    assert abs(post['yaw']+.214)<1e-5 and abs(post['pitch']+.105)<1e-5,post
    assert 'CPU' in post['info'] and post['reason'] in post['info'],post
    assert pre['locked']==post['locked'],(pre,post)
    tab.keyboard.down('w')
    assert tab.evaluate("""()=>{
      const p=g.sim.players[0],z=p.z
      for(let i=0;i<5;i++)g.update(.034,.034)
      return p.z<z&&g.view.renderer.info.render.triangles>0
    }""")
    tab.keyboard.up('w')
    assert tab.evaluate("""()=>{
      g.restart();g.update(.034,.034)
      return g.view.renderer.software&&g.sim!==mission&&g.view.canvas.isConnected
    }""")
    # A genuine loss also recovers without waiting for the stall threshold.
    tab.evaluate("""()=>{
      g.leave()
      g.settings.backend='gpu'
      g.action('solo');g.action('deploy')
      window.followup=g.sim
      g.view.renderer.getContext().getExtension('WEBGL_lose_context').loseContext()
    }""")
    tab.wait_for_function('g.view.lost===true',polling=30,timeout=8000)
    assert tab.evaluate("""()=>{
      g.update(.034,.034);g.update(.034,.034)
      return g.view.renderer.software&&g.sim===followup&&g.view.renderer.fallbackReason==='WebGL context lost'
    }""")
    assert not errors,errors
    print("Masked driver, sustained stalls, mission, camera, pointer lock, diagnostics, motion and restart passed.",pre,post['reason'])
    browser.close()
