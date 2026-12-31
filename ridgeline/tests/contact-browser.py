"""Exercise the actual game camera, shot input, near cover and hit feedback."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

fixture = Path(__file__).with_name("fixture.html")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
                                 headless=True, args=["--enable-unsafe-swiftshader"])
    for backend in ("cpu", "gpu"):
        tab = browser.new_page(viewport={"width": 960, "height": 540})
        errors = []
        tab.on("pageerror", lambda error: errors.append(str(error)))
        tab.route("https://ridgeline.test/", lambda route: route.fulfill(
            path=fixture, content_type="text/html; charset=utf-8"))
        tab.add_init_script("""
          window.requestAnimationFrame=()=>0
          // Classic couples the camera to the sight on the first recoil frame.
          localStorage.setItem('ridgeline.options',JSON.stringify({bodycam:false}))
        """)
        tab.goto("https://ridgeline.test/")
        assert tab.title().startswith("Ghost Commander")
        tab.evaluate("""backend=>{
          window.g=testGame
          Object.assign(g.settings,{backend,adaptive:false,quality:'low',mute:true})
          const map=structuredClone(g.original)
          map.items=map.items.slice(0,4)
          map.items.push({k:'crate',x:0,z:0,s:1,r:0},{k:'guard',x:.55,z:-4,s:1,r:0})
          map.roads=[]
          g.start(map)
          g.input.unlocked=true
          g.sim.order(0,0,'hold');g.sim.order(0,0,'silent')
          g.sim.random=()=>.5
        }""", backend)
        tab.wait_for_function("g.view.env.surface.userData.ready && g.view.env.relief.userData.ready", polling=100)
        assert tab.evaluate("!!g.view.renderer.software") == (backend == "cpu")
        for x, target, low, hit in ((.55, .55, False, True), (-.55, -.55, False, False),
                                    (.23, -.08, False, True), (.55, .55, True, True)):
            data = tab.evaluate("""([x,target,low])=>{
              const p=g.sim.players[0],guard=g.sim.guards[0],cam=g.view.camera
              Object.assign(p,{x,z:4,cool:0,rise:0,drift:0,sightTime:0})
              Object.assign(guard,{x:target,z:-4,hp:60})
              Object.assign(g.input,{yaw:0,pitch:low?-.065:-.115,crouch:low,mouseAim:true})
              g.hud.hit=0
              g.update(1/30,1/30)
              const height=cam.position.y
              g.shotTap()
              g.update(1/30,1/30)
              return {hp:guard.hp,marker:g.hud.hit>0,kick:g.view.kick,y:height,
                pitch:cam.rotation.x,yaw:-cam.rotation.y,sight:g.input.sight(),
                base:g.input.pitch,drift:cam.position.y-height}
            }""", [x, target, low])
            assert data["hp"] == (22 if hit else 60) and data["marker"] == hit, data
            assert data["kick"] > 0 and data["drift"] == 0, data
            assert 0 < data["pitch"] - data["base"] < .025, data
            for axis in ("yaw", "pitch"):
                assert abs(data[axis] - data["sight"][axis]) < 1e-8, data
            if x == .55 and not low:
                standing = data["y"]
            if low:
                assert abs(standing - data["y"] - .57) < 1e-6, data
        assert not errors, errors
        print(backend, "crate, shoulder, crouch, recoil and hit feedback passed.")
        tab.close()
    browser.close()
