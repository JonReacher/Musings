"""Exercise the public asset brush, counts and large file path across release pages."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]


def exercise(browser):
    errors = []

    def open_page(app):
        context = browser.new_context(viewport={'width': 1366, 'height': 768})
        tab = context.new_page()
        tab.set_default_timeout(45000)
        tab.on('pageerror', lambda err: errors.append(str(err)))
        url = f'https://{app}.test/'
        tab.route(url, lambda r: r.fulfill(path=ROOT/app/'index.html', content_type='text/html'))
        tab.goto(url)
        return tab

    def click(action):
        tab.locator('[data-do=ed-'+action+']').first.click()

    def tool(kind):
        tab.locator('[data-kind='+kind+']').click()

    def point(x, z, size=160):
        r = tab.locator('#ed-map').bounding_box()
        return r['x'] + (.5+x/size)*r['width'], r['y'] + (.5+z/size)*r['height']

    def drag(a, b, steps=1):
        tab.mouse.move(*a)
        tab.mouse.down()
        tab.mouse.move(*b, steps=steps)

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def upload(data):
        tab.locator('#ed-file').set_input_files({'name': 'forest.json', 'mimeType': 'application/json', 'buffer': data})

    def export():
        with tab.expect_download() as dl:
            click('export')
        return dl.value.path().read_bytes()

    def frame():
        tab.evaluate('new Promise(requestAnimationFrame)')

    def threshold(number):
        warning.fill(str(number))
        key('Enter')

    tab = open_page('ghost-studio')
    key, find, mouse = tab.keyboard.press, tab.locator, tab.mouse
    click('new')
    warning, count = find('#ed-warning'), find('#ed-count')
    assert warning.input_value() == '640'
    assert count.text_content() == '0 assets'
    threshold(1)
    tool('fir')
    mouse.click(*point(22, 10))
    assert count.text_content() == '1 asset'
    assert 'orange' in count.get_attribute('class')
    threshold(0)
    assert 'orange' not in count.get_attribute('class')
    threshold(-2)
    assert warning.input_value() == '0'
    threshold(5)
    tool('bush')
    click('asset-paint')
    click('low-cover')
    assert find('[data-do=ed-asset-paint]').get_attribute('aria-pressed') == 'true'
    radius, spacing = find('#ed-asset-radius'), find('#ed-asset-spacing')
    radius.press('Home')
    for _ in range(8):
        radius.press('ArrowRight')
    spacing.press('Home')
    assert radius.input_value() == '9' and spacing.input_value() == '1'
    for w, h in [(1024, 600), (1280, 720), (1920, 1080), (390, 844), (1366, 768)]:
        tab.set_viewport_size({'width': w, 'height': h})
        frame()
        for selector in ['#screen', '.ed-inspector', '.ed-readout']:
            assert find(selector).evaluate('e=>e.scrollWidth<=e.clientWidth+1'), (w, selector)
        if w > 900:
            assert find('.ed-inspector').evaluate('e=>e.scrollHeight<=e.clientHeight+1')
    before = draft()
    start, end = point(-48, 10), point(48, 10)
    drag(start, end)
    frame()
    assert draft() == before
    n = int(find('#ed-brush-count').text_content().split()[1])
    assert n > 85
    key('Escape')
    mouse.up()
    assert draft() == before
    drag(start, end)
    mouse.up()
    painted = draft()
    assert painted['items'][:5] == before['items']
    assert len(painted['items']) == 5+n
    assert all(o['k'] == 'bush' and o['s'] == .55 for o in painted['items'][5:])
    assert 'orange' in count.get_attribute('class')
    key('Control+z')
    assert draft() == before
    key('Control+Shift+z')
    assert draft() == painted
    key(']')
    assert radius.input_value() == '10'
    key('[')
    key('x')
    assert find('[data-do=ed-asset-erase]').get_attribute('aria-pressed') == 'true'
    assert radius.input_value() == '9' and spacing.count() == 0
    drag(start, end)
    frame()
    assert int(find('#ed-brush-count').text_content().split()[1]) == n
    mouse.up()
    assert draft() == before
    assert 'orange' not in count.get_attribute('class')
    key('Control+z')
    assert draft() == painted
    tab.reload()
    assert warning.input_value() == '5' and 'orange' in count.get_attribute('class')
    assert draft() == painted
    print(f'Brush painted and selectively erased {n} thickets. Cancel, undo, redo and personal warning passed.', flush=True)

    # In perspective the ring and the brush both use the terrain intersection.
    click('new')
    empty = draft()
    tool('palm')
    click('asset-paint')
    click('3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    box = find('#ed-overlay').bounding_box()
    centre = box['x']+.5*box['width'], box['y']+.55*box['height']
    mouse.move(*centre)
    frame()
    proposed = int(find('#ed-brush-count').text_content().split()[1])
    assert proposed > 0
    mouse.click(*centre)
    frame()
    palms = draft()
    assert len(palms['items']) == proposed+4
    assert all(o['k'] == 'palm' for o in palms['items'][4:])
    click('asset-erase')
    mouse.move(*centre)
    frame()
    assert int(find('#ed-brush-count').text_content().split()[1]) == proposed
    mouse.click(*centre)
    frame()
    assert draft() == empty
    key('Control+z')
    assert draft() == palms
    click('map')
    key('Control+z')
    assert draft() == empty
    print('3D paint and matching-type erase agreed with their previews and shared map history.', flush=True)

    # Generate a portable level larger than the old 512 KiB reader allows.
    find('#ed-name').fill('Thicket test')
    click('terrain')
    find('#ed-size').select_option('512')
    find('#ed-base').select_option('flat')
    click('generate')
    before = draft()
    # Interrupt a dense pass during sampling, before it writes any objects.
    click('populate')
    click('pop-whole')
    find('#ed-pop-target').fill('1000000')
    find('[data-do=ed-pop-run]').wait_for()
    click('pop-run')
    assert 'Updating preview' in find('#ed-pop-status').text_content()
    assert not find('[data-do=ed-pop-apply]').is_enabled()
    click('pop-cancel')
    assert draft() == before
    assert not errors, errors
    click('populate')
    find('#ed-pop-biome').select_option('low')
    click('pop-whole')
    find('#ed-pop-target').fill('5200')
    find('[data-do=ed-pop-run]').wait_for()
    click('pop-run')
    tab.wait_for_function("!document.querySelector('#ed-pop-status').textContent.includes('Updating')")
    assert find('#ed-pop-count').text_content() == '5200'
    assert '512 KiB' in find('#ed-pop-status').text_content()
    assert 'co-op' in find('#ed-pop-status').text_content()
    click('pop-apply')
    assert count.text_content() == '5200 assets'
    find('[data-filter=Assets]').click()
    tool('fir')
    click('asset-paint')
    drag(point(-200, 42, 512), point(200, 42, 512))
    mouse.up()
    full = draft()
    assert len(full['items']) > 5204 and full['items'][-1]['k'] == 'fir'
    assert 'orange' in count.get_attribute('class')
    click('save')
    data = export()
    assert len(data)>512*1024 and json.loads(data) == full
    tab.reload()
    assert draft() == full
    click('new')
    upload(data)
    click('import-large')
    tab.wait_for_function("document.querySelector('#ed-name').value==='Thicket test'")
    assert draft() == full
    assert not errors, errors
    tab.context.close()

    tab = open_page('ridgeline')
    tab.locator('[data-do=editor]').click()
    original = draft()
    upload(data)
    tab.get_by_role('button', name='Cancel').click()
    assert draft() == original
    upload(data)
    click('import-large')
    tab.wait_for_function("document.querySelector('#ed-name').value==='Thicket test'")
    assert draft() == full
    assert export() == data
    click('save')
    tab.locator('[data-do=back]').click()
    tab.locator('[data-do=solo]').click()
    tab.locator('#maps').select_option(label='Thicket test')
    tab.locator('[data-do=deploy]').click()
    tab.wait_for_selector('[data-screen=game]')
    tab.keyboard.down('w')
    tab.wait_for_timeout(600)
    tab.keyboard.up('w')
    tab.keyboard.press('Escape')
    tab.wait_for_selector('[data-screen=pause]')
    assert 'Thicket test' in tab.locator('#screen').text_content()
    assert not errors, errors
    tab.context.close()
    print(f'Both releases round-tripped and Commander deployed {len(full["items"])} objects, {len(data)} bytes.', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
