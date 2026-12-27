"""Check the trial and real full-size WebGL programs. No hardware FPS inference."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = 'https://ridgeline.test/'
fixture = Path(__file__).with_name('fixture.html')
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
        args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage'])
    tab = browser.new_page(viewport={'width': 1536, 'height': 864}, device_scale_factor=1.25)
    tab.route(url+'**', lambda r: r.fulfill(path=fixture, content_type='text/html; charset=utf-8'))
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:600]) if m.type == 'error' else None)
    tab.add_init_script("""
      window.requestAnimationFrame=()=>0
      window.options=()=>JSON.parse(localStorage.getItem('ridgeline.options'))
      if(!options())localStorage.setItem('ridgeline.options',JSON.stringify(
        {quality:'medium',backend:'cpu',adaptive:true,fps:false,mute:true}))
    """)
    tab.goto(url+'?profile=enhanced')
    assert tab.locator('.graphics-preview h2').inner_text().lower() == 'enhanced'
    assert tab.evaluate("""()=>{
      window.g=testGame
      const s=g.settings
      g.persist('mute')
      return [s.quality,s.backend,s.adaptive,s.fps,options().quality,options().backend,options().adaptive,options().fps]
    }""") == ['enhanced','gpu',False,True,'medium','cpu',True,False]
    tab.locator('[data-do=bench-valley]').evaluate('b=>b.click()')
    tab.wait_for_function("""()=>{
      const e=testGame.view.env
      return e.surface.userData.ready && e.relief.userData.ready && e.uniforms.fieldAtlas.value.userData.ready &&
        e.cover.pines.material.uniforms.map.value.image?.width && e.sky.material.uniforms.skyMap.value.image?.width
    }""", polling=100)
    tab.evaluate("""()=>{
      window.v=g.view
      window.capture=()=>{
        if(v.renderer.software)throw Error(v.renderer.fallbackReason||'Unexpected Software')
        const gl=v.renderer.getContext(),e=v.env,c=e.cover
        g.bench.draw(0,g.bench.poseInput,true)
        const mats=[e.terrain.material,e.gun,e.mobile,e.material,c.pines.material,
          c.scrub.material,...c.grass.children.map(m=>m.material)]
        const data=new Uint8Array(128*128*4)
        gl.readPixels(900,420,128,128,gl.RGBA,gl.UNSIGNED_BYTE,data)
        // The left pine is transparent vegetation over solid terrain and sky.
        // Its colour alpha masks out the card's depth in the contact filter.
        const needles=new Uint8Array(240*300*4)
        v.renderer.readRenderTargetPixels(v.resolve.target,36,664,240,300,needles)
        return {
          quality:v.quality, enhanced:v.resolve.enhanced, depth:!!v.resolve.target.depthTexture,
          operators:v.people.filter(a=>a.casting && a.level===0 && a.levels[0].visible).length,
          castWidth:e.casters.target.width, contacts:v.contacts.count,
          foliageMask:needles.some((n,i)=>i%4===3 && n===0),
          flags:mats.every(m=>!!m.defines.ENHANCED===v.resolve.enhanced&&!m.defines.NATIVE_FAST),
          size:[v.canvas.width,v.canvas.height], sameAtlas:e.atlas===window.atlas,
          calls:v.renderer.info.render.calls, triangles:v.renderer.info.render.triangles,
          range:[...gl.getParameter(gl.DEPTH_RANGE)], error:gl.getError(),
          hash:data.reduce((h,n)=>Math.imul(h^n,16777619),2166136261)
        }
      }
      g.bench.draw(0,g.bench.poseInput,true)
      window.atlas=v.env.atlas
      window.mission=g.sim
    }""")
    first = tab.evaluate('capture()')
    tab.locator('[data-do=bench-high]').evaluate('b=>b.click()')
    high = tab.evaluate('capture()')
    tab.locator('[data-do=bench-clean]').evaluate('b=>b.click()')
    tab.keyboard.press('c')
    again = tab.evaluate('capture()')
    assert first == again and high['hash'] != first['hash'], (first, high, again)
    for shot, enabled in [(first, True), (high, False)]:
        assert shot['size'] == [1920,1080] and shot['range'] == [0,1] and shot['error'] == 0, shot
        assert shot['quality'] == ('enhanced' if enabled else 'high'), shot
        assert shot['enhanced'] == shot['depth'] == shot['foliageMask'] == enabled, shot
        assert shot['flags'] and shot['sameAtlas'], shot
        assert shot['operators'] > 0 and shot['castWidth'] == 1152 and shot['contacts'] > 0, shot
        assert (shot['calls'], shot['triangles']) == (high['calls'], high['triangles'])
    tab.locator('[data-do=bench-show]').evaluate('b=>b.click()')
    tab.locator('[data-do=bench-sight]').evaluate('b=>b.click()')
    assert tab.evaluate('v.aim===1 && g.sim===mission && g.bench.viewKey==="sight" && !v.renderer.software')
    tab.keyboard.press('c')
    assert tab.evaluate('v.quality==="high" && g.settings.quality==="enhanced" && v.aim===1')
    tab.keyboard.press('Escape')
    assert tab.evaluate('g.screen==="menu" && !g.sim && options().quality==="medium" && g.settings.quality==="enhanced"')
    print('1080p WebGL comparison, matched geometry and reversible shader selection passed.', first, high, flush=True)

    # Exercise the timer's lifecycle without using synthetic frame times to estimate performance.
    tab.set_viewport_size({'width': 480, 'height': 270})
    tab.locator('[data-do=bench-run]').evaluate('b=>b.click()')
    result = tab.evaluate("""()=>{
      const b=g.bench
      for(const t of [0,1000,2000,3000,4250,4350,4500,4700,4900,5000,5150,5300]){
        // Feed the route controlled timestamps, with no stall in the actual render clock.
        v.budget.resetClock()
        b.frame(t)
      }
      const timer=b.gpuTimer
      const before=[b.mode,v.quality,!!timer,timer?.active===null]
      b.stop()
      return [...before,!b.gpuTimer,timer?.pending.length,g.screen]
    }""")
    assert result == ['run','enhanced',True,True,True,0,'menu'], result
    # A context loss must leave the actual shooter, camera and choices intact.
    result = tab.evaluate("""()=>{
      g.bench.camera('detail',true)
      const s=g.sim,pose=g.bench.poseInput
      v.canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true}))
      v.render(.016,pose)
      return [g.sim===s,v.quality,!!v.renderer.software,!v.resolve,!v.env.atlas,
              g.settings.quality,options().quality,!!v.renderer.fallbackReason]
    }""")
    assert result == [True,'native',True,True,True,'enhanced','medium',True], result
    tab.goto(url)
    assert tab.evaluate('testGame.settings.quality==="medium" && !document.querySelector(".graphics-preview")')
    assert not errors, errors
    browser.close()
    print('Enhanced timer cleanup, loss recovery and preserved preferences passed.')
