"""Motion and lifecycle regression tests. Run after node build.mjs --qa.
The clock is controlled here, so these checks must never be used for FPS.
Use run-benchmark.py for real presentation times on the production file.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os, sys
folder=Path(sys.argv[1] if len(sys.argv)>1 else 'reports/motion')
folder.mkdir(parents=True,exist_ok=True)
fixture=Path(__file__).with_name('fixture.html').read_text()
with sync_playwright() as playwright:
    browser=playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),
        headless=True,args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    t=browser.new_page(viewport={'width':1920,'height':1080})
    errors=[]
    t.on('pageerror',lambda e:errors.append(str(e)[:600]))
    t.on('console',lambda msg:errors.append(msg.text[:1100]) if msg.type=='error' else None)
    # Hold the engine clock still. Each checked view is an actual submitted GL
    # frame, not an interpolated image or a mock rendering context.
    t.add_init_script("window.requestAnimationFrame=()=>0;")
    t.route("https://ridgeline.test/",lambda r:r.fulfill(body=fixture,content_type="text/html; charset=utf-8"))
    t.goto("https://ridgeline.test/")
    t.evaluate("""() => {
      window.g=testGame;g.settings.backend='gpu';g.settings.quality='medium'
      g.settings.adaptive=false;g.settings.mute=true;g.input.unlocked=true
      g.bench.camera('valley',true)
    }""")
    t.wait_for_function("g.view.env.surface.userData.ready&&g.view.env.relief.userData.ready&&g.view.env.uniforms.fieldAtlas.value.userData.ready&&g.view.env.cover.pines.material.uniforms.map.value.image?.width>0",polling=100)
    t.evaluate("""() => {
      const v=g.view, b=g.bench, gl=v.renderer.getContext()
      const data=new Uint8Array(1920*1080*4)
      let saved=null
      window.measure=(angle,dt,quality)=>{
        g.settings.quality=quality
        const i={...b.poseInput,yaw:b.poseInput.yaw+angle}
        b.draw(dt,i,true)
        const w=v.canvas.width,h=v.canvas.height,n=w*h
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,data)
        let luma=0,pale=0,black=0,delta=0
        for(let k=0;k<4*n;k+=4){
          const y=(data[k]*.25+data[k+1]*.625+data[k+2]*.125)
          luma+=y
          if(y<3)black++
          if(y>253)pale++
          if(saved&&saved.length===4*n)delta+=Math.abs(saved[k+1]-data[k+1])
        }
        if(!saved)saved=data.slice(0,n*4)
        return {angle,dt,quality,w,h,shadow:v.env.atlas.width,textures:v.renderer.info.memory.textures,
          yawError:Math.abs(v.camera.rotation.y+i.yaw),glError:gl.getError(),resolve:!!v.resolve,
          luma:luma/n,black:black/n,pale:pale/n,change:delta/n}
      }
    }""")
    frames=[]
    def frame(offset,dt=0,preset='medium'):
        v=t.evaluate("a=>measure(...a)",[offset,dt,preset])
        assert not errors, errors
        assert v['glError']==0 and v['yawError']<1e-6,v
        assert 38<v['luma']<207 and max(v['black'],v['pale'])<.10,v
        assert (v['w'],v['h'])==dict(low=(960,540),medium=(1280,720),high=(1920,1080))[preset],v
        assert v['resolve']==(preset!='low')
        frames.append(v)
        return v
    original=frame(0)
    for offset in [.001,.002,.003,.007,.011]:
        result=frame(offset)
        assert abs(result['luma']-original['luma'])<1.9 and result['change']<23,result
    for offset in [.20,.45,-.37]:frame(offset)
    recovered=frame(0)
    assert recovered['change']<.12, recovered
    assert all(f['shadow']==3072 for f in frames)
    assert max(f['textures'] for f in frames)==min(f['textures'] for f in frames)
    for turn in [-.22,-.084,0,.074,.105]:frame(turn,1/30)
    for q in ['low','high','medium']:frame(0,0,q)
    print('Turn sweep, stable projection, fixed exposure and presets',json.dumps({k:original[k] for k in ['w','h','luma','textures']}),flush=True)
    (folder/'motion.json').write_text(json.dumps(frames,indent=2))
    # A second lifecycle exercises the real input listeners, game camera and
    # thermal budget switch independently of the benchmark.
    t.evaluate("""()=>{g.bench.stop();g.settings.backend='cpu';g.input.unlocked=true;
      g.action('solo');g.action('deploy');g.input.unlocked=true;g.update(.034,.034)
      window.hero=g.sim.players[0];window.fromZ=hero.z
    }""")
    t.keyboard.down('w')
    positions=t.evaluate("""()=>Array.from({length:18},()=>{
      g.update(1/60,1/60)
      return [hero.z,g.view.camera.position.z]
    })""")
    assert positions[-1][0]<positions[0][0]-.55,positions
    assert sum(abs(b[1]-a[1])>1e-5 for a,b in zip(positions,positions[1:]))>=14,positions
    t.evaluate("window.dispatchEvent(new Event('blur'))")
    assert t.evaluate("g.screen==='pause'&&g.input.keys.size===0")
    t.keyboard.up('w')
    t.evaluate("g.resume()")
    t.set_viewport_size({'width':1183,'height':713})
    sizes=t.evaluate("""()=>{g.update(.033,.033);return [g.view.camera.aspect,document.querySelector('#hud').width]}""")
    assert abs(sizes[0]-1183/713)<.00001 and sizes[1]==1183,sizes
    t.evaluate("g.restart();g.update(.034,.034)")
    assert t.evaluate("g.sim.status==='live'&&!g.sim.saved&&g.sim.time<.1")
    t.evaluate("g.leave()")
    assert t.evaluate("g.screen==='menu'&&!g.sim&&!g.view.env")
    t.close()
    retina=browser.new_page(viewport={'width':1024,'height':640},device_scale_factor=2)
    retina.on('pageerror',lambda e:errors.append(str(e)[:600]))
    retina.add_init_script("window.requestAnimationFrame=()=>0;")
    retina.route("https://ridgeline.test/",lambda r:r.fulfill(body=fixture,content_type="text/html; charset=utf-8"))
    retina.goto('https://ridgeline.test/')
    retina.evaluate("""()=>{
      const app=testGame;app.action('settings')
      for(const [key,value] of Object.entries({quality:'low',backend:'cpu',adaptive:false})){
        const field=document.querySelector('[data-opt="'+key+'"]')
        if(value===false)field.checked=value
        else field.value=value
        field.dispatchEvent(new Event('input'))
      }
    }""")
    retina.reload()
    saved=retina.evaluate("""()=>{
      const app=testGame;app.input.unlocked=true
      app.action('solo');app.action('deploy');app.update(.035,.035)
      const {adaptive,backend,quality}=app.settings
      return {adaptive,backend,quality,world:app.view.canvas.width,hud:document.querySelector('#hud').width}
    }""")
    assert saved['quality']=='low' and not saved['adaptive'] and saved['backend']=='cpu',saved
    assert saved['world']<1024<saved['hud'],saved
    print('High DPI and saved quality settings passed',saved)
    assert not errors,errors
    print('Interpolation, movement, blur, resume, resize, restart and cleanup passed.')
    browser.close()
