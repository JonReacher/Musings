"""Real-time dense editor playtest and scene lifetime checks. Run after npm run build:qa."""
import argparse
import json
import os
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
parser = argparse.ArgumentParser()
parser.add_argument('--map', choices=['scatter','village'], default='scatter')
parser.add_argument('--file', type=Path, default=here/'fixture.html')
parser.add_argument('--seconds', type=float, default=20)
parser.add_argument('--min-fps', type=float)
parser.add_argument('--out', type=Path)
parser.add_argument('--baseline', action='store_true', help='report old build timings without requiring the new cache')
parser.add_argument('--backend', choices=['auto','gpu','cpu'], default='auto')
args = parser.parse_args()
mission = json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import {stressMap,villageMap} from './stress-map.js';"
    "console.log(JSON.stringify(process.argv[1]==='village'?villageMap():stressMap()))",args.map],cwd=here))
fixture = args.file.read_text()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),
        headless=True,args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    tab = browser.new_page(viewport={'width':1920,'height':1080})
    errors=[]
    tab.on("pageerror",lambda e:errors.append(str(e)))
    tab.on("console",lambda m:errors.append(m.text[:600]) if m.type=='error' else None)
    tab.route("https://ridgeline.test/",lambda r:r.fulfill(body=fixture,content_type="text/html; charset=utf-8"))
    tab.goto("https://ridgeline.test/")
    tab.evaluate("document.fonts.ready")
    tab.evaluate("""([map,backend,duration])=>{
      const g=window.g=testGame
      Object.assign(g.settings,{quality:'medium',backend,adaptive:true,mute:true,difficulty:'scout'})
      g.input.unlocked=true
      g.action('editor')
      g.editor.replace(map)
      g.action('ed-test')
      if(g.screen!=='brief')throw Error('Playtest was blocked')
      const start=performance.now()
      g.action('deploy')
      if(!g.playtest||!g.sim||g.screen!=='game')throw Error('Did not deploy the draft')
      const v=g.view,r=v.renderer,player=g.sim.players[0]
      const launch=performance.now()-start
      const input=g.input.sample.bind(g.input)
      // Continuous camera sweep and forward movement use the ordinary controls,
      // collision resolution, simulation ticks, actor interpolation and HUD.
      const from={x:player.x,z:player.z}
      let ready=null,previous=null
      const frames=[]
      const rendered=g.bench.rendered.bind(g.bench)
      g.input.sample=dt=>{
        const t=g.sim.time
        g.input.yaw=.93*Math.sin(.75*t)
        g.input.pitch=-.14+.09*Math.sin(1.8*t)
        return {...input(dt),z:1}
      }
      g.bench.rendered=()=>{
        rendered()
        const now=performance.now()
        ready??=now+4000
        if(now<ready)return
        if(previous!==null)frames.push({ms:now-previous,draw:v.drawMs,width:v.canvas.width,height:v.canvas.height})
        previous=now
        if(now-ready<duration*1000)return
        g.bench.rendered=rendered;g.input.sample=input
        const total=frames.reduce((t,x)=>t+x.ms,0)
        const durations=frames.map(x=>x.ms).sort((a,b)=>a-b)
        const pixels=frames.map(x=>x.width*x.height).sort((a,b)=>a-b)
        window.report={version:1,mission:g.sim.map.name,buildings:g.sim.map.items.filter(o=>['cabin','barn','shed','chapel'].includes(o.k)).length,objects:g.sim.map.items.length,guards:g.sim.guards.length,
          trailNodes:g.sim.map.roads.reduce((n,path)=>n+path.length,0),
          launchMs:launch,backend:v.renderer.software?'cpu':'gpu',simd:!!v.renderer.simd,
          seconds:total/1000,frames:frames.length,averageFPS:1000*frames.length/total,
          p95FrameMs:durations[Math.ceil(.95*frames.length)-1],framesOver50ms:durations.filter(t=>t>50).length,
          medianPixels:pixels[Math.floor(pixels.length/2)],distance:Math.hypot(player.x-from.x,player.z-from.z)}
        g.pause()
      }
    }""",[mission,args.backend,args.seconds])
    tab.wait_for_function('window.report||g.screen==="debrief"',timeout=(args.seconds+35)*1000)
    assert tab.evaluate('!!window.report'), 'The mission ended before completing the motion test'
    if not args.baseline:
        save=tab.locator('[data-do="bench-playtest"]')
        assert save.is_visible(), 'Playtest report missing from pause menu'
        with tab.expect_download() as dl:
            save.click()
        recording=json.loads(dl.value.path().read_text())
        assert recording['objects']==640 and recording['guards']==20
        assert recording['frames']>=min(3600,tab.evaluate('report.frames')) or args.seconds>=60
        assert recording['observedSeconds']>=min(12,args.seconds-1) and recording['windows']
        assert all('headingDegrees' in step['camera'] for step in recording['windows'])
        if args.out:
            args.out.parent.mkdir(exist_ok=True,parents=True)
            args.out.with_suffix('.profile.json').write_text(json.dumps(recording,indent=2)+'\n')
            tab.screenshot(path=args.out.with_suffix('.png'))
    result=tab.evaluate("""()=>{
      const v=g.view,env=v.env,sim=g.sim,gun=v.gun
      const t=performance.now()
      g.restart()
      report.restartMs=performance.now()-t
      report.reusedRestart=v.env===env&&v.gun===gun&&v.sim!==sim&&v.sim.time===0&&!v.sim.saved
        &&v.effects.traces.geometry.instanceCount===0&&!v.effects.cloud.visible&&v.people.every(p=>p.level===-1)
      g.update(.034,.034)
      g.leave()
      if(g.screen!=='editor'||g.sim)throw Error('Failed to return to draft')
      g.action('ed-test')
      const start=performance.now()
      g.action('deploy')
      report.replayMs=performance.now()-start
      report.reusedPlaytest=v.env===env&&v.gun===gun&&g.playtest&&v.sim===g.sim
      g.update(.034,.034)
      g.leave()
      const changed=structuredClone(g.editor.map)
      changed.roads[0][2].x+=.25
      g.editor.replace(changed)
      g.action('ed-test');g.action('deploy')
      g.update(.034,.034)
      report.changedTerrain=v.env!==env&&v.env.shadows!==env.shadows&&v.sim===g.sim
      g.leave()
      g.show('menu')
      report.released=!v.env&&!v.sim
      return report
    }""")
    assert not errors, errors
    assert result['objects']==640 and result['guards']==20 and result['trailNodes']==240, result
    assert result['distance']>3 and result['frames']>0,result
    assert result['changedTerrain'] and result['released'],result
    if not args.baseline:
        assert result['reusedPlaytest'] and result['reusedRestart'],result
    print(json.dumps(result),flush=True)
    if args.out:
        args.out.parent.mkdir(exist_ok=True,parents=True)
        args.out.write_text(json.dumps(result,indent=2)+'\n')
    if args.min_fps is not None:
        assert result['averageFPS']>=args.min_fps, result
    browser.close()
