"""Use release Studio, including previews that have not been applied."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


def exercise(browser):
    page = browser.new_page(viewport={'width': 1320, 'height': 732}, reduced_motion='reduce')
    page.set_default_timeout(90000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text[:260]) if m.type == 'error' else None)
    url = 'https://embers.test/'
    page.route(url, lambda r: r.fulfill(path=ROOT/'index.html', content_type='text/html'))
    # Count presentations, including an accidental redraw of a detached
    # 3D canvas. Keep the editor and its map completely private to the page.
    page.add_init_script("""(()=>{
      const p=CanvasRenderingContext2D.prototype,draw=p.putImageData
      window.presented=0
      p.putImageData=function(...args){
        if(this.canvas.id==='ed-scene')presented++
        return draw.apply(this,args)
      }
    })()""")
    page.add_init_script("""localStorage["ridgeline.options"]=JSON.stringify({windSpeed:7,windDirection:"6"})""")
    page.goto(url)
    find, key = page.locator, page.keyboard.press
    button = find('[data-do=ed-fire-preview]')
    tour = find('[data-do=ed-fire-frame]')
    scene = find('#ed-scene')

    def click(action):
        find(f'[data-do=ed-{action}]').first.click()
        assert not errors, errors

    def draft():
        return page.evaluate('JSON.parse(localStorage["ridgeline.editorDraft"])')

    def fingerprint():
        return scene.evaluate("""e=>{
          const rgb=e.getContext('2d').getImageData(0,0,e.width,e.height)
          const a=new Uint32Array(rgb.data.buffer)
          let h=0
          for(let i=0;i<a.length;i+=7)h=Math.imul(h,31)+a[i]|0
          return [e.width,e.height,h]
        }""")

    def frames(n=4):
        page.evaluate('n=>new Promise(done=>{const step=()=>n--?requestAnimationFrame(step):done();step()})', n)

    def hold():
        frames()
        before = page.evaluate('presented')
        frames(8)
        assert before == page.evaluate('presented'), 'A hidden or paused view kept painting'

    def playback(subject='fire'):
        assert button.inner_text().lower().strip() == 'play ' + subject
        before = fingerprint()
        button.focus()
        key('Enter')
        page.wait_for_function("document.querySelector('[data-do=ed-fire-preview]').textContent.includes('Pause')")
        assert button.inner_text().lower().strip() == 'pause ' + subject
        frames()
        old = fingerprint()
        assert old[:2] == before[:2], 'Playback changed canvas dimensions'
        start = page.evaluate('presented')
        page.wait_for_function('start=>presented>=start+3', arg=start)
        assert fingerprint() != old
        assert not errors, errors

    click('new')
    source = ROOT/'examples/belfry-crossing.json'
    data = json.loads(source.read_text())
    find('#ed-file').set_input_files(source)
    page.wait_for_function("document.querySelector('#ed-name').value==='Belfry Crossing'")
    click('packs')
    click('mission-view')
    page.wait_for_selector('.ed-perspective[data-ready=true]')
    assert button.is_hidden() and tour.is_hidden()
    find('#ed-mission-time').select_option('night')
    button.wait_for()
    hold()
    assert '7 MPH W' in button.get_attribute('title')
    original = fingerprint()
    tour.focus()
    key('Enter')
    hold()
    assert tour.inner_text().strip().lower() == 'fire 1/16' and fingerprint() != original
    click('fit')
    hold()
    assert fingerprint() == original and draft() == data
    playback()
    click('fire-preview')
    hold()
    paused = fingerprint()
    assert original[:2] == paused[:2] and original != paused
    click('guides')
    frames()
    assert paused == fingerprint(), 'Overlay advanced the clock'
    print('Play, pause, full-resolution hold and overlay passed.', flush=True)
    playback()
    find('#ed-mission-fire').select_option('off')
    button.wait_for(state='hidden')
    assert tour.is_hidden()
    hold()
    assert draft() == data
    find('#ed-mission-fire').select_option('night')
    button.wait_for()
    hold()
    assert fingerprint() == original, 'Extinguishing and relighting must reset the preview'
    key('Escape')
    button.wait_for(state='hidden')
    assert draft() == data
    print('Unapplied pack settings, extinguish, deterministic relight and cancel passed.', flush=True)

    # Ordinary mission visibility uses steady haze since Larkspur.
    # Battlefield authoring enables animated mist at the same density.
    click('mission')
    find('[data-do=ed-mission-fog][data-visibility="120"]').click()
    hold()
    assert button.is_hidden() and tour.is_hidden()
    click('mission-cancel')
    assert draft() == data
    click('battlefield')
    click('battle-enable')
    click('battle-apply')
    battle = draft()
    assert 'battlefield' in battle
    click('mission')
    find('[data-do=ed-mission-fog][data-visibility="120"]').click()
    button.wait_for()
    assert tour.is_hidden()
    playback('fog')
    click('fire-preview')
    hold()
    find('#ed-mission-time').select_option('night')
    tour.wait_for()
    playback('effects')
    click('mission-cancel')
    button.wait_for(state='hidden')
    hold()
    assert tour.is_hidden() and draft() == battle
    click('undo')
    assert draft() == data
    print('Steady haze, Battlefield mist, combined fire and fog, and cancellation passed.', flush=True)

    click('map')
    data['environment']['time'] = 'night'
    data['name'] = 'Watch fire'
    data['theater']['detail'] = 'basic'
    data['environment']['fixtures'] = False
    find('#ed-file').set_input_files(dict(name='watch.json', mimeType='application/json',
                                           buffer=json.dumps(data).encode()))
    page.wait_for_function("document.querySelector('#ed-name').value==='Watch fire'")
    click('3d')
    button.wait_for()
    for w,h in [(1024,600), (390,844), (1320,732)]:
        page.set_viewport_size(dict(width=w,height=h))
        frames()
        for control in (button, tour):
            assert control.is_visible() and control.evaluate("""b=>{
              const r=b.getBoundingClientRect(),a=document.querySelector('#ed-scene').getBoundingClientRect()
              return r.left>=a.left && r.top>=a.top && r.right<=a.right && r.bottom<=a.bottom
            }"""), (w,h)
    playback()
    click('map')
    hold()
    assert button.count() == 0
    click('3d')
    button.wait_for()
    assert button.inner_text().lower().strip() == 'play fire'
    hold()
    assert draft() == data
    assert not errors, errors
    print('Compact layouts, Basic, blackout, map suspension and unchanged JSON passed.', flush=True)

    # A distant skyline can animate but has no editable fire to frame.
    click('map')
    data['name'] = 'Skyline only'
    data['items'] = [p for p in data['items'] if p['k'] != 'blaze']
    find('#ed-file').set_input_files(dict(name='skyline.json', mimeType='application/json',
                                          buffer=json.dumps(data).encode()))
    page.wait_for_function("document.querySelector('#ed-name').value==='Skyline only'")
    click('3d')
    button.wait_for()
    assert tour.is_hidden() and draft() == data
    click('map')
    click('open')
    find('#ed-find-map').fill('Cinder Lane')
    find('#ed-find-map').press('Enter')
    page.wait_for_function("document.querySelector('#ed-name').value==='Cinder Lane'")
    source = json.loads((ROOT/'examples/cinder-lane.json').read_text())
    assert draft() == source

    def lit():
        return scene.evaluate("""e=>{
          const a=e.getContext('2d').getImageData(0,0,e.width,e.height).data
          let warm=0
          for(let i=0;i<a.length;i+=4)if(a[i]>210 && a[i+1]>68 && a[i+2]<142)warm++
          return warm
        }""")

    # Framing Alpha before the first 3D build used to leave the camera
    # behind an opaque roof. The street must be visible through the scene.
    find('[data-do=ed-jump][data-marker=alpha]').first.click()
    click('3d')
    tour.wait_for()
    hold()
    assert lit() > 60, 'The street is obstructed'
    seen = []
    assets = find('#ed-quality')
    assert assets.input_value() == 'high'
    for i in range(10):
        click('fire-frame')
        frames(2)
        assert tour.inner_text().strip().lower() == f'fire {i%9+1}/9'
        assert lit() > 60, f'Fire {i+1} is hidden'
        seen.append(fingerprint())
        # The ninth stop wraps to the first on the next click. A change
        # of artwork alone should keep the stop, paused clock and camera.
        if i in (0, 8):
            for tier in ('basic', 'high'):
                assets.select_option(tier)
                hold()
                assert tour.inner_text().strip().lower() == f'fire {i+1}/9'
                assert (fingerprint() == seen[-1]) == (tier == 'high')
                assert lit() > 60 and draft() == source
    assert seen[0] == seen[9] and len({shot[2] for shot in seen}) == 9
    assert draft() == source
    playback()
    assets.select_option('basic')
    frames()
    assert tour.inner_text().strip().lower() == 'fire 1/9'
    click('fire-frame')
    assert tour.inner_text().strip().lower() == 'fire 2/9'
    assert 'pause' in button.inner_text().lower() and lit() > 60
    click('fire-preview')
    hold()
    assert draft() == source and not errors, errors
    # Opening Cinder Lane was the last history entry. Visiting ten views
    # must not insert an extra step or consume the previous draft.
    click('map')
    click('undo')
    assert draft() == data
    click('redo')
    assert draft() == source
    print('Skyline, Alpha sight line, nine distinct fires, wrap, playback and history passed.', flush=True)
    page.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'))
        exercise(browser)
        browser.close()
