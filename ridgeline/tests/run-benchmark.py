"""Run one or more real-time routes against the self-contained production file.

python3 tests/run-benchmark.py --folder reports --quality medium --backend cpu
Uses a fresh in-memory page origin and headless Chromium. No public service is contacted.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, argparse, os, time
parser=argparse.ArgumentParser()
parser.add_argument('--folder',type=Path,default=Path("reports"))
parser.add_argument('--quality',default='medium',choices=['low','medium','high','native','enhanced'])
parser.add_argument('--assets',choices=['basic','high'],help='select the asset set independently of the render preset')
parser.add_argument('--backend',default='auto',choices=['auto','cpu','gpu'])
parser.add_argument('--lock',action='store_true',help='disable adaptive resolution')
parser.add_argument('--width',type=int,default=1920)
parser.add_argument('--height',type=int,default=1080)
parser.add_argument('--dpr',type=float,default=1)
parser.add_argument('--cpu-throttle',type=float,default=1,help='Chromium CPU slowdown factor for stress testing, e.g. 2')
parser.add_argument('--reported-cores',type=int,help='override the logical processor count exposed to the game without changing affinity')
parser.add_argument('--no-wasm',action='store_true',help='exercise the JavaScript compatibility path')
parser.add_argument('--no-worker',action='store_true',help='exercise single-threaded software rendering')
parser.add_argument('--no-webgl',action='store_true',help='exercise browsers without a WebGL context')
parser.add_argument('--mask-driver',action='store_true',help='simulate browsers that omit the unmasked WebGL renderer string')
parser.add_argument('--require-webgl-1080p',action='store_true',help='reject renderer changes, adaptation or any measured resolution other than 1920 × 1080')
parser.add_argument('--min-fps',type=float,help='require this average in every ten-second window as well as overall')
parser.add_argument('--max-p95',type=float,help='limit the 95th percentile frame time in milliseconds')
parser.add_argument('--repeat',type=int,default=1)
parser.add_argument('--file',default='index.html',type=Path)
args=parser.parse_args()
if not 1<=args.cpu_throttle<=100:
    parser.error('CPU throttle must be between 1 and 100')
if args.reported_cores is not None and args.reported_cores<1:
    parser.error('Reported cores must be positive')
if args.require_webgl_1080p and (not args.lock or args.backend=='cpu' or args.no_webgl):
    parser.error('--require-webgl-1080p needs --lock and a WebGL-capable backend')
args.folder.mkdir(parents=True,exist_ok=True)
production=args.file.read_text()
assert 'globalThis.testGame' not in production
with sync_playwright() as p:
    flags=['--enable-unsafe-swiftshader','--disable-dev-shm-usage']
    if args.no_webgl: flags.extend(['--disable-gpu','--disable-webgl'])
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),headless=True,args=flags)
    tab=browser.new_page(viewport={'width':args.width,'height':args.height},device_scale_factor=args.dpr,accept_downloads=True)
    if args.cpu_throttle>1 or args.reported_cores:
        session=tab.context.new_cdp_session(tab)
        if args.reported_cores:
            session.send('Emulation.setHardwareConcurrencyOverride',{'hardwareConcurrency':args.reported_cores})
        if args.cpu_throttle>1:
            session.send('Emulation.setCPUThrottlingRate',{'rate':args.cpu_throttle})
    if args.no_wasm:
        tab.add_init_script("window.WebAssembly=undefined")
    if args.no_worker:
        tab.add_init_script("window.Worker=undefined")
    if args.mask_driver:
        tab.add_init_script('''if(window.WebGL2RenderingContext){
          const get=WebGL2RenderingContext.prototype.getExtension
          WebGL2RenderingContext.prototype.getExtension=function(name){
            return name==='WEBGL_debug_renderer_info'?null:get.call(this,name)
          }
        }''')
    errors=[]
    tab.on("pageerror",lambda ex:errors.append(str(ex)))
    tab.on("console",lambda x: errors.append(x.text[:850]) if x.type=='error' else None)
    tab.route('https://ridgeline.test/',lambda route:route.fulfill(body=production,content_type='text/html; charset=utf-8'))
    start=time.perf_counter()
    tab.goto('https://ridgeline.test/',wait_until='load')
    tab.evaluate('document.fonts.ready')
    def action(name): tab.locator('[data-do="'+name+'"]').first.click(timeout=23000)
    action('settings')
    if args.assets: tab.locator('[data-opt=assetQuality]').select_option(args.assets)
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
        prefix=('js-' if args.no_wasm else '')+('nogl-' if args.no_webgl else '')+('masked-' if args.mask_driver else '')
        if args.cpu_throttle>1: prefix+='slow'+format(args.cpu_throttle,'g').replace('.','p')+'-'
        if args.reported_cores: prefix+=str(args.reported_cores)+'cores-'
        if args.no_worker: prefix+='single-'
        if args.assets: prefix+=args.assets+'-'
        dst=args.folder/(prefix+args.backend+'-'+args.quality+('-fixed' if args.lock else '-adaptive')+'-'+str(rep+1))
        download.value.save_as(dst.with_suffix('.json'))
        result=json.loads(dst.with_suffix('.json').read_text())
        tab.screenshot(path=dst.with_suffix('.jpg'),quality=91)
        print(json.dumps({k:result.get(k) for k in ['assetQuality','requestedPreset','preset','renderer','rendererFallback','averageFPS','medianFPS','p95FrameMs','gpuFrameMs','framesOver50ms','internalResolution','startup','missionResult']}),flush=True)
        if args.assets: assert result['assetQuality']==args.assets,result['assetQuality']
        assert result['missionResult']['status']=='won',result['missionResult']
        assert not result['hiddenInterruptions']
        assert result['frames']>0 and result['durationSeconds']==60
        assert not errors,errors
        if args.require_webgl_1080p:
            assert not result['adaptive'] and not result['rendererFallback'],result['rendererFallback']
            assert result['renderer']['api']=='WebGL 2',result['renderer']
            assert sum(r['frames'] for r in result['rendererSubmissions'] if r['api']=='WebGL 2')==result['frames'],result['rendererSubmissions']
            assert result['preset']==result.get('requestedPreset',result['preset']),result['preset']
            size=result['internalResolution']
            assert size['min']==size['max']=={'width':1920,'height':1080},size
        if args.min_fps is not None:
            for part in [result, *result['windows']]:
                assert part['averageFPS']>=args.min_fps, ('FPS below threshold',part.get('startSecond','overall'),part['averageFPS'])
        if args.max_p95 is not None:
            assert result['p95FrameMs']<=args.max_p95, ('p95 above threshold',result['p95FrameMs'])
    browser.close()
