"""Exercise Bravo's armory, sights and sidearm through the normal co-op protocol.

Build the QA fixture first. Both tabs use the same ordered test transport as
network-browser.py, including the game's lobby, host and replica code.
"""
import json
import os
from pathlib import Path
from runpy import run_path
import subprocess

from playwright.sync_api import sync_playwright

tests = Path(__file__).resolve().parent
network = run_path(str(tests / 'network-browser.py'))
tab, pair, flush, press = (network[name] for name in ('tab', 'pair', 'flush', 'press'))


def configured_squad():
    return json.loads(subprocess.check_output([
        'node', '--input-type=module', '-e', """
        import {ARMORY,configure} from './src/arsenal.js'
        import {KITS,seat} from './src/kits.js'
        const rifle=configure('scar',{rail:'mawl'})
        const pistol=configure('g19',{rail:'x400',muzzle:'omega'})
        const slot=w=>seat(KITS.rifleman,w,pistol)
        console.log(JSON.stringify([slot(rifle),slot(ARMORY.m7),'engineer','support','recon']))
        """
    ], cwd=tests.parent))


def check(browser):
    fixture = (tests / 'fixture.html').read_text()
    host = tab(browser, fixture, width=880)
    guest = tab(browser, fixture, '#join=P7NT-J9M8', 880)
    errors = []
    for page in (host, guest):
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.mouse.click(2, 2)
    press(host, 'online')
    pair(host, guest)
    flush(host, guest)
    press(host, 'net-accept')
    flush(host, guest)
    assert guest.evaluate('s=>testGame.net.setSquad(s)', configured_squad())
    flush(host, guest)
    press(guest, 'net-ready')
    flush(host, guest)
    host.evaluate('Object.assign(testGame.settings,{windSpeed:12,windDirection:"6"})')
    press(host, 'net-launch')
    flush(host, guest)
    for page in (host, guest):
        page.evaluate("""()=>{
          window.g=testGame
          window.bravo=()=>g.sim.players[1]
          window.drawn=[]
          window.heard=[]
          const text=g.hud.ctx.fillText.bind(g.hud.ctx),play=g.sound.cue.bind(g.sound)
          g.hud.ctx.fillText=(label,...args)=>{drawn.push(String(label));text(label,...args)}
          g.sound.cue=(name,...args)=>{heard.push(name);return play(name,...args)}
          let pad
          Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
          window.step=async buttons=>{
            pad={index:0,connected:true,id:'Xbox',mapping:'standard',axes:[0,0,0,0],
              buttons:Array.from({length:17},(_,i)=>({pressed:buttons.includes(i)}))}
            drawn.length=0
            g.input.poll(1/30)
            await g.update(1/30,1/30)
          }
        }""")
        assert page.evaluate('g.net.streaming&&bravo().primary.id==="scar"&&bravo().sidearm.id==="g19"')

    def advance(buttons=(), frames=1):
        for _ in range(frames):
            guest.evaluate('step', list(buttons))
            flush(host, guest)
            host.evaluate('step', [])
            flush(host, guest)

    advance()
    advance([6], 10)
    assert guest.evaluate('g.view.scoped&&g.view.power===4&&drawn.includes("LASER")')
    advance([6, 12], 3)
    advance([6])
    advance([6, 14])
    advance([6])
    for page in (host, guest):
        assert page.evaluate('bravo().dial.zero===150&&bravo().dial.clicks===-1')
        assert page.evaluate('g.sim.wind.mph===12&&g.sim.wind.heading===6')
    assert guest.evaluate('g.group===0&&g.view.power===4')
    advance([6, 8])
    advance([8])
    advance()
    assert guest.evaluate('g.view.power===1&&!g.input.zoom')
    for page in (host, guest):
        assert page.evaluate('g.sim.teams[1][0].roe==="return"')
    # Release LT before Y. Neither a switch nor an execute order should leak
    # out of this chord while the guest is waiting for the host's response.
    advance([6, 3])
    advance([3])
    # Wait for the host to finish drawing before testing a semi-auto press.
    for _ in range(24):
        advance()
        if all(page.evaluate('bravo().drawn&&bravo().cool===0') for page in (host, guest)):
            break
    for page in (host, guest):
        assert page.evaluate('bravo().id===3&&bravo().drawn&&bravo().cool===0&&bravo().ammo===15&&bravo().stowed===20')
    assert guest.evaluate('g.view.gun.userData.id==="g19"&&drawn.includes("LIGHT + LASER")')
    assert guest.evaluate('heard.filter(x=>x==="shift").length>=1')
    # A held trigger must spend a single round and the acknowledged report
    # must not echo the predicted local shot.
    advance([7], 10)
    for page in (host, guest):
        assert page.evaluate('bravo().ammo===14')
        assert page.evaluate('heard.filter(x=>x==="pistolCan").length===1')
    guest.keyboard.press('y')
    advance([7], 16)
    advance()
    for page in (host, guest):
        assert page.evaluate('!bravo().drawn&&bravo().ammo===20&&bravo().stowed===14')
    assert guest.evaluate('g.view.power===1')
    # Double-tap Y changes body. Each soldier retains the power selected
    # on their own optic across snapshots and commander handoffs.
    advance([3])
    advance()
    advance([3])
    advance(frames=5)
    assert guest.evaluate('bravo().id===4&&g.view.power===6')
    guest.keyboard.press('4')
    advance(frames=5)
    assert guest.evaluate('bravo().id===3&&g.view.power===1&&bravo().stowed===14')
    assert not errors, errors
    print('Bravo loadout, variable optic, pistol swap, trigger interlock, shot audio and handoff passed.')


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'))
        try:
            check(browser)
        finally:
            browser.close()
