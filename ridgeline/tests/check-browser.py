"""Build the instrumented client, then run local browser regression checks."""
from pathlib import Path
import subprocess
import sys

root=Path(__file__).resolve().parents[1]

def run(*cmd):
    print(' '.join(cmd),flush=True)
    subprocess.run(cmd,cwd=root,check=True)

run('node','build.mjs')
run('node','build.mjs','--qa')
run('node','build.mjs','--commander','--site')
run('node','tests/cinematic-browser.mjs')
run('node','tests/cinematic-browser.mjs','--site')
run('node','tests/campaign-start-browser.mjs','--skip-intro')
run('node','tests/campaign-browser.mjs')
run('node','tests/resolve-browser.mjs')
run('node','tests/vision-browser.mjs')
run('node','tests/night-browser.mjs')
run('node','tests/environment-browser.mjs')
run('node','tests/ground-regions-browser.mjs')
run('node','tests/operation-browser.mjs')
run('node','tests/operation-ui-browser.mjs')
run('node','tests/network-operations-browser.mjs')
run('node','tests/story-browser.mjs')
run('node','tests/fire-browser.mjs')
run('node','tests/gamepad-browser.mjs')
run('node','tests/preferences-browser.mjs')
run('node','tests/camera-movement-browser.mjs')
run('node','tests/bodycam-browser.mjs')
run('node','tests/inferno-gunplay-browser.mjs')
run('node','tests/remapping-browser.mjs')
run('node','tests/feedback-browser.mjs')
run('node','tests/radio-browser.mjs')
run('node','tests/sync-browser.mjs')
run('node','tests/field-browser.mjs')
run('node','tests/field-controls-browser.mjs')
run('node','tests/setup-browser.mjs')
run('node','tests/armory-browser.mjs')
run('node','tests/studio-browser.mjs')
run('node','tests/range-browser.mjs')
run('node','tests/range-coop-browser.mjs')
run('node','tests/squad-browser.mjs')
for name in ['browser','scene-check','contact-browser','software-browser','fallback-browser','recovery-browser',
             'diagnostic-browser','diagnostic-scene-browser','enhanced-browser','native-browser','laptop-browser',
             'wheel-browser','editor-browser','editor-performance','playtest-browser','siesta-browser','network-browser',
             'weapon-coop-browser','radio-coop-browser']:
    run(sys.executable,'tests/'+name+'.py')
run('node','tests/benchmark-browser.mjs')
run('node','build.mjs','--inspector')
run(sys.executable,'tests/inspector-browser.py')
run(sys.executable,'tests/field-weapons-browser.py')
