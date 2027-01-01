// Exercise an uninstrumented production build. Tap the Web Audio master
// feeding the actual destination, downstream of narration AND game sound.
// Use --site for the hosted build. For local builds check the exact files
// referenced by the offline edition, including the optional media script.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {chromium} from 'playwright'
import {join,extname} from 'node:path'

const hosted=process.argv.includes('--site')
const root=fileURLToPath(new URL(hosted?'../dist/':'../',import.meta.url))
const paired=!hosted&&(await readFile(join(root,'index.html'),'utf8')).includes('src="./commander-media.js?')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--disable-dev-shm-usage','--autoplay-policy=document-user-activation-required']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[],assets=new Set()
  page.on('pageerror',e=>errors.push(e.message))
  const mime={'.js':'text/javascript','.html':'text/html','.mp3':'audio/mpeg','.jpg':'image/jpeg','.webp':'image/webp'}
  await page.route('https://ridgeline.test/**',route=>{
    const name=new URL(route.request().url()).pathname.slice(1)||'index.html'
    assets.add(name)
    return route.fulfill({path:join(root,name),contentType:mime[extname(name)]})
  })
  await page.addInitScript(()=>{
    const connect=AudioNode.prototype.connect
    AudioNode.prototype.connect=function(dest,...args){
      if(dest===this.context.destination&&!window.meter){
        window.output=this.context
        const tap=window.meter=output.createAnalyser()
        tap.fftSize=32768
        connect.call(this,tap)
        const samples=new Float32Array(tap.fftSize)
        window.rms=()=>{
          tap.getFloatTimeDomainData(samples)
          return Math.sqrt(samples.reduce((s,v)=>s+v*v,0)/samples.length)
        }
      }
      return connect.call(this,dest,...args)
    }
    window.range=(el,value)=>{
      el.value=value
      el.dispatchEvent(new Event('input',{bubbles:true}))
    }
    if(location.search==='?blocked')window.addEventListener('load',()=>{
      // Emulate a controller activation before a qualifying browser gesture.
      document.querySelector('[data-do=campaign]').click()
      // Playwright evaluation can itself count as a user activation.
      // Capture the blocked state in the document before querying it.
      const task=setInterval(()=>{
        const seek=document.querySelector('.gc-seek:enabled')
        if(!seek)return
        clearInterval(task)
        console.log('Autoplay '+JSON.stringify([output.state,+seek.value,navigator.userActivation.hasBeenActive]))
      },100)
    })
  })
  const js=(fn,arg)=>page.evaluate(fn,arg)
  const wait=fn=>page.waitForFunction(fn,null,{polling:50,timeout:60000})
  const button=id=>page.locator('[data-do='+id+']')
  const seek=page.locator('.gc-seek')
  const jump=value=>seek.evaluate((el,v)=>range(el,v),value)
  const press=async id=>{
    if(id.startsWith('gc-'))await page.mouse.move(25,25)
    await button(id).click()
    await page.mouse.move(50,50)
  }
  const level=async()=>{
    // Replay an identical passage. Sample a peak of overlapping 0.7 s
    // windows to avoid comparing two different syllables or silent gaps.
    await jump(3)
    return js(async()=>{
      const end=output.currentTime+1.95
      let peak=0
      while(output.currentTime<end){
        await new Promise(resolve=>setTimeout(resolve,30))
        if(output.currentTime>end-.78)peak=Math.max(peak,rms())
      }
      return peak
    })
  }
  const start=async()=>{
    await press('campaign')
    await wait(()=>!document.querySelector('.gc-seek')?.disabled&&window.output?.state==='running')
  }
  // Start in a clean tab, before any gesture can unlock this origin.
  const blocked=page.waitForEvent('console',m=>m.text().startsWith('Autoplay '))
  await page.goto('https://ridgeline.test/?blocked')
  assert.deepEqual(JSON.parse((await blocked).text().slice(9)),['suspended',0,false])
  assert.ok(await page.locator('.gc-film-state').isVisible())
  await press('gc-play')
  await wait(()=>output.state==='running'&&rms()>.025)
  await press('gc-skip')
  await page.goto('https://ridgeline.test/')
  assert.match(await page.title(),/Ghost Commander/)
  assert.deepEqual(await page.locator('.menu-list button').evaluateAll(buttons=>buttons.map(b=>b.dataset.do)),
    ['campaign','solo','online','setup','editor','layout','settings'])
  await start()
  assert.equal(await page.locator('.gc-volume').inputValue(),'72')
  const normal=await level()
  assert.ok(normal>.025,'No narration at the destination')
  await page.locator('.gc-volume').evaluate(el=>range(el,36))
  const half=await level()
  assert.ok(half/normal>.42&&half/normal<.58,'Gain ratio '+half/normal)
  await press('gc-mute')
  const muted=await level()
  assert.ok(muted<.00001,'Muted output '+muted)
  await press('gc-mute')
  const restored=await level()
  assert.ok(Math.abs(restored/half-1)<.2)
  await press('gc-play')
  // A paused scrub must not unpause the film.
  const rect=await seek.boundingBox()
  const drag=async fraction=>{
    const y=rect.y+rect.height/2
    await page.mouse.move(rect.x+rect.width*.1,y)
    await page.mouse.down()
    await page.mouse.move(rect.x+rect.width*fraction,y,{steps:5})
    await page.mouse.up()
  }
  await drag(.4)
  const paused=await seek.inputValue()
  assert.ok(+paused>59&&+paused<62)
  await page.waitForTimeout(950)
  assert.equal(await seek.inputValue(),paused)
  assert.ok(await js(()=>rms()<.00001))
  assert.equal(await button('gc-play').getAttribute('aria-label'),'Play introduction')
  await wait(()=>[...document.querySelectorAll('.gc-frames img')].every(i=>i.complete&&i.naturalWidth>=1600))
  const scenes=[[6,'origins'],[22,'industry'],[40,'maksim'],[60,'power'],[81,'resistance'],
    [99,'deployment'],[108,'title'],[123,'orders'],[11,'origins']]
  for(const [t,id] of scenes){
    await jump(t)
    const visible=await js(()=>[...document.querySelectorAll('[data-scene]:not([hidden])')].map(e=>e.dataset.scene))
    assert.deepEqual(visible,[id])
    assert.equal(await page.locator('#radio-caption').isVisible(),false)
    assert.equal((await page.locator('.gc-frames').innerText()).replace(/\s+/g,' ').trim().toLowerCase(),
      id==='title'?'ghost commander':'')
  }
  const pic=page.locator('[data-scene=origins]')
  const transform=await pic.evaluate(el=>el.style.transform)
  await page.waitForTimeout(330)
  assert.equal(await pic.evaluate(el=>el.style.transform),transform)
  await page.keyboard.press('ArrowRight')
  assert.equal(+await seek.inputValue(),16)
  await page.keyboard.press('Space')
  await wait(()=>+document.querySelector('.gc-seek').value>18.3)
  assert.ok(await page.locator('[data-scene=industry]').isVisible())
  await wait(()=>rms()>.012)
  await wait(()=>document.querySelector('.gc-film').classList.contains('quiet'))
  await page.mouse.move(40,60)
  await drag(.65)
  const scrubbed=+await seek.inputValue()
  assert.ok(scrubbed>96&&scrubbed<102)
  await wait(()=>+document.querySelector('.gc-seek').value>102)
  await jump(149.4)
  await wait(()=>document.querySelector('#app').dataset.screen==='campaign')
  assert.equal(await page.locator('.gc-country').count(),2)
  await page.waitForTimeout(1150)
  const ambient=await js(()=>rms())
  assert.ok(ambient>.0001&&ambient<.025,'Ambience was not restored: '+ambient)
  await press('gc-replay')
  await wait(()=>document.querySelector('.gc-seek:enabled'))
  const replay=await level()
  assert.ok(Math.abs(replay/normal-1)<.2,'Unexpected replay level')
  await press('gc-skip')
  await press('gc-replay')
  await page.keyboard.press('Escape')
  await page.waitForTimeout(1300)
  assert.ok(await js(()=>rms()<.025))
  assert.equal(await page.locator('.gc-country').count(),2)
  console.log('Master output RMS', {normal,half,muted,restored,ambient,replay})
  if(hosted){
    for(const name of ['commander.js','assets/briefing.mp3','assets/deployment.jpg','assets/origins.jpg'])
      assert.ok(assets.has(name),name+' was not loaded')
  }else assert.deepEqual([...assets],paired?['index.html','commander-media.js']:['index.html'])
  await press('back')
  await press('mute')
  await start()
  await page.waitForTimeout(1500)
  assert.ok(await js(()=>rms()<.00001))
  await press('gc-mute')
  await wait(()=>rms()>.02)
  await press('gc-skip')
  await page.waitForTimeout(1150)
  assert.ok(await js(()=>rms()<.00001))
  if(hosted){
    // A failed local asset request offers recovery without a page reload.
    // A retry must honor the user's gesture and preserve game settings.
    await press('back')
    await press('mute')
    await page.route('**/assets/briefing.mp3',r=>r.fulfill({status:503,body:''}),{times:1})
    await press('campaign')
    await wait(()=>document.querySelector('.gc-film-state')?.textContent.includes('retry'))
    assert.ok(await seek.isDisabled())
    // Keep the pointer still past the usual hide interval. The controls
    // should still be visible when the audio becomes playable.
    await page.route('**/assets/briefing.mp3',async route=>{
      await page.waitForTimeout(3000)
      await route.fulfill({path:join(root,'assets/briefing.mp3'),contentType:'audio/mpeg'})
    },{times:1})
    await press('gc-play')
    await wait(()=>rms()>.025&&!document.querySelector('.gc-seek').disabled)
    assert.equal(await js(()=>document.querySelector('.gc-film').classList.contains('quiet')),false)
    await button('gc-skip').click({timeout:5000})
    // Close while a second request is still outstanding. A late response
    // must not start the old recording on top of a replay or the map.
    let finish
    const pending=new Promise(resolve=>{finish=resolve})
    const requested=page.waitForRequest('**/assets/briefing.mp3')
    await page.route('**/assets/briefing.mp3',async route=>{
      await pending
      await route.fulfill({path:join(root,'assets/briefing.mp3'),contentType:'audio/mpeg'}).catch(()=>{})
    },{times:1})
    try{
      await press('gc-replay')
      await requested
      await press('gc-skip')
    }finally{finish()}
    await page.waitForTimeout(1650)
    assert.equal(await page.locator('.gc-country').count(),2)
    assert.ok(await js(()=>rms()<.025))
    // With a stacked portrait map, tapping a country should bring its
    // full list of operations on screen. The short landscape layout
    // should retain the title, settings, seek controls and map.
    const inView=selector=>page.locator(selector).evaluate(el=>{
      const b=el.getBoundingClientRect()
      return b.top>=-1&&b.left>=-1&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1
    })
    await page.setViewportSize({width:320,height:568})
    await page.locator('button[data-country=ROU]').click()
    assert.equal(await page.locator('.gc-mission').count(),3)
    assert.ok(await inView('.gc-orders'))
    await press('back')
    await page.setViewportSize({width:568,height:320})
    assert.ok(await inView('.overline')&&await inView('.menu-list'))
    await start()
    assert.ok(await inView('.gc-seek')&&await inView('.gc-skip'))
    await press('gc-skip')
    await press('gc-europe')
    assert.ok(await inView('.gc-orders')&&await inView('.gc-countries'))
  }
  assert.deepEqual(errors,[])
  console.log(hosted?'Hosted':'Standalone','campaign sound, seeking, frames, title, completion, autoplay and mute isolation passed.')
}finally{await browser.close()}
