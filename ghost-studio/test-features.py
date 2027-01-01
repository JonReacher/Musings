"""Check Studio's feature previews and deploy the exported map in Commander."""
import argparse
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
NAME = 'Fern valley'


def exercise(browser):
    errors = []

    def page(host, path):
        tab = browser.new_page(viewport={'width': 1366, 'height': 768})
        tab.set_default_timeout(30000)
        tab.on('pageerror', lambda error: errors.append(str(error)))
        tab.on('console', lambda m: errors.append(m.text[:300]) if m.type == 'error' else None)
        url = f'https://{host}.test/'
        tab.route(url, lambda r: r.fulfill(path=ROOT/path, content_type='text/html'))
        tab.goto(url)
        return tab

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def action(name):
        tab.locator(f'[data-do="ed-{name}"]').first.click()

    def control(key):
        return tab.locator('#ed-'+key)

    def frame():
        tab.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
        assert not errors, errors

    def preview(valid=True):
        tab.wait_for_function("!document.querySelector('#ed-pop-status').textContent.includes('Updating')")
        assert tab.locator('[data-do=ed-pop-apply]').is_enabled() == valid, control('pop-status').text_content()
        frame()
        return int(control('pop-count').text_content().removesuffix('%'))

    def point(x, z):
        size = draft()['landform']['size']
        box = control('map').bounding_box()
        return box['x']+(.5+x/size)*box['width'], box['y']+(.5+z/size)*box['height']

    def history(before, after):
        tab.keyboard.press('Control+z')
        assert draft() == before
        tab.keyboard.press('Control+Shift+z')
        assert draft() == after

    tab = page('features', 'ghost-studio/index.html')
    # An expansion is explicit and reversible. Frame two different
    # proposals in both views, keeping the saved draft intact.
    original = draft()
    action('features')
    action('pop-kind-town')
    assert preview(False) == 0
    action('pop-expand')
    assert preview() == 1
    action('pop-more')
    assert preview() == 2
    assert control('pop-links').is_checked()
    control('pop-links').uncheck()
    assert preview() == 2
    first = control('pop-focus').inner_text()
    action('pop-next')
    assert control('pop-focus').inner_text() != first
    action('3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    frame()
    action('pop-next')
    assert draft() == original
    action('pop-cancel')
    action('map')
    assert draft() == original

    action('new')
    control('name').fill(NAME)
    action('terrain')
    control('base').select_option('valley')
    control('size').select_option('320')
    control('terrain-seed').fill('443')
    control('grass-density').press('End')
    frame()
    assert control('grass-value').inner_text() == '150%'
    assert control('sample-area').input_value() == 'full'
    full = control('sample').evaluate('e=>e.toDataURL()')
    control('gentle').check()
    frame()
    assert control('sample').evaluate('e=>e.toDataURL()') != full
    control('sample-area').select_option('centre')
    frame()
    assert '%' in control('percent').inner_text()
    action('generate')
    assert draft()['landform']['grassDensity'] == 150
    action('packs')
    control('mission-region').select_option('forest')
    action('mission-apply')

    # A single brush stamp at a fixed level fits a compact village.
    # The shortcut must put the actual buildings on that stamp.
    tab.locator('[data-filter=Paint]').click()
    tab.locator('[data-kind=flat]').click()
    control('village-pad').click()
    control('level').select_option('fixed')
    control('fixed').fill('15.25')
    tab.mouse.click(*point(86, 72))
    frame()
    grade = draft()
    assert grade['landform']['edits']
    action('build-pad')
    assert preview() == 1
    assert 'existing level' in control('pop-status').inner_text()
    assert '15.25' in control('pop-focus').inner_text()
    assert not control('pop-area').is_hidden()
    action('pop-apply')
    village = draft()
    assert village['landform'] == grade['landform']
    assert len(village['items']) > len(grade['items'])
    assert all(abs(p['x']-86)<33 and abs(p['z']-72)<33 for p in village['items'][len(grade['items']):])
    history(grade, village)
    print('Full terrain preview, site framing, painted village and undo passed.', flush=True)

    action('features')
    action('pop-whole')
    action('pop-kind-pond')
    control('pop-count-in').fill('0')
    preview(False)
    control('pop-count-in').fill('2')
    control('pop-water-radius').select_option('9')
    assert preview() == 2
    proposed = control('map').evaluate('e=>e.toDataURL()')
    action('pop-compare')
    assert preview(False) == 2 and draft() == village
    assert control('map').evaluate('e=>e.toDataURL()') != proposed
    action('pop-compare')
    assert preview() == 2
    assert control('map').evaluate('e=>e.toDataURL()') == proposed
    action('3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    frame()
    action('pop-apply')
    ponds = draft()
    assert len(ponds['landform']['waterBodies']) == 2
    assert all(w['radius'] == 9 for w in ponds['landform']['waterBodies'])
    action('map')
    history(village, ponds)
    action('terrain')
    tab.locator('.ed-waters summary').click()
    control('water-0').uncheck()
    action('generate')
    single = draft()
    assert single['landform']['waterBodies'] == ponds['landform']['waterBodies'][1:]
    assert single['landform']['edits'] == grade['landform']['edits']
    history(ponds, single)

    action('features')
    action('pop-kind-trees')
    assert int(control('pop-count-in').input_value()) > 48
    control('pop-count-in').fill('110')
    assert preview() == 110
    assert 'Banks · poplar, oak' in control('pop-native').inner_text()
    assert control('pop-growth').get_attribute('aria-pressed') == 'false'
    plain = control('map').evaluate('e=>e.toDataURL()')
    action('pop-growth')
    assert preview() == 110
    assert control('pop-growth').get_attribute('aria-pressed') == 'true'
    habitat = control('map').evaluate('e=>e.toDataURL()')
    assert plain != habitat and draft() == single
    action('pop-kind-shrubs')
    assert preview() > 0 and 'reeds' in control('pop-native').inner_text()
    assert control('map').evaluate('e=>e.toDataURL()') != habitat
    action('pop-kind-rocks')
    assert control('pop-growth').is_hidden()
    action('pop-kind-trees')
    control('pop-count-in').fill('110')
    assert preview() == 110
    assert control('map').evaluate('e=>e.toDataURL()') == habitat
    action('pop-growth')
    assert preview() == 110
    assert control('map').evaluate('e=>e.toDataURL()') == plain
    for w, h in [(1024, 600), (1366, 768)]:
        tab.set_viewport_size({'width': w, 'height': h})
        frame()
        for selector in ['.ed-palette', '.ed-inspector']:
            assert tab.locator(selector).evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        box = tab.locator('[data-do=ed-pop-apply]').bounding_box()
        assert box['y']+box['height'] <= h
    action('pop-apply')
    trees = draft()
    assert len(trees['items']) == len(single['items'])+110
    assert {o['k'] for o in trees['items'][-110:]} == {'fir', 'oak', 'poplar'}
    history(single, trees)

    # A pack change leaves all scenery alone until replacement is explicit.
    action('packs')
    control('mission-region').select_option('desert')
    action('mission-apply')
    arid = draft()
    assert arid['items'] == trees['items']
    action('features')
    action('pop-kind-trees')
    assert 'Banks · palm' in control('pop-native').inner_text()
    assert not control('pop-replace').is_checked()
    control('pop-count-in').fill('24')
    assert preview() == 24
    combined = int(control('pop-total').inner_text())
    control('pop-replace').check()
    assert preview() == 24
    assert int(control('pop-total').inner_text()) == combined - 110
    assert 'Replaces 110 generated trees with 24.' in control('pop-status').inner_text()
    proposal = control('map').evaluate('e=>e.toDataURL()')
    action('pop-compare')
    assert preview(False) == 24 and draft() == arid
    assert control('map').evaluate('e=>e.toDataURL()') != proposal
    action('pop-compare')
    assert preview() == 24
    action('pop-apply')
    replanted = draft()
    assert replanted['items'][:-24] == single['items']
    assert {o['k'] for o in replanted['items'][-24:]} <= {'cactus', 'palm'}
    history(arid, replanted)
    action('features')
    assert not control('pop-replace').is_checked()
    action('pop-cancel')
    tab.keyboard.press('Control+z')
    tab.keyboard.press('Control+z')
    assert draft() == trees
    print('Biome replacement, quantities, preview, attachment-safe defaults and undo passed.', flush=True)

    action('features')
    # An unfinished placement seed must not block the independent grass controls.
    control('pop-seed').fill('')
    action('pop-kind-grass')
    assert preview(False) == 150
    lush = control('map').evaluate('e=>e.toDataURL()')
    action('pop-growth')
    assert preview(False) == 150
    normal = control('map').evaluate('e=>e.toDataURL()')
    assert normal != lush
    action('pop-growth')
    action('pop-density-0')
    assert preview() == 0
    assert control('map').evaluate('e=>e.toDataURL()') == normal
    action('pop-compare')
    assert preview(False) == 0 and draft() == trees
    assert control('map').evaluate('e=>e.toDataURL()') == lush
    action('pop-compare')
    action('pop-circle')
    control('pop-x').fill('25')
    control('pop-z').fill('-30')
    control('pop-radius').fill('24')
    action('pop-density-0')
    assert preview() == 0
    action('pop-apply')
    cleared = draft()
    zone = {'x': 25, 'z': -30, 'radius': 24, 'density': 0}
    assert cleared['landform'] == dict(trees['landform'], grassZones=[zone])
    history(trees, cleared)

    action('features')
    action('pop-kind-grass')
    action('3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    assert control('pop-growth').is_hidden()
    control('pop-zone').select_option('0')
    assert preview(False) == 0
    control('pop-count-in').fill('140')
    control('pop-radius').fill('14')
    assert preview() == 140
    frame()
    patch = control('scene').evaluate('e=>e.toDataURL()')
    action('pop-compare')
    assert preview(False) == 140 and draft() == cleared
    assert control('scene').evaluate('e=>e.toDataURL()') != patch
    action('pop-compare')
    assert preview() == 140
    assert control('scene').evaluate('e=>e.toDataURL()') == patch
    action('pop-apply')
    action('map')
    painted = draft()
    assert painted['landform'] == dict(trees['landform'], grassZones=[dict(zone, density=140, radius=14)])
    assert painted['items'] == trees['items']
    action('features')
    action('pop-kind-grass')
    control('pop-zone').select_option('0')
    control('pop-radius').fill('')
    control('pop-count-in').fill('')
    control('pop-remove-zone').check()
    assert preview() == 1 and control('pop-radius').is_disabled()
    assert control('pop-radius').input_value() == '14'
    action('pop-apply')
    assert draft() == trees
    tab.keyboard.press('Control+z')
    assert draft() == painted
    print('Created, adjusted, removed and restored local grass without changing heights or placements.', flush=True)

    with tab.expect_download() as download:
        action('export')
    data = download.value.path().read_bytes()
    assert json.loads(data) == painted
    action('new')
    upload = {'name': 'valley.json', 'mimeType': 'application/json', 'buffer': data}
    control('file').set_input_files(upload)
    tab.wait_for_function('name=>document.querySelector("#ed-name").value===name', arg=NAME)
    assert draft() == painted
    tab.close()
    print('Water management, tree quantity, compact controls and editable export passed.', flush=True)

    tab = page('commander', 'ridgeline/tests/fixture.html')
    tab.locator('[data-do=editor]').first.click()
    control('file').set_input_files(upload)
    tab.wait_for_function('name=>document.querySelector("#ed-name").value===name', arg=NAME)
    assert draft() == painted
    action('save')
    for name in ['back', 'solo']:
        tab.locator(f'[data-do="{name}"]').first.click()
    tab.locator('#maps').select_option(label=NAME)
    tab.locator('[data-do=deploy]').first.click()
    tab.wait_for_function('testGame.sim?.time>0')
    assert tab.evaluate('testGame.sim.map.landform.grassZones') == painted['landform']['grassZones']
    assert tab.evaluate("""()=>{
        const {world,map}=testGame.sim,w=map.landform.waterBodies[0]
        return map.landform.grassDensity===150&&world.terrain.waters.length===1&&
          world.height(w.x,w.z)<w.level&&world.trees.length>0
    }""")
    assert not errors, errors
    tab.close()
    print('Commander deployed with the same water bed, trees and terrain settings.')


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--browser', choices=['chromium', 'firefox', 'webkit'], default='chromium')
    engine = args.parse_args().browser
    with sync_playwright() as pw:
        browser_type = getattr(pw, engine)
        path = os.getenv(engine.upper(), '/usr/bin/chromium' if engine == 'chromium' else None)
        browser = browser_type.launch(executable_path=path)
        try:
            print(browser_type.name, browser.version, flush=True)
            exercise(browser)
        finally:
            browser.close()
