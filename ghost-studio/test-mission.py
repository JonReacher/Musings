"""Drive the Studio mission panel and inspect the release-page canvas and JSON."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parent
URL = 'https://missions.test/'
DEFAULTS = dict(time='day', fixtures=True, exposure=100, visibility=0, sky='alpine', backdrop='pines')


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1366, 'height': 768}, reduced_motion='reduce')
    errors = []
    tab.set_default_timeout(45000)
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:300]) if m.type == 'error' else None)
    tab.route(URL, lambda r: r.fulfill(path=ROOT / 'index.html', content_type='text/html'))
    tab.goto(URL)
    tab.wait_for_selector('#ed-map')
    tab.evaluate('document.fonts.ready')
    find, key = tab.locator, tab.keyboard.press

    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")

    def button(action):
        return find(f'[data-do="ed-{action}"]')

    def click(action):
        button(action).first.click()
        assert not errors, errors

    def field(name):
        return find('#ed-mission-' + name)

    def fog_preset(label, visibility):
        button('mission-fog').filter(has_text=label).click()
        assert field('visibility').input_value() == str(visibility)
        assert find('[data-do=ed-mission-fog][aria-pressed=true]').all_text_contents() == [label]
        assert button('mission-apply').is_enabled()

    def template(name):
        click('open')
        find('[data-do=ed-template]', has_text=name).click()

    def load(mission):
        find('#ed-file').set_input_files({
            'name': 'patrol.json', 'mimeType': 'application/json',
            'buffer': json.dumps(mission).encode()
        })
        tab.wait_for_function('n=>document.querySelector("#ed-name").value===n', arg=mission['name'])
        assert draft() == mission

    def point(x, z):
        box = find('#ed-map').bounding_box()
        tab.mouse.click(box['x']+(.5+x/160)*box['width'], box['y']+(.5+z/160)*box['height'])

    def photo():
        # Read only the rendered scenery. Markers live on a separate canvas.
        tab.evaluate('new Promise(requestAnimationFrame)')
        assert not errors, errors
        return find('#ed-scene').evaluate('''c=>{
          const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data
          let light=0
          for(let i=0;i<data.length;i+=4)light+=data[i]+data[i+1]+data[i+2]
          return light
        }''')

    # New rescue settings stay in the old schema. Explicitly opening the
    # original First Light template preserves its team release.
    click('new')
    blank = draft()
    click('mission')
    find('summary', has_text='Firefight tuning').click()
    assert field('regularSeconds').get_attribute('placeholder') == '4'
    field('regularSeconds').fill('0')
    assert button('mission-apply').is_disabled()
    field('regularSeconds').fill('4.5')
    assert field('silenceSeconds').get_attribute('placeholder') == '5'
    field('silenceSeconds').fill('4')
    field('suppressSeconds').fill('7')
    assert button('mission-apply').is_disabled()
    field('suppressSeconds').fill('2.5')
    field('veteranMax').fill('64')
    assert field('bleedSeconds').get_attribute('placeholder') == '30'
    field('bleedSeconds').fill('28')
    field('criticalBlood').fill('35')
    click('mission-apply')
    assert draft() == dict(blank, firefight=dict(silenceSeconds=4, suppressSeconds=2.5, regularSeconds=4.5, veteranMax=64, bleedSeconds=28, criticalBlood=35))
    click('undo')
    assert draft() == blank
    click('mission')
    assert field('release').input_value() == 'solo'
    field('release').select_option('team')
    field('roe').select_option('return')
    assert '2 s' in field('task').text_content() and draft() == blank
    click('mission-apply')
    assert draft() == dict(blank, teamRescue=True, initialRoe='return')
    click('undo')
    assert draft() == blank
    click('open')
    find('[data-do=ed-load][data-slot="0"]').click()
    assert draft()['teamRescue']
    template('Four Pines')
    original = draft()
    click('mission')
    assert field('release').input_value() == 'solo' and field('roe').input_value() == 'return'
    field('release').select_option('team')
    field('time').select_option('night')
    assert 'version 3' in field('status').text_content()
    assert all(button(k).is_disabled() for k in ('test', 'save', 'undo', 'redo'))
    for w, h in [(1920, 1080), (1280, 720), (1024, 600), (900, 575), (390, 844), (1366, 768)]:
        tab.set_viewport_size({'width': w, 'height': h})
        for selector in ['#screen', '.ed-palette', '.ed-inspector', '.ed-map-tools', '.ed-mission-summary']:
            assert find(selector).evaluate('e=>e.scrollWidth<=e.clientWidth+1'), (selector, w, h)
        if w >= 900:
            for action in ['mission-apply', 'mission-view']:
                box = button(action).bounding_box()
                assert box['y']+box['height'] <= h-35, (w, h, action, box)
    for text in ['', '-1', '24', '25.5', '501']:
        field('visibility').fill(text)
        assert button('mission-apply').is_disabled() and '25' in field('status').text_content()
    fog_preset('Light', 220)
    for text in ['25', '500', '0']:
        field('visibility').fill(text)
        assert button('mission-apply').is_enabled()
    key('Escape')
    assert draft() == original and not field('release').count()
    click('mission')
    click('mission-view')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    day = photo()
    previews = {day}
    for label, metres in [('Light', 220), ('Medium', 120), ('Dense', 65)]:
        fog_preset(label, metres)
        previews.add(photo())
    assert len(previews) == 4 and draft() == original
    click('mission-apply')
    assert draft() == dict(original, version=3, environment=dict(DEFAULTS, visibility=65))
    click('mission')
    assert find('[data-do=ed-mission-fog][aria-pressed=true]').text_content() == 'Dense'
    fog_preset('Off', 0)
    assert photo() == day
    click('mission-cancel')
    assert draft()['environment']['visibility'] == 65
    click('undo')
    assert draft() == original
    click('mission')
    field('time').select_option('night')
    night = photo()
    field('fixtures').uncheck()
    dark = photo()
    assert 0 < dark < night < day, (dark, night, day)
    field('visibility').fill('40')
    assert not find('[data-do=ed-mission-fog][aria-pressed=true]').count()
    fog = photo()
    assert fog != dark
    field('exposure').press('Home')
    assert photo() < fog and field('percent').text_content() == '60%'
    field('exposure').press('End')
    assert photo() > fog and field('percent').text_content() == '140%'
    field('sky').select_option('desert')
    field('backdrop').select_option('open')
    assert draft() == original
    click('mission-reset')
    assert photo() == day and find('[data-do=ed-mission-fog][aria-pressed=true]').text_content() == 'Off'
    field('time').select_option('night')
    click('mission-cancel')
    assert draft() == original and photo() == day
    click('mission')
    field('release').select_option('team')
    field('roe').select_option('free')
    field('time').select_option('night')
    field('visibility').fill('150')
    before = photo()
    click('mission-apply')
    upgraded = draft()
    assert upgraded['version'] == 3 and 'landform' not in upgraded
    assert upgraded['teamRescue'] and upgraded.get('initialRoe', 'free') == 'free'
    assert upgraded['environment'] == dict(DEFAULTS, time='night', visibility=150)
    assert photo() == before
    key('Control+z')
    assert draft() == original and photo() == day
    key('Control+Shift+z')
    assert draft() == upgraded and photo() == before
    click('map')

    # A user field in a legacy map is never activated. It does not prevent
    # unrelated changes to rescue options or brush edits.
    custom = dict(blank, name='Writer notes', environment={'time': 'custom', 'fog': ['blue']})
    load(custom)
    click('mission')
    field('time').select_option('night')
    assert button('mission-apply').is_disabled() and 'environment' in field('status').text_content()
    click('mission-reset')
    field('release').select_option('team')
    click('mission-apply')
    assert draft() == dict(custom, teamRescue=True)

    # A blocked patrol must remain selectable after a rename and in the
    # settings preview. Repair the correct endpoint without losing notes.
    patrol = dict(k='patrol', x=10, z=-10, s=1, r=0, to=dict(x=10, z=0, dwell={'seconds': 2}))
    guard = dict(k='guard', x=24, z=30, s=1, r=2)
    box = dict(k='crate', x=10, z=0, s=1, r=0)
    load(dict(blank, name='Patrol repair', items=blank['items']+[patrol, guard, box]))
    find('#ed-name').fill('Renamed patrol')
    click('mission')
    click('mission-locate')
    assert find('[data-do=ed-mission-frame][data-end=true]').get_attribute('aria-pressed') == 'true'
    click('mission-cancel')
    click('locate')
    assert button('patrol-end').get_attribute('aria-pressed') == 'true'
    click('patrol-start')
    assert find('#ed-z').input_value() == '-10'
    click('patrol-end')
    find('#ed-x').fill('18')
    key('Enter')
    assert draft()['items'][4]['to'] == dict(patrol['to'], x=18)
    assert find('#ed-check.valid').count() == 1
    key('v')
    find('#ed-props summary').click()
    find('[data-do=ed-enemy]', has_text='Guard 1').click()
    assert find('#ed-z').input_value() == '30'
    click('rotate')
    assert draft()['items'][5]['r'] == 3

    # Switch to intel before placing any cases. The draft can be repaired
    # and a fourth case stays decorative. Even when the third case covers
    # the second exactly, Locate selects the right one. Rescue keeps all four.
    click('new')
    find('[data-kind=patrol]').click()
    point(5, 15)
    click('mission')
    assert 'Finish' in find('#notice').text_content() and not field('release').count()
    key('Escape')
    click('mission')
    field('release').select_option('intel')
    assert '0 of 3' in find('.ed-mission-summary').text_content()
    assert not draft().get('collectIntel')
    click('mission-apply')
    assert draft()['collectIntel'] and draft()['environment'] == DEFAULTS
    click('test')
    assert find('#ed-check.invalid').count() == 1
    click('add-case')
    for i, x in enumerate([-12, 0, 12, 24]):
        point(x, 0)
        assert len(draft()['items']) == 5+i
        assert button('add-case').count() == int(i < 2)
    assert find('#ed-check.valid').count() == 1
    four = draft()
    key('v')
    assert find('[data-do=ed-jump][data-marker=desk]').count() == 3
    find('[data-do=ed-jump][data-marker=desk]').last.click()
    assert 'Case C' in find('#ed-props h2').text_content()
    find('#ed-x').fill('0')
    key('Enter')
    assert '6.7' in find('#ed-check').text_content()
    click('locate')
    assert 'Case C' in find('#ed-props h2').text_content()
    click('undo')
    assert draft() == four
    click('mission')
    field('release').select_option('solo')
    assert find('[data-do=ed-mission-frame][data-marker=desk]').count() == 0
    click('mission-apply')
    assert not draft().get('collectIntel') and draft()['items'] == four['items']
    click('undo')
    assert draft() == four
    template('Relay Station')
    assert draft() == json.loads((ROOT / 'examples/relay-station.json').read_text())
    click('mission')
    assert field('release').input_value() == 'intel'
    find('[data-do=ed-mission-frame][data-marker=desk]').first.click()
    click('mission-apply')
    assert 'Case A' in find('#ed-props h2').text_content()
    assert not errors, errors
    tab.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(chromium)
        chromium.close()
        print('Mission settings, responsive layouts, lighting previews, patrol repair and three-case intel editing passed.')
