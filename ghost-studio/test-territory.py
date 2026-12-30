"""Author a second Territorial Supremacy map, then import it in a fresh Commander profile."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
    errors = []

    def page(app):
        tab = browser.new_page(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
        tab.set_default_timeout(60000)
        tab.on('pageerror', lambda e: errors.append(str(e)))
        url = 'https://' + app + '.test/'
        tab.route(url, lambda r: r.fulfill(path=ROOT / app / 'index.html', content_type='text/html'))
        tab.add_init_script("localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low'}))")
        tab.goto(url)
        return tab

    tab = page('ghost-studio')

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()
        assert not errors, errors

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def field(name):
        return tab.locator(f'[data-battle-field="{name}"]')

    def number(name, value):
        field(name).fill(str(value))
        field(name).press('Enter')
        assert not errors, errors

    def panel(name):
        tab.locator(f'#bf-tabs [data-section="{name}"]').click()

    def at(x, z):
        box = tab.locator('#ed-map').bounding_box()
        return (box['x'] + box['width'] * (.5 + x/160), box['y'] + box['height'] * (.5 + z/160))

    def valid():
        assert tab.locator('[data-do=ed-battle-apply]').is_enabled(), tab.locator('#bf-status').inner_text()

    def shot(name):
        if os.getenv('FX_SHOTS'):
            tab.screenshot(path=Path(os.environ['FX_SHOTS'])/(name+'.png'))

    def deploy():
        assert '1.5:1' in tab.locator('.brief-desc').inner_text()
        click('deploy')
        tab.locator('[data-screen=game] .territory').wait_for()
        assert '17 / 21' in ' '.join(tab.locator('.territory').inner_text().split())
        tab.keyboard.down('w')
        tab.wait_for_timeout(500)
        tab.keyboard.up('w')
        tab.keyboard.press('Escape')
        tab.locator('[data-screen=pause]').wait_for()
        click('leave')
        assert not errors, errors

    click('ed-new')
    tab.locator('#ed-name').fill('Battery Road')
    tab.locator('#ed-name').press('Enter')
    before = draft()
    click('ed-mission')
    tab.locator('#ed-mission-release').select_option('territory')
    click('ed-mission-cancel')
    assert draft() == before
    click('ed-mission')
    tab.locator('#ed-mission-release').select_option('territory')
    click('ed-mission-battle')
    valid()
    assert field('radius').input_value() == '28'
    city = json.loads((ROOT / 'ridgeline/missions/cinder-inferno.json').read_text())
    sides = draft()['battlefield']['territory']['sides']
    for side, template in zip(sides, city['battlefield']['territory']['sides'], strict=True):
        for key in ('start', 'reserve', 'interval', 'wave', 'cap', 'replacements'):
            assert side[key] == template[key], key
    tab.mouse.move(*at(28, 0))
    tab.mouse.down()
    tab.mouse.move(*at(20, 0), steps=5)
    tab.mouse.up()
    assert abs(float(field('radius').input_value()) - 20) <= 1
    click('ed-undo')
    assert field('radius').input_value() == '28'
    click('ed-redo')
    click('ed-battle-move')
    tab.mouse.click(*at(2, 0))
    assert abs(float(field('x').input_value()) - 2) < 1
    number('ratio', 1.5)
    number('hold', 50)
    number('minimum', 3)
    number('timeLimit', 240)
    field('resolution').select_option('majority')
    shot('supremacy')
    panel('friendly')
    number('start', 16)
    number('reserve', 17)
    number('wave', 4)
    number('interval', 30)
    number('cap', 20)
    number('replacements', 2)
    click('ed-battle-mirror')
    panel('enemy')
    assert field('reserve').input_value() == '17'
    number('starts.0.x', -18)
    assert '-18' in tab.locator('#bf-rows [aria-pressed=true]').inner_text()
    number('reserve', 21)
    field('vehicles').uncheck()
    panel('friendly')
    for kind, x, z in [('route', -10, 22), ('starts', 10, 28), ('spawns', 0, 6)]:
        tab.locator('#bf-pin').select_option(kind)
        click('ed-battle-pin')
        tab.mouse.click(*at(x, z))
    assert tab.locator('[data-do=ed-battle-apply]').is_disabled()
    assert 'outside' in tab.locator('#bf-status').inner_text()
    shot('invalid-gate')
    click('ed-battle-move')
    tab.mouse.click(*at(12, 41))
    valid()
    shot('reinforcements')
    panel('director')
    field('preset').select_option('inferno')
    assert 'Waves' not in tab.locator('#ed-op-detail table').inner_text()
    for section, kind in [('vehicles', 'heli'), ('barrages', 'flare'), ('events', 'smoke')]:
        panel(section)
        tab.locator('#bf-kind').select_option(kind)
        click('ed-battle-add')
        valid()
    panel('friendly')
    click('ed-3d')
    tab.locator('.ed-perspective[data-ready=true]').wait_for()
    click('ed-map')
    tab.locator('#bf-saved summary').click()
    tab.locator('#bf-name').fill('Battery')
    click('ed-battle-save')
    click('ed-battle-cancel')
    click('ed-battlefield')
    tab.locator('#bf-saved summary').click()
    click('ed-battle-load')
    valid()
    click('ed-battle-apply')
    result = draft()
    assert result['battlefield']['preset'] == 'inferno'
    assert result['battlefield']['events'][0]['kind'] == 'smoke'
    zone = result['battlefield']['territory']
    friendly, enemy = zone['sides']
    assert len(friendly['spawns']) == len(friendly['starts']) == 2 and len(friendly['route']) == 1
    assert not enemy['vehicles'] and enemy['reserve'] == 21 and enemy['start'] == 16
    assert zone['resolution'] == 'majority' and zone['timeLimit'] == 240
    with tab.expect_download() as download:
        click('ed-export')
    data = download.value.path().read_bytes()
    assert json.loads(data) == result
    click('ed-test')
    deploy()
    assert draft() == result
    click('ed-mission')
    tab.locator('#ed-mission-release').select_option('team')
    click('ed-mission-apply')
    assert 'territory' not in draft()['battlefield']
    click('ed-undo')
    assert draft() == result
    tab.close()
    if not os.getenv('STUDIO_ONLY'):
        tab = page('ridgeline')
        click('editor')
        tab.locator('#ed-file').set_input_files({'name':'battery.json','mimeType':'application/json','buffer':data})
        tab.wait_for_function("document.querySelector('#ed-name').value==='Battery Road'")
        assert draft() == result
        click('ed-test')
        deploy()
    browser.close()
    print('Verified territory settings, map handles, invalid gates, mirror, presets, export, history and deployment.')
