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

    def playback():
        assert button.inner_text().lower().strip() == 'play fire'
        before = fingerprint()
        button.focus()
        key('Enter')
        page.wait_for_function("document.querySelector('[data-do=ed-fire-preview]').textContent.includes('Pause')")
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
    assert button.is_hidden()
    find('#ed-mission-time').select_option('night')
    button.wait_for()
    hold()
    assert '7 MPH W' in button.get_attribute('title')
    original = fingerprint()
    assert draft() == data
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
        assert button.evaluate("""b=>{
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
    page.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'))
        exercise(browser)
        browser.close()
