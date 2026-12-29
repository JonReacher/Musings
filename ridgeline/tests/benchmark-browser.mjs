// Functional smoke check only. The fixture uses time jumps to test dropped
// frames and must never be used to report performance.
import {strict as assert} from 'node:assert'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

export async function checkBenchmark(html,shots=false){
  const {chromium}=createRequire(import.meta.url)('playwright')
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
  const origin='https://ridgeline.test'
  const errors=[]
  const click=(p,id)=>p.locator('[data-do="'+id+'"]').first().evaluate(b=>b.click())
  try{
    const p=await browser.newPage({viewport:{width:960,height:540}})
    p.on('pageerror',e=>errors.push(e.message))
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,140))})
    await p.route('**/*',r=>r.request().url()===origin+'/'?r.fulfill({contentType:'text/html',body:html}):r.abort())
    await p.addInitScript(()=>{
      const callbacks=[]
      window.requestAnimationFrame=fn=>callbacks.push(fn)
      window.stepFrame=t=>{for(const fn of callbacks.splice(0))fn(t)}
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async txt=>window.copied=txt}})
    })
    await p.goto(origin)
    await p.evaluate('document.fonts.ready')
    await p.evaluate("Object.assign(testGame.settings,{quality:'medium',backend:'cpu',adaptive:false,mute:true})")
    await click(p,'settings')
    await click(p,'bench-overlook')
    assert.equal(await p.evaluate('testGame.bench.mode'),'camera')
    await p.waitForTimeout(250)
    for(const id of ['overlook','detail','valley','sight']){
      await p.evaluate(id=>testGame.bench.camera(id,true),id)
      assert(await p.locator('#world').isVisible())
      assert(!await p.locator('#hud').isVisible())
      if(shots)await p.screenshot({path:'tests/benchmark-preview-'+id+'.png'})
    }
    // A soldier in the valley sits close to the detail threshold at 1080p.
    // Visiting a closer view first must not affect the pose or mesh.
    await p.setViewportSize({width:1920,height:1080})
    const [direct,viaChapel]=await p.evaluate(()=>{
      const {view,bench}=testGame
      view.settings.quality='native'
      const valley=()=>{
        bench.camera('valley',true)
        return view.people.filter(a=>a.root.visible).map(a=>[a.level,a.yaw,...a.palette])
      }
      const direct=valley()
      bench.camera('overlook',true)
      bench.camera('detail',true)
      const viaChapel=valley()
      view.settings.quality='medium'
      return [direct,viaChapel]
    })
    assert(direct.length)
    assert.deepEqual(viaChapel,direct)
    await p.setViewportSize({width:960,height:540})
    await p.keyboard.press('Escape')
    assert.equal(await p.evaluate('testGame.screen'),'settings')
    assert.equal(await p.evaluate('testGame.sim'),null)
    await click(p,'bench-run')
    await p.evaluate('stepFrame(1000)')
    await p.keyboard.press('F3')
    await p.evaluate('stepFrame(2400)')
    assert(await p.locator('#bench-diag').isVisible())
    assert.match(await p.locator('#bench-diag').textContent(),/Move\/aim .*Still/)
    await p.keyboard.press('F3')
    assert(!await p.locator('#bench-diag').isVisible())
    for(const at of [3700,5000,8800,19840,26700,34000,41000,50100,59000,65000]){
      await p.evaluate(at=>stepFrame(at),at)
      if(shots&&at===19840)await p.screenshot({path:'tests/benchmark-preview-running.png'})
    }
    assert.equal(await p.evaluate('testGame.bench.mode'),'results')
    await click(p,'bench-copy')
    const r=await p.evaluate('JSON.parse(copied)')
    assert.equal(r.assetQuality,'high')
    assert.equal(r.durationSeconds,60);assert.equal(r.missionResult.status,'won')
    assert.equal(r.framesAtLeast1s,r.frames)
    assert.match(await p.locator('.bench-report').textContent(),/Longest gap/)
    assert.match(await p.locator('.bench-report').textContent(),/960 × 540 median/)
    assert.match(await p.locator('.bench-report').textContent(),/Moving or aiming/)
    assert.equal(r.cameraActivity.movingOrAiming.frames+r.cameraActivity.still.frames,r.frames)
    assert(r.cameraActivity.movingOrAiming.frames>0)
    assert(r.missionResult.rescueAt>0&&r.missionResult.extractedAt>r.missionResult.rescueAt)
    assert(r.drawCalls.median>0&&r.triangles.median>0)
    assert(r.sceneMemory.every(m=>m.estimatedTextureMiB>0&&m.geometryBufferMiB>0))
    assert.equal(r.renderer.software,true)
    assert.equal(r.rendererFallback,null)
    assert.deepEqual(r.rendererSubmissions,[{api:r.renderer.api,frames:r.frames,medianPixels:960*540}])
    assert.equal(r.preset,'Balanced')
    assert.equal(r.requestedPreset,'Balanced')
    assert(!r.gpuFrameMs)
    assert.equal(r.startup.firstDeploySource,'camera')
    if(shots)await p.screenshot({path:'tests/benchmark-preview-results.png'})
    await click(p,'bench-run')
    await p.keyboard.press('Escape')
    assert.equal(await p.evaluate('testGame.screen'),'settings')
    assert.equal(await p.evaluate('testGame.sim'),null)
    await p.keyboard.press('Escape')
    assert.equal(await p.evaluate('testGame.screen'),'menu')
    assert.deepEqual(errors,[])
    console.log('Four cameras, F3, slow-frame simulation, release, extraction, clipboard report, stop and return passed.')
  }catch(e){console.log('Page errors',errors);throw e}
  finally{await browser.close()}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  await checkBenchmark(readFileSync(new URL('./fixture.html',import.meta.url),'utf8'))
