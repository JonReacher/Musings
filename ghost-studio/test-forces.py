"""Exercise the release builds through visible controls and exported mission files."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

def level(*args):
    data = json.loads(subprocess.check_output(['node', ROOT/'ghost-studio/level.mjs', *args]))
    assert data.get('ok', True), data
    return data

with tempfile.TemporaryDirectory() as scratch, sync_playwright() as pw:
    tmp = Path(scratch)
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
        args=['--no-sandbox','--enable-unsafe-swiftshader'], headless=not os.getenv('HEADED'))
    errors = []

    def page(app='ghost-studio'):
        p = browser.new_page(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
        p.set_default_timeout(15000)
        p.on('pageerror', lambda e: errors.append(str(e)))
        url = 'https://' + app + '.test/'
        p.route(url, lambda r: r.fulfill(path=ROOT / app / 'index.html', content_type='text/html'))
        p.add_init_script("localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low'}))")
        p.goto(url)
        return p

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()
        assert not errors, errors

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def load(path):
        tab.locator('#ed-file').set_input_files(path)
        tab.wait_for_function("name=>document.querySelector('#ed-name').value===name", arg=json.loads(path.read_text())['name'])
        assert not errors, errors

    def field(key, value):
        target = tab.locator(f'[data-force="{key}"]')
        target.fill(str(value))
        target.press('Enter')
        assert not errors, errors

    def panel(name):
        tab.locator(f'.force-tabs [data-tab="{name}"]').click()
        assert not errors, errors

    def shot(name):
        if os.getenv('FORCE_SHOTS'):
            tab.screenshot(path=Path(os.environ['FORCE_SHOTS'])/(name+'.png'))

    def export(path):
        with tab.expect_download() as download:
            click('ed-export')
        download.value.save_as(path)
        assert json.loads(path.read_bytes()) == draft()

    def deploy():
        click('ed-test')
        click('deploy')
        tab.locator('[data-screen=game]').wait_for()
        assert not tab.locator('.territory:visible').count()
        tab.keyboard.down('w')
        tab.wait_for_timeout(400)
        tab.keyboard.up('w')
        tab.keyboard.press('Escape')
        tab.locator('[data-screen=pause]').wait_for()
        click('leave')
        assert not errors, errors

    source = tmp/'source.json'
    source.write_text(json.dumps({'name':'East Bend', 'pack':'europe', 'seed':19,
        'props':{'inn':{'k':'terrace','at':[22,0]},'hall':{'k':'terrace','at':[-22,0]}}}))
    tab = page()
    layout = tmp/'layout.json'
    level('build',source,'-o',layout)
    load(layout)
    initial = draft()
    shot('library')
    click('ed-forces')
    click('ed-force-new')
    field('name','Inn watch')
    field('id','watch')
    field('seed',3)
    click('ed-force-generate')
    panel('posts')
    assert tab.locator('#force-pin option').count() >= 3
    panel('shelters')
    assert tab.locator('[data-room]').count() == 2
    assert 'of' in tab.locator('#force-total').inner_text()
    shot('shelters')
    click('ed-3d')
    tab.locator('#ed-overlay').wait_for()
    tab.wait_for_timeout(300)
    shot('shelters-3d')
    click('ed-map')
    panel('pacing')
    field('response',80)
    click('ed-undo')
    assert tab.locator('[data-force=response]').input_value() == '150'
    click('ed-redo')
    click('ed-force-copy')
    assert tab.locator('#force-groups button').count() == 2
    click('ed-force-delete')
    click('ed-force-delete')
    assert tab.locator('#force-groups button').count() == 1
    assert 'passed' in tab.locator('#force-status').inner_text(), tab.locator('#force-status').inner_text()
    click('ed-force-apply')
    result = draft()
    assert result['forces']['groups'][0]['response'] == 80
    assert {o['forceId'] for o in result['items'] if 'forceId' in o} == {'inn','hall'}
    click('ed-undo')
    assert draft() == initial
    click('ed-redo')
    assert draft() == result
    click('ed-forces')
    field('name','Cancelled')
    click('ed-force-cancel')
    assert draft() == result
    edited = tmp/'graphical.json'
    export(edited)
    assert level('inspect',edited,'--forces')['layer'] == result['forces']
    level('edit', edited, '--set', 'forces.groups.0.response=90','-o',tmp/'edited.json')
    result['forces']['groups'][0]['response'] = 90
    assert json.loads((tmp/'edited.json').read_text())['forces'] == result['forces']
    tab.close()
    tab = page('ridgeline')
    click('editor')
    load(tmp/'edited.json')
    assert draft()['forces'] == result['forces']
    deploy()
    tab.close()
    # Create both formations using the graphical defaults, copy one
    # balance and compare the entire normalized result to a CLI edit.
    tab = page()
    load(edited)
    click('ed-forces')
    click('ed-force-field')
    field('id','south')
    panel('schedule')
    field('wave', 5)
    field('interval', 10)
    click('ed-force-field')
    field('id','north')
    panel('schedule')
    click('ed-force-mirror')
    click('ed-force-mirror')
    assert tab.locator('[data-force=wave]').input_value() == '5'
    panel('routes')
    tab.locator('#force-pin').select_option('gates.0')
    field('gates.0.radius', 4)
    shot('routes')
    click('ed-undo')
    assert tab.locator('[data-force="gates.0.radius"]').input_value() == '5'
    click('ed-redo')
    panel('support')
    field('replacements', 2)
    click('ed-force-apply')
    mixed = tmp/'mixed.json'
    export(mixed)
    steps = [{'op':'force.add','policy':'territorial','id':'south'},
             {'op':'force.edit','id':'south','changes':{'wave':5,'interval':10}},
             {'op':'force.add','policy':'territorial','id':'north'},
             {'op':'force.mirror','id':'south','target':'north'}]
    preview = level('apply',edited,'--preview','--actions',json.dumps(steps))
    gate = preview['forces']['layer']['groups'][2]['gates'][0]
    steps.append({'op':'force.edit','id':'north','changes':{'replacements':2,'gates':[{**gate,'radius':4}]}})
    level('apply',edited,'--actions',json.dumps(steps),'-o',tmp/'cli.json')
    assert draft()['forces'] == json.loads((tmp/'cli.json').read_bytes())['forces']
    for fire in ['quiet','loud']:
        args = ['--fire',fire,'--seconds','14','--coop','--seed','112']
        assert level('combat',mixed,*args) == level('combat',tmp/'cli.json',*args)
    click('ed-battlefield')
    click('ed-battle-territory')
    assert not tab.locator('#bf-tabs [data-section=friendly]').count()
    click('ed-battle-apply')
    assert draft()['battlefield']['territory']
    click('ed-battlefield')
    click('ed-battle-unzone')
    click('ed-battle-apply')
    assert 'territory' not in draft()['battlefield']
    assert draft()['forces'] == json.loads(mixed.read_bytes())['forces']
    # Keeping a Director and routes must not replace rescue orders with
    # the built-in battlefield briefing when the control goal is removed.
    click('ed-test')
    assert 'Find the prisoner' in tab.locator('.brief-desc').text_content()
    click('back')
    tab.close()
    # Start from the actual recipe, verify its independently generated
    # template, then edit just one of its four groups in graphical Studio.
    built = tmp/'ashbrook.json'
    level('build',ROOT/'ghost-studio/examples/forces/recipes/ashbrook.json','-o',built)
    assert built.read_bytes() == (ROOT/'ghost-studio/examples/forces/ashbrook.json').read_bytes()
    tab = page()
    tab.set_viewport_size({'width':1280, 'height':720})
    load(built)
    old = json.loads(built.read_bytes())
    assert draft() == old
    click('ed-forces')
    assert tab.locator('#force-groups button').count() == 4
    tab.locator('[data-do=ed-force-group][data-index="1"]').click()
    panel('shelters')
    shot('ashbrook-farm')
    # Spatial errors in the left column lead back to their own group.
    field('reserve',7)
    assert '6 of 7' in tab.locator('#force-total').inner_text()
    tab.locator('[data-do=ed-force-group][data-index="3"]').click()
    panel('routes')
    shot('ashbrook-routes')
    tab.locator('#force-issues button.red').first.click()
    assert tab.locator('[data-force=reserve]').input_value() == '7'
    click('ed-undo')
    assert tab.locator('[data-force=reserve]').input_value() == '6'
    panel('pacing')
    field('interval',11)
    click('ed-undo')
    assert tab.locator('[data-force=interval]').input_value() == '4'
    click('ed-redo')
    click('ed-force-apply')
    expected = json.loads(built.read_bytes())
    expected['forces']['groups'][1]['interval'] = 11
    assert draft() == expected
    click('ed-undo')
    assert draft() == old
    click('ed-redo')
    click('ed-mission')
    tab.locator('#ed-mission-release').select_option('territory')
    tab.locator('.ed-mission-summary .ed-enemies').wait_for()
    click('ed-mission-apply')
    assert draft()['battlefield']['territory'] and draft()['forces'] == expected['forces']
    assert draft()['operations'] == expected['operations']
    click('ed-test')
    assert 'Territorial Supremacy' in tab.locator('#brief-time').text_content()
    tab.locator('#op-index').select_option('1')
    assert 'Orchard search' in tab.locator('#brief-time').text_content()
    click('controls')
    assert 'Territorial Supremacy' not in tab.locator('.keyGrid').text_content()
    tab.keyboard.press('Escape')
    click('back')
    click('ed-undo')
    assert draft() == expected
    click('ed-save')
    tab.reload(wait_until='domcontentloaded',timeout=60000)
    tab.wait_for_selector('#ed-map')
    assert draft() == expected
    click('ed-open')
    tab.locator('[data-do=ed-template]',has_text='Alder Green').click()
    assert draft()['forces']['groups'][0]['policy'] == 'garrison'
    click('ed-open')
    tab.locator('[data-do=ed-load]',has_text='Ashbrook').click()
    assert draft() == expected
    roundtrip = tmp/'farm-edited.json'
    export(roundtrip)
    normalized = tmp/'ash-cli.json'
    level('apply',built,'--actions','[{"op":"force.edit","id":"farm","changes":{"interval":11}}]','-o',normalized)
    assert json.loads(roundtrip.read_bytes()) == json.loads(normalized.read_bytes())
    for fire in ['quiet','loud']:
        args = ['--fire',fire,'--seconds','15','--coop','--seed','923']
        assert level('combat',roundtrip,*args) == level('combat',normalized,*args)
    deploy()
    assert draft() == expected
    tab.close()
    tab = page('ridgeline')
    click('editor')
    load(roundtrip)
    assert draft() == expected
    deploy()
    tab.close()
    tab = page()
    load(ROOT/'ridgeline/missions/cinder-inferno.json')
    before = draft()
    click('ed-forces')
    click('ed-force-import')
    panel('support')
    assert tab.locator('[data-support]').count() == 6
    shot('support')
    panel('setup')
    field('id','rangers')
    click('ed-force-apply')
    click('ed-force-apply')
    assert draft()['forces']['groups'][0]['start'] == 40
    assert draft()['battlefield']['vehicles'][0]['force'] == 'rangers'
    assert draft()['battlefield']['territory'] == before['battlefield']['territory']
    click('ed-undo')
    assert draft() == before
    tab.close()
    browser.close()
    print('Verified both policies, 3D, history, linked support, objective changes, graphical and CLI equivalence and Commander deployment.')
