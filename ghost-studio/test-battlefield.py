"""Author, validate and round-trip an independent battle in the release editor."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
    tab = browser.new_page(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.set_default_timeout(12000)
    tab.route('https://studio.test/', lambda r: r.fulfill(path=ROOT/'index.html', content_type='text/html'))
    tab.goto('https://studio.test/', timeout=60000)
    find = tab.locator

    def click(key):
        find(f'[data-do="ed-{key}"]').first.click()
        assert not errors, errors

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def field(name):
        return find(f'[data-battle-field="{name}"]')

    def set_number(name, value):
        field(name).fill(str(value))
        field(name).press('Enter')
        assert not errors, errors

    def add(section, kind):
        find(f'#bf-tabs [data-section="{section}"]').click()
        find('#bf-kind').select_option(kind)
        click('battle-add')
        assert field('kind').input_value() == kind

    def valid():
        assert not errors, errors
        assert find('[data-do=ed-battle-apply]').is_enabled(), find('#bf-status').inner_text()

    def xy(x, z):
        box = find('#ed-map').bounding_box()
        return (box['x']+box['width']*(80+x)/160, box['y']+box['height']*(80+z)/160)

    find('#ed-map').wait_for()
    original = draft()
    click('battlefield')
    click('battle-enable')
    valid()
    field('preset').select_option('inferno')
    set_number('squads', 4)
    set_number('waveSeconds', 25)
    click('undo')
    assert field('waveSeconds').input_value() == '18'
    click('redo')
    assert field('waveSeconds').input_value() == '25'
    add('vehicles', 'heli')
    field('f').select_option('1')
    set_number('respawn', 42)
    valid()
    add('barrages', 'smoke')
    set_number('spread', 18)
    set_number('rounds', 5)
    field('cosmetic').check()
    add('events', 'counterattack')
    field('point').select_option('0')
    set_number('interval', 54)
    valid()
    find('#bf-saved summary').click()
    find('#bf-name').fill('Northern front')
    click('battle-save')
    assert find('#bf-user').input_value() == 'Northern front'
    click('battle-cancel')
    assert draft() == original

    click('battlefield')
    find('#bf-saved summary').click()
    click('battle-load')
    valid()
    assert field('preset').input_value() == 'inferno'
    assert field('squads').input_value() == '4'
    click('battle-apply')
    authored = draft()
    b = authored['battlefield']
    assert authored['version'] == 4 and b['squads'] == 4 and b['waveSeconds'] == 25
    assert b['vehicles'][0]['f'] == 1 and b['vehicles'][0]['respawn'] == 42
    assert b['barrages'][0]['cosmetic'] and b['barrages'][0]['rounds'] == 5
    assert b['events'][0]['point'] == 0 and b['events'][0]['interval'] == 54
    click('undo')
    assert draft() == original
    click('redo')
    assert draft() == authored
    with tab.expect_download() as download:
        click('export')
    exported = json.loads(download.value.path().read_text())
    assert exported == authored

    click('open')
    find('[data-do=ed-template]').filter(has=tab.get_by_text('Ash Crossing', exact=True)).click()
    click('battlefield')
    valid()
    assert '8 support routes' in find('#bf-rows').inner_text()
    assert find('#ed-op-detail table tbody tr').count() == 9
    if os.getenv('FX_SHOTS'):
        tab.screenshot(path=Path(os.environ['FX_SHOTS'])/'director.png')
    find('#bf-tabs [data-section=points]').click()
    tab.mouse.move(*xy(-24, 0))
    tab.mouse.down()
    tab.mouse.move(*xy(-26, 0), steps=4)
    tab.mouse.up()
    assert float(field('x').input_value()) == -26
    click('undo')
    assert float(field('x').input_value()) == -24
    valid()
    click('3d')
    find('.ed-perspective[data-ready=true]').wait_for(timeout=30000)
    click('map')
    click('battle-cancel')
    find('#ed-file').set_input_files({
        'name': 'battle.json', 'mimeType': 'application/json', 'buffer': json.dumps(exported).encode()})
    tab.wait_for_function('name=>document.querySelector("#ed-name").value===name', arg=exported['name'])
    assert draft() == exported and not errors, errors
    browser.close()
    print('Enabled a battle, customized and reloaded a layout, verified history, pins, 3D, export and import.')
