"""Build, inspect, repair and export operation sets in the real Studio page."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1366, 'height': 768}, reduced_motion='reduce')
    tab.set_default_timeout(45000)
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda msg: errors.append(msg.text[:240]) if msg.type == 'error' else None)
    url = 'https://operations.test/'
    tab.route(url, lambda r: r.fulfill(path=ROOT/'index.html', content_type='text/html'))
    tab.goto(url, wait_until='domcontentloaded', timeout=120000)
    tab.wait_for_selector('#ed-map')
    tab.evaluate('document.fonts.ready')
    find, key = tab.locator, tab.keyboard.press

    def draft():
        return tab.evaluate('JSON.parse(localStorage["ridgeline.editorDraft"])')

    def control(name, where=''):
        return find(f'[data-do="ed-{name}"]{where}').first

    def click(name, where=''):
        control(name, where).click()
        assert not errors, errors

    def op(name, value=None):
        attr = dict(tab='tab', site='site', recipe='template').get(name, 'index')
        click('op-'+name, f'[data-{attr}="{value}"]' if value is not None else '')

    def field(name):
        return find('#ed-op-'+name)

    def write(name, value):
        field(name).fill(str(value))
        field(name).press('Enter')
        assert not errors, errors

    def select(name, value):
        field(name).select_option(str(value))
        assert not errors, errors

    def frame():
        tab.evaluate('new Promise(requestAnimationFrame)')

    def point(x, z):
        b = find('#ed-map').bounding_box()
        return b['x']+(.5+x/160)*b['width'], b['y']+(.5+z/160)*b['height']

    def drag(p, q):
        tab.mouse.move(*point(*p))
        tab.mouse.down()
        tab.mouse.move(*point(*q), steps=4)
        tab.mouse.up()

    def upload(data):
        find('#ed-file').set_input_files({
            'name': 'operations.json', 'mimeType': 'application/json', 'buffer': json.dumps(data).encode()})
        tab.wait_for_function('n=>document.querySelector("#ed-name").value===n', arg=data['name'])
        assert draft() == data

    def exported():
        with tab.expect_download() as download:
            click('export')
        return json.loads(download.value.path().read_text())

    def healthy():
        assert not errors, errors
        assert 'Routes clear' in field('status').inner_text(), field('status').inner_text()
        assert control('op-apply').is_enabled()

    def check_layout():
        for width, height in [(1024, 600), (1280, 720), (840, 740), (390, 844), (320, 690), (1366, 768)]:
            tab.set_viewport_size({'width': width, 'height': height})
            frame()
            for selector in ['#screen', '.ed-palette', '.ed-inspector', '.ed-op-settings',
                             '.ed-op-review', '#ed-op-detail', '#ed-op-nav', '.ed-readout']:
                assert find(selector).evaluate('e=>e.scrollWidth<=e.clientWidth+1'), (width, selector)
            if width > 896:
                assert field('detail').bounding_box()['height'] > 180
                assert control('op-apply').bounding_box()['y'] < height-34

    click('new')
    before = draft()
    click('operations')
    assert field('template').locator('option').count() == 6
    assert all(control(name).is_disabled() for name in ('test', 'undo', 'save', 'performance'))
    select('template', 'raid')
    op('add')
    healthy()
    check_layout()
    write('name', 'Bluff <South>')
    write('brief', 'Check both banks before crossing & call for support.')
    select('level', 'veteran')
    write('limit', 25)
    assert control('op-apply').is_disabled()
    write('limit', 300)
    select('time', 'random')
    write('visibility', 0)
    write('mist', 110)
    write('seed', 4294967295)
    healthy()

    op('tab', 'forces')
    select('support', 2)
    select('issue', 'random')
    select('vehicles', 'random')
    select('opposition', 'random')
    write('interval', 14)
    write('jitter', 18)
    write('recovery', 11)
    op('support')
    op('place')
    drag((-35, 6), (-28, 6))
    assert field('x').input_value() == '-35'
    assert field('radius').input_value() == '7'
    op('site', 'alpha')
    write('radius', 1000000000)
    assert control('op-apply').is_disabled()
    write('radius', 0)
    op('other')
    drag((-40, 45), (-31, 45))
    assert field('radius').input_value() == '9'
    op('primary')
    drag((-9, 56), (-11, 54))
    assert field('x').input_value() == '-11'
    op('frame')
    op('tab', 'rules')
    tab.mouse.click(*point(-11, 54))
    assert field('x').input_value() == '-11'
    click('fit')
    op('site', 'exit')
    op('other')
    tab.mouse.click(*point(41, 47))
    assert field('z').input_value() == '47'
    healthy()
    op('tab', 'enemy')
    op('add-post')
    tab.mouse.click(*point(-38, -37))
    select('patrol', 'patrol')
    assert field('end').input_value() == 'end'
    op('place')
    tab.mouse.click(*point(-12, -32))
    write('radius', 6)
    select('arrival', 2)
    select('trigger', 'alarm')
    write('delay', 16)
    field('two').check()
    assert field('two').is_checked()
    healthy()

    op('stage', 0)
    write('stage-name', 'Docks')
    write('weather', 65)
    op('add-goal')
    tab.mouse.click(*point(27, -12))
    select('kind', 'hold')
    write('goal-name', 'Watch both banks')
    write('seconds', 13)
    select('after', 1)
    op('add-goal')
    tab.mouse.click(*point(16, -43))
    field('optional').check()
    healthy()
    op('stage', 0)
    select('mode', 'any')
    assert control('op-apply').is_disabled()
    select('mode', 'all')
    op('add-stage')
    select('when', 'bonus')
    write('stage-name', 'Reserve')
    op('earlier-stage')
    assert field('stage-name').input_value() == 'Reserve'
    assert draft() == before
    healthy()
    print('Template, visual areas, patrol, timing, objective dependencies and conditional stage edits passed.', flush=True)

    op('tab', 'starts')
    op('site', 'alpha')
    op('preview')
    first = field('rollout').inner_text()
    assert '65 m' in first
    op('roll')
    assert field('seed').input_value() != '4294967295'
    op('undo')
    assert field('seed').input_value() == '4294967295'
    assert field('rollout').inner_text() == first
    field('coop').check()
    assert field('rollout').inner_text() != first
    check_layout()
    click('3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    op('frame')
    frame()
    assert find('#ed-scene').evaluate('c=>c.width>100&&c.height>100')
    assert draft() == before
    op('edit')
    op('frame')
    op('place')
    frame()
    scene = find('#ed-scene').bounding_box()
    tab.mouse.click(scene['x']+scene['width']*.32, scene['y']+scene['height']*.5)
    assert field('x').input_value() != '-11'
    assert draft() == before
    key('Control+z')
    assert field('x').input_value() == '-11'
    healthy()
    op('copy')
    assert field('name').input_value() == 'Bluff <South> 2'
    select('template', 'survival')
    op('add')
    select('index', 1)
    healthy()
    op('apply')
    data = draft()
    assert data['version'] == 5 and data['deployment'] == {'index': 1, 'seed': 4294967295}
    assert data['items'] == before['items'] and data['seed'] == before['seed']
    assert len(data['operations']) == 3
    plan = data['operations'][0]
    assert plan['name'] == 'Bluff <South>'
    assert plan['brief'].startswith('Check both banks')
    assert plan['alpha']['other'] == {'x': -40, 'z': 45, 'radius': 9}
    assert plan['rally']['radius'] == 7 and plan['support'] == 3
    assert plan['posts'][-1]['to'] == {'x': -12, 'z': -32, 'radius': 6}
    assert plan['posts'][-1]['stage'] == 3 and plan['posts'][-1]['coop']
    assert plan['stages'][0]['goals'][1]['after'] == 1
    assert plan['stages'][1]['when'] == 'bonus'
    click('map')
    click('undo')
    assert draft() == before
    click('redo')
    assert draft() == data == exported()
    click('save')
    tab.reload(wait_until='domcontentloaded', timeout=120000)
    tab.wait_for_selector('#ed-map')
    assert data == draft()
    print('Solo and co-op previews, 3D, seed replay, single-step history, save, reload and export passed.', flush=True)

    click('test')
    assert find('#op-index').input_value() == '1'
    assert find('#op-seed').input_value() == '4294967295'
    assert 'Check both banks' in find('.brief-desc').inner_text()
    find('#op-index').select_option('3')
    find('[data-do=op-roll]').click()
    assert find('#op-seed').input_value() != '4294967295'
    find('[data-do=deploy]').click()
    tab.wait_for_selector('[data-screen=game]')
    frame()
    key('Escape')
    tab.wait_for_selector('[data-screen=pause]')
    find('[data-do=leave]').click()
    tab.wait_for_selector('#ed-map')
    assert draft() == data
    print('Playtest used the authored default and a different deployment left the draft and seed intact.', flush=True)

    custom = dict(data, name='Notes preserved')
    custom['deployment']['another'] = {'tag': 'private'}
    first = custom['operations'][0]
    first['alpha']['other']['author'] = 'second team'
    first['stages'][0]['goals'][1]['event'] = {'script': 'call'}
    first['posts'][-1]['to']['note'] = 'return here'
    upload(custom)
    click('operations')
    op('tab', 'starts')
    op('site', 'alpha')
    op('secondary')
    write('radius', 8)
    op('tab', 'enemy')
    op('post', len(first['posts'])-1)
    select('end', 'end')
    write('z', -33)
    op('stage', 0)
    op('goal', 1)
    write('seconds', 16)
    op('apply')
    first['alpha']['other']['radius'] = 8
    first['posts'][-1]['to']['z'] = -33
    first['stages'][0]['goals'][1]['seconds'] = 16
    assert draft() == custom == exported()

    click('operations')
    select('index', 0)
    op('apply')
    assert draft()['deployment']['index'] == 0 and draft()['operations'] == custom['operations']
    click('undo')
    click('operations')
    op('tab', 'starts')
    op('site', 'bravo')
    op('place')
    tab.mouse.click(*point(-11, 54))
    assert 'Separate' in field('status').inner_text()
    op('apply')
    assert find('#ed-check.invalid').count() == 1
    click('locate')
    assert field('x').input_value() == '-11'
    write('x', 12)
    healthy()
    op('cancel')
    assert find('#ed-check.invalid').count() == 1
    click('undo')
    assert draft() == custom
    click('operations')
    op('remove')
    op('keep')
    op('remove')
    op('confirm')
    assert field('index').locator('option').count() == 3
    op('undo')
    assert field('index').locator('option').count() == 4
    op('redo')
    key('Escape')
    assert draft() == custom
    conflict = dict(before, name='Legacy custom', operations={'author': 51})
    upload(conflict)
    click('operations')
    op('add')
    assert control('op-apply').is_disabled() and 'operations' in field('status').inner_text()
    op('cancel')
    assert draft() == conflict == exported()
    print('Custom metadata, classic switch, blocked markers, removal, cancel and legacy conflict passed.', flush=True)
    assert not errors, errors

    junction = json.loads((ROOT/'examples/iron-junction.json').read_text())
    click('open')
    find('#ed-find-map').fill('iron junction')
    assert find('[data-do=ed-template]:visible').count() == 1
    key('Enter')
    assert draft() == junction
    click('operations')
    healthy()
    assert field('index').locator('option').count() == len(junction['operations'])+1
    assert field('name').input_value() == 'Paper Trail'
    assert field('seed').input_value() == '42'
    op('preview')
    assert 'Day' in field('rollout').inner_text()
    write('seed', 0)
    assert 'Night' in field('rollout').inner_text()
    op('undo')
    assert field('seed').input_value() == '42'
    assert 'Day' in field('rollout').inner_text()
    select('index', 0)
    assert control('op-copy').is_disabled() and control('op-remove').is_disabled()
    op('open', 1)
    op('copy')
    assert int(field('index').input_value()) == len(junction['operations'])+1
    assert field('name').input_value() == 'Paper Trail 2'
    op('undo')
    assert field('index').input_value() == '1'
    assert field('name').input_value() == 'Paper Trail'
    for i, operation in enumerate(junction['operations'], 1):
        select('index', i)
        healthy()
        assert field('name').input_value() == operation['name']
        assert field('brief').input_value() == operation['brief']
        assert find('[data-do=ed-op-stage]').count() == len(operation['stages'])
    select('index', 4)
    field('coop').check()
    op('stage', 0)
    op('goal', 0)
    op('frame')
    op('preview')
    write('seed', 0)
    healthy()
    assert draft() == junction
    op('apply')
    chosen = dict(junction, deployment={'index': 4, 'seed': 0})
    assert draft() == chosen == exported()
    click('undo')
    assert draft() == junction
    print('Iron Junction opens with every operation. Day, night, Classic, duplication and co-op edits passed.', flush=True)
    assert not errors, errors


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
                                             args=['--disable-dev-shm-usage', '--disable-gpu'])
        exercise(browser)
        browser.close()
