"""Keyboard rescue on two imported towns. QA data is read only."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def exercise(browser, name, east=False):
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

    def stop_at(point):
        check = 'p=>testGame.sim.players[0].' + ('x>p' if east else 'z<p')
        tab.wait_for_function(check+' || testGame.sim.status!=="live"', arg=point)
        tab.keyboard.up('w')

    example = ROOT/f'ghost-studio/examples/{name}.json'
    mission = json.loads(example.read_text())
    # This route holds W down without steering. The bodycam's shoulder
    # heading drifts off the centreline before reaching the church door.
    click('settings')
    if east:
        # Use the same covering fire as the Cinder Lane walk in test-belfry.mjs.
        find('[data-opt=squadRange]').fill('100')
    click('camera-movement')
    find('#bc-enabled').uncheck()
    find('#camera-movement [data-do=back]').click()
    click('back')
    click('editor')
    find('#ed-file').set_input_files(example)
    tab.wait_for_function("n=>document.querySelector('#ed-name').value===n", arg=mission['name'])
    assert tab.evaluate('JSON.parse(localStorage["ridgeline.editorDraft"])') == mission
    click('ed-save')
    click('back')
    default = mission['environment']['time']
    # A fresh briefing uses the authored time. Returning to the same map
    # keeps the player's override without changing the saved mission.
    selected = default
    for time in ['day', 'night']:
        burning = time == 'night' or east
        click('solo')
        assert find('#maps option:checked').inner_text() == mission['name']
        assert tab.evaluate('testGame.map.environment.time') == default
        assert find('#time-of-day').input_value() == selected
        find('#time-of-day').select_option(time)
        selected = time
        click('deploy')
        tab.wait_for_function('testGame.sim?.time>.2')
        if east:
            assert tab.evaluate("testGame.sim.squadRange === 100 && testGame.sim.teams[0].every(o=>o.roe==='hold')")
            tab.keyboard.press('t')
            tab.wait_for_function("testGame.sim.teams[0].every(o=>o.roe==='free')")
        # Start moving before the audio checks. The number of combat ticks
        # spent waiting for those browser round trips varies by machine.
        tab.keyboard.down('w')
        assert tab.evaluate('testGame.sim.night') == (time == 'night')
        assert tab.evaluate('!!testGame.view.env.fire') == burning
        if east:
            assert tab.evaluate('testGame.view.env.fire.burning.size') >= 4
        assert tab.evaluate('testGame.sim.map.environment.time') == default
        tab.wait_for_function('!!testGame.sound.fieldAudio?.wind')
        assert tab.evaluate('!!testGame.sound.fieldAudio.fire') == burning
        assert tab.evaluate('testGame.sound.fieldAudio.sites.length') == (
            sum(1 for o in mission['items'] if o['k'] == 'blaze') if burning else 0)
        stop_at(24.75 if east else -9)
        assert tab.evaluate("testGame.sim.status === 'live'"), 'Mission ended before reaching the scout'
        tab.wait_for_function("testGame.sim.nextInteraction(0)?.action==='vip'")
        assert tab.evaluate('testGame.sound.shelter') == 2
        revives = tab.evaluate('testGame.sim.stats.revives')
        tab.keyboard.press('e')
        # Getting downed in Cinder Lane cancels the two-second release.
        # Only try again after a squad revive restores the prompt.
        tab.wait_for_function('testGame.sim.saved || testGame.sim.players[0].hp <= 0')
        if not tab.evaluate('testGame.sim.saved'):
            tab.wait_for_function("""n => testGame.sim.stats.revives > n &&
                testGame.sim.nextInteraction(0)?.action === 'vip'""", arg=revives)
            tab.keyboard.press('e')
            tab.wait_for_function('testGame.sim.saved')
        tab.keyboard.down('w')
        stop_at(47 if east else -55)
        tab.wait_for_selector('[data-screen=debrief]')
        assert find('h1').text_content() == 'Extracted'
        assert not errors, errors
        click('leave')
        assert tab.evaluate('!testGame.sound.fieldAudio')
        print(mission['name'], time, 'walk, audio, rescue and extraction passed.', flush=True)
    tab.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser, 'belfry-crossing')
        exercise(browser, 'cinder-lane', east=True)
        browser.close()
