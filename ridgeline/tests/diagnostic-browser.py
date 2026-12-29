"""Exercise the packaged GPU screens, faults, local checkpoints and exports."""
from pathlib import Path
import json
import os
from playwright.sync_api import sync_playwright

# Serve the embedded page as text, as in diagnostic-scene-browser.py. A
# path makes Playwright base64-encode the whole bundle again on each reload.
game = (Path(__file__).resolve().parents[1] / 'index.html').read_text(encoding='utf-8')
url = 'https://ridgeline.test/'
options = '{"backend":"gpu","adaptive":false,"quality":"high","mute":true}'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),
                                args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    tab = browser.new_page(viewport={'width':1366, 'height':720}, accept_downloads=True)
    tab.set_default_timeout(10000)
    # Keep Playwright's standard navigation budget for the 13 MiB offline
    # page. The shorter control waits and the game's own watchdog still apply.
    tab.set_default_navigation_timeout(30000)
    errors = []
    requests = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('request', lambda r: requests.append(r.url) if r.url.startswith('http') else None)
    tab.route(url+'**', lambda r: r.fulfill(body=game,content_type='text/html; charset=utf-8'))
    tab.add_init_script(r"""
      window.contexts=0
      window.mode='denied'
      const context=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...options){
        if(type!=='webgl2')return context.call(this,type,...options)
        contexts++
        window.gpuOptions=options[0]
        if(mode==='caveat'){
          this.dispatchEvent(new WebGLContextEvent('webglcontextcreationerror',{statusMessage:'major performance caveat'}))
          return null
        }
        if(mode==='denied'){
          this.dispatchEvent(new WebGLContextEvent('webglcontextcreationerror',{statusMessage:'disabled private driver detail'}))
          return null
        }
        const gl=context.call(this,type,...options)
        window.testContext=gl
        if(mode==='emulated')return gl
        const get=gl.getExtension.bind(gl)
        gl.getExtension=name=>name==='WEBGL_debug_renderer_info'||name==='EXT_disjoint_timer_query_webgl2'?null:get(name)
        if(mode==='shader'){
          const param=gl.getProgramParameter.bind(gl)
          gl.getProgramParameter=(p,id)=>id===gl.LINK_STATUS?false:param(p,id)
          gl.getProgramInfoLog=()=>String.raw`C:\private\file(81): error X4532: private driver detail`
        }
        if(mode==='error')gl.getError=()=>gl.INVALID_OPERATION
        return gl
      }
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('permission denied')}}})
    """)

    def click(name):
        tab.locator('[data-do="'+name+'"]').first.click()

    def result(status):
        tab.locator('.gpu-results').wait_for()
        r = tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.gpu-report'))")
        assert r['status']==status, r
        assert 'private' not in json.dumps(r), r
        assert tab.evaluate("!sessionStorage.getItem('ridgeline.gpu-pending') && !document.querySelector('#gpu-test')")
        assert tab.evaluate("localStorage.getItem('ridgeline.options')")==options
        return r

    tab.goto(url)
    assert tab.evaluate("typeof testGame==='undefined' && contexts===0")
    tab.evaluate("s=>localStorage.setItem('ridgeline.options',s)",options)
    tab.goto(url+'?diagnostics=1')
    assert tab.locator('[data-do=gpu-run]').is_visible() and tab.evaluate('contexts===0')
    click('gpu-run')
    denied = result('unavailable')
    assert denied['contextError']=='blocked or disabled' and denied['stage']=='context'
    assert tab.evaluate('contexts===1 && gpuOptions.failIfMajorPerformanceCaveat')
    assert not tab.locator('[data-do=gpu-direct]').count()
    click('gpu-copy')
    assert json.loads(tab.locator('#gpu-copy-text').input_value())==denied
    with tab.expect_download() as info:
        click('gpu-save')
    assert info.value.suggested_filename=='ghost-commander-gpu.json'
    assert json.loads(info.value.path().read_text())==denied
    click('back')
    click('settings')
    click('gpu-open')
    click('gpu-last')
    assert result('unavailable')==denied
    tab.evaluate("mode='caveat'")
    click('gpu-run')
    assert result('unavailable')['contextError']=='performance caveat'
    assert tab.evaluate('contexts===2 && gpuOptions.failIfMajorPerformanceCaveat')
    click('gpu-direct')
    assert result('unavailable')['initialAttempt']['contextError']=='performance caveat'
    assert tab.evaluate('contexts===3 && !gpuOptions.failIfMajorPerformanceCaveat')
    assert not tab.locator('[data-do=gpu-direct]').count()
    tab.evaluate("mode='emulated'")
    click('gpu-run')
    assert result('emulated')['adapter']['emulated']
    assert tab.evaluate('gpuOptions.failIfMajorPerformanceCaveat')
    tab.evaluate("mode='masked'")
    click('gpu-run')
    tab.wait_for_function("document.querySelector('#gpu-now')?.textContent==='Rotating cube'")
    snapshot = tab.evaluate("JSON.parse(sessionStorage.getItem('ridgeline.gpu-pending'))")
    assert snapshot['status']=='running' and snapshot['stage']=='cube360'
    assert tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.gpu-report'))")==snapshot
    assert not snapshot['adapter']['driverInfoExposed'] and not snapshot['timerAvailable']
    tab.keyboard.press('Escape')
    cancelled = result('cancelled')
    assert cancelled['stages'][-1]['status']=='stopped' and cancelled['stages'][-1]['gpu']['medianMs'] is None
    assert tab.evaluate("testContext.isContextLost() && !localStorage.getItem('ridgeline.webgl-recovery')")
    click('gpu-run')
    tab.wait_for_function("document.querySelector('#gpu-now')?.textContent==='Rotating cube'")
    tab.evaluate("""()=>{
      Object.defineProperty(document,'hidden',{configurable:true,value:true})
      document.dispatchEvent(new Event('visibilitychange'))
      delete document.hidden
    }""")
    result('hidden')
    assert tab.evaluate("!localStorage.getItem('ridgeline.webgl-recovery')")
    # A new tab can read the local copy without declaring that a concurrent
    # run in another tab crashed. It must never automatically probe WebGL.
    tab.evaluate("r=>localStorage.setItem('ridgeline.gpu-report',JSON.stringify(r))",snapshot)
    tab.reload()
    assert tab.locator('.gpu-results h2').text_content()=='Last checkpoint'
    assert tab.evaluate("contexts===0 && !localStorage.getItem('ridgeline.webgl-recovery')")
    # Restore a real checkpoint without giving the previous run a chance to finish.
    tab.evaluate("r=>sessionStorage.setItem('ridgeline.gpu-pending',JSON.stringify(r))",snapshot)
    tab.reload()
    assert result('interrupted')['stage']=='cube360'
    assert tab.evaluate("contexts===0 && !!localStorage.getItem('ridgeline.webgl-recovery')")
    click('back')
    click('settings')
    click('gpu-retry')
    assert tab.evaluate("contexts===0 && !localStorage.getItem('ridgeline.webgl-recovery')")
    click('back')
    click('gpu-open')

    for case, status in [('masked','loss'),('shader','shader'),('error','gpuError')]:
        tab.evaluate('value=>window.mode=value',case)
        click('gpu-run')
        if case=='masked':
            tab.wait_for_function("document.querySelector('#gpu-now')?.textContent==='Rotating cube'")
            tab.evaluate("testContext.getExtension('WEBGL_lose_context').loseContext()")
        report = result(status)
        assert report['stage']=='cube360' and report['stages'][0]['status']=='stopped'
        if case=='shader':
            assert report['shaderError']['codes']==['X4532']
        if case=='error':
            assert report['glError']=='0x502'
        assert tab.locator('.gpu-recovery').is_visible()
        click('gpu-retry')
        assert tab.evaluate("!localStorage.getItem('ridgeline.webgl-recovery') && testContext.isContextLost()")
    # A main thread that resumes inside rAF must still notice the timeout.
    tab.evaluate("""()=>{
      const now=performance.now.bind(performance)
      window.mode='masked'
      document.querySelector('[data-do=gpu-run]').click()
      performance.now=()=>now()+8100
    }""")
    assert result('timeout')['stopPhase']=='context'
    assert tab.evaluate("!!localStorage.getItem('ridgeline.webgl-recovery')")
    # Private browsing may block both local storage APIs. Keep the in-memory report.
    tab.add_init_script("""
      for(const key of ['localStorage','sessionStorage'])
        Object.defineProperty(window,key,{get(){throw Error('Access denied')}})
    """)
    tab.reload()
    click('gpu-run')
    tab.locator('.gpu-results').wait_for()
    click('gpu-copy')
    assert json.loads(tab.locator('#gpu-copy-text').input_value())['status']=='unavailable'
    assert all(link in [url,url+'?diagnostics=1'] for link in requests), requests
    assert not errors, errors
    print('GPU lobby, cancellation, hidden tabs, emulation, recovery, privacy, JSON, clipboard and reload passed.')
    browser.close()
