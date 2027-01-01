"""The same two offline releases share a presentation preference only."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
studio = 'https://test.local/ghost-studio/'
game = 'https://test.local/ridgeline/'


def exercise(browser):
    context = browser.new_context(viewport={'width': 1366, 'height': 768})
    tab = context.new_page()
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:500]) if m.type == 'error' else None)
    def release(source):
        return lambda route: route.fulfill(path=root/source/'index.html', content_type='text/html')

    tab.route(studio+'*', release('ghost-studio'))
    tab.route(game+'*', release('ridgeline'))
    find = tab.locator

    def click(action):
        find(f'[data-do="{action}"]').first.click()

    def paint():
        tab.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
        assert not errors, errors

    def saved(key='editorDraft'):
        return tab.evaluate("k=>JSON.parse(localStorage.getItem('ridgeline.'+k))", key)

    def previews():
        selector = '.ed-library [data-group=Assets] :is(canvas,img)'
        tab.wait_for_function("s=>document.querySelectorAll(s).length===66", arg=selector)
        # Last icon is replaced on a later animation frame than the first.
        tab.wait_for_function("()=>window.icons?.every(i=>!i.isConnected)??true")
        return tab.evaluate("""s=>{
            window.icons=[...document.querySelectorAll(s)]
            return Object.fromEntries(icons.map(i=>[i.closest('button').dataset.kind,
              i.tagName==='IMG'?'source':i.toDataURL()]))
        }""", selector)

    tab.goto(studio)
    select = find('#ed-quality')
    assert select.input_value() == 'high'
    high = previews()
    click('ed-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    click('ed-in')
    find('[data-kind=cabin]').click()
    paint()
    prior = saved()
    zoom = find('[data-do=ed-fit]').inner_text()
    scene = find('#ed-scene')
    view = scene.evaluate("c=>c.toDataURL()")
    select.select_option('basic')
    basic = previews()
    paint()
    assert saved() == prior and saved('options')['assetQuality'] == 'basic'
    assert view != scene.evaluate("c=>c.toDataURL()")
    same = [k for k in high if high[k] == basic[k]]
    assert not same, same
    assert find('[data-do=ed-fit]').inner_text() == zoom
    select.select_option('high')
    assert previews() == high
    paint()
    assert view == scene.evaluate("c=>c.toDataURL()")
    rect = find('#ed-overlay').bounding_box()
    tab.mouse.click(rect['x']+rect['width']/2, rect['y']+rect['height']/2)
    edited = saved()
    assert len(edited['items']) == len(prior['items'])+1 and edited['items'][-1]['k']=='cabin'
    select.select_option('basic')
    paint()
    assert saved() == edited and 'assetQuality' not in edited
    find('#ed-overlay').focus()
    tab.keyboard.press('Control+z')
    assert saved() == prior
    tab.keyboard.press('Control+Shift+z')
    assert saved() == edited
    tab.goto(game)
    click('settings')
    assets = find('[data-opt=assetQuality]')
    assert assets.input_value() == 'basic'
    preset = find('[data-opt=quality]').input_value()
    find('[data-opt=backend]').select_option('cpu')
    click('bench-overlook')
    click('bench-detail')
    button = find('[data-do=bench-assets]')
    assert 'Basic' in button.text_content(), button.text_content()
    click('bench-assets')
    assert 'High' in button.text_content(), button.text_content()
    click('bench-stop')
    assert assets.input_value() == 'basic' and saved('options')['assetQuality'] == 'basic'
    assets.select_option('high')
    assert find('[data-opt=quality]').input_value() == preset
    tab.goto(studio)
    assert select.input_value() == 'high' and saved() == edited
    # The resolved operation has its own layout, lighting and camera.
    # Re-enter the same preview on both tiers without applying any edits.
    click('ed-open')
    find('#ed-find-map').fill('Iron Junction')
    find('[data-do=ed-template]:visible').click()
    junction = saved()
    assert junction['version'] == 5 and junction['deployment'] == {'index': 1, 'seed': 42}
    click('ed-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    frames, orders = [], []
    for tier in ['high', 'basic', 'high']:
        select.select_option(tier)
        click('ed-operations')
        click('ed-op-preview')
        find('#ed-op-rollout').wait_for()
        paint()
        orders.append(find('#ed-op-rollout').inner_text())
        frames.append(scene.evaluate('c=>c.toDataURL()'))
        click('ed-op-cancel')
        assert saved() == junction
    assert frames[0] == frames[2] != frames[1]
    assert orders[0] == orders[1] == orders[2] and 'Day' in orders[0]
    tab.goto(game+'?assets=basic')
    click('settings')
    assert assets.input_value() == 'basic'
    find('[data-opt=adaptive]').uncheck()
    assert saved('options')['assetQuality'] == 'high'
    # An already-open editor must preserve the game's new display options.
    # Saving again from the trial tab must preserve the editor's new tier.
    other = context.new_page()
    other.on('pageerror', lambda e: errors.append(str(e)))
    other.route(studio+'*', release('ghost-studio'))
    other.goto(studio)
    quality = other.locator('#ed-quality')
    assert quality.input_value() == 'high'
    find('[data-opt=adaptive]').check()
    quality.select_option('basic')
    assert saved('options')['adaptive'] and saved('options')['assetQuality'] == 'basic'
    find('[data-opt=adaptive]').uncheck()
    assert not saved('options')['adaptive'] and saved('options')['assetQuality'] == 'basic'
    click('resetSettings')
    reset = saved('options')
    assert reset['backend'] == 'gpu' and reset['quality'] == 'enhanced'
    assert not reset['adaptive'] and reset['assetQuality'] == 'high'
    assert not errors, errors
    context.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),
                                    args=['--disable-dev-shm-usage'])
        exercise(browser)
        browser.close()
    print('66 previews, 3D view, history, operation replay, shared settings across tabs and temporary comparisons pass')
