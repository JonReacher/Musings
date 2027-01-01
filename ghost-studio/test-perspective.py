"""Run after node build.mjs --studio in ridgeline. No game test hooks."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
URL = 'https://studio.test/'


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1366, 'height': 768})
    errors = []
    tab.on('pageerror', lambda exc: errors.append(str(exc)))
    tab.on('console', lambda msg: errors.append(msg.text[:400]) if msg.type == 'error' or
           msg.text.startswith('Perspective editor:') else None)
    tab.set_default_timeout(15000)
    tab.set_default_navigation_timeout(45000)  # Fulfil the full, self-contained HTML through Playwright.
    tab.route(URL, lambda route: route.fulfill(path=ROOT/'index.html', content_type='text/html'))
    tab.goto(URL)
    tab.wait_for_selector('#ed-map')
    tab.evaluate('document.fonts.ready')
    key, mouse, find = tab.keyboard.press, tab.mouse, tab.locator

    def paint():
        tab.evaluate('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')
        assert not errors, errors

    def click(action):
        find(f'[data-do="{action}"]').first.click()

    def tool(kind):
        find(f'[data-kind="{kind}"]').click()

    def point(dx=0, dy=0):
        r = find('#ed-overlay').bounding_box()
        return r['x']+r['width']/2+dx, r['y']+r['height']/2+dy

    def drag(start, end, button='left'):
        mouse.move(*start)
        mouse.down(button=button)
        mouse.move(*end, steps=6)
        mouse.up(button=button)
        paint()

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def scene():
        paint()
        return find('#ed-scene').evaluate("""c => {
            const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data
            const sample=[]
            for(let i=0;i<pixels.length;i+=3796)sample.push(pixels[i])
            return sample
        }""")

    def ready():
        tab.wait_for_selector('.ed-perspective[data-ready=true]')
        paint()

    def show_3d():
        click('ed-3d')
        ready()

    before = draft()
    show_3d()
    village = scene()
    assert len(set(village)) > 35
    # The steeple extends well above the nominal collision footprint.
    mouse.click(*point(-34, -138))
    assert find('#ed-props h2').text_content() == 'Chapel'
    assert find('#ed-x').input_value() == '-7'
    paint()
    assert 'm drop' in find('#ed-grounding').inner_text()
    assert find('#ed-ground').is_visible()
    assert 'Ground ' in find('#ed-ground').text_content()
    key('v')
    overview = find('.ed-overview')
    assert overview.is_visible()
    overview.click(position={'x':24, 'y':29})
    assert scene() != village and draft() == before
    click('ed-fit')
    assert scene() == village
    click('ed-guides')
    assert not overview.is_visible()
    assert find('[data-do="ed-guides"]').get_attribute('aria-pressed') == 'false'
    key('h')
    assert find('[data-do="ed-guides"]').get_attribute('aria-pressed') == 'true'
    assert overview.is_visible()
    drag(point(), point(105, 39), 'right')
    turned = scene()
    assert turned != village and draft() == before
    drag(point(), point(46, -35), 'middle')
    panned = scene()
    assert panned != turned
    key('d')
    assert scene() != panned
    click('ed-north')
    paint()  # The compass refreshes with the next scene render.
    assert find('[data-do="ed-north"] svg').evaluate("el=>el.style.transform") == 'rotate(0rad)'
    click('ed-fit')
    assert scene() == village
    mouse.move(*point())
    mouse.wheel(0, -120)
    tab.wait_for_function("document.querySelector('[data-do=ed-fit]').textContent !== '100%'")
    assert draft() == before
    click('ed-new')
    blank = scene()
    assert len(draft()['items']) == 4 and blank != village
    tool('cabin')
    mouse.move(*point())
    paint()
    coords = find('#ed-pos').text_content().split(' m')[0].split()
    x,z = int(coords[1]), int(coords[3])
    mouse.click(*point())
    cabin = draft()['items'][-1]
    assert cabin == dict(k='cabin', x=x, z=z, r=0, s=1)
    assert blank != scene()
    key('v')
    drag(point(0,-10), point(105, 48))
    moved = draft()['items'][-1]
    assert moved['x'] != x and moved['z'] != z
    assert find('#ed-x').input_value() == str(moved['x'])
    key('r')
    key(']')
    key('f')
    for _ in range(6):
        key('=')
    paint()
    key('Control+d')
    paint()
    # At this zoom the duplicate is outside the frame, so locate the copy.
    assert int(find('[data-do=ed-fit]').text_content().strip('%')) < 500
    assert len(draft()['items']) == 6
    assert draft()['items'][-1]['s'] == 1.1 and draft()['items'][-1]['r'] == 1
    key('Delete')
    assert len(draft()['items']) == 5
    key('Control+z')
    assert len(draft()['items']) == 6
    key('Control+Shift+z')
    assert len(draft()['items']) == 5
    click('ed-fit')
    paint()
    tool('road')
    mouse.click(*point(-120,-25))
    mouse.click(*point(-100,83))
    click('ed-end')
    assert len(draft()['roads'][0]) == 2
    tool('patrol')
    mouse.click(*point(-90,-80))
    mouse.click(*point(-35,-75))
    assert 'to' in draft()['items'][-1]
    tool('fir')
    drag(point(110,155),point(-115,155))
    assert sum(o['k']=='fir' for o in draft()['items']) >= 3
    key('Control+z')
    assert not any(o['k']=='fir' for o in draft()['items'])
    # The existing brush lives on the overhead map. Draw, return to the
    # same camera and confirm both surface and props have regenerated.
    tool('hill')
    assert find('#ed-map').is_visible()
    r = find('#ed-map').bounding_box()
    mouse.click(r['x']+r['width']/2, r['y']+r['height']/2)
    assert 'h' in draft()['terrainPaint']
    show_3d()
    hills = scene()
    key('Control+z')
    assert not draft().get('terrainPaint')
    assert scene() != hills
    key('Control+Shift+z')
    assert scene() == hills
    # Mark an invalid start, frame the obstruction and recover with undo.
    tool('select')
    key('h')
    click('ed-jump')
    assert overview.is_visible()
    key('f')
    paint()
    field = find('#ed-x')
    field.fill(str(moved['x']))
    key('Enter')
    find('#ed-z').fill(str(moved['z']))
    key('Enter')
    assert find('#ed-check.invalid').count() == 1
    click('ed-test')
    assert find('#ed-overlay').is_visible()
    key('Control+z')
    assert find('#ed-check.valid').count() == 1
    key('Control+z')
    key('v')
    click('ed-fit')
    click('ed-in')
    view = scene()
    mission = draft()
    click('ed-test')
    click('deploy')
    tab.wait_for_selector('[data-screen="game"]')
    key('Escape')
    tab.wait_for_selector('[data-screen="pause"]')
    click('leave')
    ready()
    assert view == scene() and mission == draft()
    key('2')
    assert find('#ed-map').is_visible()
    with tab.expect_download() as download:
        click('ed-export')
    assert json.loads(download.value.path().read_text()) == mission
    # Hidden overhead zoom must never move the 3D camera on a small nudge.
    click('ed-open')
    find('[data-do=ed-template]', has_text='Switchback').click()
    click('ed-jump')
    key('v')
    show_3d()
    mouse.click(*point())
    assert find('#ed-props h2').text_content()=='Chalet'
    old_x = float(find('#ed-x').input_value())
    key('ArrowRight')
    paint()
    assert float(find('#ed-x').input_value())==old_x+1
    assert find('[data-do=ed-fit]').text_content()=='100%'
    assert not errors, errors
    tab.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
                                     args=['--disable-gpu', '--disable-webgl'])
        exercise(browser)
        browser.close()
        print('3D camera, picking, transforms, painted terrain, routes, playtest return and export passed')
