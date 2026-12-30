// Measure completed frames through the same profile recorder as Studio playtest.
// npm run build:qa, then node tests/cinder-profile.mjs [path-to-map ...]
import {readFile} from 'node:fs/promises'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'

const files=process.argv.slice(2)
if(!files.length)files.push('../ghost-studio/examples/cinder-lane.json','missions/cinder-inferno.json')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
  args:['--enable-precise-memory-info','--disable-dev-shm-usage']})
try{
  for(const file of files){
    const map=JSON.parse(await readFile(file))
    const page=await browser.newPage({viewport:{width:1280,height:720}})
    const errors=[]
    page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
    await page.addInitScript(()=>{
      localStorage['ridgeline.options']=JSON.stringify({quality:'low',assetQuality:'basic',backend:'cpu',mute:false})
    })
    const url='https://cinder.test/'
    await page.route(url,r=>r.fulfill({path:'tests/fixture.html',contentType:'text/html'}))
    await page.goto(url)
    await page.mouse.click(8,8)
    await page.evaluate(map=>{
      testGame.playtest=true
      testGame.start(map)
    },map)
    await page.waitForFunction(n=>testGame.bench.play?.frames.length>=n,Number(process.env.FRAMES||100),{timeout:180000})
    const data=await page.evaluate(()=>{
      const {sim:s,bench:b,view:v}=testGame,r=b.play.report()
      return {name:s.map.name,load:b.startup.firstDeployToDrawMs,seconds:s.time,
        infantry:s.combatants.filter(u=>u.hp>0).length,vehicles:s.battlefield?.vehicles.filter(u=>u.hp&&u.active).length||0,
        fps:r.averageFPS,p95:r.p95FrameMs,p99:r.p99FrameMs,calls:r.drawCalls.median,
        size:[v.canvas.width,v.canvas.height],heapMiB:Math.round(performance.memory.usedJSHeapSize/1048576)}
    })
    assert.deepEqual(errors,[])
    console.log(JSON.stringify(data))
    await page.close()
  }
}finally{await browser.close()}
