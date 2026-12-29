"""Exercise every real GPU diagnostics pass on SwiftShader. Timings are synthetic."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

fixture = Path(__file__).with_name('fixture.html').read_text()
url = 'https://ridgeline.test/?diagnostics'
stages = ['cube360', 'cube720', 'cube1080', 'terrain', 'buildings', 'foliage',
          'lighting', 'resolve', 'full', 'full1080', 'high', 'enhanced']

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
                                args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader',
                                      '--disable-dev-shm-usage'])
    tab = browser.new_page(viewport={'width': 640, 'height': 360})
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:500]) if m.type == 'error' else None)
    tab.route(url, lambda r: r.fulfill(body=fixture, content_type='text/html; charset=utf-8'))
    tab.add_init_script(r"""
      // Suspend the menu loop. Only the diagnostic run needs the controlled clock.
      window.requestAnimationFrame=()=>0
      const gl=WebGL2RenderingContext.prototype
      const get=gl.getExtension,link=gl.linkProgram
      gl.getExtension=function(name){
        return name==='WEBGL_debug_renderer_info'?null:get.call(this,name)
      }
      // Three.js includes disabled batching and skinning reads in its GLSL.
      // Only flag samplers that exist in the linked program.
      window.shaders={vertex:0,reads:[],shadowPrograms:0}
      gl.linkProgram=function(program){
        link.call(this,program)
        if(!this.getProgramParameter(program,this.LINK_STATUS))return
        const vertex=this.getAttachedShaders(program).find(s=>this.getShaderParameter(s,this.SHADER_TYPE)===this.VERTEX_SHADER)
        const text=this.getShaderSource(vertex)
        shaders.vertex++
        for(const [,name] of text.matchAll(/\b(?:texture\w*|texelFetch\w*)\s*\(\s*(\w+)/g)){
          if(this.getUniformLocation(program,name))shaders.reads.push(name)
        }
        if(this.getUniformLocation(program,'sunDepth'))shaders.shadowPrograms++
      }
    """)
    tab.goto(url)
    tab.evaluate("""()=>{
      const g=testGame
      window.before=JSON.stringify([g.original,g.settings])
      for(const s of g.gpu.stages){s.width/=10;s.height/=10}
      let now=performance.now()
      performance.now=()=>now
      window.requestAnimationFrame=cb=>setTimeout(()=>cb(now+=40),0)
      window.cancelAnimationFrame=clearTimeout
      document.querySelector('[data-do=gpu-run]').click()
      window.run=g.gpu.active
    }""")
    tab.wait_for_function('!testGame.gpu.active', polling=100, timeout=120000)
    report = tab.evaluate('testGame.gpu.last')
    assert report['status'] == 'complete', (report, errors)
    rows = report['stages']
    assert [r['id'] for r in rows] == stages
    assert tab.evaluate("testGame.gpu.last.assetQuality === 'high'")
    assert all(r['status'] == 'complete' and r['frames'] > 0 and r['warmupFrames'] >= 3 for r in rows)
    assert all(r['medianDrawCalls'] == 1 and r['medianTriangles'] == 12 for r in rows[:3])
    calls = [r['medianDrawCalls'] for r in rows]
    assert 1 < calls[3] < calls[4] < calls[5] == calls[6] < calls[7] < min(calls[8:]), calls
    assert calls[-1] == calls[-2] and rows[-1]['medianTriangles'] == rows[-2]['medianTriangles']
    assert tab.locator('.gpu-table tbody tr').count() == len(stages)
    assert tab.evaluate("""()=>{
      const g=testGame,r=run.renderer
      return shaders.vertex>0 && !shaders.reads.length && shaders.shadowPrograms>0 &&
        !run.canvas.isConnected && run.gl.isContextLost() && !run.timer.pending.length &&
        !r.info.memory.geometries && !r.info.memory.textures && !r.info.programs.length &&
        !sessionStorage.getItem('ridgeline.gpu-pending') && !localStorage.getItem('ridgeline.webgl-recovery') &&
        localStorage.getItem('ridgeline.gpu-report')===JSON.stringify(g.gpu.last) &&
        before===JSON.stringify([g.original,g.settings])
    }"""), tab.evaluate('shaders')
    # Reuse the decoded artwork in an independent live gameplay context.
    assert tab.evaluate("""()=>{
      const g=testGame
      g.back()
      Object.assign(g.settings,{backend:'gpu',quality:'native',adaptive:false})
      g.start(g.original)
      g.update(.033,.033)
      const r=g.view.renderer
      return r.isWebGLRenderer && r.getContext()!==run.gl && !r.getContext().isContextLost() &&
        r.info.render.triangles>0 && r.getContext().getError()===0
    }"""), errors
    assert not errors, errors
    print(f'All {len(stages)} real WebGL stages, shader checks, cleanup and subsequent gameplay passed.')
    browser.close()
