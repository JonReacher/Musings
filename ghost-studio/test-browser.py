"""Run with Python Playwright after npm run build in ridgeline."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
studio = 'https://test.local/ghost-studio/'
game = 'https://test.local/ridgeline/'


def exercise(browser):
    # Serve the actual release pages under one origin, with no QA hooks.
    tab = browser.new_page(viewport={'width': 1366, 'height': 768})
    errors = []
    tab.on('pageerror', lambda error: errors.append(str(error)))
    tab.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    tab.route(studio, lambda route: route.fulfill(path=root/'ghost-studio/index.html', content_type='text/html'))
    tab.route(game, lambda route: route.fulfill(path=root/'ridgeline/index.html', content_type='text/html'))

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()

    def tool(kind):
        tab.locator(f'[data-kind="{kind}"]').click()

    def point(x, z):
        rect = tab.locator('#ed-map').bounding_box()
        return rect['x'] + (80+x)*rect['width']/160, rect['y'] + (80+z)*rect['height']/160

    def paint():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft')).terrainPaint")

    def elevation(x=0, z=0):
        tab.mouse.move(*point(x, z))
        tab.evaluate('new Promise(requestAnimationFrame)')
        return float(tab.locator('#ed-pos').text_content().split('↑')[1].split()[0])

    def center_pixel():
        tab.mouse.move(*point(30, 30))
        tab.evaluate('new Promise(requestAnimationFrame)')
        return tab.locator('#ed-map').evaluate("c => [...c.getContext('2d').getImageData(480,480,1,1).data]")

    def deploy():
        click('deploy')
        tab.wait_for_selector('[data-screen="game"]')
        tab.keyboard.down('w')
        tab.wait_for_timeout(600)
        tab.keyboard.up('w')
        tab.keyboard.press('Escape')
        tab.wait_for_selector('[data-screen="pause"]')
        assert 'Studio test' in tab.locator('#screen').text_content()
        click('leave')

    tab.goto(studio)
    tab.wait_for_selector('#ed-map')
    assert tab.locator('h1').text_content() == 'Ghost Studio'
    click('ed-new')
    draft = tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")
    draft.update(name='Annotated', terrain={'authorNotes': ['east ridge']})
    draft['items'][0]['tag'] = 'entrance'
    tab.locator('#ed-file').set_input_files({
        'name': 'notes.json', 'mimeType': 'application/json', 'buffer': json.dumps(draft).encode()
    })
    tab.wait_for_function("document.querySelector('#ed-name').value === 'Annotated'")
    tab.locator('#ed-name').fill('Studio test')
    tool('ridge')
    original = center_pixel()
    click('ed-in')
    tab.mouse.move(*point(-24, 0))
    tab.mouse.down()
    tab.mouse.move(*point(24, 0), steps=4)
    tab.mouse.up()
    ridge = paint()
    assert len(ridge) == 81**2 and ridge[len(ridge)//2] == 'r'
    assert elevation() > 5
    tab.keyboard.press('Control+z')
    assert paint() is None
    tab.keyboard.press('Control+Shift+z')
    assert paint() == ridge
    # A closed building reports the downhill drop without flattening it.
    # A walkable house grades the exact same site and restores it on undo.
    tool('barn')
    tab.keyboard.press('r')
    slope = [elevation(0, z) for z in (5, 8, 11)]
    assert slope[0] > slope[1] > slope[2]
    tab.mouse.click(*point(0, 8))
    assert 'm drop' in tab.locator('#ed-grounding.steep').inner_text()
    assert [elevation(0, z) for z in (5, 8, 11)] == slope
    click('ed-undo')
    tool('casa')
    tab.mouse.click(*point(0, 8))
    assert paint() == ridge
    assert [elevation(0, z) for z in (5, 8, 11)] == [slope[1]] * 3
    click('ed-undo')
    assert [elevation(0, z) for z in (5, 8, 11)] == slope
    tool('truck')
    tab.mouse.move(*point(0, 8))
    assert 'Wheels follow terrain' in tab.locator('#ed-grounding').inner_text()
    tool('valley')
    tab.mouse.click(*point(0, 0))
    valley = paint()
    assert valley[len(valley)//2] == 'v' and elevation() < -1
    tool('unpaint')
    tab.mouse.click(*point(0, 0))
    assert paint()[len(valley)//2] == '.'
    click('ed-undo')
    assert paint() == valley
    click('ed-fit')
    tool('hill')
    tab.mouse.click(*point(-9, 48))
    painted = paint()
    assert 'h' in painted
    overlay = center_pixel()
    assert overlay[2] > overlay[0]
    tab.get_by_role('button', name='Preview terrain').click()
    preview = center_pixel()
    assert preview != overlay and preview != original
    floor = elevation()
    assert floor < -1
    props = tab.locator('.ed-library [data-group=Assets] [data-kind]:not([data-kind=road]):not([data-pack])')
    assert props.count() == 28 and tab.locator('[data-kind=jeep]').count() == 1
    for i, tool in enumerate(props.all()):
        tool.click()
        x, z = -60 + (i % 7)*20, -60 + (i // 7)*20
        tab.mouse.click(*point(x, z))
    assert tab.locator('#ed-count').text_content() == '28 assets'
    assert tab.locator('#ed-check.valid').count() == 1
    click('ed-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    assert tab.locator('#ed-scene').evaluate('''canvas => {
        const ctx = canvas.getContext('2d')
        const row = ctx.getImageData(0, canvas.height/2, canvas.width, 1).data
        return new Set(row).size > 40
    }''')
    click('ed-map')
    click('ed-save')
    tab.reload()
    click('ed-new')
    click('ed-open')
    tab.locator('[data-do="ed-load"]', has_text='Studio test').click()
    assert paint() == painted and elevation() == floor
    click('ed-test')
    deploy()
    tab.wait_for_selector('#ed-map')
    with tab.expect_download() as download:
        click('ed-export')
    exported = download.value.path().read_bytes()
    saved = json.loads(exported)
    assert len(saved['items']) == 32
    assert saved['terrainPaint'] == painted
    assert saved['terrain'] == draft['terrain']
    assert saved['items'][0]['tag'] == 'entrance'

    tab.goto(game)
    click('solo')
    tab.locator('#maps').select_option(label='Studio test')
    # Recreate the workflow on another device with only the downloaded file.
    tab.evaluate('localStorage.clear()')
    tab.reload()
    click('editor')
    tab.locator('#ed-file').set_input_files({'name': 'mission.json', 'mimeType': 'application/json', 'buffer': exported})
    tab.wait_for_function("document.querySelector('#ed-name').value === 'Studio test'")
    assert paint() == painted and elevation() == floor
    click('ed-save')
    click('back')
    click('solo')
    tab.locator('#maps').select_option(label='Studio test')
    deploy()
    tab.wait_for_selector('[data-do="solo"]')
    assert not errors, errors


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
        print('Ghost Studio export and Ghost Commander deployment passed')
