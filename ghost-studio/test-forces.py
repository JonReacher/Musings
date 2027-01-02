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
    browser.close()
    print('Verified garrison generation, 3D, history, export, CLI edit and Commander deployment.')
