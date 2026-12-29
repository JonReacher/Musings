"""Exercise the Studio terrain tools and rescue a prisoner beyond the old map.

Run after npm run build and npm run build:qa in ridgeline/. The Commander
fixture exposes read-only probes here. All edits and movement use the UI.
"""
import json
import os
from pathlib import Path
from statistics import median

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
NAME = 'Canyon rim'


def exercise(browser):
    errors = []
    zoom = 1

    def page(context, url, path):
        tab = context.new_page()
        tab.on('pageerror', lambda error: errors.append(str(error)))
        tab.on('console', lambda m: errors.append(m.text[:400]) if m.type == 'error' else None)
        tab.route(url, lambda route: route.fulfill(path=ROOT/path, content_type='text/html'))
        tab.goto(url)
        return tab

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()

    def load(data):
        tab.locator('#ed-file').set_input_files({
            'name': 'rim.json', 'mimeType': 'application/json', 'buffer': data
        })
        tab.wait_for_function("name => document.querySelector('#ed-name').value === name", arg=NAME)

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def generate(size, base):
        click('ed-terrain')
        tab.locator('#ed-size').select_option(str(size))
        tab.locator('#ed-base').select_option(base)
        tab.locator('#ed-terrain-seed').fill('1977')
        tab.locator('#ed-relief').press('End')
        click('ed-generate')
        if not tab.locator('#ed-modal').is_visible():
            tab.locator('[data-filter=All]').click()

    def point(x, z):
        box = tab.locator('#ed-map').bounding_box()
        px = box['x']+(.5+x/span)*box['width']
        py = box['y']+(.5+z/span)*box['height']
        if zoom == 1:
            return px, py
        return ax+(px-ax)*zoom, ay+(py-ay)*zoom

    def tool(kind):
        tab.locator(f'[data-kind="{kind}"]').click()

    def stroke(kind, start, end=None):
        tool(kind)
        tab.mouse.move(*point(*start))
        tab.mouse.down()
        if end:
            tab.mouse.move(*point(*end), steps=5)
        tab.mouse.up()
        assert not errors, errors

    def elevation(x, z):
        tab.mouse.move(*point(x, z))
        tab.evaluate('new Promise(requestAnimationFrame)')
        return float(tab.locator('#ed-pos').text_content().split('↑')[1].split()[0])

    def cell(x, z):
        half = span // 2
        return (z+half)//2 * (half+1) + (x+half)//2

    def paint(x, z):
        k = cell(x, z)
        return next((code for i, count, code in draft().get('terrainPaint', []) if i <= k < i+count), '.')

    def route(x, z):
        stroke('alpha', (x, z))
        stroke('crate', (x, z))
        assert tab.locator('#ed-check.invalid').count() == 1
        click('ed-undo')
        stroke('prisoner', (x, z-10))
        stroke('extract', (x, z-22))
        assert tab.locator('#ed-x').input_value() == str(x)
        assert tab.locator('#ed-check.valid').count() == 1
        before = draft()
        click('ed-3d')
        tab.wait_for_selector('.ed-perspective[data-ready=true]')
        assert tab.locator('#ed-scene').evaluate("""c => {
            const row = c.getContext('2d').getImageData(0, c.height/2, c.width, 1).data
            return new Set(row).size > 35
        }""")
        # The selected extraction point frames the camera beyond the old edge.
        tool('crate')
        tab.locator('#ed-overlay').click()
        placed = draft()['items'][-1]
        assert placed['k'] == 'crate' and abs(placed['x']-x) < 5
        click('ed-undo')
        assert draft() == before
        click('ed-map')

    def rescue(x, z, cliff, canyon, wall, others):
        nonlocal tab
        tool('hill')  # Read the snapped vertex elevation, including beside a cliff.
        samples = [(a, b, elevation(a, b)) for a, b in [cliff, canyon, (x, z), *others]]
        with tab.expect_download() as download:
            click('ed-export')
        data = download.value.path().read_bytes()
        assert json.loads(data) == draft()
        tab.context.close()

        context = browser.new_context(viewport={'width': 1024, 'height': 640})
        tab = page(context, 'https://commander.test/', 'ridgeline/tests/fixture.html')
        click('editor')
        load(data)
        assert draft() == json.loads(data)
        click('ed-save')
        click('back')
        click('solo')
        tab.locator('#maps').select_option(label=NAME)
        click('deploy')
        tab.wait_for_function("testGame.screen === 'game' && testGame.sim.time > 0")
        start = tab.evaluate("""({samples,span,x,z,cliff,canyon,wall}) => {
            const {sim,view}=testGame, w=sim.world, p=sim.players[0], surface={}
            if(w.bound!==span/2 || w.nav.width!==span || p.x!==x || p.z!==z)
                throw Error('Wrong map, spawn or navigation extent')
            const terrain=view.env.terrain, tiles=[terrain,...terrain.children]
            for(const [x,z,y] of samples){
                const h=w.height(x,z)
                let found=false
                for(const tile of tiles){
                    if(!tile.geometry)continue
                    const mesh=tile.geometry.attributes.position
                    for(let i=0;i<mesh.count;i++){
                        if(mesh.getX(i)!==x || mesh.getZ(i)!==z)continue
                        if(Math.abs(h-mesh.getY(i))>.0001)throw Error('Wrong vertex height')
                        found=true
                        break
                    }
                    if(found)break
                }
                if(!found || Math.abs(h-y)>.051)
                    throw Error('Studio, mesh and walking ground disagree at '+[x,z])
            }
            for(const [x,center,flip] of [[...cliff,false],[...canyon,true]]){
                const a=flip?center:center+20,b=flip?center+20:center
                const y=(w.height(x,a)+w.height(x,b))/2
                const t=w.trace({x,z:a},{x,z:b},y,y,0,false,false,surface)
                if(surface.material!=='dirt' || !(t>0 && t<1) || Math.abs(w.height(x,a+(b-a)*t)-y)>.0001)
                    throw Error('Sweep missed a steep face')
            }
            const [cx,cz]=cliff,[wx,wz]=wall
            if(w.visible({x:cx,z:cz+20},{x:cx,z:cz-20}))throw Error('Sight through a cliff')
            const hit=w.trace({x:wx,z:wz+2},{x:wx,z:wz-2},1,1,0,false,false,surface)
            if(surface.material!=='stone' || hit<.4 || hit>.5)throw Error('Missed the wall')
            return view.camera.position.y
        }""", dict(samples=samples, span=span, x=x, z=z, cliff=cliff, canyon=canyon, wall=wall))

        def walk(until_z):
            tab.keyboard.down('w')
            tab.wait_for_function('z => testGame.sim.players[0].z < z', arg=until_z)
            tab.keyboard.up('w')

        walk(z-9.3)
        assert start > tab.evaluate('testGame.view.camera.position.y') + 1
        tab.keyboard.press('e')
        assert tab.evaluate('testGame.sim.saved')
        walk(z-21)
        tab.wait_for_selector('[data-screen=debrief]')
        assert tab.locator('h1').text_content() == 'Extracted'
        assert not errors, errors
        tab.context.close()
        print(f'Extracted on {span} m map after deploying at ({x}, {z})', flush=True)

    context = browser.new_context(viewport={'width': 1366, 'height': 768})
    tab = page(context, 'https://studio.test/', 'ghost-studio/index.html')

    # Time a dense generated scene without treating the host's speed as a
    # requirement. Use a clean context's First Light copy, then discard it.
    generate(2000, 'canyon')
    dense = draft()
    count = len(dense['items'])
    assert count >= 500 and dense['landform']['base'] == 'canyon' and dense['landform']['size'] == 2000
    start = tab.evaluate('performance.now()')
    click('ed-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    opened = tab.evaluate('performance.now()') - start
    box = tab.locator('#ed-overlay').bounding_box()
    x, y = box['x']+box['width']/2, box['y']+box['height']/2
    tab.mouse.move(x, y)
    tab.mouse.down(button='right')
    timings = []
    for i in range(12):
        start = tab.evaluate('performance.now()')
        tab.mouse.move(x+4*(i+1), y)
        end = tab.evaluate('new Promise(done => requestAnimationFrame(() => done(performance.now())))')
        timings.append(end-start)
    tab.mouse.up(button='right')
    assert draft() == dense and tab.locator('#ed-overlay').is_visible()
    print(f'2 km canyon with {count} items opened in 3D in {opened:.0f} ms, median orbit {median(timings):.0f} ms',
          flush=True)
    click('ed-map')
    click('ed-new')
    source = draft()
    source.update(name=NAME, terrain={'notes': ['preserve me']})
    source['items'][0]['custom'] = {'orders': [1, 2]}
    load(json.dumps(source).encode())
    span = 128
    generate(span, 'highlands')
    small = draft()
    assert small['version'] == 2
    assert small['landform'] == dict(base='highlands', relief=150, seed=1977, size=128)
    assert len({elevation(x, 28) for x in [-60, -30, 0, 30, 60]}) > 1
    span = 224
    generate(span, 'flat')
    assert elevation(-90, 8) == elevation(60, 20) == 0
    click('ed-undo')
    assert draft() == small
    click('ed-redo')
    stroke('wall', (-88, 84))
    large = draft()
    assert large['landform']['size'] == 224 and large['items'][-1]['x'] == -88
    generate(128, 'rolling')
    assert draft() == large, 'A failed resize changed the document'
    assert 'wall' in tab.locator('#ed-terrain-error').inner_text().lower()
    click('ed-close')
    click('ed-undo')
    assert draft()['items'] == source['items']
    click('ed-redo')
    assert draft() == large

    tab.locator('[data-filter=Paint]').click()
    for kind, code, x, z in [('hill', 'h', 88, 76), ('ridge', 'r', -64, -58),
                             ('valley', 'v', -8, -58), ('basin', 'b', 54, -58)]:
        stroke(kind, (x, z))
        assert paint(x, z) == code
        assert elevation(x, z) * (1 if code in 'hr' else -1) > 0
    stroke('cliff', (-64, 0), (-12, 0))
    cliff = draft()
    assert paint(-48, 0) == 'c' and elevation(-48, 0) > 5
    stroke('canyon', (12, 0), (64, 0))
    canyon = draft()
    assert paint(48, 0) == 'y' and elevation(48, 0) < -5
    click('ed-undo')
    assert draft() == cliff
    click('ed-redo')
    assert draft() == canyon
    stroke('ridge', (48, 0))
    assert elevation(48, 0) > 0
    stroke('unpaint', (48, 0))
    assert paint(48, 0) == '.'
    click('ed-undo')
    click('ed-undo')
    assert draft() == canyon

    # The brush and generator control the same map-wide setting. Changing
    # the profile reshapes existing walls without rewriting their paint.
    tool('canyon')
    selector = tab.locator('#ed-wall-brush')
    assert selector.input_value() == 'natural'
    natural = elevation(48, 8)
    selector.select_option('off')
    sharp = draft()
    assert sharp['landform']['wallSmoothing'] == 'off'
    assert sharp['terrainPaint'] == canyon['terrainPaint']
    assert elevation(48, 8) < natural - 2
    click('ed-terrain')
    profile = tab.locator('#ed-wall-smoothing')
    assert profile.input_value() == 'off'
    profile.select_option('strong')
    click('ed-generate')
    tool('cliff')
    assert selector.input_value() == 'strong'
    assert draft()['terrainPaint'] == canyon['terrainPaint']
    click('ed-undo')
    assert draft() == sharp
    click('ed-undo')
    assert draft() == canyon
    tool('canyon')
    assert selector.input_value() == 'natural' and elevation(48, 8) == natural

    # Soften a cliff lip, then grade a site along it. Check the rest of the
    # cliff remains intact and each stroke takes one undo step.
    def spread():
        ys = [elevation(-24, z) for z in (6, 8, 10)]
        return max(ys)-min(ys)

    original = spread()
    stroke('smooth', (-24, 8))
    assert 0 < spread() < original
    stroke('flat', (-32, 8), (-16, 8))
    assert spread() == 0 and elevation(-48, 0) > 5
    grade = draft()
    click('ed-undo')
    click('ed-undo')
    assert draft() == canyon
    click('ed-redo')
    click('ed-redo')
    assert draft() == grade
    tool('raise')
    tab.locator('#ed-step').select_option('2')
    tab.locator('#ed-radius').press('End')
    assert tab.locator('#ed-radius').input_value() == '32'
    tab.mouse.click(*point(110, -110))
    assert elevation(110, -110) == 2
    assert any(i <= cell(112, -112) < i+len(values) for i, *values in draft()['landform']['edits'])
    stroke('unpaint', (110, -110))
    assert elevation(110, -110) == 0
    stroke('lower', (110, -110))
    assert elevation(110, -110) < 0
    click('ed-end')
    tab.locator('[data-filter=All]').click()
    route(88, 76)
    click('ed-save')
    saved = draft()
    assert saved['terrain'] == source['terrain']
    assert saved['items'][0]['custom'] == source['items'][0]['custom']
    tab.close()
    # Verify the actual release game can also discover the same-origin save.
    tab = page(context, 'https://studio.test/game/', 'ridgeline/index.html')
    click('solo')
    tab.locator('#maps').select_option(label=NAME)
    click('deploy')
    tab.wait_for_selector('[data-screen=game]')
    tab.keyboard.press('Escape')
    tab.wait_for_selector('[data-screen=pause]')
    assert NAME in tab.locator('#screen').text_content()
    tab.close()

    tab = page(context, 'https://studio.test/', 'ghost-studio/index.html')
    click('ed-new')
    click('ed-open')
    tab.locator('[data-do=ed-load]', has_text=NAME).click()
    assert draft() == saved
    stroke('tent', (-24, 8))
    rescue(88, 76, (-48, 0), (48, 0), (-88, 84), [(110, -110), (-24, 8)])

    # Build an independent 2 km operation. Zoom under the pointer so a
    # one-metre snap is precise enough at the far southeast end of the map.
    context = browser.new_context(viewport={'width': 1440, 'height': 900})
    tab = page(context, 'https://studio.test/', 'ghost-studio/index.html')
    click('ed-new')
    tab.locator('#ed-name').fill(NAME)
    tab.keyboard.press('Enter')
    span = 2000
    generate(span, 'flat')
    ax, ay = map(round, point(970, 886))
    tab.mouse.move(ax, ay)
    for _ in range(8):
        tab.mouse.wheel(0, -120)
        zoom *= 1.25
        tab.wait_for_function("z => document.querySelector('[data-do=ed-fit]').textContent === z",
                              arg=f'{round(100*zoom)}%')
    stroke('wall', (890, 870))
    assert draft()['items'][-1]['x'] == 890
    stroke('cliff', (888, 836), (908, 836))
    stroke('canyon', (952, 836), (972, 836))
    tab.locator('#ed-wall-brush').select_option('strong')
    assert draft()['landform']['wallSmoothing'] == 'strong'
    stroke('hill', (930, 860))
    assert paint(898, 836) == 'c' and paint(962, 836) == 'y' and paint(930, 860) == 'h'
    stroke('raise', (896, 880))
    assert elevation(896, 880) > 0
    # The end of a distant stroke should be immediately visible in 3D,
    # without selecting a prop or using the overview to find it.
    click('ed-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    tool('tent')
    tab.locator('#ed-overlay').hover()
    tab.evaluate('new Promise(requestAnimationFrame)')
    coords = tab.locator('#ed-pos').inner_text().split(' m')[0].split()
    assert abs(float(coords[1])-896) < 6 and abs(float(coords[3])-880) < 6, coords
    click('ed-map')
    route(930, 860)
    rescue(930, 860, (898, 836), (962, 836), (890, 870), [(896, 880)])


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
        print('Resizing, assisted terrain, site grading, 3D, portable export, collision and rescue passed')
