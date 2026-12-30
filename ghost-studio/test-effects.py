"""Exercise the effect shelf in the offline Studio release."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':1366,'height':768})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(8000)
    page.route('https://studio.test/', lambda r: r.fulfill(path=root/'index.html',content_type='text/html'))
    page.goto('https://studio.test/', timeout=120000)
    find = page.locator
    def click(action):
        find('[data-do="ed-'+action+'"]').first.click()
    def draft():
        return page.evaluate("localStorage.getItem('ridgeline.editorDraft')")
    before = draft()
    click('effects')
    assert find('[data-effect]').count() == 21
    assert find('[data-entry^="preset."]').count() == 10
    assert find('[data-entry^="battle."]').count() == 11
    find('#fx-search').fill('No such sound')
    assert find('#fx-none').is_visible() and not find('.fx-detail').is_visible()
    find('#fx-search').fill('smoke')
    assert find('[data-effect="environment.smoke"]').is_visible()
    find('#fx-search').fill('')
    find('.fx-tabs').get_by_text('Audio',exact=True).click()
    assert find('[data-effect]:visible').count() == 9
    find('.fx-tabs').get_by_text('All',exact=True).click()
    for effect in find('[data-effect]').evaluate_all('els=>els.map(e=>e.dataset.effect)'):
        find('[data-effect="'+effect+'"]').click()
        click('fx-play')
        page.wait_for_timeout(150)
        assert find('#fx-preview').get_attribute('data-playing') == effect, (effect,find('#fx-status').text_content(),errors)
        if os.getenv('FX_SHOTS') and effect in ('combat.blast','environment.structure','audio.artillery'):
            page.screenshot(path=os.environ['FX_SHOTS']+'/'+effect+'.png')
        click('fx-play')
        assert not find('#fx-preview').is_visible()
    find('#fx-search').fill('Machine gun')
    find('[data-entry="battle.mg"]').click()
    click('fx-place')
    assert find('#bf-kind').input_value() == 'mg'
    click('battle-add')
    assert find('[data-battle-field=kind]').input_value() == 'mg'
    click('battle-cancel')
    assert draft() == before
    click('effects')
    find('[data-entry="preset.0"]').click()
    click('fx-place')
    find('#ed-map').click()
    assert 'Burning City Block' in draft()
    click('undo')
    click('layer-done')
    assert draft() == before and not errors, errors
    browser.close()
    print('Previewed all cues without editing the mission.')
