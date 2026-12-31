"""Run after node build.mjs --qa. Uses the real controls and simulation in Chromium."""
import math
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

FIXTURE = Path(__file__).with_name('fixture.html')
BOOT = """
const saved={};
Object.defineProperty(window,"localStorage",{value:{
  setItem(k,v){saved[k]=v},getItem(k){return saved[k]??null},removeItem(k){delete saved[k]}
}});
window.requestAnimationFrame=()=>0;
let controller={buttons:[],axes:[]};
Object.defineProperty(navigator,"getGamepads",{value:()=>[controller]});
window.poll=(down=[],axes=[])=>{
  controller.buttons=Array.from({length:17},(_,i)=>({pressed:down.includes(i)}));
  controller.axes=axes;testGame.input.poll(.04);
};
"""


def test_commands(p):
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'), headless=True)
    tab = browser.new_page(viewport={'width': 1366, 'height': 768})
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.set_content(FIXTURE.read_text().replace('<head>', '<head><script>' + BOOT + '</script>', 1))
    tab.add_style_tag(content='*{transition:none!important;animation:none!important}')
    js = tab.evaluate
    js('document.fonts.ready')
    # Exclude WebGL from this set of tests. Exercise both pointer modes using the real event handlers.
    js("""window.g=testGame;g.settings.backend='cpu';g.settings.mute=true;g.input.unlocked=true;
        g.view={backend:g.settings.backend,forced:false,budget:{resetClock(){}},feedback:{reset(){}},load(){},clear(){},remember(){},render(){},event(){}}""")
    keys = tab.keyboard
    mouse = tab.mouse

    def center(selector):
        box = tab.locator(selector).first.bounding_box()
        assert box, selector
        return box['x'] + box['width']/2, box['y'] + box['height']/2

    def click(selector):
        mouse.click(*center(selector))

    def slot(n):
        box = tab.locator('.rw-disc').bounding_box()
        a = math.pi * n / 4
        return (box['x'] + box['width']*(.5 + .35*math.sin(a)),
                box['y'] + box['height']*(.5 - .35*math.cos(a)))

    def poll(buttons=(), axes=()):
        js('([b,a])=>poll(b,a)', [list(buttons), list(axes)])

    def pad(button):
        poll([button])
        poll()

    def fit(selector):
        for w,h in [(1366,768),(1280,720),(1024,768)]:
            tab.set_viewport_size({'width': w, 'height': h})
            for el in tab.locator(selector).all():
                overflow = el.evaluate('e=>[e.scrollHeight-e.clientHeight,e.scrollWidth-e.clientWidth]')
                assert overflow == [0, 0], (w, h, selector, overflow)
        tab.set_viewport_size({'width': 1366, 'height': 768})

    click('[data-do=layout]')
    for category in ['movement','contact','formation','signals','menus']:
        click(f'[data-filter={category}]')
        fit('#screen,.wh-catalog')
    mouse.click(*slot(7))
    assert js('g.wheelEditor.slot') == 7
    click('[data-filter=formation]')
    click('[data-order=sneak]')
    assert js('g.layout.main[7]') == 'sneak'
    assert js("JSON.parse(localStorage.getItem('ridgeline.wheel')).main[7]") == 'sneak'
    mouse.move(*slot(0))
    mouse.down()
    mouse.move(*slot(4), steps=8)
    mouse.up()
    assert js('[g.layout.main[0],g.layout.main[4]]') == ['moveRoute','move']
    keys.press('Control+z')
    assert js('[g.layout.main[0],g.layout.main[4]]') == ['move','moveRoute']
    click('[data-do=wh-reset]')
    click('[data-preset=Stealth]')
    assert js('g.layout.main[0]') == 'slip'
    click('[data-do=wh-undo]')
    assert js('g.layout.main[0]') == 'move'
    click('[data-page=contact]')
    click('[data-filter=movement]')
    mouse.move(*center('[data-order=flankL]'))
    mouse.down()
    mouse.move(*slot(5), steps=10)
    mouse.move(*slot(5))
    mouse.up()
    assert js('g.layout.contact[5]') == 'flankL'
    click('[data-do=wh-default]')
    assert js('g.layout.contact[5]') == 'return'
    before = js('g.wheelEditor.slot')
    poll([], [0,0,1,0])
    assert js('g.wheelEditor.slot') == before
    poll([], [1,0,0,0])
    assert js('g.wheelEditor.slot') == 2
    pad(3)
    assert js('g.wheelEditor.page') == 'formation'
    pad(5)
    assert js('g.wheelEditor.filter') == 'signals'
    pad(15)
    assert js('document.activeElement.dataset.order') == 'danger'
    pad(0)
    assert js('g.layout.formation[0]') == 'danger'
    pad(2)
    assert js('g.layout.formation[0]') == 'wedge'
    pad(1)
    assert js('g.screen') == 'menu'
    print('Layout passed. Assignment, drag, swap, presets, undo, storage and Xbox controls.')

    click('[data-do=solo]')
    click('[data-do=deploy]')
    assert js('g.screen') == 'game'
    keys.press('q')
    assert js('g.radial.active && g.radial.latched')
    fit('#wheel')
    mouse.click(*slot(2))
    assert js('[g.radial.active,g.radial.page]') == [True, 'contact']
    mouse.click(*slot(4))
    assert js('g.sim.teams[0].every(o=>o.roe==="hold")')
    keys.down('q')
    keys.press('2')
    mouse.move(*slot(6))
    keys.up('q')
    assert js('g.sim.teams[0].map(o=>o.mode)') == ['hold', 'follow']
    # Locked pointer movement is relative to the previous sample, independent of screen location.
    js('g.input.locked=true')
    keys.down('q')
    js('window.dispatchEvent(new MouseEvent("mousemove",{movementX:60,movementY:0}))')
    keys.up('q')
    assert js('[g.radial.active,g.radial.page]') == [True,'contact']
    js('window.dispatchEvent(new MouseEvent("mousemove",{movementX:0,movementY:-65}))')
    js('window.dispatchEvent(new MouseEvent("mousedown",{button:0}))')
    assert js('g.sim.teams[0].map(o=>o.roe)') == ['free','hold']
    js('g.input.locked=false')
    keys.press('q')
    keys.press('r')
    mouse.move(*slot(3))
    keys.press('v')
    assert js('[g.screen,g.wheelEditor.page,g.wheelEditor.slot]') == ['layout','movement',3]
    keys.press('Escape')
    assert js('g.screen') == 'game'
    js("g.order('route',{x:-6,z:60})")
    poll([4])
    poll([4], [0,1,0,0])
    poll([], [0,1,0,0])
    assert js('!g.radial.active && g.sim.teams[0][0].mode==="move" && !g.sim.teams[0][0].draft.length')
    pad(4)
    pad(15)
    assert js('g.radial.active && g.group===2')
    pad(3)
    assert js('g.radial.page') == 'movement'
    pad(1)
    assert js('g.radial.page') == 'main'
    pad(1)
    assert js('!g.radial.active')
    js('g.settings.toggle=true')
    keys.down('q')
    mouse.move(*slot(6))
    keys.up('q')
    assert js('g.radial.active')
    mouse.click(*slot(6))
    assert js('!g.radial.active && g.sim.teams[0][1].mode==="hold"')
    js('g.settings.toggle=false')
    for confirm in ['Space', 'Enter']:
        keys.press('q')
        keys.press('ArrowLeft')
        keys.down(confirm)
        assert js('!g.radial.active && !g.input.sample(.02).fire && !g.tapFire')
        keys.up(confirm)
    print('Radial passed. Latch, hold, submenus, relative and absolute pointing, edit and Xbox.')

    js('g.start(g.map,0,true)')
    keys.press('Tab')
    fit('#screen,.tm-control')
    assert js('g.screen') == 'map'
    assert 'Bravo' in tab.locator('.tm-other').inner_text().title()
    cx,cy = center('#tm-canvas')
    scale = tab.locator('#tm-canvas').bounding_box()['width']/160
    x,z = js('[g.sim.squads[0][0].x,g.sim.squads[0][0].z]')
    mouse.click(cx + scale*x,cy + scale*z)
    assert js('g.group') == 1
    keys.press('z')
    mouse.move(cx+10*scale,cy-6*scale)
    assert js('g.mapUI.zoom') == 2
    assert js('Math.abs(g.mapUI.cursor.x-g.mapUI.focus.x-5)<.3')
    assert js('Math.abs(g.mapUI.cursor.z-g.mapUI.focus.z+3)<.3')
    keys.press('z')
    def point(x, z):
        mouse.move(cx+scale*x, cy+scale*z)

    def plot(x, z):
        point(x, z)
        mouse.down()
        mouse.up()

    plot(-6, 60)
    assert js('g.sim.teams[0].map(o=>o.mode)') == ['follow','follow']
    assert js('g.sim.teams[0][0].draft.length') == 1
    keys.down('Shift')
    plot(-.6, 57)
    plot(-.6, 51)
    keys.up('Shift')
    assert js('[g.sim.teams[0][0].points.length,g.sim.teams[0][0].draft.length]') == [0,3]
    click('[data-cmd=undoPoint]')
    assert js('g.sim.teams[0][0].draft.length') == 2
    point(-.6,51)
    click('[data-cmd=recon]')
    assert js('g.sim.teams[0][0].draft[2].recon')
    click('[data-do=map-page][data-page="1"]')
    assert tab.locator('[data-do=map-order]').count() == 4
    assert not tab.locator('[data-cmd=recon]').count()
    click('[data-cmd=silent]')
    # A new deployment starts on Return fire. The draft only changes
    # the selected pair's live order once the route is committed.
    assert js('[g.sim.teams[0][0].roe,g.sim.teams[0][0].draftRoe]') == ['return','hold']
    click('[data-do=map-page][data-page="0"]')
    click('[data-cmd=moveRoute]')
    assert js('g.sim.teams[0].map(o=>[o.points.length,o.draft.length,o.roe])') == [[3,0,'hold'],[0,0,'return']]
    assert js('g.sim.teams[0][0].points[2].recon')
    mouse.click(cx-50,cy+60,button='right')
    assert js('g.sim.pings[0].kind') == 'mark'
    click('.tm-groups [data-group="2"]')
    plot(-6,60)
    keys.press('q')
    assert js('!g.radial.active && g.mapUI.page===1')
    keys.press('ArrowUp')
    keys.press('Enter')
    keys.press('q')
    click('[data-cmd=stage]')
    assert js('g.sim.teams[0][1].staged.roe') == 'free'
    click('[data-cmd=clearDraft]')
    assert js('g.sim.teams[0][1].draft.length') == 0
    click('[data-cmd=go]')
    assert js('g.sim.teams[0][1].points.length') == 1
    assert js("g.sim.teams[0][1].roe") == 'free'
    keys.press('q')
    point(-6,60)
    old_x = js('g.mapUI.cursor.x')
    poll([], [1,0,0,0])
    assert js('g.mapUI.cursor.x') == old_x
    assert js('g.mapUI.tool') == 'recon'
    poll([], [0,0,1,0])
    assert js('g.mapUI.cursor.x') > old_x
    pad(0)
    assert js('g.sim.teams[0][1].draft[0].recon')
    poll([], [0,0,0,-1])
    pad(2)
    assert js('g.sim.teams[0][1].draft.length') == 2
    pad(11)
    assert js('g.sim.teams[0][1].draft.length') == 1
    poll([], [0,1,0,0])
    pad(0)
    assert js('g.sim.teams[0][1].points[0].recon')
    assert js('g.sim.teams[0][1].mode') == 'move'
    # Controller views have no spare scrolling stick. Keep the chart, route
    # controls, receipt and held-wheel shortcuts visible together.
    js('g.mapUI.feedback("Pair 1 · Move here on standby  /  Pair 2 · No route to that position")')
    poll([4], [0,-1,0,0])
    js('document.fonts.ready')
    for w, h in [(1920,1080),(1366,768),(1280,720),(1024,640),(960,540),(860,580),(800,600),(640,360)]:
        tab.set_viewport_size({'width':w, 'height':h})
        clipped = js("""[...document.querySelectorAll(
          '#tm-canvas,.tm-heading,.tm-hints,.tm-control,.tm-pages,.tm-plan,.tm-receipt,.tm-keys,.rw-disc,.tm-detail'
        )].filter(el=>{
          const r=el.getBoundingClientRect()
          return r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||
            el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1
        }).map(el=>el.className)""")
        assert not clipped, (w,h,clipped)
    tab.set_viewport_size({'width':1366,'height':768})
    poll()
    for confirm in ['Space', 'Enter']:
        if js('g.screen') == 'game':
            keys.press('Tab')
        keys.down(confirm)
        keys.press('Tab')
        assert js('g.screen') == 'game'
        assert js('!g.input.sample(.02).fire && !g.tapFire')
        keys.up(confirm)
    print('Map passed. Co-op, planning wheel, recon, travel rules, frozen staging, execute and Xbox.')
    browser.close()
    assert not errors, errors


if __name__ == '__main__':
    with sync_playwright() as playwright:
        test_commands(playwright)
