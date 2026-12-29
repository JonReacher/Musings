"""Populate and edit a mission in the release Studio, then rescue through
a tent in a separate Commander profile. Build both pages and the QA fixture.
"""
import json
import os
from pathlib import Path
from statistics import median

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
NAME = 'Forest crossing'


def exercise(browser):
    errors = []

    def page(host, path, width=1366, height=768):
        context = browser.new_context(viewport={'width': width, 'height': height})
        tab = context.new_page()
        tab.set_default_timeout(45000)
        tab.on('pageerror', lambda error: errors.append(str(error)))
        tab.on('console', lambda msg: errors.append(msg.text[:300]) if msg.type == 'error' else None)
        url = f'https://{host}.test/'
        tab.route(url, lambda r: r.fulfill(path=ROOT/path, content_type='text/html'))
        tab.goto(url)
        return tab

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()

    def tool(kind):
        tab.locator(f'[data-kind="{kind}"]').click()

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def point(x, z):
        box = tab.locator('#ed-map').bounding_box()
        return box['x']+(.5+x/160)*box['width'], box['y']+(.5+z/160)*box['height']

    def place(kind, x, z):
        tool(kind)
        tab.mouse.click(*point(x, z))

    def field(key):
        return tab.locator('#ed-pop-'+key)

    def ready(valid=True):
        tab.wait_for_function("!document.querySelector('#ed-pop-status').textContent.includes('Updating')")
        assert tab.locator('[data-do=ed-pop-apply]').is_enabled() == valid, field('status').text_content()
        assert not errors, errors
        return int(field('count').text_content())

    def scene():
        return tab.locator('#ed-scene').evaluate('c=>c.toDataURL()')

    def frame():
        tab.evaluate('new Promise(requestAnimationFrame)')

    tab = page('studio', 'ghost-studio/index.html')
    key = tab.keyboard.press
    click('ed-new')
    tab.locator('#ed-name').fill(NAME)
    click('ed-terrain')
    tab.locator('#ed-base').select_option('flat')
    click('ed-generate')
    tab.locator('[data-filter=All]').click()
    place('alpha', 0, 18)
    place('prisoner', 0, 0)
    place('extract', 0, -17)
    place('tent', 0, 0)
    place('road', 0, 32)
    click('ed-populate')
    assert 'Finish' in tab.locator('#notice').text_content()
    assert field('biome').count() == 0
    tab.mouse.click(*point(0, -26))
    click('ed-end')
    tool('wall')
    tab.mouse.move(*point(0, 4))
    frame()
    assert 'door' in tab.locator('#ed-site').text_content()
    tab.mouse.move(*point(1, 0))
    frame()
    assert 'Overlaps' in tab.locator('#ed-site').text_content()
    tab.mouse.click(*point(-6, 4))
    place('select', -6, 4)
    original = draft()
    click('ed-span-plus')
    assert draft() == original and 'doorway' in tab.locator('#notice').text_content()
    click('ed-span-minus')
    assert draft()['items'][-1]['x'] == -12
    key('Control+z')
    assert draft() == original
    tool('bush')
    click('ed-low-cover')
    tab.mouse.click(*point(12, 8))
    assert draft()['items'][-1]['s'] == .55

    # A pending or invalid preview must never overwrite the persisted draft.
    before = draft()
    click('ed-populate')
    assert ready() > 0
    tab.evaluate('document.fonts.ready')
    for w, h in [(1024, 600), (1280, 720), (1920, 1080), (390, 844), (1366, 768)]:
        tab.set_viewport_size({'width': w, 'height': h})
        for selector in ['#screen', '.ed-palette', '.ed-inspector', '.ed-map-tools']:
            assert tab.locator(selector).evaluate('e=>e.scrollWidth<=e.clientWidth+1'), (w, selector)
        if w > 900:
            assert tab.locator('[data-do=ed-pop-apply]').bounding_box()['y'] < h-35
    for biome in ['scrub', 'dry', 'palms', 'low', 'pine']:
        field('biome').select_option(biome)
        assert ready() > 0
        assert field('cover').is_disabled() == (biome == 'low')
    field('cover').uncheck()
    ready()
    assert 'Low thicket' not in field('breakdown').text_content()
    field('density').press('Home')
    assert ready(False) == 0
    field('density').press('End')
    field('spacing').press('Home')
    field('slope').press('Home')
    click('ed-pop-whole')
    total = ready()
    assert total > 640 and int(field('total').text_content()) == total+len(before['items'])-4, (total, field('total').text_content())
    assert field('warning').is_visible()
    click('ed-pop-circle')
    field('radius').fill('1')
    assert ready(False) == 0
    field('seed').fill('-1')
    ready(False)
    assert 'Seed' in field('status').text_content()
    key('Escape')
    assert draft() == before and field('biome').count() == 0
    click('ed-populate')
    field('seed').fill('57')
    click('ed-pop-cancel')
    assert draft() == before
    click('ed-populate')
    tab.mouse.click(*point(15, 14))
    assert field('x').input_value() == '15' and field('z').input_value() == '14'
    tab.mouse.move(*point(0, 0))
    tab.mouse.down()
    tab.mouse.move(*point(0, 45), steps=4)
    tab.mouse.up()
    assert 44 < float(field('radius').input_value()) < 46
    field('seed').fill('772')
    field('target').fill('90')
    assert ready() == 90
    assert int(field('total').text_content()) == 90+len(before['items'])-4
    chart = tab.locator('#ed-map')
    pixels = chart.evaluate('c=>c.toDataURL()')
    click('ed-pop-reroll')
    ready()
    assert pixels != chart.evaluate('c=>c.toDataURL()')
    field('seed').fill('772')
    ready()
    assert pixels == chart.evaluate('c=>c.toDataURL()')
    click('ed-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    key('h')
    key('Control+z')
    assert draft() == before
    image = scene()
    click('ed-pop-apply')
    frame()
    planted = draft()
    assert planted['items'][:len(before['items'])] == before['items']
    assert len(planted['items']) == len(before['items']) + 90
    assert image == scene()
    key('Control+z')
    frame()
    assert draft() == before and image != scene()
    key('Control+Shift+z')
    frame()
    assert draft() == planted and image == scene()
    key('2')
    click('ed-save')
    tab.reload()
    click('ed-new')
    click('ed-open')
    tab.locator('[data-do=ed-load]', has_text=NAME).click()
    assert draft() == planted

    first, second = planted['items'][-2:]
    tab.mouse.click(*point(first['x'], first['z']))
    tab.locator('#ed-x').fill('65.75')
    key('Enter')
    assert tab.locator('[data-do=ed-pop-remove]').count() == 0
    user_edit = draft()
    tab.mouse.click(*point(second['x'], second['z']))
    click('ed-pop-remove')
    tab.get_by_role('button', name='Cancel').click()
    assert draft() == user_edit
    click('ed-pop-remove')
    click('ed-pop-confirm')
    assert draft()['items'] == before['items'] + [dict(first, x=65.75)]
    key('Control+z')
    assert draft() == user_edit
    with tab.expect_download() as download:
        click('ed-export')
    exported = download.value.path().read_bytes()
    assert json.loads(exported) == user_edit
    assert not errors, errors
    tab.context.close()
    print('Site guides, scatter in both views, cancellation, single-step undo, save, edit and batch cleanup passed.', flush=True)

    # Only read back the QA game state. Input, import and extraction use the UI.
    tab = page('commander', 'ridgeline/tests/fixture.html', 1024, 640)
    click('editor')
    tab.locator('#ed-file').set_input_files({'name': 'crossing.json', 'mimeType': 'application/json', 'buffer': exported})
    tab.wait_for_function("s => document.querySelector('#ed-name').value===s", arg=NAME)
    assert draft() == user_edit
    click('ed-save')
    click('back')
    click('solo')
    tab.locator('#maps').select_option(label=NAME)
    click('deploy')
    tab.wait_for_function('testGame.sim?.time>0')
    tab.evaluate("""expected=>{
        const {map,world:w}=testGame.sim
        if(map.items.length!==expected || map.items.some(o=>'studioScatter' in o))throw Error('Wrong runtime data')
        if(!w.clear({x:0,z:18},{x:0,z:-17},.4))throw Error('Blocked approach')
        const tree=map.items.find(o=>o.k==='fir')
        const cover=map.items.find(o=>o.k==='bush' && o.s<.7 && o.x!==12)
        for(const o of [tree,cover]){
            const a={x:o.x-1,z:o.z}, b={x:o.x+1,z:o.z}
            if(w.blocked(o.x,o.z)!==(o===tree) || w.brush(o)!==(o===cover))throw Error('Collision or cover mismatch')
            if(w.visible(a,b)!==(o===cover))throw Error('Unexpected sight through scatter')
        }
    }""", len(user_edit['items']))
    for z in [.7, -16]:
        tab.keyboard.down('w')
        tab.wait_for_function('z=>testGame.sim.players[0].z<z', arg=z)
        tab.keyboard.up('w')
        if z > 0:
            tab.keyboard.press('e')
            assert tab.evaluate('testGame.sim.saved')
    tab.wait_for_selector('[data-screen=debrief]')
    assert tab.locator('h1').text_content() == 'Extracted'
    assert not errors, errors
    tab.context.close()
    print('Commander imported the populated file, reproduced collision and concealment and extracted through the tent.', flush=True)

    tab = page('dense', 'ghost-studio/index.html')
    click('ed-new')
    click('ed-terrain')
    tab.locator('#ed-size').select_option('2000')
    tab.locator('#ed-base').select_option('canyon')
    click('ed-generate')
    large = draft()
    click('ed-populate')
    field('x').fill('-987')
    field('z').fill('980')
    field('radius').fill('25')
    assert ready() > 0
    click('ed-pop-frame')
    click('ed-pop-apply')
    assert all(o['x'] < -960 and o['z'] > 950 for o in draft()['items'][4:])
    click('ed-undo')
    click('ed-fit')
    assert draft() == large
    click('ed-populate')
    click('ed-pop-whole')
    assert ready(False) == 0 and field('run').is_visible()
    start = tab.evaluate('performance.now()')
    field('target').fill('1500')
    assert ready() == 1500
    preview_ms = tab.evaluate('performance.now()') - start
    start = tab.evaluate('performance.now()')
    click('ed-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    build_ms = tab.evaluate('performance.now()') - start
    box = tab.locator('#ed-overlay').bounding_box()
    x, y = box['x']+box['width']/2, box['y']+box['height']/2
    tab.mouse.move(x, y)
    tab.mouse.down(button='right')
    timings = []
    for i in range(12):
        start = tab.evaluate('performance.now()')
        tab.mouse.move(x+5*(i+1), y)
        frame()
        timings.append(tab.evaluate('performance.now()') - start)
    tab.mouse.up(button='right')
    click('ed-pop-apply')
    full = draft()
    assert len(full['items']) == 1504
    click('ed-map')
    click('ed-populate')
    assert ready() == 1500 and field('warning').is_visible()
    click('ed-pop-cancel')
    assert draft() == full
    assert not errors, errors
    tab.context.close()
    print(f'2 km canyon, 1,504 items. Preview {preview_ms:.0f} ms, 3D {build_ms:.0f} ms, median orbit {median(timings):.0f} ms.', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
