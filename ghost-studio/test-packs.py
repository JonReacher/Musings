"""Pack preview, stamp, damage swaps, batch placement and export in release Studio."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1366, 'height': 768}, reduced_motion='reduce')
    errors = []
    tab.set_default_timeout(60000)
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:280]) if m.type == 'error' else None)
    url = 'https://packs.test/'
    tab.route(url, lambda r: r.fulfill(path=ROOT/'index.html', content_type='text/html'))
    tab.goto(url)
    find, key = tab.locator, tab.keyboard.press

    def draft():
        return tab.evaluate('JSON.parse(localStorage["ridgeline.editorDraft"])')

    def click(name):
        find(f'[data-do="ed-{name}"]').first.click()
        assert not errors, errors

    def field(name):
        return find('#ed-mission-'+name)

    def point(x, z):
        b = find('#ed-map').bounding_box()
        tab.mouse.click(b['x']+(.5+x/160)*b['width'], b['y']+(.5+z/160)*b['height'])

    def scenery():
        tab.wait_for_selector('.ed-perspective[data-ready=true]')
        tab.evaluate('new Promise(requestAnimationFrame)')
        return find('#ed-scene').evaluate('''c=>{
            const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data
            let light=0
            for(let i=0;i<data.length;i+=4)light+=data[i]+data[i+1]+data[i+2]
            return light
        }''')

    click('new')
    old = draft()
    click('packs')
    assert field('region').input_value() == 'europe'
    assert field('roads').input_value() == 'broken'
    assert len(field('region').locator('option').all()) == 10
    for w, h in [(1366, 768), (1024, 600), (390, 844)]:
        tab.set_viewport_size({'width': w, 'height': h})
        for node in ['.ed-palette', '.ed-inspector', '.ed-mission-settings', '.ed-mission-review']:
            assert find(node).evaluate('e=>e.scrollWidth<=e.clientWidth+1'), (w, node)
    tab.set_viewport_size({'width': 1366, 'height': 768})
    field('region').select_option('snow')
    assert field('roads').input_value() == 'cobbles'
    click('mission-view')
    winter = scenery()
    field('region').select_option('forest')
    assert field('roads').input_value() == 'trail'
    trees = scenery()
    assert winter > trees, (winter, trees)
    field('time').select_option('night')
    assert scenery() < trees
    assert draft() == old
    key('Escape')
    assert draft() == old
    click('map')

    search = find('#ed-search')
    search.fill('damaged townhouse')
    assert find('.ed-library button:visible').count() == 1
    key('Enter')
    assert 'version 4' in find('#ed-props').text_content()
    point(-19, -17)
    assert draft()['items'][-1]['k'] == 'terraceHit'
    assert draft()['version'] == 4
    click('undo')
    assert draft() == old
    click('redo')
    key('v')
    point(-19, -17)
    assert find('#ed-damage').input_value() == 'Hit'
    before = draft()['items'][-1]
    find('#ed-damage').select_option('Ruin')
    assert draft()['items'][-1] == dict(before, k='terraceRuin')
    find('#ed-damage').select_option('')
    assert draft()['items'][-1] == dict(before, k='terrace')
    click('undo')
    assert draft()['items'][-1]['k'] == 'terraceRuin'
    search.fill('fire site')
    key('Enter')
    point(-15, -14)
    assert draft()['items'][-1]['k'] == 'blaze'

    click('packs')
    field('region').select_option('europe')
    field('detail').select_option('basic')
    field('fire').select_option('always')
    field('roads').select_option('paved')
    field('skyline').uncheck()
    field('ambience').uncheck()
    click('mission-apply')
    assert draft()['theater'] == dict(region='europe', detail='basic', roads='paved',
                                      fire='always', skyline=False, ambience=False)
    click('populate')
    assert find('#ed-pop-biome').input_value() == 'europe'
    find('#ed-pop-biome').select_option('block')
    click('pop-whole')
    find('#ed-pop-target').fill('6')
    tab.wait_for_function("document.querySelector('#ed-pop-count').innerText.trim()==='6'")
    click('pop-apply')
    assert len(draft()['items']) == 12
    assert {o['studioScatter']['biome'] for o in draft()['items'][-6:]} == {'block'}
    assert draft()['theater']['detail'] == 'basic'
    click('save')
    before = draft()
    tab.reload()
    tab.wait_for_selector('#ed-map')
    assert draft() == before
    with tab.expect_download() as out:
        click('export')
    assert json.loads(out.value.path().read_text()) == before

    for slug in ['fallow-mill', 'timber-line', 'high-divide', 'last-tram', 'salt-yard',
                 'foundry-row', 'green-hollow', 'north-quay', 'belfry-crossing']:
        raw = json.loads((ROOT/'examples'/(slug+'.json')).read_text())
        click('open')
        find('#ed-find-map').fill(raw['name'].lower())
        assert find('[data-do=ed-template]:visible').count() == 1
        key('Enter')
        assert draft() == raw, slug
        assert find('#ed-check.valid').count() == 1
    click('packs')
    assert '16 fire sites' in find('.ed-mission-summary').text_content()
    field('time').select_option('night')
    assert 'Burning + skyline' in find('.ed-mission-summary').text_content()
    click('mission-apply')
    assert draft()['environment']['time'] == 'night'
    assert draft()['items'] == raw['items']
    click('test')
    assert find('#time-of-day').input_value() == 'night'
    assert not errors, errors
    tab.close()
    print('Region preview, reversible v4 placement, damage, scatter, save, export and all example drafts passed.')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
