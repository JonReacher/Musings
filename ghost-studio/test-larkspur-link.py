"""Exercise the standalone Studio, field guide and Commander under a single origin."""
import json
import os
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
FULL = (ROOT / 'ghost-studio/examples/larkspur-pass/larkspur-pass.json').read_bytes()


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(browser, origin):
    studio = origin + '/ghost-studio/'
    field_guide = studio + 'guide/index.html'
    link = studio + 'index.html?mission=larkspur-pass&profile=enhanced&assets=high'
    commander = origin + '/ridgeline/'
    context = browser.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    context.set_default_timeout(90000)
    errors = []
    context.on('page', lambda page: page.on('pageerror', lambda e: errors.append(str(e))))

    tab = context.new_page()
    find = tab.locator

    def click(name):
        find(f'[data-do="{name}"]').first.click()

    def rename(name):
        find('#ed-name').fill(name)
        find('#ed-name').press('Enter')

    def read(suffix=''):
        return tab.evaluate('key=>localStorage.getItem("ridgeline.editorDraft"+key)', suffix)

    tab.goto(studio)
    find('#ed-check.valid').wait_for()
    rename('Unfinished First Light')
    original = read()
    assert json.loads(original)['name'] == 'Unfinished First Light'
    click('ed-help')
    assert find('.ed-help .ed-field-guide').evaluate('a=>a.href') == field_guide
    tab.keyboard.press('Escape')
    click('ed-open')
    find('#ed-find-map').fill('Larkspur')
    assert find('[data-do=ed-template]:visible').count() == 1
    with tab.expect_popup() as opening:
        find('.ed-saves .ed-field-guide').click()
    guide = opening.value
    guide.wait_for_url(field_guide)
    assert guide.locator('h1').inner_text() == 'Larkspur Pass'
    assert guide.locator('#launch a').first.evaluate('a=>a.href') == link
    with guide.expect_download() as download:
        guide.locator('#launch a[download]').first.click()
    assert download.value.path().read_bytes() == FULL
    guide.close()
    assert read() == original

    tab.goto(link)
    find('.ed-perspective[data-ready=true]').wait_for()
    assert find('#ed-name').input_value() == 'Larkspur Pass'
    assert find('#ed-quality').input_value() == 'high'
    assert json.loads(read('.larkspur-pass')) == json.loads(FULL)
    assert read() == original and read('.karska-basin-xl') is None
    with tab.expect_download() as exported:
        click('ed-export')
    assert json.loads(exported.value.path().read_bytes()) == json.loads(FULL)
    click('ed-test')
    assert find('#fog').input_value() == 'map'
    assert find('.fog-distance').inner_text().lower() == '240 m'
    click('deploy')
    find('[data-screen=game]').wait_for()
    tab.keyboard.press('Escape')
    find('[data-screen=pause]').wait_for()
    click('leave')
    find('.ed-perspective[data-ready=true]').wait_for()
    rename('My Larkspur edit')
    click('ed-save')
    tab.reload()
    find('#ed-check.valid').wait_for()
    assert find('#ed-name').input_value() == 'My Larkspur edit'
    assert read() == original

    tab.goto(commander)
    click('solo')
    find('#maps').select_option(label='My Larkspur edit')
    assert find('#fog').input_value() == 'map'
    assert find('.fog-distance').inner_text().lower() == '240 m'
    click('deploy')
    find('[data-screen=game]').wait_for()
    tab.keyboard.press('Tab')
    find('#tm-canvas').wait_for()
    tab.goto(studio)
    find('#ed-check.valid').wait_for()
    assert find('#ed-name').input_value() == 'Unfinished First Light'
    assert json.loads(read('.larkspur-pass'))['name'] == 'My Larkspur edit'
    assert not errors, errors
    context.close()


if __name__ == '__main__':
    handler = partial(Handler, directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
                                     args=['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'])
        try:
            exercise(browser, f'http://127.0.0.1:{server.server_port}')
            print('Guide links, full map, isolated draft, deployment and Commander tactical map passed.')
        finally:
            browser.close()
            server.shutdown()
