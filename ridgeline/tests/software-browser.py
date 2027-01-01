"""Smoke-test CPU rendering after node build.mjs --qa. No server required."""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

FIXTURE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("fixture.html")
SETUP = """
window.requestAnimationFrame = () => 0;
const cache = {};
Object.defineProperty(window, "localStorage", {value:{
  setItem(k,v){cache[k]=v}, getItem(k){return cache[k]??null}, removeItem(k){delete cache[k]}
}});
"""
CHECK = """()=>{
  const game=testGame,v=game.view,r=v.renderer
  const hero=game.sim.players[0],settings=game.settings
  const pose={yaw:hero.yaw,pitch:hero.pitch,aim:false}
  const states=[]
  function render(preset) {
    settings.quality=preset
    v.render(1/30,pose)
    let sum=0,transparent=0
    for(let i=0;i<r.rgb.length;i+=79) {
      const color=r.rgb[i]
      if((color>>>24)!==255)transparent++
      sum=(Math.imul(sum,31)+color)>>>0
    }
    states.push({preset,size:[r.w,r.h],transparent,calls:r.info.render.calls,
      triangles:r.info.render.triangles,sum,surface:r.surface?.length})
    return r.baseColor.slice()
  }
  function changed(a,b) {
    let total=0
    for(let i=0;i<a.length;i++)if(a[i]!==b[i])total++
    return total
  }
  const original=render("medium")
  const stationary=render("medium")
  const moved={x:-.5,z:-5.8,yaw:-.645,pitch:-.055}
  Object.assign(hero,moved);Object.assign(pose,moved)
  const chapel=render("medium")
  v.env.surface.userData.ready=false
  r.lastCam=""
  const flat=render("medium")
  v.env.surface.userData.ready=true
  r.lastCam=""
  render("low")
  render("high")
  render("medium")
  return {states,fast:!!r.fast,stable:changed(original,stationary),
    motion:changed(original,chapel),materials:changed(chapel,flat)}
}"""


def check(browser, source, wasm):
    tab = browser.new_page(viewport={"width": 1280, "height": 720})
    failures = []
    tab.on("pageerror", lambda e: failures.append(str(e)))
    try:
        # The synchronous uniform loader must also work on browsers
        # without a native stream decoder or WebAssembly.
        setup = SETUP + ("" if wasm else "window.WebAssembly = window.DecompressionStream = undefined;")
        tab.set_content(source.replace("<head>", "<head><script>"+setup+"</script>", 1))
        tab.evaluate("""()=>{
          const g=testGame
          Object.assign(g.settings,{backend:'cpu',quality:'medium',adaptive:false,mute:true})
          g.input.unlocked=true
          g.action('solo')
          g.action('deploy')
        }""")
        tab.wait_for_function("""()=>{
          const v=testGame.view
          return !!(v?.env?.surface.userData.ready && v.env.uniforms.fieldAtlas.value.userData.ready &&
            v.env.cover.pines.material.uniforms.map.value.image?.width &&
            v.scene.children[0].material.uniforms.skyMap.value.image?.width &&
            v.scene.children[1].material.uniforms.ground.value.image?.width)
        }""", polling=50, timeout=30000)
        result = tab.evaluate(CHECK)
        assert result["fast"] == wasm, result
        assert result["stable"] == 0, result
        assert result["motion"] > 90000, result
        assert result["materials"] > 10000, result
        expected = {"low":[768,432], "medium":[960,540], "high":[1280,720]}
        for index,state in enumerate(result["states"]):
            assert state["size"] == expected[state["preset"]], state
            assert state["transparent"] == 0, state
            assert state["calls"] > 0 and state["triangles"] > 0, state
            if index != 3:
                assert state["surface"] == 9*512*512, state
        if wasm:
            # Force both orders at the same pose and clock. Opaque hands can
            # claim depth early, but the lens, dot and muzzle must still blend.
            assert tab.evaluate('''()=>{
              const v=testGame.view,r=v.renderer,p=v.sim.players[0]
              for(const [aim,kick,reload] of [[0,0,0],[1,0,0],[.82,.9,0],[0,0,1.2]]){
                v.aim=aim;v.kick=kick;p.reload=reload
                const i={yaw:p.yaw,pitch:p.pitch,aim:!!aim}
                r.moving=false;r.lastCam=''
                v.render(0,i)
                const original=r.rgb.slice()
                r.previousKey='move';r.lastCam='';r.moving=true
                v.render(0,i)
                if(!r.depth.some(z=>z>64)||original.some((c,j)=>r.rgb[j]!==c))return false
                v.render(0,i)
                if(!r.lastCam)return false
                // The next still frame restores the clean backdrop first.
                // Its opaque rifle may reject hidden actors, but the final
                // colour must match the full draw including the lens.
                v.render(0,i)
                if(!r.reusedScene||!r.depth.some(z=>z>64)||original.some((c,j)=>r.rgb[j]!==c))return false
              }
              return true
            }''')
        else:
            # Browser downsampling must preserve both gaps and solid leaves
            # across every JavaScript mip level, including flipped canvases.
            assert tab.evaluate('''()=>{
              const r=testGame.view.renderer
              return [r.tree,r.tuft,r.scrub].every(levels=>
                levels.length===6&&levels.every((mip,i)=>
                  mip.length===levels[0].length/(4**i)&&
                  mip.some(c=>!c)&&mip.some(c=>c>>>24===255)))
            }''')
            # Cross one light-mask texel on a 2 km field. The rendered
            # shadow must vary smoothly even without a WebAssembly kernel.
            assert tab.evaluate('''()=>{
              const r=Object.create(testGame.view.renderer)
              Object.assign(r,{w:32,h:1,generated:true,arid:false,regional:null,span:2036,maskScale:1024/2036,
                depth:new Float32Array(32),rgb:new Uint32Array(32),
                turf:new Uint32Array(512**2).fill(0xffcccccc),
                mask:new Uint32Array(1024**2).fill(0xffff0000)})
              for(const i of [511,512])r.mask[i*1024+512]=0xffffff00
              const half=.5/r.maskScale
              function smooth(){
                r.depth.fill(0);r.rgb.fill(0)
                r.tri(1,0,0,0,1,-half,0,64,0,1,3*half,0,0,64,1,-half,0)
                return new Set(r.rgb).size>24 && r.rgb.every((c,i)=>!i||c>=r.rgb[i-1])
              }
              if(!smooth())return false
              // The regional path (now also used in the original valley)
              // interpolates prelit RGB. Hold microdetail constant here.
              r.regional={color:r.mask.fill(0x202020),page:r.turf.fill(0x800080)}
              for(const i of [511,512])r.mask[i*1024+512]=0xcccccc
              return smooth()
            }''')
        # The projected sight can cover just a few pixels. Verify its bright
        # centre survives between pixel centres and on an exact scanline.
        assert tab.evaluate('''()=>{
          const v=testGame.view,r=v.renderer,p=v.sim.players[0]
          v.aim=1;v.kick=0;p.reload=0
          for(const [w,h] of [[480,270],[766,431],[815,509],[960,540]]){
            r.setSize(w,h)
            v.render(0,{aim:true,yaw:p.yaw,pitch:p.pitch})
            if(r.w!==w||r.h!==h||!v.gun.userData.red.visible)return false
            for(let y=(h-1)>>1;y<=h>>1;y++)for(let x=(w-1)>>1;x<=w>>1;x++){
              const c=r.rgb[y*w+x]
              if((c&255)-(c>>8&255)<100)return false
            }
          }
          return true
        }''')
        assert not failures, failures
        print("WebAssembly" if wasm else "JavaScript", "passed. Camera, cache, materials, depth, counters and resize.")
    finally:
        tab.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        app = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),
                                         headless=True, args=["--disable-dev-shm-usage"])
        try:
            text = FIXTURE.read_text()
            for use_kernel in (True, False):
                check(app,text,use_kernel)
        finally:
            app.close()
