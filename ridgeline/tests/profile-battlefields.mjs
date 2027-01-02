// Headless Chromium, fixed game ticks. See ghost-studio/docs/PERFORMANCE.md.
import {chromium} from 'playwright'
import {build} from 'esbuild'
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {parseArgs} from 'node:util'
import {fileURLToPath} from 'node:url'
import {resolve,join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {once} from 'node:events'
import {arch,cpus,release,platform} from 'node:os'
import assert from 'node:assert/strict'
import {cases,operations,landscapes,mixed,battlefield,command} from './battlefield-scenarios.mjs'
import {ASSET_QUALITY,defaultAssets} from '../src/asset-quality.js'

const path=name=>fileURLToPath(new URL(name,import.meta.url))
const text=(value)=>({type:'string',default:value})
const flag={type:'boolean',default:false}
const {values:opt}=parseArgs({options:{
  backend:text('worker'),assets:text(defaultAssets),scenes:text(cases.join(',')),file:text(path('fixture.html')),
  width:text('960'),height:text('540'),frames:text('300'),warmup:text('40'),repeat:text('1'),
  out:text('reports/fields'),compare:text(''),pictures:text(''),diagnose:flag,swiftshader:flag
}})
const backends=opt.backend.split(','),scenes=opt.scenes.split(',')
const numbers=['width','height','frames','warmup','repeat']
for(const k of numbers){
  opt[k]=Number(opt[k])
  if(!Number.isSafeInteger(opt[k])||opt[k]<1)throw Error('Invalid '+k)
}
if(opt.frames<12||opt.width*opt.height>1920*1080)throw Error('Use 12 or more frames at up to 1080p')
if(!backends.every(k=>['worker','cpu','js','gpu'].includes(k)))throw Error('Use worker, cpu, js or gpu')
if(!Object.hasOwn(ASSET_QUALITY,opt.assets))throw Error('Use --assets basic or --assets high')
const choices=[...cases,...operations,...landscapes,...mixed]
if(!scenes.every(k=>choices.includes(k)))throw Error('Use '+choices.join(', '))
const pictures=new Set(opt.pictures?opt.pictures.split(',').map(Number):[])
for(const k of pictures){
  if(!Number.isInteger(k)||k<1||k>opt.frames||k%12&&k!==opt.frames)
    throw Error('Pictures must name one-based multiples of 12 or the last frame')
}
const digest=src=>createHash('sha256').update(src).digest('hex')
const file=resolve(opt.file)
const fixture=readFileSync(file)
const bundle=(await build({entryPoints:[path('profile-page.mjs')],format:'iife',bundle:true,write:false})).outputFiles[0].text
const revision=()=>{
  try{return execFileSync('git',['rev-parse','HEAD'],{cwd:resolve(file,'..'),encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}
  catch{return null}
}
const root=resolve(opt.out)
mkdirSync(root,{recursive:true})
const sum=a=>a.reduce((n,v)=>n+v,0)
const mean=a=>sum(a)/a.length
const round=n=>Number(n.toFixed(3))
function summarize(samples){
  const ms=samples.map(x=>x.ms).sort((a,b)=>a-b)
  const percentile=k=>ms[Math.ceil(ms.length*k)-1]
  const fps=1000/mean(ms),oneLow=1000/mean(ms.slice(-Math.ceil(ms.length/100)))
  const metrics=Object.fromEntries(Object.keys(samples[0]).map(k=>[k,round(mean(samples.map(s=>s[k])))]))
  return {...metrics,fps:round(fps),oneLow:round(oneLow),median:round(percentile(.5)),
    p95:round(percentile(.95)),p99:round(percentile(.99)),max:round(ms.at(-1))}
}
async function resources(cdp,browserCdp){
  const [heap,perf,processes]=await Promise.all([cdp.send('Runtime.getHeapUsage'),cdp.send('Performance.getMetrics'),
    browserCdp.send('SystemInfo.getProcessInfo')])
  const m=Object.fromEntries(perf.metrics.map(o=>[o.name,o.value]))
  const rss={}
  let cpu=0
  for(const {id,type,cpuTime} of processes.processInfo){
    cpu+=cpuTime
    try{
      const raw=readFileSync('/proc/'+id+'/status','utf8').match(/^VmRSS:\s+(\d+) kB/m)
      if(raw)rss[type]=(rss[type]||0)+Number(raw[1])*1024
    }catch{} // Optional, available for the local browser on Linux.
  }
  return {heap,rss,cpu,thread:m.ThreadTime,script:m.ScriptDuration,tasks:m.TaskDuration}
}
async function trace(cdp,name){
  const events=[]
  function count({value}){
    for(const e of value)if(e.name==='MajorGC'||e.name==='MinorGC')events.push(e)
  }
  cdp.on('Tracing.dataCollected',count)
  await cdp.send('Profiler.enable')
  await cdp.send('Profiler.setSamplingInterval',{interval:500})
  await cdp.send('Tracing.start',{categories:'v8,devtools.timeline,disabled-by-default-v8.gc',transferMode:'ReportEvents'})
  await cdp.send('Profiler.start')
  return async()=>{
    const {profile}=await cdp.send('Profiler.stop')
    const done=once(cdp,'Tracing.tracingComplete')
    await cdp.send('Tracing.end')
    await done
    cdp.off('Tracing.dataCollected',count)
    writeFileSync(join(root,name+'.cpuprofile'),JSON.stringify(profile))
    const gc=events.filter(e=>e.ph==='X'&&Number.isFinite(e.dur))
    const byName=new Map(),category=new Map(),sampledMs={}
    for(const n of profile.nodes){
      const f=n.callFrame
      const key=f.functionName||'(anonymous)'
      byName.set(key,(byName.get(key)||0)+(n.hitCount||0))
      const label=f.url.startsWith('wasm:')?'wasm':f.url.startsWith('https://battlefields.test/')?'js':
        key==='(garbage collector)'?'gc':key==='(idle)'?'idle':'other'
      category.set(n.id,label)
    }
    for(let i=0;i<profile.samples.length;i++){
      const key=category.get(profile.samples[i])
      sampledMs[key]=(sampledMs[key]||0)+profile.timeDeltas[i]/1000
    }
    return {sampledMs,gc:gc.length,major:gc.filter(e=>e.name==='MajorGC').length,gcMs:round(sum(gc.map(e=>e.dur))/1000),
      samples:profile.samples.length,top:[...byName].sort((a,b)=>b[1]-a[1]).slice(0,35)}
  }
}

async function measure(browser,scene,backend,name){
  const {width,height,warmup,frames,diagnose}=opt
  const browserCdp=await browser.newBrowserCDPSession()
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1})
  const cdp=await page.context().newCDPSession(page)
  const errors=[]
  page.setDefaultTimeout(120000)
  const url='https://battlefields.test/'
  await page.route('**/*',r=>r.request().url()===url?r.fulfill({body:fixture,contentType:'text/html',
    headers:{'Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp'}}):r.abort())
  page.on('pageerror',e=>errors.push(e.message.slice(0,300)))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))})
  await cdp.send('Performance.enable')
  await cdp.send('Emulation.setHardwareConcurrencyOverride',{hardwareConcurrency:backend==='worker'?4:2})
  await page.addInitScript(backend=>{
    window.requestAnimationFrame=()=>0
    if(backend==='js')window.WebAssembly=undefined
    // Only test code, to stabilize cosmetic seeds in Three and the HUD.
    let seed=5830147
    Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  },backend)
  await page.goto(url)
  await page.addScriptTag({content:bundle})
  const inputs=Array.from({length:Math.max(warmup,frames)},(_,i)=>[command(scene.id,i),command(scene.id,i,1)])
  const options={width,height,backend,warmup,frames,diagnose,assets:opt.assets}
  const cold=await resources(cdp,browserCdp)
  const loading=diagnose?await trace(cdp,name+'-deploy'):null
  await page.evaluate(args=>routeTest.start(args),{scene,inputs,options})
  await page.waitForFunction(`()=>{
    const e=testGame.view.env
    return e.surface?.userData.ready&&e.uniforms.fieldAtlas.value.userData.ready&&
      e.cover.pines.material.uniforms.map.value.image?.width&&
      e.terrain.material.uniforms.ground.value.image?.width&&
      e.sky.material.uniforms.skyMap.value.image?.width&&document.fonts.status==='loaded'
  }`,null,{polling:20})
  const startupProfile=loading?await loading():null
  const deployment=await page.evaluate(()=>routeTest.warm())
  const stop=diagnose?await trace(cdp,name):null
  const before=await resources(cdp,browserCdp)
  const captures=[]
  for(let i=0;i<frames;i+=12){
    const n=Math.min(frames-i,12)
    const capture=await page.evaluate(async({i,n,picture})=>{
      await routeTest.run(i,n,true)
      return routeTest.capture(picture)
    },{i,n,picture:pictures.has(i+n)})
    if(capture.image){
      writeFileSync(join(root,name+'-frame-'+(i+n)+'.png'),Buffer.from(capture.image,'base64'))
      delete capture.image
    }
    captures.push(capture)
  }
  const after=await resources(cdp,browserCdp)
  const profile=stop?await stop():null
  const record=await page.evaluate(()=>routeTest.finish())
  assert.deepEqual(errors,[])
  if(operations.includes(scene.id)){
    assert.equal(record.final.operation.seed,scene.map.deployment.seed)
    if(frames>=246)assert.equal(record.final.operation.stage,2,'Missed the ledger or the stage change')
  }
  const summary=summarize(record.stats)
  if(mixed.includes(scene.id)){
    const waves=record.stats.filter(r=>r.arrivals)
    const peak=Math.max(...record.stats.map(r=>r.active))
    if(frames>=300){
      assert(record.final.stats.shots&&waves.length,'Expected live deployment pressure')
      if(scene.id!=='ashbrook')assert.equal(peak,scene.map.forces.cap)
    }
    record.pressure={peak,arrivalFrames:waves.length,summary:waves.length?summarize(waves):null}
    console.log(scene.id,peak,'active AI at peak,',waves.length,'arrival frames,',record.pressure.summary?.p95,'p95 ms on arrivals')
  }
  if(backend==='worker')assert.ok(summary.worker>.9,'CPU worker was not used')
  const cpu={}
  for(const k of ['cpu','thread','script','tasks'])
    cpu[k]=Number.isFinite(after[k]-before[k])?round((after[k]-before[k])*1000/frames):null
  const host={os:[platform(),release(),arch()],processor:cpus()[0]?.model,browser:browser.version()}
  return {scene:scene.id,items:scene.map.items.length,seed:scene.map.seed,
    workload:digest(JSON.stringify({scene,inputs,options})),revision:revision(),fixture:digest(fixture),
    host,options,deployment,startupProfile,summary,cpu,cold,before,after,profile,captures,...record}
}
const flags=['--disable-dev-shm-usage','--enable-precise-memory-info']
if(opt.swiftshader)flags.push('--use-angle=swiftshader','--enable-unsafe-swiftshader')
for(let rep=0;rep<opt.repeat;rep++)for(const backend of backends)for(const id of scenes){
  const name=[backend,id,rep+1].join('-')
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:flags})
  let report
  try{report=await measure(browser,battlefield(id),backend,name)}
  finally{await browser.close()}
  writeFileSync(join(root,name+'.json'),JSON.stringify(report,null,2)+'\n')
  const {fps,oneLow,p99,triangles,worker}=report.summary
  console.log(name,fps,'FPS',oneLow,'1% low',p99,'p99 ms',Math.round(triangles),'triangles',
    Math.round(report.deployment.ready),'ms ready',worker?'worker '+worker:'')
  if(opt.compare){
    const other=join(resolve(opt.compare),name+'.json')
    if(!existsSync(other))throw Error('Missing '+other)
    const base=JSON.parse(readFileSync(other))
    // Canonicalize unset actor fields and signed zero exactly as on disk.
    const saved=JSON.parse(JSON.stringify(report))
    assert.equal(base.workload,saved.workload,'Map, route or settings changed')
    assert.deepEqual(saved.final,base.final,'Game state changed')
    assert.equal(saved.captures.length,base.captures.length)
    for(let i=0;i<saved.captures.length;i++){
      const c=saved.captures[i]
      assert.deepEqual(c,base.captures[i],'Frame '+c.frame+' or actor state changed')
    }
    console.log('Matched',report.captures.length,'complete buffers and actor states')
  }
}
