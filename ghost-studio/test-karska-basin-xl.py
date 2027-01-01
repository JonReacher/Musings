"""Open both XL release links on the same origin as an unfinished First Light draft."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
STUDIO = 'https://missions.test/ghost-studio/'
COMMANDER = 'https://missions.test/ridgeline/'
XL = '?mission=karska-basin-xl'


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    tab.set_default_timeout(90000)
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    files = {STUDIO: 'ghost-studio/index.html', COMMANDER: 'ridgeline/index.html'}

    def serve(route):
        url = route.request.url.split('?')[0]
        if url in files:
            route.fulfill(path=ROOT / files[url], content_type='text/html')
        else:
            route.abort()

    tab.route('**/*', serve)
    find = tab.locator
    tab.goto(STUDIO)
    find('#ed-check.valid').wait_for()
    find('[data-do=ed-open]').click()
    find('#ed-find-map').fill('Karska')
    rows = find('[data-do=ed-template]:visible')
    assert rows.count() == 2
    rows.filter(has_text='First Light · Karska Basin').click()
    find('#ed-name').fill('Unfinished First Light')
    find('#ed-name').press('Enter')
    original = tab.evaluate('localStorage["ridgeline.editorDraft"]')
    assert json.loads(original)['name'] == 'Unfinished First Light'

    tab.goto(STUDIO + XL)
    find('.ed-perspective[data-ready=true]').wait_for()
    assert find('#ed-name').input_value() == 'Karska Basin XL'
    find('#ed-name').fill('My XL edit')
    find('#ed-name').press('Enter')
    tab.reload()
    find('#ed-check.valid').wait_for()
    assert find('#ed-name').input_value() == 'My XL edit'

    tab.goto(COMMANDER + XL)
    assert find('#maps option:checked').text_content() == 'Karska Basin XL · Campaign'
    assert find('#op-index').input_value() == '1'
    assert find('#difficulty').input_value() == 'veteran'
    find('#op-index').select_option('2')
    tab.get_by_text('Captain’s notebook', exact=True).first.wait_for()
    assert tab.evaluate('localStorage["ridgeline.editorDraft"]') == original
    tab.goto(STUDIO)
    find('#ed-check.valid').wait_for()
    assert find('#ed-name').input_value() == 'Unfinished First Light'
    assert not errors, errors
    tab.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
        print('Studio and Commander XL links preserve both drafts')
