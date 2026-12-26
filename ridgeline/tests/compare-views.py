"""Compare two QA builds at identical internal sizes, poses and lighting.
Captures the actual world canvas. The stopped clock is unsuitable for FPS.
"""
import argparse
from base64 import b64decode
import json
import os
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('reference',type=Path,help='fixture.html built from the baseline source')
parser.add_argument('--candidate',type=Path,default=Path(__file__).with_name('fixture.html'))
parser.add_argument('--folder',type=Path,default=Path('reports/views'))
parser.add_argument('--backend',choices=['cpu','gpu'],default='cpu')
parser.add_argument('--quality',choices=['low','medium','high'],default='medium')
parser.add_argument('--views',default='overlook,detail,valley,5,10,15,20,25,30,35,40,45,50,55')
parser.add_argument('--max-mae',type=float,help='optional limit per view, in 8-bit RGB units')
args=parser.parse_args()
folder=args.folder/(args.backend+'-'+args.quality)
folder.mkdir(exist_ok=True,parents=True)
views=args.views.split(',')
if not all(v in ['overlook','detail','valley'] or v.isdigit() and 0<=int(v)<=60 for v in views):
    parser.error('Views must be named camera positions or integer route seconds')
seconds=[int(v) for v in views if v.isdigit()]
if seconds!=sorted(seconds) or any(not v.isdigit() for v in views[len(views)-len(seconds):]):
    parser.error('Use named cameras first and then route seconds in ascending order')

def capture(browser,fixture,label):
    tab=browser.new_page(viewport={'width':1920,'height':1080})
    errors=[]
    tab.on('pageerror',lambda e:errors.append(str(e)))
    tab.on('console',lambda m:errors.append(m.text[:850]) if m.type=='error' else None)
    tab.add_init_script('window.requestAnimationFrame=()=>0')
    tab.route('https://ridgeline.test/',lambda r:r.fulfill(body=fixture.read_text(),content_type='text/html;charset=utf-8'))
    tab.goto('https://ridgeline.test/')
    tab.evaluate("""([backend,quality])=>{
      const g=testGame
      Object.assign(g.settings,{backend,quality,adaptive:false,motion:false,mute:true})
      g.input.unlocked=true
      g.bench.run()
      window.v=g.view
      window.b=g.bench
      if(!!v.renderer.software!==(backend==='cpu'))throw Error('Requested renderer unavailable')
    }""",[args.backend,args.quality])
    tab.wait_for_function("""()=>v.env.surface.userData.ready&&v.env.relief.userData.ready&&
        v.env.cover.pines.material.uniforms.map.value.image?.width&&
        v.env.terrain.material.uniforms.ground.value.image?.width&&
        (v.env.sky||v.scene.children[0]).material.uniforms.skyMap.value.image?.width""",polling=50)
    for name in views:
        uri=tab.evaluate("""id=>{
          let input
          if(Number.isFinite(+id)){
            if(!b.track.tick)b.selectPose('overlook')
            input=b.track.advance(+id,b.event,v)
          }else{
            b.selectPose(id);input=b.poseInput
          }
          v.remember()
          v.render(0,input)
          return v.canvas.toDataURL('image/png').split(',')[1]
        }""",name)
        (folder/(label+'-'+name+'.png')).write_bytes(b64decode(uri))
        assert not errors,errors
    tab.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,
                               args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    capture(browser,args.reference,'before')
    capture(browser,args.candidate,'after')
    browser.close()

results={}
for key in views:
    old=Image.open(folder/('before-'+key+'.png')).convert('RGB')
    new=Image.open(folder/('after-'+key+'.png')).convert('RGB')
    assert old.size==new.size,(old.size,new.size)
    delta=ImageChops.difference(old,new)
    r,g,b=delta.split()
    histogram=ImageChops.lighter(ImageChops.lighter(r,g),b).histogram()
    results[key]={'width':old.width,'height':old.height,'meanAbsoluteRGB':round(sum(ImageStat.Stat(delta).mean)/3,5),
                  'percentPixelsOver24':round(100*sum(histogram[25:])/sum(histogram),4)}
(folder/'metrics.json').write_text(json.dumps(results,indent=2)+'\n')
worst=max(results,key=lambda k:results[k]['meanAbsoluteRGB'])
print(args.backend,args.quality,len(views),'views. Largest mean RGB difference at',worst,results[worst])
if args.max_mae is not None:
    assert results[worst]['meanAbsoluteRGB']<=args.max_mae
