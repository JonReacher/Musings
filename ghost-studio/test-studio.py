"""Standalone editor interaction tests, using the actual offline HTML."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
URL = 'https://studio.test/ghost-studio/'


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1366, 'height': 768})
    errors = []
    tab.set_default_timeout(10000)
    tab.set_default_navigation_timeout(45000)  # Fulfil the full, self-contained HTML through Playwright.
    tab.on('pageerror', lambda error: errors.append(str(error)))
    tab.on('console', lambda msg: errors.append(msg.text[:400]) if msg.type == 'error' else None)
    tab.route(URL, lambda route: route.fulfill(path=ROOT/'index.html', content_type='text/html'))
    tab.goto(URL)
    tab.wait_for_selector('#ed-map')
    tab.evaluate('document.fonts.ready')
    key, mouse, find = tab.keyboard.press, tab.mouse, tab.locator

    def click(action):
        find(f'[data-do="ed-{action}"]').first.click()

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def point(x, z):
        r = find('#ed-map').bounding_box()
        return r['x']+(80+x)*r['width']/160, r['y']+(80+z)*r['height']/160

    def edit(field, value):
        find('#ed-'+field).fill(str(value))
        key('Enter')

    # All 66 scenery tools get previews. The road tool keeps its SVG icon.
    icons = find('.ed-library [data-group=Assets] :is(canvas,img)')
    tab.wait_for_function("""() => {
        const icons=document.querySelectorAll('.ed-library [data-group=Assets] :is(canvas,img)')
        return icons.length===66 && [...icons].every(el=>el.tagName!='IMG'||el.naturalWidth>0)
    }""")
    assert icons.evaluate_all("""els=>els.every(el=>{
        if(el.tagName==='IMG')return el.naturalWidth>0
        const data=el.getContext('2d').getImageData(0,0,el.width,el.height).data
        let n=0
        for(let i=3;i<data.length;i+=4)if(data[i])n++
        return n>100 && n<el.width*el.height
    })""")
    assert find('.ed-library [data-group=Assets] [data-kind=road] svg').count() == 1
    for group, count in [('Markers',6), ('Paint',11), ('Assets',67), ('All',84)]:
        find(f'[data-filter={group}]').click()
        assert find('.ed-library button:visible').count()==count, group
    for w, h in [(1920, 1080), (1366, 768), (1280, 720), (1024, 600), (390, 844)]:
        tab.set_viewport_size({'width':w, 'height':h})
        for selector in ['#screen', '.ed-palette', '.ed-inspector', '.ed-map-tools']:
            assert find(selector).evaluate('el => el.scrollWidth <= el.clientWidth + 1'), (w, selector)
        clipped = find('.ed-library button').evaluate_all("""buttons=>buttons
           .filter(b=>b.scrollWidth>b.clientWidth+1 || b.scrollHeight>b.clientHeight+1)
           .map(b=>[b.textContent,b.clientWidth,b.scrollWidth,b.clientHeight,b.scrollHeight])""")
        assert not clipped, (w, clipped)
        if w > 900:
            assert find('#screen').evaluate('el => el.scrollHeight <= el.clientHeight + 1'), (w, h)
    tab.set_viewport_size({'width':1366, 'height':768})

    click('new')
    edit('seed', 815)
    assert draft()['seed'] == 815
    key('/')
    search = find('#ed-search')
    assert search.evaluate('e => document.activeElement === e')
    search.fill('cardon')
    assert find('.ed-library button:visible').count() == 1
    assert 'Cardón' in find('.ed-library button:visible').text_content()
    search.fill('missing')
    assert find('#ed-empty').is_visible()
    search.fill('cabin')
    key('Enter')
    mouse.click(*point(0, 0))
    key('v')
    mouse.click(*point(0, 0))
    edit('x', -15.75)
    edit('z', 1.25)
    key('r')
    key(']')
    assert draft()['items'][-1] == {'k':'cabin','x':-15.75,'z':1.25,'r':1,'s':1.1}
    edit('x', 82)
    assert draft()['items'][-1]['x'] == -15.75
    key('Control+d')
    assert len(draft()['items']) == 6
    assert draft()['items'][-1] == dict(draft()['items'][-2], x=-7.75)
    key('Control+z')
    assert len(draft()['items']) == 5
    key('Control+Shift+z')
    assert len(draft()['items']) == 6
    click('jump')
    assert find('#ed-x').input_value() == '-9'
    assert find('[data-do="ed-duplicate"]').count() == 0
    key('ArrowLeft')
    assert draft()['items'][0]['x'] == -10
    click('fit')
    key('/')
    key('Escape')
    assert search.input_value() == ''
    for name in ['Motor Pool', 'Four Pines', 'Hillside Check', 'Pine Hollow', 'Rimrock Pass', 'Switchback']:
        click('open')
        find('[data-do="ed-template"]', has_text=name).click()
        assert draft()['name'] == name
        assert find('#ed-check.valid').count() == 1
        if name == 'Rimrock Pass':
            assert draft() == json.loads((ROOT/'examples/rimrock-pass.json').read_text())
        if name == 'Pine Hollow':
            assert draft() == json.loads((ROOT/'examples/pine-hollow.json').read_text())
    assert draft() == json.loads((ROOT/'examples/switchback.json').read_text())
    click('open')
    find('#ed-find-map').fill('jeeps')
    find('[data-do=ed-template]:visible').click()
    district = ROOT/'examples/ash-crossing-district/jeeps/ash-crossing-district-jeeps.json'
    assert draft() == json.loads(district.read_text())
    assert len([o for o in draft()['items'] if o['k'] == 'jeep']) == 3
    assert find('#ed-check.valid').count() == 1
    assert not errors, errors
    tab.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
        print('Studio layout, templates, search, precise editing and duplication passed')
