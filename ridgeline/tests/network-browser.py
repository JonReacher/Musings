"""Two-tab UI integration, including a controller-only lobby code.

Run node build.mjs --qa, then python3 tests/network-browser.py with Playwright
and Chromium installed. A local ordered queue replaces the network transport.
The separate network-live.mjs check runs real native WebRTC channels.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright


def press(page, action):
    page.locator(f'[data-do="{action}"]').first.evaluate('el=>el.click()')


def tab(browser, fixture, fragment="", width=1280):
    page = browser.new_page(viewport={"width": width, "height": 720})
    page.set_default_timeout(30000)
    page.route("https://ridgeline.test/", lambda req: req.fulfill(
        status=200, content_type="text/html", body=fixture))
    page.add_init_script("""window.raf=[]
        window.requestAnimationFrame=fn=>raf.push(fn)
        window.advance=()=>{
          for(let j=0;j<3;j++){
            window.t0=(window.t0||performance.now())+34
            for(const fn of raf.splice(0))fn(t0)
          }
        }""")
    page.goto("https://ridgeline.test/"+fragment)
    return page


def pair(host, guest):
    for page, role in ((host, "host"), (guest, "guest")):
        page.evaluate("""role=>{
          const a=testGame,n=a.net,h=role==='host'
          a.settings.backend='cpu';a.settings.quality='low'
          a.input.unlocked=true
          Object.assign(n,{role,code:'P7NTJ9M8',stage:h?'lobby':'joining',map:h?a.original:null,
            localName:h?'Birch':'Ash',ticket:'2842',peer:{destroy(){}}})
          n.render()
          window.outbox=[]
          const handlers={}
          window.endpoint={open:true,on(key,fn){handlers[key]=fn},send(msg){outbox.push(msg)},
            close(){this.open=false;handlers.close?.()},accept(msg){handlers.data(msg)}}
          n.bind(endpoint)
        }""", role)


def flush(host, guest):
    for _ in range(6):
        done = True
        for source, sink in ((host, guest), (guest, host)):
            data = source.evaluate("outbox.splice(0)")
            if data:
                done = False
                sink.evaluate("packets=>packets.forEach(msg=>endpoint.accept(msg))", data)
        if done:
            return


def check(browser):
    fixture = Path(__file__).with_name("fixture.html").read_text()
    a = tab(browser, fixture)
    b = tab(browser, fixture, "#join=P7NT-J9M8", 1050)
    assert b.evaluate("testGame.screen==='online'&&location.hash===''")
    assert b.input_value("#net-join-code") == "P7NT-J9M8"
    b.fill("#net-join-code", "")
    press(a, "online")
    for page in (a, b):
        press(page, "net-manual")
        assert page.locator('[data-do="net-direct-host"]').is_visible()
        press(page, "net-manual")
        assert not page.locator('[data-do="net-direct-host"]').is_visible()

    b.evaluate("testGame.input.device(true)")
    press(b, "net-dial")
    typed = b.evaluate("""()=>{
      const n=testGame.net,i=testGame.input,original=n.open
      let capture=null
      n.open=(host,code)=>capture=code
      for(const c of 'P7NTJ9M8'){
        const selector=document.activeElement
        if(!selector.matches('.net-slot'))throw Error('No controller code slot focused')
        let limit=35
        while(selector.value!==c&&--limit)i.nav('Right')
        if(limit===0)throw Error('Selector did not change')
        i.nav('Down')
      }
      i.pressNav();n.open=original
      return capture
    }""")
    assert typed == "P7NTJ9M8"
    pair(a, b)
    flush(a, b)
    assert a.evaluate("testGame.net.pending===endpoint")
    assert b.evaluate("testGame.net.stage==='requested'")
    press(a, "net-accept")
    flush(a, b)
    launch = a.locator('[data-do="net-launch"]')
    assert b.evaluate("testGame.net.stage==='lobby'")
    assert not launch.is_enabled()
    for choice in ("siesta", "0"):
        a.select_option("#net-map", choice)
        flush(a, b)
        for page in (a, b):
            assert page.evaluate("!!testGame.net.map.intel") == (choice == "siesta")
            assert ("Intel" in page.text_content(".legend")) == (choice == "siesta")
            assert ("Recon point" in page.text_content(".net-tip")) == (choice == "siesta")
    press(b, "net-ready")
    flush(a, b)
    assert launch.is_enabled()
    a.select_option("#net-level", "veteran")
    flush(a, b)
    assert not launch.is_enabled()
    assert b.evaluate("testGame.net.level==='veteran'")
    press(b, "net-ready")
    flush(a, b)
    assert launch.is_enabled()
    a.select_option("#net-time", "night")
    flush(a, b)
    assert not launch.is_enabled()
    assert b.evaluate("testGame.net.night&&!testGame.night")
    assert "Night" in b.text_content(".brief-panel")
    assert not b.locator("#net-time").count()
    press(b, "net-ready")
    flush(a, b)
    a.select_option("#net-fog", "120")
    flush(a, b)
    assert not launch.is_enabled()
    assert not b.locator("#net-fog").count()
    assert "Fog 120 m" in b.text_content(".brief-panel")
    press(b, "net-ready")
    flush(a, b)
    for page in (a, b):
        page.set_viewport_size({"width": 860, "height": 580})
    press(a, "net-launch")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("testGame.net.streaming&&testGame.screen==='game'")
        assert page.evaluate("testGame.sim.night&&!!testGame.view.env.night")
        assert page.evaluate("testGame.view.visibility===120&&testGame.view.env.air.density>0")
    # Each camera keeps its own vision while movement and orders replicate.
    a.keyboard.press("o")
    b.keyboard.press("o")
    b.keyboard.press("o")
    b.evaluate("""()=>{
      const a=testGame
      a.setGroup(1);a.order('hold');a.order('silent');a.input.keys.add('KeyW')
    }""")
    for _ in range(6):
        for page in (b, a):
            page.evaluate("advance()")
            flush(a, b)
    for page in (a, b):
        assert page.evaluate("testGame.sim.teams[1][0].mode==='hold'")
        assert page.evaluate("testGame.sim.teams[1][1].mode==='follow'")
        assert page.evaluate("testGame.sim.players[1].z<testGame.sim.players[1].home.z-1")
    assert b.evaluate("testGame.hud.log.some(m=>m.text.includes('Hold fire'))")
    assert [page.evaluate("testGame.view.vision") for page in (a, b)] == [1, 2]
    a.keyboard.press("o")
    a.keyboard.press("o")
    b.keyboard.press("o")
    b.evaluate("""()=>{
      const g=testGame
      g.input.keys.clear()
      for(const [x,z] of [[23,59.5],[26,54],[25,49]])g.order("route",{x,z})
    }""")
    flush(a, b)
    for page in (a, b):
        page.evaluate("advance()")
        flush(a, b)
    for page in (a, b):
        assert page.evaluate("testGame.sim.teams[1][0].draft.length===3 && testGame.sim.teams[1][0].mode==='hold'")
    b.evaluate("testGame.order('moveRoute')")
    flush(a, b)
    for page in (a, b):
        page.evaluate("advance()")
        flush(a, b)
    for page in (a, b):
        assert page.evaluate("testGame.sim.teams[1][0].points.length===3 && !testGame.sim.teams[1][0].draft.length")
    # Guest and host use the same pad input path. Neither wheel may slow the
    # simulation. Only one action packet may be sent for the two-bumper gesture.
    for page in (a, b):
        page.evaluate("""()=>{
          let pad
          Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
          window.samplePad=(buttons=[],axes=[0,0,0,0],dt=1/30)=>{
            pad={index:0,id:'Xbox',mapping:'standard',connected:true,axes,
              buttons:Array.from({length:17},(_,i)=>({pressed:buttons.includes(i)}))}
            testGame.input.poll(dt)
          }
          // Poll for elapsed milliseconds, including uneven frames. Input
          // timing is independent of the CPU renderer and network flushes.
          window.padDown=(button,ms)=>{
            const frames=[16,41,23,87,32,61]
            for(let i=0;ms>0;i++){
              const elapsed=Math.min(ms,frames[i%frames.length])
              samplePad([button],undefined,elapsed/1000)
              ms-=elapsed
            }
          }
          window.padTap=button=>{padDown(button,80);samplePad()}
          window.padHold=button=>{padDown(button,600);samplePad()}
        }""")
    b.evaluate("padTap(15);samplePad([4],[0,0,-1,0])")
    assert b.evaluate("testGame.radial.active && !testGame.radial.slow && testGame.group===2 && testGame.radial.index===-1")
    b.evaluate("samplePad([4,5],[-1,0,1,0]);samplePad()")
    assert b.evaluate("outbox.map(p=>JSON.parse(p)).filter(p=>p.t==='action').map(p=>p.name)") == ['standby']
    flush(a, b)
    a.evaluate("advance()")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("testGame.sim.teams[1][1].staged.cmd==='hold' && testGame.sim.teams[1][1].mode==='follow'")
    a.evaluate("padTap(4)")
    assert a.evaluate("testGame.radial.active && !testGame.radial.slow")
    a.evaluate("padTap(3)")
    assert a.evaluate("testGame.radial.page==='movement' && testGame.sim.players[0].name==='Alpha'")
    a.evaluate("padTap(1);padTap(1);padDown(3,440)")
    assert a.evaluate("!testGame.radial.active && testGame.sim.teams[1][1].staged?.cmd==='hold'")
    a.evaluate("padDown(3,120);samplePad();advance()")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("testGame.sim.players[0].name==='Alpha'")
        assert page.evaluate("testGame.sim.teams[1][1].mode==='hold' && !testGame.sim.teams[1][1].staged")
        assert page.evaluate("testGame.sim.teams[1][0].mode==='move'")

    # Bravo plans with LS and Y. Wait for the host's copy of the draft
    # before using Stage, then let Alpha execute that exact route.
    b.evaluate("""()=>{
      const ui=testGame.mapUI
      padTap(8)
      ui.aim({x:23,z:59.5});padTap(0)
      ui.aim({x:26,z:54});samplePad([],[1,0,0,0]);padTap(0)
      padTap(3);samplePad([],[1,0,0,0]);padTap(0)
    }""")
    assert b.evaluate("testGame.screen==='map' && testGame.mapUI.tool==='sync'")
    flush(a, b)
    a.evaluate("advance()")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("""()=>{
          const order=testGame.sim.teams[1][1]
          return order.mode==='hold' && order.roe==='return' && order.draftRoe==='sync'
            && order.draft.length===2 && !order.draft[0].recon && order.draft[1].recon
        }""")
    b.evaluate("padTap(3);samplePad([],[1,0,0,0]);padTap(0)")
    assert b.evaluate("testGame.mapUI.tool==='stage'")
    flush(a, b)
    a.evaluate("advance()")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("""()=>{
          const order=testGame.sim.teams[1][1]
          return order.mode==='hold' && order.staged?.roe==='sync' && order.staged.points[1].recon
        }""")
    # Leaving the map changes Y back to a field control. A guest double tap
    # switches soldiers without executing the route. A long host hold sends it.
    b.evaluate("padTap(1);padTap(3);padTap(3)")
    assert b.evaluate("testGame.screen==='game'")
    assert b.evaluate("outbox.map(p=>JSON.parse(p)).filter(p=>p.t==='action').map(p=>p.name)") == ['switch']
    flush(a, b)
    a.evaluate("advance()")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("testGame.sim.players[1].name==='Vale' && testGame.sim.teams[1][1].staged?.roe==='sync'")
    a.evaluate("padHold(3);advance()")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("""()=>{
          const order=testGame.sim.teams[1][1]
          return order.mode==='move' && order.roe==='sync' && order.points[1].recon
            && !order.staged && !order.draft.length && !order.draftRoe
        }""")
    print("Invitation, controller code, approval, readiness, shared routes, Xbox standby/execute and staged recon passed.")

    # Use the actual keyboard bindings on Bravo. The host must agree about
    # the new soldier before inputs can affect their position or equipment.
    def sync_frames():
        for page in (b, a, b):
            page.evaluate("advance()")
            flush(a, b)

    # The former Bravo leader now occupies the first slot. Select that
    # slot explicitly, then use an unaimed Z to cycle back to Vale.
    b.evaluate("advance()")
    b.keyboard.press("4")
    flush(a, b)
    sync_frames()
    for page in (a, b):
        assert page.evaluate("testGame.sim.players[1].name==='Bravo'")
    b.keyboard.press("z")
    flush(a, b)
    sync_frames()
    for page in (a, b):
        assert page.evaluate("testGame.sim.players[1].name==='Vale'")
    assert b.evaluate("testGame.input.actor===testGame.sim.players[1].id")
    # A tap on D-pad up cycles the fire rule. Holding it opens binoculars
    # without issuing a second fire order when the button is released.
    b.evaluate("padTap(12)")
    sync_frames()
    for page in (a, b):
        assert page.evaluate("testGame.sim.teams[1][1].roe==='hold' && !testGame.sim.players[1].zoom")
    b.evaluate("padHold(12)")
    sync_frames()
    sync_frames()
    for page in (a, b):
        assert page.evaluate("testGame.sim.teams[1][1].roe==='hold' && testGame.sim.players[1].zoom===3")
    b.keyboard.press("b")
    assert b.evaluate("!testGame.input.zoom")
    b.keyboard.press("b")
    sync_frames()
    sync_frames()
    for page in (a, b):
        assert page.evaluate("testGame.sim.players[1].zoom===3")
    a.evaluate("""()=>{
      const s=testGame.sim,casualty=s.players[1]
      s.damage(s.guards[0],casualty,60,true)
      casualty.down=19.97
    }""")
    sync_frames()
    for page in (a, b):
        assert page.evaluate("testGame.sim.players[1].name==='Knox' && testGame.sim.units[6].dead")
    assert b.evaluate("testGame.input.actor===testGame.sim.players[1].id && !testGame.input.zoom")
    print("Bravo handoff, binoculars and automatic reassignment after bleed-out passed.")
    a.close()
    b.close()


def check_village(browser):
    fixture = Path(__file__).with_name("fixture.html").read_text()
    a, b = tab(browser, fixture), tab(browser, fixture)
    errors = []
    for page in (a, b):
        page.on("pageerror", lambda e: errors.append(str(e)))
        press(page, "online")
    pair(a, b)
    flush(a, b)
    press(a, "net-accept")
    flush(a, b)
    a.select_option("#net-map", "siesta")
    flush(a, b)
    press(b, "net-ready")
    flush(a, b)
    press(a, "net-launch")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("""()=>{
          window.g=testGame
          return g.net.streaming&&g.screen==='game'&&g.sim.intel.length===3&&g.sim.guards.length===73
        }""")
    # Both commanders interact from their own pages. Advance time on the
    # authority between snapshots to test simultaneous searches and extraction.
    a.evaluate("""()=>{
      const s=g.sim
      for(const guard of s.guards)guard.hp=0
      window.deployAt=(side,i)=>{
        s.order(side,0,'hold')
        const {x,z}=s.intel[i]
        Object.assign(s.players[side],{x:x-.9,z:z+.8})
        Object.assign(s.squads[side][0],{x:x+.9,z:z+.8})
      }
      window.syncTicks=n=>{
        for(let j=0;j<n;j++)s.step(1/30)
        g.net.flushEvents()
        g.net.sendState()
      }
      deployAt(0,0)
      deployAt(1,1)
      syncTicks(1)
    }""")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("g.sim.nextInteraction(g.side)?.action==='intel'")
        page.keyboard.press("e")
    flush(a, b)
    a.evaluate("syncTicks(30)")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("g.sim.intel.map(i=>i.search?.side)") == [0, 1, None]
        page.keyboard.press("Tab")
        page.evaluate("advance()")
        assert "Siesta Village" in page.text_content(".tm-header")
        page.keyboard.press("Tab")
    flush(a, b)
    a.evaluate("syncTicks(60); deployAt(0,2); syncTicks(1)")
    flush(a, b)
    assert b.evaluate("g.sim.intel.map(i=>!!i.done)") == [True, True, False]
    a.keyboard.press("e")
    a.evaluate("""()=>{
      syncTicks(91)
      const {x,z}=g.sim.extract
      Object.assign(g.sim.players[1],{x,z})
      syncTicks(46)
    }""")
    flush(a, b)
    for page in (a, b):
        page.evaluate("advance()")
        assert page.evaluate("g.sim.saved&&g.sim.status==='won'&&g.screen==='debrief'")
        assert "radio codes secured" in page.text_content("#screen")
        page.close()
    assert not errors, errors
    print("Siesta co-op briefing, simultaneous keyboard searches and Bravo extraction passed.")


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"), headless=True)
        try:
            check(browser)
            check_village(browser)
        finally:
            browser.close()
