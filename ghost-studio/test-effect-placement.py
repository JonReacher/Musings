"""Place and edit cues using the released editor."""
from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),args=['--no-sandbox'])
    tab = browser.new_page(viewport={'width':1366,'height':768})
    errors = []
    tab.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
    tab.set_default_timeout(9000)
    tab.route('https://studio.test/',lambda r:r.fulfill(path=root/'index.html',content_type='text/html'))
    tab.goto('https://studio.test/',timeout=120000)
    find = tab.locator
    def click(key):
        find('[data-do="ed-'+key+'"]').first.click()
    def draft():
        return tab.evaluate("JSON.parse(localStorage.getItem('ridgeline.editorDraft'))")
    def cues():
        return draft()['studioEffects']['cues']
    def xy(x,z):
        p = find('#ed-map').bounding_box()
        return p['x']+p['width']*(80+x)/160,p['y']+p['height']*(80+z)/160
    def drag(x,z,u,v):
        tab.mouse.move(*xy(x,z))
        tab.mouse.down()
        tab.mouse.move(*xy(u,v),steps=5)
        tab.mouse.up()
    def field(name,value):
        f = find('#ed-op-detail [data-fx-field="'+name+'"]')
        f.fill(str(value))
        f.press('Enter')
    click('effects')
    click('fx-place')
    tab.mouse.click(*xy(0,0))
    assert cues()[0]['id']=='combat.blast'
    drag(0,0,6,4)
    assert cues()[0]['x']==6
    click('layer-duplicate')
    assert len(cues())==2
    find('.fx-list input').first.check()
    field('interval',12)
    assert all(c['interval']==12 for c in cues())
    click('layer-toggle')
    assert all(c['disabled'] for c in cues())
    click('undo')
    assert all(not c['disabled'] for c in cues())
    click('redo')
    assert all(c['disabled'] for c in cues())
    click('layer-toggle')
    for mode in ['area','path','direction','global','attached']:
        find('#fx-type').select_option('combat.round')
        find('#fx-mode').select_option(mode)
        if mode=='global':
            click('layer-place')
        elif mode=='attached':
            o=next(o for o in draft()['items'] if o['k']=='cabin')
            tab.mouse.click(*xy(o['x'],o['z']))
        else:
            drag(-21,14,-11,14)
        assert cues()[-1]['mode']==mode, (mode,cues()[-1],errors)
    assert cues()[2]['spread']==10 and cues()[3]['to']['x']==-11 and cues()[4]['distance']==10
    click('layer-visible')
    click('layer-visible')
    click('3d')
    tab.wait_for_timeout(700)
    click('map')
    if os.getenv('FX_SHOTS'):
        tab.screenshot(path=os.environ['FX_SHOTS']+'/placement.png')
    find('.fx-list button').first.click()
    find('[data-fx-field="trigger.kind"]').select_option('enter')
    field('trigger.radius',14)
    assert cues()[0]['trigger']=={'kind':'enter','radius':14}
    find('.fx-list input').nth(1).check()
    find('#fx-name').fill('Road flares')
    click('layer-group-set')
    assert [q['group'] for q in cues()[:2]]==['Road flares']*2
    find('.fx-list button').first.click()
    click('layer-group-pick')
    click('layer-group-save')
    assert find('#fx-preset option').count()==11
    click('layer-group-place')
    click('layer-visible')
    assert 'Road flares' in find('#fx-hint').text_content()
    tab.mouse.click(*xy(16,19))
    assert len(cues())==9 and cues()[7]['group']!='Road flares'
    assert cues()[7]['trigger']==cues()[0]['trigger']
    find('#fx-preset').select_option(label=next(t for t in find('#fx-preset option').all_text_contents() if t.startswith('Burning City Block')))
    click('layer-group-place')
    tab.mouse.click(*xy(-17,-20))
    assert len(cues())>9 and cues()[9]['group']=='Burning City Block'
    previous = cues()
    find('#fx-type').select_option('environment.smoke')
    find('[data-do=ed-layer-place]').drag_to(find('#ed-map'), target_position={'x':120,'y':130})
    assert len(cues())==len(previous)+1 and cues()[-1]['id']=='environment.smoke'
    click('undo')
    assert cues()==previous
    click('layer-done')
    with tab.expect_download() as d:
        click('export')
    assert json.loads(d.value.path().read_text())['studioEffects']['cues']==cues()
    assert not errors,errors
    print('Placed six modes, moved, copied, batch edited, toggled, undid, redid and exported.')
    browser.close()
