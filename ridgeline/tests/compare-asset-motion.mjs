// Replay battlefield routes with the normal browser clock and adaptive
// resolution. Unlike profile-battlefields, the number of rendered frames varies.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {parseArgs} from 'node:util'
import {chromium} from 'playwright'
import {battlefield,cases,command,operations,landscapes} from './battlefield-scenarios.mjs'

const {values:opt}=parseArgs({options:{
  scenes:{type:'string',default:cases.join(',')},
  repeat:{type:'string',default:'2'},
  out:{type:'string',default:'reports/asset-motion'}
}})
const repeat=Number(opt.repeat),scenes=opt.scenes.split(',')
if(!Number.isSafeInteger(repeat)||repeat<1)throw Error('Use a positive number of pairs')
const choices=[...cases,...operations,...landscapes]
if(!scenes.every(k=>choices.includes(k))||new Set(scenes).size!==scenes.length)throw Error('Choose from '+choices.join(', '))
const html=readFileSync(new URL('fixture.html',import.meta.url),'utf8')
const fixture=createHash('sha256').update(html).digest('hex')
const url='https://field.test/'
const viewport={width:1920,height:1080}
const steps=300,warmup=40,cores=4
mkdirSync(opt.out,{recursive:true})

async function sample(browser,scene,tier){
  const page=await browser.newPage({viewport,offline:true,deviceScaleFactor:1})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message.slice(0,300)))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))})
  page.setDefaultTimeout(90000)
  const cdp=await page.context().newCDPSession(page)
  await cdp.send('Emulation.setHardwareConcurrencyOverride',{hardwareConcurrency:cores})
  await page.route('**/*',r=>r.request().url()===url?r.fulfill({body:html,contentType:'text/html;charset=utf-8',
    headers:{'Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp'}}):r.abort())
  await page.addInitScript(()=>{
    // Hold the game's first request until the scene and worker have warmed up.
    globalThis.nativeFrame=requestAnimationFrame
    globalThis.requestAnimationFrame=()=>0
    let seed=5830147
    Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  })
  await page.goto(url)
  const inputs=Array.from({length:steps},(_,i)=>[command(scene.id,i),command(scene.id,i,1)])
  const record=await page.evaluate(async({scene,inputs,tier,warmup})=>{
    const g=testGame
    let index=0
    g.input.unlocked=true
    Object.assign(g.settings,{backend:'cpu',adaptive:true,quality:'native',assetQuality:tier,
      motion:true,fov:67,mute:true,windSpeed:0,windDirection:0})
    g.input.sample=()=>({...inputs[Math.min(index,inputs.length-1)][0]})
    function deploy(){
      g.start(scene.map,0,scene.coop,'regular',undefined,scene.night)
      if(g.screen!=='game'||g.view.env.assetQuality!==tier)throw Error('Deployment failed')
    }
    async function ready(predicate,label){
      const limit=performance.now()+60000
      while(!predicate()){
        if(performance.now()>limit)throw Error('Did not initialize '+label)
        await new Promise(res=>setTimeout(res,30))
      }
    }
    deploy()
    const v=g.view,e=v.env,r=v.renderer
    if(!r.software||!r.simd)throw Error('This comparison requires WebAssembly SIMD')
    await ready(()=>e.surface.userData.ready&&e.uniforms.fieldAtlas.value.userData.ready&&
      e.cover.pines.material.uniforms.map.value.image?.width&&e.terrain.material.uniforms.ground.value.image?.width&&
      e.sky.material.uniforms.skyMap.value.image?.width&&document.fonts.status==='loaded','textures')
    await v.render(0,g.input.sample(),0,0,1,true)
    await ready(()=>r.background?.ready,'scenery worker')
    for(index=0;index<warmup;index++){
      if(scene.coop)g.sim.inputs[1]={...inputs[index][1]}
      await g.update(1/30,1/30)
    }
    // Give a late warm-up reply a chance to return its buffers before
    // measuring. A closed worker or a delay on the timed route still fails.
    await ready(()=>r.background?.ready||r.background?.closed,'scenery worker after warm-up')
    index=0
    v.budget.reset()
    deploy()
    if(v!==g.view||v.env!==e||v.canvas.width!==896||v.canvas.height!==504)
      throw Error('Scene or starting resolution changed')
    const sim=g.sim,step=sim.step,update=g.update,loop=g.loop
    // Several simulation steps may share a frame. Supply fresh commands
    // to both leaders per tick and cap the final update at the route end.
    sim.step=function(dt){
      sim.inputs[0]={...inputs[index][0]}
      if(scene.coop)sim.inputs[1]={...inputs[index][1]}
      if(inputs[index][0].interact)sim.interact(0)
      step.call(sim,dt)
      index++
    }
    g.update=function(dt,elapsed){
      return update.call(g,Math.min(dt,(inputs.length-index)/30-g.acc+1e-9),elapsed)
    }
    const frames=[]
    await new Promise((resolve,reject)=>{
      const deadline=setTimeout(()=>reject(Error('Route stalled on step '+index)),60000)
      globalThis.requestAnimationFrame=globalThis.nativeFrame
      let last=null
      g.loop=function(t){
        try{
          const issue=document.hidden?'page hidden':sim.status!=='live'?'mission '+sim.status:
            g.screen!=='game'?'screen '+g.screen:v.renderer!==r?'renderer changed':
            r.background?.closed?'scenery worker stopped':!r.background?.ready?'scenery worker delayed':null
          if(issue)throw Error(scene.id+' '+tier+' on step '+index+' — '+issue)
          if(last!==null)frames.push({step:index,ms:t-last,work:v.drawMs,
            width:v.canvas.width,height:v.canvas.height,parallel:!!r.parallelFrame})
          if(index===inputs.length){
            clearTimeout(deadline)
            resolve()
            return
          }
          last=t
          loop.call(g,t)
        }catch(e){clearTimeout(deadline);reject(e)}
      }
      g.last=performance.now()
      requestAnimationFrame(()=>g.loop(performance.now()))
    })
    return {frames,final:{time:sim.time,status:sim.status,stats:{...sim.stats},rounds:sim.rounds.length,
      ...(sim.operation?{operation:{seed:sim.operation.seed,stage:sim.operation.stage+1,visibility:sim.operation.visibility,
        bonus:sim.operation.bonus,arrivals:sim.guards.map(u=>!u.waiting)}}:{}),
      actors:sim.units.map(u=>[u.x,u.z,u.yaw,u.hp,u.alert,u.mode,u.ammo,u.dead])}}
  },{scene,inputs,tier,warmup})
  assert.deepEqual(errors,[])
  assert.equal(record.frames.at(-1).step,steps)
  if(operations.includes(scene.id)){
    assert.equal(record.final.operation.seed,scene.map.deployment.seed)
    assert.equal(record.final.operation.stage,2,'Missed the search or the stage change')
  }
  return record
}
const round=x=>Number(x.toFixed(3))
function summarize(frames){
  const ms=frames.map(x=>x.ms).sort((a,b)=>a-b)
  const median=frames.slice().sort((a,b)=>a.width-b.width)[frames.length>>1]
  const duration=ms.reduce((a,b)=>a+b)
  return {fps:round(1000*ms.length/duration),p95:round(ms[Math.ceil(ms.length*.95)-1]),
    buffer:median.width+' × '+median.height,frames:ms.length,parallel:frames.filter(x=>x.parallel).length,
    seconds:round(duration/1000)}
}
for(const id of scenes){
  let reference
  const scene=battlefield(id),rows=[]
  for(let i=1;i<=repeat;i++)for(const tier of i%2?['basic','high']:['high','basic']){
    const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',
      args:['--disable-dev-shm-usage']})
    try{
      const {frames,final}=await sample(browser,scene,tier)
      reference??=final
      assert.deepEqual(final,reference,'Simulation diverged on '+id)
      const summary=summarize(frames)
      const report={id,tier,run:i,fixture,browser:browser.version(),viewport,cores,steps,warmup,summary,final,frames}
      writeFileSync(join(opt.out,[id,tier,i].join('-')+'.json'),JSON.stringify(report,null,2)+'\n')
      console.log(id,tier,i,summary.fps,'FPS at',summary.buffer,'median,',summary.p95,'ms p95')
      rows.push({tier,run:i,...summary})
    }finally{await browser.close()}
  }
  console.table(rows)
}
