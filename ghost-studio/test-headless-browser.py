"""Run with Python Playwright, Chromium and the Commander build:qa fixture."""
import json
from pathlib import Path
import struct
import subprocess
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent


def run(example, *options, ok=True):
    job = subprocess.run([sys.executable, ROOT / 'headless/browser.py',
                          example if isinstance(example, Path) else ROOT / f'examples/{example}.json', *options],
                         text=True, capture_output=True, timeout=300)
    report = json.loads(job.stdout)
    assert (job.returncode == 0) == report['ok'] == ok, (report, job.stderr)
    return report


def check():
    failure = run('iron-junction', '--views', 'map', ok=False)
    assert '--out' in failure['error']
    failure = run('iron-junction', '--out', '.', '--camera', '../bad,1,1,2,3,4,5', ok=False)
    assert '--camera' in failure['error']
    solo = run('relay-station')
    assert solo['studio'] == 'edit-undo-export' and not solo['coop']
    classic, = solo['runs']
    assert classic['operation'] is None and classic['time'] == 'day'
    assert 'views' not in classic and classic['frames'] == 8
    for mode in ['quiet', 'loud']:
        run_data = run('forces/alder-green', '--coop', '--game-only', '--fire', mode, '--seconds', '12', '--frames', '3')
        combat = run_data['runs'][0]['combat']
        assert [g['remaining'] for g in combat['groups']] == [13, 6, 7, 7, 6]
        assert not any(e['reason'] == 'activated' for e in combat['trace'])
    # Deliberately use a different pan duration. Render timings must never
    # affect the shared host simulation or which building answers first.
    opts = ['--coop', '--fire', 'loud', '--seconds', '15']
    data = run('forces/ashbrook', '--game-only', '--frames', '11', *opts)
    host = data['runs'][0]['combat']
    sim = json.loads(subprocess.check_output(['node', ROOT / 'level.mjs', 'combat',
                                             ROOT / 'examples/forces/ashbrook.json', *opts]))
    assert (host['peak'], host['status'], host['elapsed']) == (sim['peak'], sim['status'], sim['seconds'])
    keys = ('id', 'remaining', 'deployed', 'awareness')
    assert len(host['groups']) == len(sim['groups']) == 4
    for a, b in zip(host['groups'], sim['groups']):
        assert all(a[k] == b[k] for k in keys) and a['active'] == len(b['active']), (a, b)

    def entries(events):
        return [(e['group'], e['slot'], round(e['time'], 2), round(e['x'], 3), round(e['z'], 3))
                for e in events if e['reason'] == 'activated']
    assert len(entries(host['trace'])) == 11
    assert entries(host['trace']) == entries(sim['admissions'])

    with TemporaryDirectory() as folder:
        # The default drop is out of earshot. Probe the village separately.
        near = json.loads((ROOT / 'examples/forces/alder-green.json').read_text())
        for key, x, z in [('alpha', -19, 121), ('bravo', -13, 117)]:
            next(p for p in near['items'] if p['k'] == key).update(x=x, z=z)
            near['operations'][0][key].update(x=x, z=z)
        probe = Path(folder) / 'village.json'
        probe.write_text(json.dumps(near))
        result = run(probe, '--coop', '--game-only', '--fire', 'loud', '--seconds', '12', '--frames', '3')
        combat = result['runs'][0]['combat']
        assert [g['remaining'] for g in combat['groups']] == [9, 6, 7, 7, 6]
        assert sum(e['reason'] == 'activated' for e in combat['trace']) == 4
        result = run('iron-junction', '--coop', '--game-only', '--operation', '1', '--seed', '42',
                     '--frames', '3', '--interact', '--out', folder, '--time', 'both',
                     '--camera', 'plaza,1,8,7,0,1,0')
        assert result['studio'] == 'skipped' and result['coop']
        day, night = result['runs']
        assert (day['time'], night['time']) == ('day', 'night')
        assert not day['override'] and night['override']
        assert not day['lights'] and night['lights']
        for report in result['runs']:
            assert report['meanMs'] > 0 and min(report['spawnTriangles'].values()) > 0
            assert report['operation'] == dict(name='Paper Trail', seed=42, stages=3)
            assert report['interaction'] == dict(kind='search', positioned=True, state='triggered')
            assert report['friendlies'] == 6  # Two commanders and two followers apiece.
            views = report['views']
            assert [v['name'] for v in views] == ['map', 'aerial', 'spawn', 'objective-1', 'objective-2',
                                                 'objective-3', 'street', 'custom-plaza']
            for view in views:
                assert view['file'] == report['time'] + '-' + view['name'] + '.png'
                header = (Path(folder) / view['file']).read_bytes()[:24]
                assert header.startswith(b'\x89PNG\r\n\x1a\n')
                dimensions = struct.unpack('>II', header[16:24])
                assert dimensions == ((960, 960) if view['name'] == 'map' else (1920, 1080))
        assert (Path(folder) / 'day-spawn.png').read_bytes() != (Path(folder) / 'night-spawn.png').read_bytes()


if __name__ == '__main__':
    check()
    print('Studio edit and Commander smoke, co-op, seeded interaction and day/night captures passed')
