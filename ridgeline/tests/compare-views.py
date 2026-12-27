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
qualities=['low','medium','high','native','enhanced']
parser.add_argument('--quality',choices=qualities,default='medium')
parser.add_argument('--reference-quality',choices=qualities,help='compare two presets at matching sizes')
parser.add_argument('--views',default='overlook,detail,valley,5,10,15,20,25,30,35,40,45,50,55')
parser.add_argument('--pan',action='store_true',help='also measure flicker over eight subpixel yaw steps')
parser.add_argument('--max-mae',type=float,help='optional limit per view, in 8-bit RGB units')
args=parser.parse_args()
folder=args.folder/(args.backend+'-'+args.quality)
folder.mkdir(exist_ok=True,parents=True)
views=args.views.split(',')
if not all(v in ['overlook','detail','valley','sight'] or v.isdigit() and 0<=int(v)<=60 for v in views):
    parser.error('Views must be named camera positions or integer route seconds')
seconds=[int(v) for v in views if v.isdigit()]
if seconds!=sorted(seconds) or any(not v.isdigit() for v in views[len(views)-len(seconds):]):
    parser.error('Use named cameras first and then route seconds in ascending order')

def capture(browser,fixture,label,quality):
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
    }""",[args.backend,quality])
    tab.wait_for_function("""()=>v.env.surface.userData.ready&&v.env.relief.userData.ready&&
        (!v.env.uniforms.fieldAtlas||v.env.uniforms.fieldAtlas.value.userData.ready)&&
        v.env.cover.pines.material.uniforms.map.value.image?.width&&
        v.env.terrain.material.uniforms.ground.value.image?.width&&
        (v.env.sky||v.scene.children[0]).material.uniforms.skyMap.value.image?.width""",polling=50)
    motion={}
    for name in views:
        result=tab.evaluate("""([id,pan])=>{
          let input
          if(Number.isFinite(+id)){
            if(!b.track.tick)b.selectPose('overlook')
            input=b.track.advance(+id,b.event,v)
          }else{
            b.selectPose(id);input=b.poseInput
          }
          v.remember()
          v.render(0,input)
          const png=v.canvas.toDataURL('image/png').split(',')[1]
          if(!pan)return {png}
          // Slow, constant camera motion. Exclude the weapon and borders.
          // The second frame difference discounts a steady luminance ramp.
          const {width:w,height:h}=v.canvas
          const cut=document.createElement('canvas')
          cut.width=w-16;cut.height=Math.floor(h*437/720)-4
          const ctx=cut.getContext('2d',{willReadFrequently:true})
          const n=cut.width*cut.height,step=.24/(v.camera.projectionMatrix.elements[5]*h*.5)
          const prev=new Float32Array(n),older=new Float32Array(n)
          let sum=0
          for(let frame=0;frame<8;frame++){
            v.render(0,{...input,yaw:input.yaw+frame*step})
            ctx.drawImage(v.canvas,-8,-4)
            const rgba=ctx.getImageData(0,0,cut.width,cut.height).data
            for(let i=0;i<n;i++){
              const y=rgba[i*4]*.264+rgba[i*4+1]*.659+rgba[i*4+2]*.077
              if(frame>=2)sum+=(y-2*prev[i]+older[i])**2
              older[i]=prev[i];prev[i]=y
            }
          }
          return {png,rms:Math.sqrt(sum/(6*n))}
        }""",[name,args.pan])
        (folder/(label+'-'+name+'.png')).write_bytes(b64decode(result['png']))
        if args.pan: motion[name]=round(result['rms'],4)
        assert tab.evaluate('!!v.renderer.software')==(args.backend=='cpu'), 'Renderer changed during capture'
        assert not errors,errors
    tab.close()
    return motion

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,
                               args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    before=capture(browser,args.reference,'before',args.reference_quality or args.quality)
    after=capture(browser,args.candidate,'after',args.quality)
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
    if args.pan:
        results[key].update(beforePanRMS=before[key],afterPanRMS=after[key])
        print(key,'pan RMS',before[key],'->',after[key])
(folder/'metrics.json').write_text(json.dumps(results,indent=2)+'\n')
worst=max(results,key=lambda k:results[k]['meanAbsoluteRGB'])
print(args.backend,args.quality,len(views),'views. Largest mean RGB difference at',worst,results[worst])
if args.max_mae is not None:
    assert results[worst]['meanAbsoluteRGB']<=args.max_mae
