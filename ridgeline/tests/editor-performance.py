"""Run after node build.mjs --qa. Use --baseline FILE for a pre-update QA build.

Eight input samples per animation frame stress the editor's actual handlers.
Report real frame intervals and synchronous input dispatch costs separately.
Only correctness and paint counts are assertions, independent of host speed.
"""
import argparse
import json
import os
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright

TESTS = Path(__file__).resolve().parent
parser = argparse.ArgumentParser()
parser.add_argument("--baseline", type=Path)
parser.add_argument("--frames", type=int, default=45)
args = parser.parse_args()
if args.frames < 20:
    parser.error("Use at least 20 frames to sample every metre of the brush stroke.")
fixture = args.baseline or TESTS / "fixture.html"
mission = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import {stressMap} from './stress-map.js'; console.log(JSON.stringify(stressMap()))"
], cwd=TESTS))

SCRIPT = """async ({frames,baseline}) => {
  const g = testGame, out = {}, frame = () => new Promise(requestAnimationFrame)
  const assert = (ok, msg) => {if (!ok) throw Error(msg)}
  const median = a => +a.toSorted((x,y) => x-y)[Math.floor(a.length/2)].toFixed(3)
  g.settings.mute = true
  await document.fonts.ready
  const started=performance.now()
  g.visit('editor')
  out.openMs = +(performance.now()-started).toFixed(2)
  const e=g.editor, original=e.map, draft=()=>JSON.parse(localStorage.getItem('ridgeline.editorDraft'))
  const exact=(a,b) => JSON.stringify(a)===JSON.stringify(b)
  assert(original.items.length===640&&e.status.ok,'invalid fixture')
  await document.fonts.ready
  await frame();await frame()
  const r=e.frame.getBoundingClientRect(), event=(u,v)=>({
    clientX:r.left+r.width*u, clientY:r.top+r.height*v, preventDefault(){}
  })
  const point=(x,z)=>event((x+80)/160,(z+80)/160)
  let paints=0
  const chartDraw=e.chart.draw.bind(e.chart)
  e.chart.draw = options => {paints++;chartDraw(options)}
  async function run(label, dispatch){
    const deltas=[], costs=[], perFrame=8
    let t=await frame(),expectedPaints=0
    paints=0
    for(let i=0;i<frames;i++){
      const start=performance.now()
      for(let j=0;j<perFrame;j++){
        const sample=i*perFrame+j
        dispatch(sample/(frames*perFrame-1),sample)
      }
      costs.push(performance.now()-start)
      // At high sample counts a drag may spend its first frame below the
      // click-to-move threshold, with no visible preview yet.
      if(label==='brush'||label==='move'&&e.drag.moved)expectedPaints++
      const next=await frame()
      deltas.push(next-t)
      t=next
    }
    const fps=1000*frames/deltas.reduce((sum,x)=>sum+x,0)
    out[label]={frames,events:frames*perFrame,paints,fps:+fps.toFixed(2),dispatchMs:median(costs),
      p95FrameMs:+deltas.sort((a,b)=>a-b)[Math.ceil(frames*.95)-1].toFixed(2)}
    if(!baseline)assert(paints===expectedPaints,label+' painted '+paints+' times, expected '+expectedPaints)
  }
  await run('hover',f=>e.dragged(point(-74+148*f,Math.sin(9*f)*48)))
  e.dragged(point(-75,-65));await frame()
  assert(e.canvas.dataset.hover==='move','stale hover marker')
  e.begin({x:-75,z:-65})
  assert(e.selection==='patrol','patrol selection')
  await run('move',f=>e.dragged(point(-75+35*f,-65+32*f)))
  e.up({...point(-40,-33),pointerId:1})
  assert(e.map.items[4].x===-40&&e.map.items[4].z===-33,'dropped drag endpoint '+JSON.stringify(e.map.items[4]))
  e.doHistory('undo')
  assert(exact(e.map,original),'drag undo')
  e.zoomAt(1.6)
  const middle=event(.5,.5)
  e.down({...middle,button:2,pointerId:1})
  await run('pan',f=>e.dragged(event(.5+.2*Math.sin(f*6.28),.5-.18*f)))
  e.up({...middle,pointerId:1})
  assert(e.vz>.45,'missing pan')
  e.zoomAt(1)
  // Six wheel ticks each way keep the scale changing between frames.
  let zoomed=false
  await run('zoom',(_,sample)=>{
    e.canvas.dispatchEvent(new WheelEvent('wheel',{
      ...event(.4,.45),deltaY:sample%12<6?-1:1,bubbles:true,cancelable:true
    }))
    if(e.zoom>1)zoomed=true
  })
  assert(zoomed&&e.cursor.x===-16&&e.cursor.z===-8,'zoom anchor drifted')
  e.zoomAt(1)
  e.canvas.focus()
  e.begin({x:-75,z:-65});e.finish()
  const nudges=[]
  for(let i=0;i<10;i++){
    const start=performance.now()
    e.key({code:i%2?'ArrowLeft':'ArrowRight',preventDefault(){}})
    nudges.push(performance.now()-start)
    assert(e.map.items[4].x===(i%2?-75:-74),'missed keyboard edit')
  }
  out.nudgeMs=median(nudges)
  e.replace({...original,items:original.items.slice(0,-64)})
  e.choose('fir')
  e.begin({x:-72,z:72})
  await run('brush',f=>e.dragged(point(-72+144*f,72)))
  e.up({...point(76,72),pointerId:1})
  const stroke=e.map.items.slice(-38)
  assert(stroke.every((o,i)=>o.k==='fir'&&o.x===-72+4*i&&o.z===72),'dropped brush points')
  assert(exact(draft(),e.map),'stale draft')
  e.doHistory('undo')
  assert(e.map.items.length===576,'brush undo')
  e.doHistory('redo')
  assert(exact(e.map.items.slice(-38),stroke),'brush redo')
  e.doHistory('undo');e.doHistory('undo')
  assert(exact(e.map,original),'history mismatch')
  if(!baseline){
    // The release sample must fill the last available object slot.
    e.replace({...original,items:original.items.slice(0,-5)})
    e.choose('fir')
    e.begin({x:0,z:72});e.dragged(point(12,72));e.canvas.onpointercancel()
    await frame()
    assert(!e.drag&&e.map.items.length===635&&exact(draft(),e.map),'cancelled stroke committed')
    e.begin({x:0,z:72})
    e.dragged({...point(12,72),getCoalescedEvents:()=>[4,8,12].map(x=>point(x,72))})
    e.up({...point(16,72),pointerId:1})
    assert(e.map.items.length===640&&exact(e.map.items.slice(-5).map(o=>o.x),[0,4,8,12,16]),'lost coalesced samples')
    e.doHistory('undo');e.doHistory('undo')
    assert(exact(e.map,original),'undo after coalesced stroke')
  }
  const saves=[]
  for(let n=0;n<5;n++){
    const start=performance.now()
    e.save('replace')
    saves.push(performance.now()-start)
  }
  out.saveMs=median(saves)
  assert(g.library.length===14&&exact(g.library[g.choice],original),'saved mission mismatch')
  const stored=()=>JSON.parse(localStorage.getItem('ridgeline.maps'))
  assert(exact(stored().at(-1),original),'stale save')
  // External storage changes still require validation and a failed write
  // must leave both the library and current draft intact.
  const external={...original,name:'Other tab'}
  localStorage.setItem('ridgeline.maps',JSON.stringify([...stored(),external,{}]))
  e.save('replace')
  assert(stored().length===14&&exact(stored().at(-1),external),'lost external save or accepted invalid map')
  const previous=stored(), write=Storage.prototype.setItem
  e.change(m=>{m.name='Quota test'})
  try{
    Storage.prototype.setItem=function(key,value){
      if(key==='ridgeline.maps')throw Error('quota')
      return write.call(this,key,value)
    }
    e.save('replace')
  }finally{Storage.prototype.setItem=write}
  assert(exact(stored(),previous)&&exact(g.library.slice(1),previous),'failed save changed library')
  assert(exact(draft(),e.map)&&e.map.name==='Quota test','failed save lost edits')
  e.doHistory('undo')
  const forget=()=>e.action('ed-forget',{dataset:{slot:g.library.length-1}})
  e.openList();forget()
  const modified=stored()
  modified.at(-1).name='External rename'
  localStorage.setItem('ridgeline.maps',JSON.stringify(modified))
  e.action('ed-confirm-delete')
  assert(exact(stored(),modified),'deleted changed mission')
  e.openList();forget();e.action('ed-confirm-delete');e.close()
  assert(stored().length===13&&exact(stored(),g.library.slice(1))&&exact(g.library[g.choice],original),'delete mismatch')
  e.choose('bush');e.dragged(point(12,3));g.back();g.visit('editor')
  await frame()
  assert(exact(g.editor.map,original),'stale pending paint')
  return out
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"), headless=True)
    tab = browser.new_page(viewport={"width": 1280, "height": 720})
    errors = []
    tab.on("pageerror", lambda e: errors.append(str(e)))
    tab.route("https://ridgeline.test/", lambda r:r.fulfill(content_type="text/html",body=fixture.read_text()))
    tab.add_init_script(f"""const m={json.dumps(mission)}
      localStorage.setItem('ridgeline.editorDraft',JSON.stringify(m))
      localStorage.setItem('ridgeline.maps',JSON.stringify(Array.from({{length:12}},(_,i)=>({{...m,name:'Saved '+i}}))))
    """)
    tab.goto("https://ridgeline.test/")
    tab.add_style_tag(content="*{animation:none!important;transition:none!important}")
    # Use real pointer capture for the start of the pan.
    tab.mouse.move(100,100)
    tab.mouse.down(button="right")
    print(json.dumps(tab.evaluate(SCRIPT, {"frames": args.frames, "baseline": bool(args.baseline)}), indent=2))
    tab.mouse.up(button="right")
    assert not errors, errors
    browser.close()
