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
    tab.set_default_navigation_timeout(45000)  # Fulfil the full, self-contained HTML through Playwright.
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
                          ('{"a":1,"a":2}', 'Duplicate'), (original.replace('"seed":443', '"seed":1e309'), 'precision')]:
        upload(file)
        tab.wait_for_function("m=>document.querySelector('#notice.show')?.textContent.includes(m)",arg=message)
        assert read() == original
    upload(' '*(LIMIT+1))
    assert '512 KiB' in find('#ed-modal').text_content()
    click('close')
    assert read() == original
    upload(' '*(LIMIT+1))
    click('import-large')
    tab.wait_for_function("document.querySelector('#notice.show')?.textContent.includes('valid JSON')")
    assert read() == original
    raw['items'][0]['x'] = 1.23456
    upload(json.dumps(raw))
    find('[data-do=ed-open-copy]').wait_for()
    click('close')
    assert read() == original
    upload(json.dumps(raw))
    click('open-copy')
    assert json.loads(read())['items'][0]['x'] == 1.23

    # A version 1 author's field blocks conversion. The wall setting must
    # keep showing the active value when the document rejects an edit.
    legacy = dict(json.loads(read()), name='Legacy', landform={'notes':'keep'})
    upload(json.dumps(legacy))
    tab.wait_for_function("document.querySelector('#ed-name').value==='Legacy'")
    find('[data-filter=Paint]').click()
    find('[data-kind=cliff]').click()
    find('#ed-wall-brush').select_option('strong')
    assert 'landform' in find('#notice').text_content()
    assert find('#ed-wall-brush').input_value() == 'natural'
    assert json.loads(read()) == legacy

    # Stay within the original reader's threshold when possible, then
    # confirm a larger file and preserve every field across the boundary.
    raw.update(name='Big', metadata={'note':'é'*250000})
    raw['items'][0]['x'] = 1.23
    encode = lambda: json.dumps(raw, separators=(',', ':'), ensure_ascii=False).encode()
    raw['metadata']['note'] += 'x'*(LIMIT-len(encode()))
    upload(encode())
    tab.wait_for_function("document.querySelector('#ed-name').value==='Big'")
    file = download('export')
    assert len(file)==LIMIT and json.loads(file)==raw
    find('#ed-name').fill('Big changes')
    larger = download('export')
    assert len(larger)>LIMIT and json.loads(larger) == dict(raw,name='Big changes')
    click('new')
    upload(larger)
    click('import-large')
    tab.wait_for_function("document.querySelector('#ed-name').value==='Big changes'")
    assert download('export') == larger

    # Manual grades count towards co-op transfer. An author's notes only
    # count towards the file size. Keep both through save, undo and export.
    graded = dict(json.loads(original), name='Graded', version=2, landform={
        'base':'flat', 'size':512, 'seed':99, 'relief':123,
        'edits':[[0]+[1200]*40000], 'info':{'note':'ø'*85000}
    })
    upload(json.dumps(graded, separators=(',', ':'), ensure_ascii=False))
    tab.wait_for_function("document.querySelector('#ed-name').value==='Graded'")
    assert 'co-op' in find('#ed-check').text_content()
    assert json.loads(download('export')) == graded
    click('terrain')
    assert find('#ed-relief').input_value()=='123'
    find('#ed-clear').check()
    click('generate')
    cleared = json.loads(read())
    assert 'edits' not in cleared['landform'] and cleared['landform']['info']==graded['landform']['info']
    assert 'co-op' not in find('#ed-check').text_content()
    click('undo')
    assert json.loads(read()) == graded
    assert 'co-op' in find('#ed-check').text_content()

    click('new')
    click('save')
    library = json.loads(read('maps'))

    # Never discard a future-version save, even when deleting another map.
    unsupported = '{"version":3,"author":"future"}'
    protected = json.dumps(library+[json.loads(unsupported)])
    store('maps', protected)
    click('save')
    assert find('#ed-title').text_content() == 'Saved missions protected'
    assert download('backup-library').decode() == protected
    click('close')
    click('open')
    assert find('[data-slot="1"][data-do="ed-load"]').is_enabled()
    assert find('[data-do=ed-forget]').first.is_disabled()
    click('close')
    store('maps', json.dumps(library))
    click('open')
    click('forget')
    store('maps', protected)
    click('confirm-delete')
    assert read('maps') == protected
    click('close')

    # A browser library decoded with ordinary JSON.parse can silently round
    # an author ID. Studio must never offer this changed copy as an original.
    tagged = dict(library[0], tags={'id':9007199254740993})
    store('maps', json.dumps([tagged]))
    click('open')
    assert find('[data-slot="1"][data-do="ed-load"]').is_disabled()
    assert json.loads(download('backup-library')) == [tagged]
    click('close')
    tagged['tags']['id']='007'
    store('maps', json.dumps([tagged]))
    store('editorDraft', '\ufeff'+json.dumps(tagged))
    tab.reload()
    tab.wait_for_selector('#ed-map')
    assert json.loads(read()) == tagged
    assert json.loads(download('export')) == tagged

    # Keep both revisions when another tab saves during an update dialog.
    find('#ed-seed').fill('1')
    tab.keyboard.press('Enter')
    click('save')
    assert find('#ed-title').text_content()=='Update saved mission?'
    writer = context.new_page()
    writer.goto(URL)
    writer.wait_for_selector('#ed-map')
    newer=dict(tagged, seed=2, tags={'id':'other-tab'})
    writer.locator('#ed-file').set_input_files({
        'name':'other.json','mimeType':'application/json','buffer':json.dumps(newer).encode()
    })
    writer.wait_for_function("document.querySelector('#ed-seed')?.value==='2'")
    writer.locator('[data-do=ed-save]').click()
    writer.locator('[data-do=ed-overwrite]').click()
    writer.close()
    assert json.loads(read('maps'))==[newer]
    click('overwrite')
    assert find('#ed-title').text_content()=='Mission changed'
    assert json.loads(read('maps'))==[newer]
    click('save-copy')
    saved=json.loads(read('maps'))
    assert len(saved)==2 and saved[0]==newer
    assert saved[1]['tags']==tagged['tags'] and saved[1]['seed']==1
    assert saved[1]['name']!=newer['name']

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
    working = json.loads(download('backup-working'))
    assert working['items'][0]['x'] == json.loads(original)['items'][0]['x']+1
    assert read()==second

    # Open the self-contained page without a storage origin or network.
    tab = context.new_page()
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.route('**/*', lambda route: route.abort())
    tab.set_content(HTML.read_text())
    find = tab.locator
    click('new')
    assert 'Temporary draft' in find('#ed-persist').text_content()
    assert json.loads(download('export')) == json.loads(download('backup-working'))
    click('jump')
    find('#ed-x').fill('2')
    tab.keyboard.press('Enter')
    assert json.loads(download('backup-working'))['items'][0]['x'] == 2
    assert not errors, errors
    context.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        exercise(browser)
        browser.close()
        print('Unsafe inputs, portable exports, protected saves and concurrent drafts passed')
