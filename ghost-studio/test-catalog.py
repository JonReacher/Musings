"""Place the entire scenery catalogue on one map through the release UI."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def exercise(browser):
    tab = browser.new_page(viewport={'width': 1366, 'height': 768}, reduced_motion='reduce')
    tab.set_default_timeout(60000)
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:260]) if m.type == 'error' else None)
    studio, game = 'https://create.test/', 'https://play.test/'
    tab.route(studio, lambda r: r.fulfill(path=ROOT/'ghost-studio/index.html', content_type='text/html'))
    tab.route(game, lambda r: r.fulfill(path=ROOT/'ridgeline/index.html', content_type='text/html'))
    find = tab.locator

    def click(action):
        find(f'[data-do="{action}"]').first.click()
        assert not errors, errors

    def draft():
        return tab.evaluate('JSON.parse(localStorage["ridgeline.editorDraft"])')

    tab.goto(studio)
    click('ed-new')
    find('#ed-name').fill('Exhibition field')
    find('#ed-name').press('Tab')
    selector = '.ed-library [data-group=Assets] [data-kind]:not([data-kind=road])'
    tab.wait_for_function('''s=>{
        const buttons=[...document.querySelectorAll(s)]
        return buttons.length&&buttons.every(b=>b.querySelector('canvas')||b.querySelector('img')?.naturalWidth)
    }''', arg=selector)
    palette = find(selector)
    kinds = palette.evaluate_all('bs=>bs.map(b=>b.dataset.kind)')
    assert len(kinds) == len(set(kinds)) == 66
    assert 'jeep' in kinds
    # Only the fir uses an embedded image. All other previews come from
    # the game's geometry, including visual handles for ground and fire.
    blank = palette.evaluate_all('''bs=>bs.filter(b=>{
      const c=b.querySelector('canvas')
      if(!c)return !b.querySelector('img').naturalWidth
      const rgba=c.getContext('2d').getImageData(0,0,c.width,c.height).data
      let visible=0
      for(let i=3;i<rgba.length;i+=4)if(rgba[i])visible++
      return visible<100
    }).map(b=>b.dataset.kind)''')
    assert not blank, blank
    board = find('#ed-map').bounding_box()
    # Leave a clear lane between the teams, prisoner and extraction.
    columns = [-72, -55, -38, -21, 21, 38, 55, 72]
    rows = [-68, -51, -34, -17, 0, 17, 34, 51, 70]
    for i, button in enumerate(palette.all()):
        button.click()
        x, z = columns[i % 8], rows[i // 8]
        tab.mouse.click(board['x'] + (.5+x/160)*board['width'],
                        board['y'] + (.5+z/160)*board['height'])
        assert draft()['items'][-1]['k'] == kinds[i], kinds[i]
    field = draft()
    assert [o['k'] for o in field['items'][4:]] == kinds
    assert field['version'] == 4
    assert find('#ed-check.valid').count(), find('#ed-check').text_content()
    click('ed-3d')
    tab.wait_for_selector('.ed-perspective[data-ready=true]')
    with tab.expect_download() as dl:
        click('ed-export')
    data = dl.value.path().read_bytes()
    assert json.loads(data) == field
    tab.goto(game)
    click('editor')
    find('#ed-file').set_input_files({'name': 'field.json', 'mimeType': 'application/json', 'buffer': data})
    tab.wait_for_function("document.querySelector('#ed-name').value==='Exhibition field'")
    assert draft() == field
    click('ed-test')
    find('#time-of-day').select_option('night')
    click('deploy')
    tab.wait_for_selector('[data-screen=game]')
    tab.wait_for_function("document.querySelector('#world').width>300")
    tab.keyboard.press('Escape')
    tab.wait_for_selector('[data-screen=pause]')
    assert not errors, errors
    tab.close()
    print('All 66 scenery previews, stamps, export, clean import and night deployment passed.')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        exercise(browser)
        browser.close()
