"""Use the normal lobby, order and replica paths with the local two-tab transport."""
import os
from pathlib import Path
from runpy import run_path
from playwright.sync_api import sync_playwright

tests = Path(__file__).resolve().parent
network = run_path(str(tests / "network-browser.py"))
tab, pair, flush, press = (network[key] for key in ("tab", "pair", "flush", "press"))


def check(browser):
    fixture = (tests / "fixture.html").read_text()
    host = tab(browser, fixture, width=880)
    guest = tab(browser, fixture, "#join=P7NT-J9M8", 880)
    errors = []
    for page in (host, guest):
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.mouse.click(2, 2)
    press(host, "online")
    pair(host, guest)
    flush(host, guest)
    press(host, "net-accept")
    flush(host, guest)
    press(guest, "net-ready")
    flush(host, guest)
    press(host, "net-launch")
    flush(host, guest)
    for page in (host, guest):
        page.evaluate("""()=>{
          window.g=testGame
          window.calls=[]
          window.advanceRadio=async n=>{
            for(let i=0;i<n;i++)await g.update(1/30,1/30)
          }
          Object.assign(g.settings,{radioCaptions:true,mute:true})
          g.sound.set()
          const update=g.sound.updateRadio.bind(g.sound)
          g.sound.updateRadio=events=>{
            const old=g.sound.currentCall
            update(events,g.sim.time)
            const next=g.sound.currentCall
            if(next&&old!==next)calls.push([next.actor.name,next.key])
          }
        }""")

    def advance(count=1):
        for _ in range(count):
            for page in (guest, host):
                page.evaluate("advanceRadio", 3)
                flush(host, guest)

    advance(2)
    guest.evaluate("g.setGroup(2);g.order('hold')")
    flush(host, guest)
    advance(5)
    assert guest.evaluate("calls") == [["Knox", "hold"]], guest.evaluate("calls")
    assert host.evaluate("calls") == []
    # Keep the nearby Bravo soldier from starting automatic aid. Set up a short,
    # unobstructed approach for an Alpha soldier across the two rosters.
    host.evaluate("""()=>{
      const s=g.sim,a=s.squads[0][0],k=s.squads[1][1]
      s.quietAt[1]=s.time+12
      Object.assign(k,{x:a.x+1,z:a.z})
      s.damage(s.players[1],k,60)
    }""")
    advance(10)
    assert host.evaluate("calls") == []
    assert guest.evaluate("calls.at(-1)[1]") == "downKnox", guest.evaluate("calls")
    host.evaluate("g.setGroup(1);g.order('help')")
    flush(host, guest)
    advance(16)
    for page in (host, guest):
        calls = page.evaluate("calls")
        assert calls.count(["Vega", "reviveKnox"]) == 1, calls
        assert page.evaluate("g.sim.squads[1][1].reviver===g.sim.squads[0][0].id")
    assert host.evaluate("calls") == [["Vega", "reviveKnox"]]
    assert guest.evaluate("calls.length") == 3
    assert not errors, errors
    print("Squad radio · guest orders, local casualties and cross-squad treatment passed in two clients.")


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"))
        try:
            check(browser)
        finally:
            browser.close()
