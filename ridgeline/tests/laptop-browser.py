"""Check shipped settings and the laptop profile with workers enabled or blocked."""
import os
import re
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

game = Path(__file__).resolve().parents[1] / 'index.html'
url = 'https://ridgeline.test/ridgeline/'


def check(browser, denied):
    tab = browser.new_page(viewport={'width': 1920, 'height': 974})
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:500]) if m.type == 'error' else None)
    tab.set_default_navigation_timeout(120000)
    tab.route(url + '*', lambda r: r.fulfill(path=game, content_type='text/html; charset=utf-8'))
    tab.add_init_script("""
        Object.defineProperty(navigator, 'hardwareConcurrency', {value: 4})
        window.glRequests = window.worldFrames = window.blocked = 0
        const context = HTMLCanvasElement.prototype.getContext
        HTMLCanvasElement.prototype.getContext = function(id, ...args) {
          if (id.includes('webgl')) window.glRequests++
          return context.call(this, id, ...args)
        }
        const put = CanvasRenderingContext2D.prototype.putImageData
        CanvasRenderingContext2D.prototype.putImageData = function(...args) {
          if (this.canvas.id === 'world') window.worldFrames++
          return put.apply(this, args)
        }
    """)
    if denied:
        tab.add_init_script("""
            window.Worker = class {
              constructor() {
                window.blocked++
                throw new DOMException('Worker denied by embedder', 'SecurityError')
              }
            }
        """)
    tab.goto(url)
    assert tab.evaluate("typeof testGame === 'undefined'")
    assert tab.evaluate("localStorage.getItem('ridgeline.options') === null")

    def click(action):
        tab.locator(f'[data-do="{action}"]').first.click()

    def check_settings(quality='enhanced', backend='gpu', adaptive=False, fps=True, rumble='strong'):
        assert tab.locator('[data-opt=quality]').input_value() == quality
        assert tab.locator('[data-opt=backend]').input_value() == backend
        assert tab.locator('[data-opt=adaptive]').is_checked() == adaptive
        assert tab.locator('[data-opt=fps]').is_checked() == fps
        assert tab.locator('[data-opt=rumble]').input_value() == rumble

    def change_kit(specialty):
        # Squad setup has separate storage, even during a temporary graphics trial.
        options = tab.evaluate("localStorage.getItem('ridgeline.options')")
        click('setup')
        tab.locator('.sq-own [data-slot="4"]').click()
        tab.locator(f'.sq-special [data-id="{specialty}"]').click()
        click('sq-done')
        assert tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.squad'))[4]") == specialty
        assert tab.evaluate("localStorage.getItem('ridgeline.options')") == options

    change_kit('heavy')
    click('settings')
    check_settings()
    if denied:
        # The laptop link overrides only graphics. Preserve other preferences
        # and the saved graphics profile until the player explicitly resets.
        tab.locator('[data-opt=quality]').select_option('high')
        tab.locator('[data-opt=backend]').select_option('auto')
        tab.locator('[data-opt=fps]').uncheck()
        tab.locator('[data-opt=rumble]').select_option('light')
        click('back')
        change_kit('miner')
        tab.goto(url + '?profile=laptop')
        change_kit('grenadier')
        click('settings')
        check_settings('native', 'cpu', True, rumble='light')
        tab.locator('[data-opt=mute]').check()
        tab.goto(url)
        click('settings')
        check_settings('high', 'auto', False, False, 'light')
        assert tab.locator('[data-opt=mute]').is_checked()
        click('resetSettings')
        check_settings()
        tab.reload()
        assert tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.squad'))[4]") == 'grenadier'
        click('settings')
        check_settings()
    # Exercise the opt-in software path without even probing a GPU.
    tab.goto(url + '?profile=laptop')
    click('settings')
    check_settings('native', 'cpu', True)
    # F3 counts any change in camera yaw as movement. Give it a still interval.
    click('camera-movement')
    tab.locator('#bc-drift').press('Home')
    assert tab.locator('#bc-drift').input_value() == '0'
    tab.locator('#camera-movement [data-do=back]').click()
    click('back')
    click('solo')
    click('deploy')
    tab.wait_for_function('worldFrames >= 3')
    tab.keyboard.press('F3')
    diag = tab.locator('#bench-diag')
    expect(diag).to_contain_text(re.compile(r'High · Fast.*CPU · WebAssembly.*Still [0-9]', re.S), timeout=15000)
    tab.keyboard.down('w')
    tab.keyboard.down('ArrowRight')
    expect(diag).to_contain_text(re.compile(r'Move/aim [0-9]'), timeout=15000)
    if denied:
        assert tab.evaluate('blocked > 0')
        assert '+ worker' not in diag.text_content()
    else:
        expect(diag).to_contain_text('+ worker', timeout=15000)
    tab.keyboard.up('ArrowRight')
    tab.keyboard.up('w')
    # A slow deployment can outlast the capture gesture. Wait for the lock
    # before aiming so the first mouse press isn't consumed by capture.
    if not tab.evaluate("document.pointerLockElement === document.querySelector('#app')"):
        tab.keyboard.press('l')
        tab.wait_for_function("document.pointerLockElement === document.querySelector('#app')")
    tab.mouse.down(button='right')
    # Observe the actual red sight in the world image, independent of HUD scale.
    tab.wait_for_function("""()=>{
        const c=document.querySelector('#world')
        const [r,g,b]=c.getContext('2d').getImageData(c.width>>1,c.height>>1,1,1).data
        return r>g+60 && r>b+60
    }""", timeout=60000)
    tab.mouse.up(button='right')
    tab.keyboard.press('p')
    tab.locator('[data-do=restart]').wait_for()
    previous = tab.evaluate('worldFrames')
    click('restart')
    tab.wait_for_function('before => worldFrames >= before+3', arg=previous)
    assert tab.evaluate("glRequests === 0 && document.querySelector('#app').dataset.screen === 'game'")
    assert not errors, errors
    print('Shipped settings and laptop profile passed with worker', 'denied' if denied else 'enabled')
    tab.close()


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
                                headless=True, args=['--disable-dev-shm-usage'])
    check(browser, denied=False)
    check(browser, denied=True)
    browser.close()
