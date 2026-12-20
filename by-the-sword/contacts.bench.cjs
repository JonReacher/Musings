// Development-only, fresh profile. Compare the first and last cycle after GC.
// CDP counters include all live documents. Texture counts cover WebGL only.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { career, workshopUrl } = require('./career-fixture.cjs')

;(async () => {
  const browser = await chromium.launch({
    headless:process.env.HEADED !== '1',
    executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox'],
  })
  try {
    const p = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1})
    const dev = await p.context().newCDPSession(p)
    await dev.send('Performance.enable')
    const state = career()
    Object.assign(state,{version:14,count:2,skill:2,archive:[
      {id:2,orderId:'letter-1',patronId:'mara',title:'Last Crossing',referral:true},
    ]})
    state.shop.xp=120
    await p.addInitScript(s=>{
      localStorage.setItem('makers-workshop-graphics','low')
      localStorage.setItem('makers-career-v2',JSON.stringify(s))
      window.stats={raf:0,textures:0,draws:0}
      const queue=new Set()
      const request=window.requestAnimationFrame.bind(window)
      const cancel=window.cancelAnimationFrame.bind(window)
      window.requestAnimationFrame=fn=>{
        const id=request(t=>{queue.delete(id);fn(t)})
        queue.add(id)
        return id
      }
      window.cancelAnimationFrame=id=>{queue.delete(id);cancel(id)}
      const gl=WebGL2RenderingContext.prototype
      const {clear,createTexture,deleteTexture}=gl
      gl.clear=function(mask){
        if(this.canvas.id==='walkCanvas') window.stats.draws++
        return clear.call(this,mask)
      }
      gl.createTexture=function(){window.stats.textures++;return createTexture.call(this)}
      gl.deleteTexture=function(t){if(t)window.stats.textures--;return deleteTexture.call(this,t)}
      window.counters=()=>({...window.stats,raf:queue.size,
        bytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0)})
    },state)
    await p.goto(workshopUrl())
    await p.waitForFunction(()=>window.stats.draws>1)
    await p.keyboard.press('j')
    // Avoid retaining closed sheets through ElementHandles returned by waitForSelector.
    await p.locator('#brief2').waitFor()
    const open = (selector,choice) => p.evaluate(async ([selector,choice])=>{
      const start=performance.now()
      document.querySelector(selector).click()
      await new Promise(requestAnimationFrame)
      const root=document.querySelector('.county div')?.shadowRoot ?? document
      const target=root.querySelector(choice)
      if(!target?.checkVisibility()||target.disabled) throw Error('Missing '+choice)
      return Math.round(performance.now()-start)
    },[selector,choice])
    const sample = async () => {
      // Allow the browser to retire detached atlas layers before collection.
      await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
      await dev.send('HeapProfiler.collectGarbage')
      const {metrics}=await dev.send('Performance.getMetrics')
      const {JSHeapUsedSize,JSEventListeners,Nodes}=Object.fromEntries(metrics.map(m=>[m.name,m.value]))
      return {...await p.evaluate(()=>window.counters()),JSEventListeners,Nodes,JSHeapUsedSize}
    }
    const results=[]
    const cycles=Number(process.env.CYCLES ?? 10)
    assert(Number.isInteger(cycles) && cycles >= 2)
    for(let i=1;i<=cycles;i++) {
      const iven=await open('#brief2','.conversation .primary')
      await p.locator('.conversation img').evaluate(el=>el.decode())
      const covered=async()=>{
        const before=await p.evaluate(()=>window.stats.draws)
        await p.waitForTimeout(1650) // longer than Performance mode's idle draw interval
        assert.equal(await p.evaluate(()=>window.stats.draws),before)
      }
      if(i===1) await covered()
      await p.keyboard.press('Escape')
      await p.locator('#brief2:focus').waitFor()
      const atlas=await open('#regionalMap','#atRest')
      if(i===1) await covered()
      await p.locator('[data-stop=woolford]').evaluate(b=>b.click())
      await p.locator('.couriers[open]').waitFor()
      await p.keyboard.press('Escape')
      await p.locator('.couriers[open]').waitFor({state:'detached'})
      await p.keyboard.press('Escape')
      await p.locator('#regionalMap:focus').waitFor()
      assert.equal(await p.locator('.county,.conversation').count(),0)
      const result={i,iven,atlas,...await sample()}
      console.log(JSON.stringify(result))
      results.push(result)
    }
    const warm = key=>results.slice(1).map(r=>r[key]).sort((a,b)=>a-b)[Math.floor((cycles-1)/2)]
    console.log('Median warm first choice in ms',warm('iven'),warm('atlas'))
    assert.equal(results.at(-1).raf,results[0].raf)
    assert.equal(results.at(-1).textures,results[0].textures)
    assert.equal(results.at(-1).JSEventListeners,results[0].JSEventListeners)
  } finally { await browser.close() }
})()
