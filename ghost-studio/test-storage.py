"""Unsafe input, browser storage and size boundaries on the release editor."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

URL = 'https://test.local/ghost-studio/'
HTML = Path(__file__).with_name('index.html')
LIMIT = 512*1024


def exercise(browser):
    context = browser.new_context(viewport={'width':1280, 'height':720})
    context.route(URL, lambda route: route.fulfill(path=HTML, content_type='text/html'))
    tab = context.new_page()
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.set_default_timeout(10000)
    tab.goto(URL)
    find = tab.locator

    def click(name):
        find(f'[data-do="ed-{name}"]').first.click()

    def store(key, text):
        tab.evaluate('([k,v])=>localStorage.setItem("ridgeline."+k,v)', [key, text])

    def read(key='editorDraft'):
        return tab.evaluate('k=>localStorage.getItem("ridgeline."+k)', key)

    def upload(text):
        find('#ed-file').set_input_files({
            'name':'input.json', 'mimeType':'application/json',
            'buffer':text if isinstance(text, bytes) else text.encode()
        })

    def download(name):
        with tab.expect_download() as dl:
            click(name)
        return dl.value.path().read_bytes()

    click('new')
    original = read()
    raw = json.loads(original)
    click('help')
    assert 'Switchback' in find('.ed-help').text_content()
    tab.keyboard.press('Escape')

    # Import must be atomic, including invalid encodings and duplicate names.
    for file, message in [(b'{"x":"\xff"}', 'UTF-8'), ('{}', 'version 1'),
                          ('{"a":1,"a":2}', 'Duplicate'), (original.replace('"seed":443', '"seed":1e309'), 'precision'),
                          (' '*(LIMIT+1), '512 KiB')]:
        upload(file)
        tab.wait_for_function("m=>document.querySelector('#notice.show')?.textContent.includes(m)",arg=message)
        assert read() == original
    raw['items'][0]['x'] = 1.23456
    upload(json.dumps(raw))
    find('[data-do=ed-open-copy]').wait_for()
    click('close')
    assert read() == original
    upload(json.dumps(raw))
    click('open-copy')
    assert json.loads(read())['items'][0]['x'] == 1.23

    # A legal compact JSON file can exceed Commander's import limit with
    # indentation. Keep all the data and ensure a reimportable download.
    raw.update(name='Big', metadata={'note':'é'*250000})
    raw['items'][0]['x'] = 1.23
    encode = lambda: json.dumps(raw, separators=(',', ':'), ensure_ascii=False).encode()
    raw['metadata']['note'] += 'x'*(LIMIT-len(encode()))
    upload(encode())
    tab.wait_for_function("document.querySelector('#ed-name').value==='Big'")
    file = download('export')
    assert len(file)==LIMIT and json.loads(file)==raw
    find('#ed-name').fill('Big changes')
    click('export')
    assert find('#ed-title').text_content() == 'Mission too large'
    assert json.loads(download('backup-map')) == dict(raw,name='Big changes')
    click('close')
    click('new')
    click('save')
    library = json.loads(read('maps'))

    # Never discard a future-version save, even when deleting another map.
    unsupported = '{"version":2,"author":"future"}'
    protected = json.dumps(library+[json.loads(unsupported)])
    store('maps', protected)
    click('save')
    assert find('#ed-title').text_content() == 'Saved missions protected'
    assert download('backup-library').decode() == protected
    click('close')
    click('open')
    click('forget')
    click('confirm-delete')
    assert read('maps') == protected
    click('close')
    store('maps', json.dumps(library))

    store('editorDraft', unsupported)
    tab.reload()
    click('new')
    assert read() == unsupported
    assert download('backup-draft').decode() == unsupported
    click('save')
    assert len(json.loads(read('maps'))) == 2

    # Another tab can edit the shared draft while this one remains open.
    store('editorDraft', original)
    tab.reload()
    tab.wait_for_selector('#ed-map')
    other = context.new_page()
    other.goto(URL)
    other.locator('[data-do=ed-new]').click()
    second = read()
    click('jump')
    tab.keyboard.press('ArrowRight')
    assert read()==second
    assert 'Another tab' in find('#ed-persist').text_content()
    assert not errors, errors
    context.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        exercise(browser)
        browser.close()
        print('Unsafe inputs, portable exports, protected saves and concurrent drafts passed')
