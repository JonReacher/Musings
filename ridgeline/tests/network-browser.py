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
    press(b, "net-ready")
    flush(a, b)
    assert launch.is_enabled()
    a.select_option("#net-level", "veteran")
    flush(a, b)
    assert not launch.is_enabled()
    assert b.evaluate("testGame.net.level==='veteran'")
    press(b, "net-ready")
    flush(a, b)
    for page in (a, b):
        page.set_viewport_size({"width": 860, "height": 580})
    press(a, "net-launch")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("testGame.net.streaming&&testGame.screen==='game'")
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
          window.samplePad=(buttons=[],axes=[0,0,0,0])=>{
            pad={index:0,id:'Xbox',mapping:'standard',connected:true,axes,
              buttons:Array.from({length:17},(_,i)=>({pressed:buttons.includes(i)}))}
            testGame.input.poll(1/30)
          }
          window.padTap=button=>{samplePad([button]);samplePad()}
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
    a.evaluate("padTap(1);padTap(3);advance()")
    flush(a, b)
    for page in (a, b):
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
    a.evaluate("padTap(3);advance()")
    flush(a, b)
    for page in (a, b):
        assert page.evaluate("""()=>{
          const order=testGame.sim.teams[1][1]
          return order.mode==='move' && order.roe==='sync' && order.points[1].recon
            && !order.staged && !order.draft.length && !order.draftRoe
        }""")
    print("Invitation, controller code, approval, readiness, shared routes, Xbox standby/execute and staged recon passed.")


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"), headless=True)
        try:
            check(browser)
        finally:
            browser.close()
