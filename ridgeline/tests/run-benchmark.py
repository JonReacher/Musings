"""Run one or more real-time routes against the self-contained production file.

python3 tests/run-benchmark.py --folder /workspace/results --quality medium --backend cpu
Uses a fresh in-memory page origin and headless Chromium. No public service is contacted.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, argparse, os, time
parser=argparse.ArgumentParser()
parser.add_argument('--folder',type=Path,default=Path("reports"))
parser.add_argument('--quality',default='medium',choices=['low','medium','high'])
parser.add_argument('--backend',default='auto',choices=['auto','cpu','gpu'])
parser.add_argument('--lock',action='store_true',help='disable adaptive resolution')
parser.add_argument('--repeat',type=int,default=1)
parser.add_argument('--file',default='index.html',type=Path)
args=parser.parse_args()
args.folder.mkdir(parents=True,exist_ok=True)
production=args.file.read_text()
assert 'globalThis.testGame' not in production
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),headless=True,args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    tab=browser.new_page(viewport={'width':1920,'height':1080},accept_downloads=True)
    errors=[]
    tab.on("pageerror",lambda ex:errors.append(str(ex)))
    tab.on("console",lambda x: errors.append(x.text[:850]) if x.type=='error' else None)
    tab.route('https://ridgeline.test/',lambda route:route.fulfill(body=production,content_type='text/html; charset=utf-8'))
    start=time.perf_counter()
    tab.goto('https://ridgeline.test/',wait_until='load')
    tab.evaluate('document.fonts.ready')
    def action(name): tab.locator('[data-do="'+name+'"]').first.click(timeout=23000)
    action('settings')
    tab.locator('[data-opt=quality]').select_option(args.quality)
    tab.locator('[data-opt=backend]').select_option(args.backend)
    tab.locator('[data-opt=adaptive]').set_checked(not args.lock)
    print('Cold page & preferences in %.2fs'%(time.perf_counter()-start),flush=True)
    for rep in range(args.repeat):
        action('bench-run')
        tab.locator('#bench-time').wait_for(state='visible',timeout=45000)
        tab.locator('.bench-report').wait_for(state='visible',timeout=170000)
        with tab.expect_download(timeout=20000) as download:
            action('bench-download')
        dst=args.folder/(args.backend+'-'+args.quality+('-fixed' if args.lock else '-adaptive')+'-'+str(rep+1))
        download.value.save_as(dst.with_suffix('.json'))
        result=json.loads(dst.with_suffix('.json').read_text())
        tab.screenshot(path=dst.with_suffix('.jpg'),quality=91)
        print(json.dumps({k:result[k] for k in ['preset','renderer','medianFPS','p95FrameMs','framesOver50ms','internalResolution','startup','missionResult']}),flush=True)
        assert result['missionResult']['status']=='won',result['missionResult']
        assert not result['hiddenInterruptions']
        assert result['frames']>0 and result['durationSeconds']==60
        assert not errors,errors
    browser.close()
