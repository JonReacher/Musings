"""Controlled-clock forced WebGL recovery checks. No FPS measurements."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

fixture = Path(__file__).with_name('fixture.html')
url = 'https://ridgeline.test/'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
                                headless=True, args=['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'])
    tab = browser.new_page(viewport={'width': 640, 'height': 360})
    tab.set_default_navigation_timeout(120000)
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:300]) if m.type == 'error' else None)
    tab.route(url, lambda r: r.fulfill(path=fixture, content_type='text/html; charset=utf-8'))
    tab.add_init_script("""
      window.requestAnimationFrame=()=>0
      window.key='ridgeline.webgl-recovery'
      window.requests=0
      const getContext=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(id,...options){
        if(this.id==='world'&&id==='webgl2'){
          requests++
          if(window.denyGL)throw Error('private driver detail')
        }
        return getContext.call(this,id,...options)
      }
      window.deploy=()=>{
        window.g=testGame
        g.start(g.original)
        window.v=g.view
        window.old={canvas:v.canvas,env:v.env,sim:g.sim,input:g.input,hud:g.hud,driver:v.renderer.driver}
        return !!v.renderer.isWebGLRenderer
      }
      window.recovered=()=>{
        const r=v.renderer
        return g.sim===old.sim&&v.sim===g.sim&&v.env===old.env&&g.input===old.input&&g.hud===old.hud&&
          g.screen==='game'&&r.software&&r.fast&&r.info.render.triangles>0&&r.previousDriver===old.driver&&
          v.shadows.count>0&&!v.env.atlas&&!old.canvas.isConnected&&document.querySelector('#world')===v.canvas&&
          r.fallbackReason
      }
    """)
    tab.goto(url)
    assert tab.evaluate("deploy() && v.forced && v.quality==='enhanced' && requests===1")
    # A deliberate switch to Software must release the startup guard and skip GL.
    assert tab.evaluate("g.settings.backend='cpu'; !deploy() && v.quality==='native' && requests===1 && !localStorage.getItem(key)")
    options = '{"quality":"high","backend":"gpu","adaptive":false,"mute":true}'
    tab.evaluate("saved=>localStorage.setItem('ridgeline.options',saved)", options)
    tab.reload()
    assert tab.evaluate("deploy() && v.forced && !!JSON.parse(localStorage.getItem(key)).launch")
    # A clean reload during startup releases the guard.
    tab.reload()
    assert tab.evaluate("!localStorage.getItem(key) && deploy() && v.canvas.width===640 && v.canvas.height===360")
    tab.evaluate("v.renderer.getContext().getExtension('WEBGL_lose_context').loseContext()")
    tab.wait_for_function('v.lost===true', polling=30, timeout=8000)
    assert tab.evaluate("g.update(.034,.034); recovered()") == 'WebGL context lost'
    tab.reload()
    assert tab.evaluate("!deploy() && !requests && v.renderer.fallbackReason==='WebGL context lost'")
    assert tab.evaluate("localStorage.getItem('ridgeline.options')") == options
    tab.evaluate("localStorage.setItem(key,JSON.stringify({launch:'interrupted'}))")
    tab.reload()
    assert tab.evaluate("!deploy() && !requests && v.renderer.fallbackReason==='WebGL startup interrupted'")

    def fresh_gpu():
        tab.evaluate("localStorage.removeItem(key)")
        tab.reload()
        assert tab.evaluate('deploy() && requests===1')

    # Make Three encounter a failed link on its first program, before
    # issuing the invalid draw. Do not depend on a particular driver bug.
    fresh_gpu()
    assert tab.evaluate("""()=>{
      const gl=v.renderer.getContext(),get=gl.getProgramParameter.bind(gl)
      gl.getProgramParameter=(p,id)=>id===gl.LINK_STATUS?false:get(p,id)
      g.update(.034,.034)
      return recovered()
    }""") == 'WebGL shader compilation or link failed'
    # ANGLE can link successfully, then report a failed executable at draw time.
    fresh_gpu()
    assert tab.evaluate("""()=>{
      const gl=v.renderer.getContext()
      gl.getError=()=>gl.INVALID_OPERATION
      g.update(.034,.034)
      return recovered()
    }""") == 'WebGL drawing error (0x502)'
    fresh_gpu()
    assert tab.evaluate("""()=>{
      const draw=v.renderer.render.bind(v.renderer)
      v.renderer.render=(scene,cam)=>{
        if(scene===v.scene)throw Error('private driver detail')
        return draw(scene,cam)
      }
      g.update(.034,.034)
      return !localStorage.getItem(key).includes('private')&&recovered()
    }""") == 'WebGL rendering failed'
    # Fail after posing a nearby squadmate. The compact mesh must already
    # be present in the first software frame, with no second animation tick.
    fresh_gpu()
    assert tab.evaluate("""()=>{
      g.settings.quality='enhanced'
      const u=g.sim.squads[0][0],p=g.sim.players[0],actor=v.people[u.id]
      u.x=p.x;u.z=p.z-2
      v.remember()
      const draw=v.renderer.render.bind(v.renderer)
      let before
      v.renderer.render=(scene,cam)=>{
        if(scene===v.env.casters?.scene){
          before={mesh:actor.levels[0],pose:actor.palette.slice(),time:actor.lastTime}
          throw Error('operator shadow pass failed')
        }
        return draw(scene,cam)
      }
      v.render(.033,{yaw:0,pitch:0})
      const body=actor.levels[actor.level]
      return !!before&&actor.level===0&&actor.root.visible&&body.visible&&body.parent===actor.root&&
        body.geometry.index.count<before.mesh.geometry.index.count&&actor.lastTime===before.time&&
        actor.palette.every((v,i)=>v===before.pose[i])&&body.geometry.attributes.position.array.some(n=>n>0)&&
        !v.env.casters&&!v.env.uniforms.castDepth.value&&v.quality==='native'&&recovered()
    }""") == 'WebGL rendering failed'
    fresh_gpu()
    assert tab.evaluate("""()=>{
      Object.defineProperty(document,'hidden',{value:true,configurable:true})
      for(let j=0;j<6;j++)g.update(.034,1.2)
      delete document.hidden
      document.dispatchEvent(new Event('visibilitychange'))
      for(let j=0;j<3;j++)g.update(.034,1.2)
      if(v.renderer.software||v.budget.factor!==1)return false
      g.update(.034,1.2)
      return recovered()
    }""") == 'Sustained WebGL stalls'
    tab.add_init_script("""
      Object.defineProperty(window,'localStorage',{get(){throw Error('storage denied')}})
      window.denyGL=true
    """)
    tab.reload()
    assert tab.evaluate("""()=>{
      Object.assign(testGame.settings,{backend:'gpu',adaptive:false,quality:'high'})
      if(deploy()||requests!==1||v.renderer.fallbackReason!=='WebGL initialization failed')return false
      g.settings.backend='cpu'
      if(deploy()||v.renderer.fallbackReason)return false
      g.settings.backend='gpu'
      return !deploy()&&requests===1
    }""")
    assert not errors, errors
    print('Forced WebGL recovered from loss, startup interruption, shader errors, draw errors and severe stalls.')
    browser.close()
