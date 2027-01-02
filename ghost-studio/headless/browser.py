"""Exercise the Studio page and Ghost Commander QA build with Python Playwright."""
import argparse
import json
import math
import os
from pathlib import Path
import re
import shutil
import sys

HERE = Path(__file__).resolve().parent
STUDIO = HERE.parent / 'index.html'
GAME = HERE.parents[1] / 'ridgeline/tests/fixture.html'
VIEWS = ['map', 'aerial', 'spawn', 'objective', 'street']


def camera(value):
    parts = value.split(',')
    if len(parts) != 7 or not re.fullmatch(r'[a-zA-Z0-9_-]{1,48}', parts[0]):
        raise ValueError('Use --camera NAME,X,Y,Z,TX,TY,TZ (metres above ground for Y/TY)')
    coords = list(map(float, parts[1:]))
    if not all(map(math.isfinite, coords)) or coords[:3] == coords[3:]:
        raise ValueError('Choose finite, distinct camera and target positions')
    return dict(name='custom-' + parts[0], pose=coords)


class Parser(argparse.ArgumentParser):
    def error(self, message):
        raise ValueError(message)


def arguments(argv):
    parser = Parser(description=__doc__)
    parser.add_argument('mission', type=Path)
    parser.add_argument('--out', type=Path, help='Enable PNG captures in this directory')
    parser.add_argument('--views', help='Comma-separated names from ' + ','.join(VIEWS) + ',objective-N or none')
    parser.add_argument('--camera', action='append', default=[], metavar='NAME,X,Y,Z,TX,TY,TZ',
                        help='Repeat for extra cameras, both heights relative to terrain')
    parser.add_argument('--time', choices=['authored', 'day', 'night', 'both'], default='authored')
    parser.add_argument('--operation', type=int, help='1-based scenario, 0 for classic')
    parser.add_argument('--seed', type=int, help='Operation seed override')
    parser.add_argument('--coop', action='store_true', help='Local two-squad simulation, no network')
    parser.add_argument('--interact', action='store_true', help='Probe initial objective with controlled positioning')
    parser.add_argument('--webgl', action='store_true', help='Use Enhanced WebGL2 and High assets. Fail on fallback')
    parser.add_argument('--fire', choices=['quiet', 'suppressed', 'loud'], help='Run live AI & Forces combat after the smoke test')
    parser.add_argument('--seconds', type=int, help='Simulated combat duration, default 12')
    parser.add_argument('--frames', type=int, default=8, help='Number of turning frames to measure (default 8)')
    parser.add_argument('--game-only', action='store_true', help='Skip Studio import/edit/export')
    args = parser.parse_args(argv)
    if args.seconds is not None and (not args.fire or not 1 <= args.seconds <= 600):
        raise ValueError('Choose --fire and 1–600 simulated seconds')
    if not args.out and (args.views or args.camera):
        raise ValueError('Pass --out DIR to capture images')
    views = args.views or ','.join(VIEWS)
    args.views = [] if not args.out or views == 'none' else list(dict.fromkeys(views.split(',')))
    if any(not re.fullmatch('objective-[1-9][0-9]*', name) for name in set(args.views) - set(VIEWS)):
        raise ValueError('Choose --views from ' + ','.join(VIEWS) + ',objective-N or none')
    if not 1 <= args.frames <= 600:
        raise ValueError('Choose --frames from 1 to 600')
    args.camera = [camera(c) for c in args.camera]
    if len(set(c['name'] for c in args.camera)) != len(args.camera):
        raise ValueError('Give each --camera a unique name')
    return args


def open_page(browser, path, errors):
    tab = browser.new_page(viewport={'width': 1920, 'height': 1080}, reduced_motion='reduce')
    tab.set_default_timeout(60000)
    tab.on('pageerror', lambda exc: errors.append(str(exc)[:300]))
    tab.on('console', lambda msg: errors.append(msg.text[:300]) if msg.type == 'error' else None)
    # Both bundles are self-contained. Keep the test in a temporary profile,
    # and reject all requests except the one local HTML file.
    url = 'https://ghost-studio.test/'
    tab.route('**/*', lambda r: r.fulfill(path=path, content_type='text/html')
              if r.request.url == url else r.abort())
    if path == GAME:
        # As in tests/operation-browser.mjs, step gameplay explicitly.
        tab.add_init_script("""window.requestAnimationFrame=()=>0
            localStorage['ridgeline.options']=JSON.stringify({quality:'native',backend:'cpu',
                assetQuality:'high',adaptive:false,mute:true,volume:0})""")
    tab.goto(url, wait_until='domcontentloaded', timeout=120000)
    return tab


def round_trip(browser, mission, data, errors):
    tab = open_page(browser, STUDIO, errors)
    tab.wait_for_selector('#ed-map')
    tab.locator('#ed-file').set_input_files(mission.resolve())
    if mission.stat().st_size > 512 * 1024:
        tab.locator('[data-do=ed-import-large]').click()
    tab.wait_for_function("""() => document.querySelector('[data-do=ed-open-copy]') ||
        document.querySelector('#notice.show')""")
    if tab.locator('[data-do=ed-open-copy]').count():
        raise ValueError('Studio would normalize this file. Review names and coordinate precision.')
    name = tab.locator('#ed-name')
    if name.input_value() != data['name'] or not tab.locator('#ed-check.valid').count():
        raise ValueError('Studio import failed. ' + tab.locator('#notice').text_content())
    edited = 'QA edit' if data['name'] != 'QA edit' else 'QA edit 2'
    name.fill(edited)
    name.press('Enter')
    if tab.evaluate("JSON.parse(localStorage['ridgeline.editorDraft']).name") != edited:
        raise ValueError('Studio did not save the test edit to its temporary draft')
    tab.locator('[data-do=ed-undo]').click()
    with tab.expect_download() as download:
        tab.locator('[data-do=ed-export]').click()
    exported = json.loads(download.value.path().read_bytes())
    if exported != data:
        raise ValueError('Studio round trip changed the mission. Compare the input with a Studio export.')
    tab.context.close()


def inspect(browser, args, data, errors):
    if not args.game_only:
        round_trip(browser, args.mission, data, errors)
    tab = open_page(browser, GAME, errors)
    tab.add_script_tag(path=HERE / 'inspect-page.js')

    def deploy(time):
        tab.evaluate('opts=>inspection.deploy(opts)', dict(mission=data, coop=args.coop,
                     operation=args.operation, seed=args.seed, time=time, webgl=args.webgl, fire=args.fire))
        tab.wait_for_function('inspection.ready', polling=25)

    runs = []
    for index in range(2 if args.time == 'both' else 1):
        time = args.time
        if time == 'both':
            time = 'authored' if not index else ('night' if runs[0]['time'] == 'day' else 'day')
        deploy(time)
        run = tab.evaluate('n=>inspection.smoke(n)', args.frames)
        run['override'] = time != 'authored'
        if args.fire:
            # Smoke includes a real pan and an arbitrary number of ticks.
            # Start the fixed-input comparison from a clean deployment.
            deploy(time)
            run['combat'] = tab.evaluate('opts=>inspection.combat(opts)', dict(fire=args.fire, seconds=args.seconds or 12))
        if args.out:
            args.out.mkdir(parents=True, exist_ok=True)
            views = tab.evaluate('names=>inspection.views(names)', args.views)
            views.extend(dict(camera) for camera in args.camera)
            for view in views:
                filename = run['time'] + '-' + view['name'] + '.png'
                with tab.expect_download() as download:
                    tab.evaluate('view=>inspection.capture(view)', view)
                download.value.save_as(args.out / filename)
                view['file'] = filename
            run['views'] = views
        if args.interact:
            run['interaction'] = tab.evaluate('inspection.interact()')
        runs.append(run)
    tab.context.close()
    if errors:
        raise RuntimeError(errors[0])
    return dict(ok=True, mission=data['name'], studio='skipped' if args.game_only else 'edit-undo-export',
                coop=args.coop, runs=runs)


def main(argv):
    errors = []
    try:
        args = arguments(argv)
        if not GAME.is_file():
            raise ValueError('Missing Commander fixture. Run npm --prefix ridgeline run build:qa')
        data = json.loads(args.mission.read_text(encoding='utf-8-sig'))
        if not isinstance(data, dict) or not data.get('name') or not isinstance(data.get('items'), list):
            raise ValueError('Expected a Ghost Commander mission JSON. Export the recipe first.')
        try:
            from playwright.sync_api import sync_playwright
        except ImportError:
            raise RuntimeError('Install Python Playwright and Chromium. See ghost-studio/docs/browser.md')
        with sync_playwright() as pw:
            exe = os.getenv('CHROMIUM') or shutil.which('chromium')
            flags = ['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'] if args.webgl else []
            browser = pw.chromium.launch(executable_path=exe, args=flags)
            try:
                result = inspect(browser, args, data, errors)
            finally:
                browser.close()
        print(json.dumps(result, separators=(',', ':')))
        return 0
    except Exception as exc:
        print(json.dumps(dict(ok=False, error=(errors[0] if errors else str(exc))[:500])))
        return 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
