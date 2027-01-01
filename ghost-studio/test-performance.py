"""Exercise the optional author review against the standalone Studio page."""
import json
import os
import re
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parent


def mission():
    def item(kind, x, z, **extra):
        return dict(k=kind, x=x, z=z, s=1, r=0, **extra)

    return dict(
        name='Night market', version=4, seed=443, roads=[], credit={'studio': 'night crew'},
        landform=dict(size=160, base='flat', seed=511, relief=80),
        theater=dict(region='europe', detail='high', roads='broken', fire='night',
                     skyline=True, ambience=False, artist='Jules'),
        environment=dict(time='night', fixtures=True, visibility=0, sky='alpine',
                         backdrop='open', exposure=100),
        items=[
            item('alpha', -9, 56), item('bravo', 12, 56), item('prisoner', 2, -14), item('extract', -27, 45),
            item('bush', 45, 45, label='one'), item('bush', 45, 45, label='two'),
            item('fir', -48, -40, label='keep'), item('fir', -48, -40, label='move'),
            item('lampPost', 6, 7), item('blaze', 1, 2), item('blaze', -3, -2),
            item('church', 36, -42), *[item('bush', i, 44) for i in range(47, 57)]
        ])


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1366, 'height': 768}, reduced_motion='reduce')
    tab.set_default_timeout(45000)
    errors = []
    tab.on('pageerror', lambda err: errors.append(str(err)))
    tab.on('console', lambda msg: errors.append(msg.text[:280]) if msg.type == 'error' else None)
    url = 'https://review.test/'
    tab.route(url, lambda r: r.fulfill(path=ROOT/'index.html', content_type='text/html'))
    tab.goto(url)
    find, key = tab.locator, tab.keyboard.press

    def draft():
        return tab.evaluate('JSON.parse(localStorage["ridgeline.editorDraft"])')

    def button(name):
        return find(f'[data-do="ed-{name}"]').first

    def click(name):
        button(name).click()
        assert not errors, errors

    def upload(data):
        find('#ed-file').set_input_files({
            'name': 'night.json', 'mimeType': 'application/json', 'buffer': json.dumps(data).encode()})
        tab.wait_for_function('n=>document.querySelector("#ed-name").value===n', arg=data['name'])
        assert draft() == data

    def exported(name):
        with tab.expect_download() as dl:
            click(name)
        return json.loads(dl.value.path().read_text())

    click('new')
    blank = draft()
    review = tab.get_by_role('button', name='Review performance')
    review.focus()
    key('Enter')
    assert tab.get_by_role('dialog', name='Performance review').is_visible()
    assert 'No exact overlaps' in find('.ed-perf').text_content()
    key('Escape')
    assert review.evaluate('e=>e===document.activeElement')
    for action in ('mission', 'packs', 'populate'):
        click(action)
        assert button('performance').is_disabled()
        key('Escape')
        assert button('performance').is_enabled()
    find('[data-kind=patrol]').click()
    find('#ed-map').click(position={'x': 100, 'y': 100})
    assert button('performance').is_disabled()
    key('Escape')
    assert button('performance').is_enabled()
    assert blank == draft()

    raw = mission()
    upload(raw)
    assert find('#ed-check.valid').count() == 1
    find('#ed-warning').fill('5')
    key('Enter')
    assert find('#ed-count.orange').text_content() == '18 assets'
    click('performance')
    assert 'personal warning reached' in find('.ed-perf-summary').text_content()
    assert '11.25 MiB' in find('.ed-perf-memory').text_content()
    assert '13.00 MiB' in find('.ed-perf-memory').text_content()
    assert 'High assets' in find('.ed-perf-summary').text_content()
    def drawing():
        return int(re.search(r'([\d,]+) triangles', find('#ed-perf-area').text_content())[1].replace(',', ''))
    high = drawing()
    key('Escape')
    find('#ed-quality').select_option('basic')
    click('performance')
    assert 'Basic assets' in find('.ed-perf-summary').text_content()
    assert '13.00 MiB' not in find('.ed-perf-memory').text_content()
    assert drawing() < high
    key('Escape')
    find('#ed-quality').select_option('high')
    click('performance')
    assert drawing() == high
    assert draft() == raw
    assert not find('[data-measured]').count()
    assert '2 extra placements' in find('.ed-perf-pairs').text_content()
    assert 'Thicket × 2' in find('#ed-perf-pair').text_content()
    assert '220 particles' in find('#ed-perf-area').text_content()
    for w, h in [(1024, 600), (390, 844), (320, 690), (1366, 768)]:
        tab.set_viewport_size({'width': w, 'height': h})
        tab.evaluate('new Promise(requestAnimationFrame)')
        for css in ('#screen', '.ed-readout', '#ed-modal', '.ed-dialog', '.ed-perf'):
            assert find(css).evaluate('e=>e.scrollWidth<=e.clientWidth+1'), (w, css)

    click('performance-next')
    assert 'Pine × 2' in find('#ed-perf-pair').text_content()
    click('performance-copy')
    assert find('#ed-x').input_value() == '-48'
    assert find('#ed-z').input_value() == '-40'
    assert draft() == raw
    # The last overlapping record can move away without swapping user metadata.
    find('#ed-x').fill('-50')
    key('Enter')
    assert draft()['items'][7] == dict(raw['items'][7], x=-50)
    assert draft()['items'][6] == raw['items'][6]
    click('performance')
    assert 'Selection' in button('performance-area').text_content()
    assert '1 extra placement' in find('.ed-perf-pairs').text_content()
    key('Escape')
    click('undo')
    assert draft() == raw
    click('performance')
    dense = find('.ed-perf-areas button').nth(1)
    dense.click()
    assert dense.get_attribute('aria-pressed') == 'true'
    assert '12 assets' in dense.text_content()
    assert 'field average' in find('#ed-perf-area').text_content()
    click('performance-map')
    assert button('fit').text_content() == '296%'
    assert draft() == raw
    click('fit')
    click('performance')
    click('performance-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    tab.evaluate('new Promise(requestAnimationFrame)')
    click('performance')
    observed = find('[data-measured]').text_content()
    for metric in ('draw calls', 'triangles', 'fire particles', 'collision shapes', 'baked fixtures'):
        assert re.search(r'[1-9][\d,]* '+metric, observed), observed
    assert 'MiB of light maps' in observed
    assert re.search(r'Includes [\d,]+ grass and 0 water triangles', observed), observed
    assert 'reserved for grass geometry' in observed
    assert exported('performance-export') == raw
    assert draft() == raw
    click('map')
    assert exported('export') == raw
    assert not find('.ed-perf').count()
    click('undo')
    assert draft() == blank
    click('redo')
    assert draft() == raw

    find('#ed-warning').fill('0')
    key('Enter')
    blocked = dict(raw, name='Wait for intel', collectIntel=True)
    upload(blocked)
    assert find('#ed-check.invalid').count() == 1
    click('performance')
    assert not button('performance-export').count()
    assert 'warning reached' not in find('.ed-perf-summary').text_content()
    key('Escape')
    assert draft() == blocked
    assert '0 of 3' in find('#ed-check').text_content()

    # Inspect the lakeshore in the shipped example. Reserve capacity for
    # unvisited patches, but include only submitted triangles in the frame.
    valley = json.loads((ROOT/'examples/larkspur-pass/larkspur-pass.json').read_text())
    upload(valley)
    click('3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    click('fit')
    for _ in range(6):
        click('in')
    overview = find('.ed-overview canvas').bounding_box()
    tab.mouse.click(overview['x'] + overview['width']*148/320, overview['y'] + overview['height']*210/320)
    tab.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
    click('performance')
    shore = find('[data-measured]').text_content()
    assert re.search(r'Includes [1-9][\d,]* grass and [1-9][\d,]* water triangles', shore), shore
    assert 'MiB reserved for grass geometry' in shore
    assert draft() == valley
    assert not errors, errors
    print('Performance review passed for layout, overlaps, local costs, 3D counters, warning, routes, history and export.')


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
                                             args=['--disable-dev-shm-usage', '--disable-gpu'])
        exercise(browser)
        browser.close()
