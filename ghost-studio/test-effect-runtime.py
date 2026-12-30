"""Check an intentionally overloaded cosmetic layer and repeat Playtest."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    tab = browser.new_page(viewport={'width':1366,'height':768})
    errors = []
    tab.on('pageerror',lambda e: errors.append(str(e)))
    tab.set_default_timeout(20000)
    tab.route('https://studio.test/',lambda r:r.fulfill(path=root/'index.html',content_type='text/html'))
    tab.add_init_script("localStorage.setItem('ridgeline.options',JSON.stringify({backend:'cpu',quality:'low'}))")
    tab.goto('https://studio.test/',timeout=60000)
    find = tab.locator
    def click(action):
        # Deploy synchronously prepares the mission world and renderer.
        find('[data-do="'+action+'"]').first.click(timeout=90000 if action=='deploy' else 20000)
        assert not errors, errors
    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")
    click('ed-new')
    level = draft()
    level['name'] = 'Windbreak'
    level['studioEffects'] = {'version':1,'cues':[
        {'id':'environment.smoke','x':0,'z':15,'count':9,'mode':'area','interval':2,'spread':8},
        {'id':'environment.structure','x':-4,'z':8,'mode':'path','count':6,'to':{'x':4,'z':8}},
        {'id':'audio.artillery','x':4,'z':10,'interval':4}]}
    find('#ed-file').set_input_files({'name':'windbreak.json','mimeType':'application/json','buffer':json.dumps(level).encode()})
    tab.wait_for_function("document.querySelector('#ed-name').value==='Windbreak'")
    before = draft()
    click('ed-performance')
    assert find('.fx-report .orange').count()>0
    find('.fx-report summary').click()
    assert find('.fx-report details>div').count()==3
    click('ed-close')
    for _ in range(2):
        click('ed-effects')
        click('ed-fx-edit')
        assert find('#fx-message .orange').count()>0
        click('ed-layer-test')
        click('deploy')
        tab.wait_for_selector('[data-screen=game]')
        tab.keyboard.down('w')
        tab.wait_for_timeout(600)
        tab.keyboard.up('w')
        tab.keyboard.press('Escape')
        tab.wait_for_selector('[data-screen=pause]')
        click('leave')
        tab.wait_for_selector('#ed-map')
        assert draft()==before and not errors, errors
    for name in ['Last Bell','White Quay','Ember Square']:
        source = json.loads((root/'examples'/'inferno'/(name.lower().replace(' ','-')+'.json')).read_text())
        click('ed-open')
        find('#ed-find-map').fill(name)
        find('#ed-find-map').press('Enter')
        assert draft()['name']==name and draft()['studioEffects']==source['studioEffects']
        assert draft().get('battlefield')==source.get('battlefield')
    click('ed-test')
    click('deploy')
    tab.wait_for_selector('[data-screen=game]')
    tab.wait_for_timeout(1200)
    assert not errors,errors
    browser.close()
    print('Verified density warnings, two playable round trips, all three templates and Ember Square deployment.')
