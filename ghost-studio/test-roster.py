"""Exercise integrate and the release mission picker without writing to either app."""
import json
import os
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
NAME = 'Signal & Ash'


def build(root):
    game = root / 'ridgeline'
    studio = root / 'ghost-studio'
    for folder in ('ghost-studio/src', 'ghost-studio/headless', 'ridgeline/src'):
        shutil.copytree(ROOT / folder, root / folder)
    for file in ('ghost-studio/examples/cinder-lane.json', 'ghost-studio/level.mjs', 'ridgeline/build.mjs', 'ridgeline/bake-uniform.mjs',
                 'ridgeline/pack-uniform.mjs', 'ridgeline/package.json', 'ridgeline/tools/equipment.mjs'):
        (root / file).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / file, root / file)
    for folder in ('assets', 'node_modules'):
        (game / folder).symlink_to(ROOT / 'ridgeline' / folder, target_is_directory=True)
    # Studio takes its territorial defaults from the shipped city. Preserve
    # that real campaign alongside the one integrated by this test.
    (game / 'missions').mkdir()
    city = game / 'missions/cinder-inferno.json'
    original_city = ROOT / 'ridgeline/missions/cinder-inferno.json'
    shutil.copyfile(original_city, city)

    def run(*args, ok=True):
        job = subprocess.run(['node', studio / 'level.mjs', *args], cwd=root, text=True,
                             capture_output=True, timeout=300)
        assert job.stdout, job.stderr
        result = json.loads(job.stdout)
        assert (job.returncode == 0) == result['ok'] == ok, (result, job.stderr)
        return result

    recipe = dict(name=NAME, seed=718, size=128, terrain=dict(base='flat'),
                  props={'supply': dict(k='crate', at=[24, 18])},
                  operations=[dict(name='Field check', posts=[], stages=[
                      dict(name='Keep watch', goals=[dict(kind='hold', at=[0, -14], seconds=30)])])])
    (root / 'recipe.json').write_text(json.dumps(recipe))
    run('build', 'recipe.json', '-o', 'mission.json')
    integrate = ('integrate', 'mission.json', '--id', 'signal')
    result = run(*integrate)
    target = game / 'missions/signal.json'
    release = game / 'index.html'
    assert Path(result['roster']) == target and Path(result['build']) == release
    mission = json.loads(target.read_text())
    assert mission['name'] == NAME and 'studioRecipe' not in mission
    assert not (studio / 'index.html').exists()
    # Insertion is explicit and a duplicate slug cannot replace the first file.
    run(*integrate, ok=False)
    assert set(target.parent.iterdir()) == {city, target}
    assert city.read_bytes() == original_city.read_bytes()
    assert json.loads(target.read_text()) == mission
    return release, mission


def exercise(browser, release, mission):
    errors = []
    page = browser.new_page(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce')
    page.set_default_timeout(120000)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('console', lambda msg: errors.append(msg.text[:300]) if msg.type == 'error' else None)
    url = 'https://release.test/'
    page.route('**/*', lambda route: route.fulfill(path=release, content_type='text/html')
               if route.request.url == url else route.abort())

    # A saved mission with the same title has independent numeric selection
    # and no operations. Its metadata and the unsaved draft must survive.
    saved = dict(mission, version=4, notes=['local'])
    del saved['operations'], saved['deployment']
    storage = {'ridgeline.maps': json.dumps([saved]),
               'ridgeline.editorDraft': json.dumps(dict(saved, name='Unfinished draft'))}
    page.add_init_script('Object.assign(localStorage,' + json.dumps(storage) + ')')
    page.goto(url, wait_until='domcontentloaded')
    assert page.evaluate('typeof window.testGame') == 'undefined'
    page.locator('[data-do=solo]').click()
    picker = page.locator('#maps')
    assert picker.input_value() == '0'
    picker.select_option(label=NAME)
    assert picker.input_value() == '1' and not page.locator('#op-index').count()
    picker.select_option(label=NAME + ' · Campaign')
    assert picker.input_value() == 'roster1', errors
    assert 'Territorial Supremacy' in picker.locator('option[value=roster0]').text_content()
    assert page.locator('.brief-panel h2').text_content() == NAME
    assert page.locator('#op-index').input_value() == '1'
    assert page.locator('#op-seed').input_value() == '718'
    page.locator('[data-do=deploy]').click()
    page.wait_for_selector('[data-screen=game] #world')
    page.keyboard.press('Escape')
    summary = page.locator('[data-screen=pause] .op-run').text_content()
    assert all(text in summary for text in ('Field check', 'Seed 718', 'Keep watch')), summary
    page.locator('[data-do=leave]').click()
    page.locator('[data-do=solo]').click()
    assert picker.input_value() == 'roster1'
    picker.select_option('1')
    assert picker.locator('option:checked').text_content() == NAME
    assert not page.locator('#op-index').count()
    for key, raw in storage.items():
        assert page.evaluate('key => localStorage.getItem(key)', key) == raw, key
    assert not errors, errors


if __name__ == '__main__':
    with TemporaryDirectory() as temp:
        release, mission = build(Path(temp).resolve())
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
            try:
                exercise(browser, release, mission)
            finally:
                browser.close()
    print('Release campaign integrated and deployed. Duplicate slug rejected. Local save and draft unchanged.')
