"""Run with Python Playwright after npm run build in ridgeline."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
studio = 'https://test.local/ghost-studio/'
game = 'https://test.local/ridgeline/'


def exercise(browser):
    # Serve the actual release pages under one origin, with no QA hooks.
    tab = browser.new_page(viewport={'width': 1366, 'height': 768})
    errors = []
    tab.on('pageerror', lambda error: errors.append(str(error)))
    tab.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    tab.route(studio, lambda route: route.fulfill(path=root/'ghost-studio/index.html', content_type='text/html'))
    tab.route(game, lambda route: route.fulfill(path=root/'ridgeline/index.html', content_type='text/html'))

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()

    def deploy():
        click('deploy')
        tab.wait_for_selector('[data-screen="game"]')
        tab.keyboard.down('w')
        tab.wait_for_timeout(600)
        tab.keyboard.up('w')
        tab.keyboard.press('Escape')
        tab.wait_for_selector('[data-screen="pause"]')
        assert 'Studio test' in tab.locator('#screen').text_content()
        click('leave')

    tab.goto(studio)
    tab.wait_for_selector('#ed-map')
    assert tab.locator('h1').text_content() == 'Ghost Studio'
    click('ed-new')
    draft = tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")
    draft.update(name='Annotated', terrain={'authorNotes': ['east ridge']})
    draft['items'][0]['tag'] = 'entrance'
    tab.locator('#ed-file').set_input_files({
        'name': 'notes.json', 'mimeType': 'application/json', 'buffer': json.dumps(draft).encode()
    })
    tab.wait_for_function("document.querySelector('#ed-name').value === 'Annotated'")
    tab.locator('#ed-name').fill('Studio test')
    props = tab.locator('.ed-palette section:nth-child(n+4) [data-kind]:not([data-kind=road])')
    assert props.count() == 27
    for i, tool in enumerate(props.all()):
        tool.click()
        rect = tab.locator('#ed-map').bounding_box()
        x, z = -60 + (i % 7)*20, -60 + (i // 7)*20
        tab.mouse.click(rect['x'] + (80+x)*rect['width']/160, rect['y'] + (80+z)*rect['height']/160)
    assert tab.locator('#ed-count').text_content().startswith('31 /')
    assert tab.locator('#ed-check.valid').count() == 1
    click('ed-save')
    tab.reload()
    click('ed-new')
    click('ed-open')
    tab.locator('[data-do="ed-load"]', has_text='Studio test').click()
    click('ed-test')
    deploy()
    tab.wait_for_selector('#ed-map')
    with tab.expect_download() as download:
        click('ed-export')
    exported = download.value.path().read_bytes()
    saved = json.loads(exported)
    assert len(saved['items']) == 31
    assert saved['terrain'] == draft['terrain']
    assert saved['items'][0]['tag'] == 'entrance'

    tab.goto(game)
    click('solo')
    tab.locator('#maps').select_option(label='Studio test')
    # Recreate the workflow on another device with only the downloaded file.
    tab.evaluate('localStorage.clear()')
    tab.reload()
    click('editor')
    tab.locator('#ed-file').set_input_files({'name': 'mission.json', 'mimeType': 'application/json', 'buffer': exported})
    tab.wait_for_function("document.querySelector('#ed-name').value === 'Studio test'")
    click('ed-save')
    click('back')
    click('solo')
    tab.locator('#maps').select_option(label='Studio test')
    deploy()
    tab.wait_for_selector('[data-do="solo"]')
    assert not errors, errors


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
        print('Ghost Studio export and Ghost Commander deployment passed')
