"""Keyboard rescue on a single imported town. QA data is read only."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1120, 'height': 675}, reduced_motion='reduce')
    errors = []
    tab.set_default_timeout(90000)
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:260]) if m.type == 'error' else None)
    url = 'https://crossing.test/'
    tab.route(url, lambda r: r.fulfill(path=ROOT/'ridgeline/tests/fixture.html', content_type='text/html'))
    tab.goto(url)
    find = tab.locator

    def click(action):
        find(f'[data-do="{action}"]').first.click()
        assert not errors, errors

    def walk(z):
        tab.keyboard.down('w')
        tab.wait_for_function('z=>testGame.sim.players[0].z<z || testGame.sim.status!=="live"', arg=z)
        tab.keyboard.up('w')

    example = ROOT/'ghost-studio/examples/belfry-crossing.json'
    mission = json.loads(example.read_text())
    click('editor')
    find('#ed-file').set_input_files(example)
    tab.wait_for_function("document.querySelector('#ed-name').value==='Belfry Crossing'")
    assert tab.evaluate('JSON.parse(localStorage["ridgeline.editorDraft"])') == mission
    click('ed-save')
    click('back')
    for time in ['day', 'night']:
        click('solo')
        assert find('#maps option:checked').inner_text() == mission['name']
        assert find('#time-of-day').input_value() == 'day'
        find('#time-of-day').select_option(time)
        click('deploy')
        tab.wait_for_function('testGame.sim?.time>.2')
        assert tab.evaluate('testGame.sim.night') == (time == 'night')
        assert tab.evaluate('!!testGame.view.env.fire') == (time == 'night')
        assert tab.evaluate('testGame.sim.map.environment.time') == 'day'
        tab.wait_for_function('!!testGame.sound.fieldAudio?.wind')
        assert tab.evaluate('!!testGame.sound.fieldAudio.fire') == (time == 'night')
        assert tab.evaluate('testGame.sound.fieldAudio.sites.length') == (
            sum(1 for o in mission['items'] if o['k'] == 'blaze') if time == 'night' else 0)
        walk(-9)
        tab.wait_for_function("testGame.sim.nextInteraction(0)?.action==='vip'")
        assert tab.evaluate('testGame.sound.shelter') == 2
        tab.keyboard.press('e')
        tab.wait_for_function('testGame.sim.saved')
        walk(-55)
        tab.wait_for_selector('[data-screen=debrief]')
        assert find('h1').text_content() == 'Extracted'
        assert not errors, errors
        click('leave')
        assert tab.evaluate('!testGame.sound.fieldAudio')
        print('Belfry Crossing', time, 'walk, audio, rescue and extraction passed.', flush=True)
    tab.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
