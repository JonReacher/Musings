"""Exercise the standalone model viewer without a game server or a GPU."""
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def check(browser):
    tab = browser.new_page(viewport={'width': 1280, 'height': 800})
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    url = 'https://ridgeline.test/inspector.html?backend=cpu'
    source = Path(__file__).with_name('inspector.html').read_text()
    tab.on('request', lambda r: errors.append(r.url[:100]) if r.url.startswith('http') and r.url != url else None)
    tab.route(url, lambda r: r.fulfill(body=source, content_type='text/html;charset=utf-8'))
    tab.goto(url)
    tab.locator('#loading').wait_for(state='hidden')
    assert tab.evaluate('typeof window.inspection==="undefined"')
    expect(tab.locator('#status')).to_contain_text('Low aim')
    expect(tab.locator('#actions button')).to_have_count(16)
    expect(tab.locator('#unit option')).to_have_count(11)
    tab.click('#pause')
    tab.get_by_role('button', name='Low walk', exact=True).click()

    def frame():
        # Wait for pending controls to redraw. With the clock paused a
        # second browser frame should leave the canvas untouched.
        return tab.evaluate("""async()=>{
            await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
            return document.querySelector('#world').toDataURL('image/jpeg',.55)
        }""")

    still = frame()
    assert len(still) > 10000 and still == frame()
    tab.click('#step')
    step = frame()
    assert step != still and step == frame()
    tab.keyboard.press('.')
    assert frame() != step
    tab.get_by_role('button', name='Vault', exact=True).click()
    crossing = frame()
    assert len(crossing) > 10000 and crossing == frame()
    tab.click('#step')
    assert frame() != crossing
    tab.get_by_role('button', name='Face', exact=True).click()
    close = frame()
    assert len(close) > 10000 and close == frame()
    tab.click('#step')
    assert frame() != close
    tab.select_option('#unit', label='Rescued scout')
    expect(tab.get_by_role('button', name='Reload')).to_be_disabled()
    expect(tab.locator('#status')).to_contain_text('Ready')
    tab.set_viewport_size({'width': 390, 'height': 844})
    tab.get_by_role('button', name='Face', exact=True).click()
    tab.keyboard.press('h')
    expect(tab.locator('#show')).to_be_visible()
    tab.click('#show')
    expect(tab.locator('#pause')).to_be_visible()
    expect(tab.locator('#show')).to_be_hidden()
    assert not errors, errors
    tab.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),
                                 headless=True, args=['--disable-dev-shm-usage'])
    check(browser)
    browser.close()
    print('Offline character viewer, single stepping, scout restrictions and mobile controls passed.')
