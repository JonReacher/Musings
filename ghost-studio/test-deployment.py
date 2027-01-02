"""Follow an authored deployment through the real UI, then rescue the scout.
Only read QA state to check the result and time the movement keys.
"""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
NAME = 'Signal in the fog'


def exercise(browser):
    errors = []

    def open_page(host, path):
        ctx = browser.new_context(viewport={'width': 1200, 'height': 720}, reduced_motion='reduce')
        tab = ctx.new_page()
        tab.set_default_timeout(45000)
        tab.on('pageerror', lambda exc: errors.append(str(exc)))
        tab.on('console', lambda msg: errors.append(msg.text[:420]) if msg.type == 'error' else None)
        url = f'https://{host}.test/'
        tab.route('**/*', lambda r: r.fulfill(path=ROOT / path, content_type='text/html')
                  if r.request.url == url else r.abort())
        tab.goto(url)
        return tab

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    tab = open_page('author', 'ghost-studio/index.html')
    click('ed-open')
    tab.locator('[data-do=ed-template]', has_text='Lantern Pass').click()
    tab.locator('#ed-name').fill(NAME)
    click('ed-mission')
    assert tab.locator('#ed-mission-release').input_value() == 'team'
    tab.locator('#ed-mission-visibility').fill('162')
    click('ed-mission-apply')
    assert draft()['environment']['visibility'] == 162
    click('ed-save')
    before = draft()
    tab.reload()
    click('ed-new')
    click('ed-open')
    tab.locator('[data-do=ed-load]', has_text=NAME).click()
    assert draft() == before
    click('ed-mission')
    tab.locator('#ed-mission-sky').select_option('desert')
    click('ed-mission-apply')
    assert draft()['environment']['sky'] == 'desert'
    click('ed-test')
    assert tab.locator('#time-of-day').input_value() == 'night'
    assert tab.locator('#fog').input_value() == 'map'
    assert '162 m' in tab.locator('#brief-time').text_content()
    tab.locator('#fog').select_option(label='Dense')
    assert '65 m' in tab.locator('#brief-time').text_content()
    assert 'chapel' not in tab.locator('.brief-desc').inner_text()
    click('back')
    assert draft()['environment']['visibility'] == 162
    with tab.expect_download() as download:
        click('ed-export')
    exported = download.value.path().read_bytes()
    mission = json.loads(exported)
    assert mission == draft()
    assert mission['items'] == before['items']
    assert mission['environment'] == dict(before['environment'], sky='desert')
    tab.context.close()
    assert not errors, errors

    # A separate origin and browser profile have neither a draft nor a library.
    tab = open_page('patrol', 'ridgeline/tests/fixture.html')
    click('editor')
    tab.locator('#ed-file').set_input_files({'name': 'pass.json', 'mimeType': 'application/json', 'buffer': exported})
    tab.wait_for_function("s => document.querySelector('#ed-name').value===s", arg=NAME)
    assert draft() == mission
    click('ed-save')
    click('back')
    click('solo')
    choice = tab.locator('#maps')
    time = tab.locator('#time-of-day')
    assert choice.locator('option:checked').text_content() == NAME
    assert time.input_value() == 'night'
    assert '162 m' in tab.locator('#brief-time').text_content()
    assert 'Hold fire' in tab.locator('.brief-desc').text_content()
    assert '2 seconds' in tab.locator('.goals').text_content()
    time.select_option('day')
    click('controls')
    tab.keyboard.press('Escape')
    assert time.input_value() == 'day'
    click('deploy')
    tab.wait_for_function('testGame.sim?.time>0')
    assert tab.evaluate('!testGame.sim.night&&!testGame.view.env.night')
    tab.keyboard.press('Escape')
    click('leave')
    click('solo')
    choice.select_option('0')
    assert 'chapel' in tab.locator('.brief-desc').text_content()
    assert time.input_value() == 'day'
    choice.select_option(label=NAME)
    assert time.input_value() == 'night'
    click('deploy')
    tab.wait_for_function('testGame.sim?.time>0')
    state = tab.evaluate("""() => {
        const {sim:s,view:v}=testGame
        return [s.night, s.map.environment, v.env.night?.lights.length, s.teams[0][0].roe,
                s.map.items.some(o=>'studioScatter' in o), s.map.teamRescue]
    }""")
    assert state[0] and state[1] == mission['environment'] and state[2] > 10, state
    # Legacy "return" missions now use the merged squad's Hold fire rule.
    assert state[3:] == ['hold', False, True], state

    def walk(z):
        tab.keyboard.down('w')
        tab.wait_for_function('z=>testGame.sim.players[0].z<z', arg=z)
        tab.keyboard.up('w')

    # Let the western patrol walk past the gap before the trailing
    # soldier crosses it. Use game time so slow renders do not change it.
    tab.wait_for_function('testGame.sim.time >= 3.5')
    walk(-3)
    tab.wait_for_function("testGame.sim.nextInteraction(0)?.action==='vip'")
    tab.keyboard.press('e')
    assert tab.evaluate('!!testGame.sim.release && !testGame.sim.saved')
    tab.wait_for_function('testGame.sim.saved')
    walk(-34)
    tab.wait_for_selector('[data-screen=debrief]')
    assert tab.locator('h1').text_content() == 'Extracted'
    assert tab.evaluate('testGame.sim.stats.alarms===0')
    assert not errors, errors
    print(f'Night rescue exported, reopened, edited and imported. Day override, {state[2]} night lights, AI helper and extraction passed.')

    # Use the same game profile to catch stale time, graphics or objectives.
    click('leave')
    click('editor')
    example = ROOT / 'ghost-studio/examples/relay-station.json'
    tab.locator('#ed-file').set_input_files(example)
    tab.wait_for_function("document.querySelector('#ed-name').value==='Relay Station'")
    assert draft() == json.loads(example.read_text())
    click('ed-test')
    assert time.input_value() == 'day'
    assert 'three files' in tab.locator('.goals').text_content()
    assert 'Siesta' not in tab.locator('.brief-desc').text_content()
    click('deploy')
    tab.wait_for_function('testGame.sim?.time>0')
    assert tab.evaluate("""!testGame.sim.prisoner && !testGame.sound.arid &&
        !testGame.sim.night && testGame.sim.intel.length===3""")
    tab.keyboard.press('Tab')
    tab.wait_for_selector('[data-screen=map]')
    tab.keyboard.press('z')
    tab.keyboard.press('Tab')
    for i, z in enumerate([14, 0, -14]):
        walk(z-1)
        tab.wait_for_function("testGame.sim.nextInteraction(0)?.action==='intel'")
        tab.keyboard.press('e')
        tab.wait_for_function('i=>testGame.sim.intel[i].done', arg=i)
    assert tab.evaluate('testGame.sim.saved')
    walk(-35)
    tab.wait_for_selector('[data-screen=debrief]')
    assert tab.locator('h1').text_content() == 'Extracted'
    assert 'radio codes secured' in tab.locator('.debrief').text_content()
    assert not errors, errors
    tab.context.close()
    print('Relay Station tactical map, three keyboard searches, AI assistance and extraction passed.')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
