"""Exercise Siesta's briefing, orders, in-room interactions and replay in Chromium.

Run after node build.mjs --qa. Combat with live guards and continuous movement
is covered separately in siesta-run.mjs.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright


def press(page, action):
    page.locator(f'[data-do="{action}"]').first.evaluate("el => el.click()")


def check(browser):
    page = browser.new_page(viewport={"width": 1280, "height": 720})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("https://ridgeline.test/**", lambda req: req.fulfill(
        content_type="text/html", path=str(Path(__file__).with_name("fixture.html"))))
    page.add_init_script("window.requestAnimationFrame=()=>0")
    page.goto("https://ridgeline.test/")
    js = page.evaluate
    js("""window.g=testGame
      Object.assign(g.settings,{backend:'cpu',quality:'low',adaptive:false,mute:true})
      g.input.unlocked=true
      window.frame=()=>g.update(.034,.034)
      window.ticks=n=>{ for(let i=0;i<n;i++)g.sim.step(1/30) }""")
    press(page, "solo")
    assert page.input_value("#maps") == "0"
    for choice in ["siesta", "practice", "0", "siesta"]:
        page.select_option("#maps", choice)
        assert page.input_value("#maps") == choice
        assert js("!!g.map.intel") == (choice == "siesta")
        assert ("Intel" in page.text_content(".legend")) == (choice == "siesta")
    assert "Siesta Village" in page.text_content(".hero")
    press(page, "controls")
    assert "watching the case" in page.inner_text("#screen")
    page.keyboard.press("Escape")
    press(page, "deploy")
    js("frame()")
    assert js("g.screen==='game'&&g.sim.world.surfaces&&g.sim.intel.length===3")
    page.keyboard.press("6")
    js("frame()")
    assert js("g.sim.players[0].kit==='recon'")
    page.keyboard.press("Tab")
    page.keyboard.press("2")
    page.keyboard.press("ArrowRight")
    # Hover a case, zoom without moving the mouse and place a recon pin.
    x, y = js("""()=>{
      const s=g.sim,site=s.intel[0],r=document.querySelector('#tm-canvas').getBoundingClientRect()
      return [r.x+(.5+site.x/(2*s.world.bound))*r.width,r.y+(.5+site.z/(2*s.world.bound))*r.height]
    }""")
    page.mouse.move(x, y)
    for zoom in (3, 6):
        page.keyboard.press("z")
        assert js("g.mapUI.zoom") == zoom
    page.mouse.click(x, y)
    assert js("""()=>{
      const p=g.sim.teams[0][0].draft[0],a=g.sim.intel[0]
      return p?.recon&&p.x===a.x&&p.z===a.z&&!g.sim.teams[0][1].draft.length
    }""")
    page.keyboard.press("Tab")
    page.keyboard.press("f")
    js("g.input.poll(.25)")
    assert js("g.sim.teams[0][0].points.some(p=>p.recon)")
    # Fix positions on either side of each case to test E and HUD timing
    # independently of the simulation's longer combat and navigation checks.
    js("""()=>{
      const s=g.sim
      for(const guard of s.guards)guard.hp=0
      s.order(0,0,'hold')
      window.arrive=i=>{
        const {x,z}=s.intel[i]
        Object.assign(s.players[0],{x:x-.9,z:z+.8})
        Object.assign(s.squads[0][0],{x:x+.9,z:z+.8})
        g.input.heading(s.players[0])
        g.view.remember()
        return frame()
      }
    }""")
    for i in (1, 0, 2):
        js("arrive(%d)" % i)
        assert js("g.sim.nextInteraction(0)?.action==='intel'")
        page.keyboard.press("e")
        js("ticks(45); frame()")
        assert js("g.sim.intel[%d].search.elapsed>1" % i)
        js("ticks(45); frame()")
        assert js("g.sim.intel[%d].done" % i)
    page.keyboard.press("Tab")
    assert "EXTRACT NORTH" in page.inner_text(".tm-objective").upper()
    page.keyboard.press("Tab")
    js("""()=>{
      const s=g.sim,{x,z}=s.extract
      Object.assign(s.players[0],{x,z})
      window.previousSurfaces=s.world.surfaces
      ticks(45)
      return frame()
    }""")
    assert js("g.screen==='debrief'&&g.sim.status==='won'")
    assert "radio codes secured" in page.inner_text("#screen")
    assert "prisoner" not in page.inner_text("#screen").lower()
    press(page, "restart")
    js("frame()")
    assert js("""g.sim.world.surfaces===previousSurfaces && g.sim.status==='live' &&
      g.sim.intel.every(site=>!site.done && !site.search) && g.sim.players[0].z>150""")
    page.keyboard.press("Escape")
    press(page, "leave")
    press(page, "solo")
    page.select_option("#maps", "0")
    press(page, "deploy")
    js("frame()")
    assert js("!g.sim.intel&&g.sim.prisoner&&g.sim.world.bound===80")
    page.goto("https://ridgeline.test/?mission=siesta")
    assert page.input_value("#maps") == "siesta"
    # The High briefing uses actual captures of this map at both times.
    day = js("getComputedStyle(document.querySelector('#art')).backgroundImage")
    page.select_option("#time-of-day", "night")
    assert js("getComputedStyle(document.querySelector('#art')).backgroundImage") != day
    page.select_option("#time-of-day", "day")
    page.set_viewport_size({"width": 960, "height": 540})
    # Redeploy in the same page to exercise cache invalidation on a quality change.
    for tier in ("high", "basic"):
        js("""tier=>{
          window.g=testGame
          Object.assign(g.settings,{assetQuality:tier,backend:'cpu',quality:'native',adaptive:false,motion:false,mute:true,fov:67})
          g.input.unlocked=true;g.start(g.siesta)
          window.v=g.view;window.r=v.renderer;window.lead=g.sim.players[0]
        }""",tier)
        assert js("v.env.assetQuality") == tier
        page.wait_for_function("""v.env.surface.userData.ready&&v.env.relief.userData.ready&&
          v.env.cover.pines.material.uniforms.map.value.image?.width&&v.env.terrain.material.uniforms.ground.value.image?.width&&
          v.env.sky.material.uniforms.skyMap.value.image?.width&&v.env.uniforms.fieldAtlas.value.userData.ready""", polling=60)
        js("v.render(0,lead,0,0,1,true)")
        page.wait_for_function("r.background?.ready", polling=30)
        # Desert deployments have no firs. The worker must still start
        # without generating, copying or downsampling the alpine canopy.
        assert js("!v.env.cover.pines.geometry.index.count && !r.tree")
        # Enter a new tile, look across the distant horizon, zoom and pan
        # back. Compare the first frame of each turn, including new uploads.
        frames, skipped = js("""async()=>{
          let frames=0,skipped=0
          const turn=()=>{r.previousKey='turn';r.lastCam='';r.moving=true}
          for(const [x,z,height,yaw,pitch] of [[0,150,3,0,-.15],[-4,34,13,.09,-.29],[4,8,2,.2,.19]]){
            for(const offset of [-.024,.03,-.42,.23,.14,1.3,-2.7]){
              Object.assign(lead,{x,z,lift:height-1.62,yaw:yaw+offset,pitch:pitch-(offset===.23?.32:0),zoom:offset===.14?4:0})
              v.remember();turn()
              await v.render(0,lead,0,0,1,true)
              if(!r.parallelFrame)continue
              frames++
              skipped+=v.env.scenery.filter(m=>m.visible&&r.cache.get(m.geometry)?.workerOnly).length
              const color=r.rgb.slice(),depth=r.depth.slice()
              turn();r.clear(v.vision);r.renderScene(v,false)
              for(let i=0;i<color.length;i++)if(color[i]!==r.rgb[i]||depth[i]!==r.depth[i])
                throw Error('Split-frame mismatch at '+[x,z,offset,i])
            }
          }
          return [frames,skipped]
        }""")
        assert frames >= 15 and skipped > 0, (tier, frames, skipped)
    assert not errors, errors
    page.close()
    print("Siesta briefing, sniper switch, zoom, recon, three copies, extraction and replay passed.")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"))
        try:
            check(browser)
        finally:
            browser.close()
