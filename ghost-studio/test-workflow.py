"""Run after npm run build and npm run build:qa in ridgeline/.

Drives the release Studio and the Commander QA build with ordinary mouse and
keyboard input. The QA hook is read-only here, for collision and movement checks.
"""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
STUDIO = 'https://studio.test/'
GAME = 'https://commander.test/'
NAME = 'Alpine crossing'


def exercise(browser):
    errors = []

    def open_page(context, url, source):
        page = context.new_page()
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('console', lambda m: errors.append(m.text[:400]) if m.type == 'error' else None)
        page.route(url, lambda route: route.fulfill(path=ROOT/source, content_type='text/html'))
        page.goto(url)
        return page

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()

    def point(x, z):
        r = tab.locator('#ed-map').bounding_box()
        return r['x']+(80+x)*r['width']/160, r['y']+(80+z)*r['height']/160

    def place(kind, *points):
        tab.locator(f'[data-kind="{kind}"]').click()
        for xy in points:
            tab.mouse.click(*point(*xy))

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def load(data):
        tab.locator('#ed-file').set_input_files({
            'name': 'crossing.json', 'mimeType': 'application/json', 'buffer': data
        })
        tab.wait_for_function("name => document.querySelector('#ed-name').value === name", arg=NAME)

    def saved_maps():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.maps'))")

    context = browser.new_context(viewport={'width': 1366, 'height': 768})
    tab = open_page(context, STUDIO, 'ghost-studio/index.html')
    click('ed-open')
    tab.locator('[data-do="ed-load"][data-slot="0"]').click()
    first = draft()
    assert first['name'].startswith('First Light')
    cabin = next(o for o in first['items'] if o['k'] == 'cabin')
    place('select', (cabin['x'], cabin['z']))
    tab.locator('#ed-material').select_option('solid')
    assert next(o for o in draft()['items'] if o['k'] == 'cabin')['combatMaterial'] == 'solid'
    tab.locator('#ed-material').select_option('auto')
    assert draft() == first
    tab.keyboard.press('r')
    cabin['r'] = (cabin['r'] + 1) % 4
    assert draft() == first
    click('ed-save')
    assert saved_maps() == [first]
    click('ed-open')
    tab.locator('[data-do="ed-load"][data-slot="0"]').click()
    cabin['r'] = (cabin['r'] - 1) % 4
    assert draft()['items'] == first['items'], 'Editing the copy changed the original'

    # Alpha faces the prisoner down a slope. A wall will block the direct route.
    click('ed-new')
    assert len(draft()['items']) == 4
    place('alpha', (2, 46))
    place('prisoner', (2, 36))
    place('extract', (2, 24))
    place('crate', (-18, 44))
    place('wall', (14, 40))
    place('casa', (-16, 32))
    place('patrol', (-66, -66), (-55, -66))
    place('road', (12, 52), (12, 22))
    click('ed-end')

    # Supply fields beyond the editor schema, including names used by the
    # runtime. They must survive edits but cannot become live objectives/rooms.
    expected = draft()
    expected.update(name=NAME, terrain={'notes': ['slope', None]}, intel=[{'custom': True}])
    wall = next(o for o in expected['items'] if o['k'] == 'wall')
    wall['detail'] = {'finish': 'lichen', 'id': 17}
    next(o for o in expected['items'] if o['k'] == 'casa')['plan'] = {'notes': 'east door'}
    expected['items'][-1]['to']['wait'] = {'seconds': 7}
    expected['roads'][0][0]['sign'] = 'Gîte'
    load(json.dumps(expected).encode())
    # Refuse unknown versions with a visible warning and leave the draft intact.
    previous = tab.locator('#notice').text_content()
    tab.locator('#ed-file').set_input_files({
        'name': 'future.json', 'mimeType': 'application/json',
        'buffer': json.dumps(dict(expected, version=3)).encode()
    })
    tab.wait_for_function("""previous => {
        const warning = document.querySelector('#notice.show')?.textContent
        return warning && warning !== previous
    }""", arg=previous)
    assert draft() == expected
    place('select', (-18, 44))
    tab.keyboard.press('Delete')
    expected['items'].remove(next(o for o in expected['items'] if o['k'] == 'crate'))
    tab.mouse.move(*point(14, 40))
    tab.mouse.down()
    tab.mouse.move(*point(2, 40), steps=8)
    tab.mouse.up()
    tab.keyboard.press('r')
    tab.keyboard.press('r')
    tab.keyboard.press(']')
    wall.update(x=2, r=2, s=1.1)
    assert draft() == expected
    assert tab.locator('#ed-check.valid').count() == 1
    click('ed-save')
    assert saved_maps()[-1] == expected
    tab.close()

    # Start a different draft so the Open action cannot pass via autosave.
    tab = open_page(context, STUDIO, 'ghost-studio/index.html')
    click('ed-new')
    click('ed-open')
    tab.locator('[data-do="ed-load"]', has_text=NAME).click()
    assert draft() == expected
    place('fir', (24, 30))
    expected['items'].append({'k': 'fir', 'x': 24, 'z': 30, 'r': 0, 's': 1})
    with tab.expect_download() as download:
        click('ed-export')
    exported = download.value.path().read_bytes()
    assert json.loads(exported) == expected
    context.close()

    # Cross the file boundary into a browser with no shared saves or drafts.
    context = browser.new_context(viewport={'width': 1024, 'height': 640})
    tab = open_page(context, GAME, 'ridgeline/tests/fixture.html')
    # Use straight movement to measure the wall normal to the centimetre.
    # Bodycam applies a shoulder offset and slides the player along the wall.
    click('settings')
    click('camera-movement')
    tab.locator('#bc-enabled').uncheck()
    tab.locator('#camera-movement [data-do=back]').click()
    click('back')
    click('editor')
    load(exported)
    assert draft() == expected
    click('ed-save')
    assert saved_maps() == [expected]
    click('back')
    click('solo')
    tab.locator('#maps').select_option(label=NAME)
    click('deploy')
    tab.wait_for_function("testGame.screen === 'game' && testGame.sim.time > 0")
    start_y = tab.evaluate("""() => {
        const {sim, view} = testGame, w = sim.world, p = sim.players[0]
        if (p.x !== 2 || p.z !== 46 || sim.intel || !sim.map.rooms[0].plan.doors.length)
            throw Error('Wrong start or custom data leaked into the simulation')
        const surface = {}, ground = w.height(p.x, p.z)
        const mesh = view.env.terrain.geometry.attributes.position
        let index = 0
        while (index < mesh.count && (mesh.getX(index) !== p.x || mesh.getZ(index) !== p.z)) index++
        if (index === mesh.count || Math.abs(mesh.getY(index)-ground) > .0001)
            throw Error('Terrain mesh and player ground disagree')
        const t = w.trace(p, p, ground+1, ground-1, 0, false, false, surface)
        if (surface.material !== 'dirt' || Math.abs(t-.5) > .0001)
            throw Error('Terrain sweep missed the spawn vertex')
        const y = w.height(2,40)+1
        const hit = w.trace({x:2,z:42}, {x:2,z:38}, y, y, 0, false, false, surface)
        if (surface.material !== 'stone' || hit < .4 || hit > .5)
            throw Error('Surface sweep missed the stone wall')
        return view.camera.position.y
    }""")

    def walk(key, until):
        tab.keyboard.down(key)
        tab.wait_for_function(f'() => {{const p = testGame.sim.players[0]; return {until}}}')
        tab.keyboard.up(key)

    walk('w', 'p.z < 41 && p.moving === 0')
    x, z, y = tab.evaluate("""() => {
        const {x,z} = testGame.sim.players[0]
        return [x, z, testGame.view.camera.position.y]
    }""")
    # Half the scaled wall depth plus a 35 cm player radius, within one tick.
    assert abs(x-2) < .01 and 40.66 < z < 40.81 and start_y-y > 1, (x, z, y)
    walk('d', 'p.x > 6.5')
    walk('w', 'p.z < 36.7')
    walk('a', 'p.x < 3')
    tab.keyboard.press('e')
    assert tab.evaluate('testGame.sim.saved')
    walk('w', 'p.z < 25')
    tab.wait_for_selector('[data-screen="debrief"]')
    assert tab.locator('h1').text_content() == 'Extracted'
    assert not errors, errors
    context.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
        print('First Light edit, save/reopen, file round-trip, terrain, wall collision and extraction passed')
