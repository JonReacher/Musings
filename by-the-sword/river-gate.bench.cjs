// Run against one served build at a time. Same career, seed, route and control
// trace on either side of proficiency. Never run against a player's profile.
const { chromium } = require('playwright')
const { career, workshopUrl, openForge } = require('./career-fixture.cjs')
const assert = require('node:assert/strict')

async function attempt() {
  const get = selector => document.querySelector(selector)
  const wait = ms => new Promise(done => setTimeout(done,ms))
  const click = (button, timeStamp) => {
    const event = new MouseEvent('click', {bubbles:true})
    Object.defineProperty(event,'timeStamp',{value:timeStamp})
    button.dispatchEvent(event)
  }
  const read = () => JSON.parse(localStorage.getItem('makers-career-v2')).shop
  // Let the gauges run between inputs. Apply exact control times even when a
  // timer fires late, so scheduler noise never changes the recorded trace.
  let now = performance.now()
  function at(time, button) {
    performance.now = () => time
    try { click(button,time) } finally { delete performance.now }
  }
  measure('hammer')
  at(now,get('#makeA'))
  for (const zone of document.querySelectorAll('#anvil .zones button')) {
    zone.click()
    for(let n=0;n<2;n++) {
      await wait(600)
      at(now += 600,get('#anvil .primary'))
    }
  }
  measure()
  get('#anvil .accept').click()
  const heat = get('#heat .primary')
  measure('heat')
  now = performance.now()
  click(heat,now)
  await wait(3760)
  click(heat,now+3760)
  measure()
  heat.click()
  const wheel = get('#grind')
  const half = read().pending[0].challenges.grind.timing ? 1600 : 1800
  function key(key,ms=0,type='keydown') {
    const e = new KeyboardEvent(type,{key,bubbles:true,cancelable:true})
    Object.defineProperty(e,'timeStamp',{value:now+ms})
    wheel.dispatchEvent(e)
  }
  for (let i=0;i<3;i++) {
    now = performance.now()
    for (let k=0;k<(i===2?4:3);k++) key(i===1?'ArrowLeft':'ArrowRight')
    measure('grind')
    key(' ')
    await wait(half/2)
    key(i===1?'ArrowRight':'ArrowLeft',half/2)
    await wait(half/2)
    key(' ',half,'keyup')
    measure()
  }
  wheel.querySelector('.accept').click()
  const shop = read()
  return {scores:Object.values(shop.items[0].results).map(r=>r.score),
    stamina:shop.stamina, minute:shop.shift.minute, frames:window.intervals}
}

;(async () => {
  const browser = await chromium.launch({
    headless:process.env.HEADED !== '1',
    executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args:['--enable-unsafe-swiftshader','--no-sandbox'],
  })
  try {
    const p = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1})
    p.setDefaultTimeout(120000)
    p.on('pageerror',console.error)
    const state = career()
    Object.assign(state, {version:14,count:1,skill:1})
    Object.assign(state.shop,{xp:120,end:2,serial:4,items:[0,0,3,3].map((type,i)=>({
      type,id:i+1,m:16,initials:'',parts:[1,1,1,1],tier:1,quality:'Common',
      name:type?'Common Dagger':'Common Sword',value:20+i,f:0,
    }))})
    await p.addInitScript(s=>{
      localStorage.setItem('makers-workshop-graphics','low')
      localStorage.setItem('makers-career-v2',JSON.stringify(s))
      let seed=10
      Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
      window.intervals={walk:[],hammer:[],heat:[],grind:[]}
      let phase,last
      window.measure=name=>{phase=name;last=undefined}
      function frame(t) {
        if (phase && !document.hidden) {
          if(last!=null) window.intervals[phase].push(t-last)
          last=t
        } else last=undefined
        requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
      const clear=WebGL2RenderingContext.prototype.clear
      WebGL2RenderingContext.prototype.clear=function(mask) {
        if(this.canvas.id==='walkCanvas' && !window.firstFrame) {
          window.firstFrame = -1
          requestAnimationFrame(()=>window.firstFrame=performance.now())
        }
        return clear.call(this,mask)
      }
    },state)
    console.log(browser.version(),workshopUrl())
    const runs=[]
    for (let i=0;i<4;i++) {
      await p.goto(workshopUrl())
      await p.waitForFunction(()=>window.firstFrame>0)
      const start = await p.evaluate(()=>{
        const gl=document.querySelector('#walkCanvas').getContext('webgl2')
        const assets=performance.getEntriesByType('resource')
        return {ms:Math.round(window.firstFrame),gpu:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),
          buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],bytes:assets.reduce((sum,a)=>sum+a.transferSize,0),
          unexpected:assets.filter(a=>/portraits|kingdoms|castle|cave/.test(a.name)).map(a=>a.name)}
      })
      console.log(i,start)
      assert.deepEqual(start.unexpected,[])
      for (const [id,station] of [['2',2],['3',3],['Display',12]]) {
        await p.evaluate(id=>{
          if(!document.querySelector('#shop.reading')) document.querySelector('#log').click()
          else document.querySelector('.deskNav button').click()
          measure('walk')
          document.querySelector('#visit'+id).click()
        },id)
        await p.waitForFunction(n=>{
          if(document.querySelector('#shop.reading')?.dataset.station!==String(n)) return false
          measure()
          return true
        },station)
      }
      await p.evaluate(()=>document.querySelector('.deskNav button').click())
      await openForge(p)
      for(let slot=0;slot<4;slot++) await p.locator('[data-pattern="1"]').evaluate(b=>b.click())
      const {frames,...result} = await p.evaluate(attempt)
      console.log(i,result,stats(frames))
      assert.deepEqual(result,{scores:[100,100,100],stamina:process.env.LEGACY_FORGE === '1' ? 60 : 20,minute:690})
      runs.push(frames)
    }
    console.log('Warm',stats(Object.fromEntries(Object.keys(runs[0]).map(k=>[k,runs.slice(1).flatMap(r=>r[k])]))))
  } finally { await browser.close() }
})()

function stats(frames) {
  return Object.fromEntries(Object.entries(frames).map(([k,list])=>{
    const sorted=list.slice().sort((a,b)=>a-b)
    return [k,{samples:list.length,p95:+sorted[Math.ceil(list.length*.95)-1]?.toFixed(1),over100:list.filter(x=>x>100).length}]
  }))
}
