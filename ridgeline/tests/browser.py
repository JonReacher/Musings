"""Smoke tests on the portable, offline file. Requires playwright and chromium."""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
TARGET = Path(__file__).resolve().parents[1]/'index.html'
ARTIFACTS = Path(os.environ.get("QA_DIR", "reports/smoke"))
ARTIFACTS.mkdir(parents=True,exist_ok=True)
def test_browser(playwright):
    browser=playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    tab=browser.new_page(viewport={'width':1440,'height':900})
    failures=[]
    tab.on('pageerror',lambda e: (print('Page error',e),failures.append(str(e))))
    tab.on('console',lambda e: (print(e.type,e.text[:1000]),failures.append(e.text[:200])) if e.type=='error' else print(e.type,e.text[:180]) if e.type=='warning' else None)
    def snap(title):
        tab.screenshot(path=ARTIFACTS/(title+'.jpg'),quality=93,timeout=30000)
    def go(id):
        tab.locator(f'[data-do="{id}"]').first.click(timeout=90000 if id=='deploy' else 8000)
    tab.set_content(TARGET.read_text(),wait_until='load')
    tab.evaluate('document.fonts.ready')
    tab.wait_for_timeout(430)
    snap('title')
    go('solo')
    tab.wait_for_timeout(420)
    snap('brief')
    go('deploy')
    try:
        tab.wait_for_selector('[data-screen="game"]',timeout=8000)
        tab.wait_for_timeout(1500)
        snap('field')
        print('Viewport',tab.locator('#world').evaluate('(canvas)=>[canvas.width,canvas.height]'))
        tab.mouse.down(button='right')
        tab.wait_for_timeout(1200)
        snap('aim')
        tab.mouse.up(button='right')
        tab.keyboard.down("w")
        tab.wait_for_timeout(1150)
        tab.keyboard.up("w")
        tab.keyboard.press('p')
        tab.wait_for_timeout(150)
        snap('pause')
    except Exception:
        snap('crash')
        raise
    finally:
        browser.close()
    assert not failures,failures
if __name__=='__main__':
    with sync_playwright() as p: test_browser(p)
