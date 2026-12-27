import {PRESETS,graphicsProfile} from '../../src/index.js'
import {home,route,TAU} from './math.js'
import {scenes} from './landscape.js'
import {Viewport} from './viewport.js'
import {defaults,profileOf,Meter,Run,warmup,sceneName,renderTarget} from './metrics.js'
import {controls} from './controls.js'
import {chart,orientation} from './charts.js'
import {History} from './history.js'
import {describe,probe} from './system.js'
import {$,all,icon,text,click,bind,list,toast,selected,integer,decimal,element,value,currentViewport,download} from './ui.js'

for(const el of all('[data-icon]'))el.replaceWith(icon(el.dataset.icon))
text('version','v'+__GHOSTENGINE_VERSION__)
for(const s of scenes)$('whichScene').add(new Option(s.title,s.id))
for(const [id,name] of Object.entries(PRESETS))$('quality').add(new Option(name,id))

const meter=new Meter()
const app={settings:defaults(),pose:home(),page:'dashboard',benchmark:null,paused:false,time:0,capture:false,setup,cancel}
const s=app.settings
let previous=null, lastAxes=null
const view=new Viewport($('scene'),s,reason=>{
  if(app.benchmark)cancel(reason+'. Switched to software. The benchmark was discarded.')
  else toast(reason+'. Using software rendering.')
  sync()
  restart()
})
const runs=new History(settings=>{
  apply(settings)
  navigate('dashboard')
  toast('Loaded benchmark settings')
})
const cameraControls=controls(app)

function sync(){
  $('profile').value=profileOf(s)
  $('whichScene').value=s.scene
  text('sceneTitle',sceneName(s.scene))
  for(const k of ['backend','quality'])$(k).value=s[k]
  for(const k of ['adaptive','orbit','wire'])$(k).checked=s[k]
  for(const el of all('[name=time]'))el.checked=el.value===s.time
  for(const k of ['fog','trees']){
    $(k).value=s[k]
    $(k).style.setProperty('--percent',s[k]+'%')
    text(k+'Value',s[k]+'%')
  }
  const fallback=s.backend!=='cpu'&&view.renderer.software
  const lowered=s.quality!==view.quality
  $('reason').hidden=!fallback&&!lowered
  $('retry').hidden=!fallback
  text('reasonText',fallback?view.recovery.reason+'. Using software.':
    lowered?'Enhanced needs WebGL 2. Software uses High · Fast.':'')
  text('engineState',view.renderer.name)
  text('runtime',PRESETS[view.quality]+' · '+(s.adaptive?'Adaptive':'Fixed'))
  text('gpuTime',view.renderer.software?'':'GPU timer pending')
}
function restart(){
  meter.reset()
  previous=null
  lastAxes=null
  view.budget.resetClock()
  for(const id of ['fps','frame','cpu'])value(id,'—',id==='fps'?'FPS':'ms')
  drawGraph()
}
function apply(settings){
  // Replay known controls only. Stored runs can never replace application methods.
  for(const key of Object.keys(defaults()))s[key]=settings[key]
  app.pose=home()
  app.time=0
  if(app.paused)cameraControls.pause()
  view.select()
  sync()
  restart()
}
function update(patch,explicit=false){
  const old=s.backend,enhanced=s.quality==='enhanced'
  Object.assign(s,patch)
  if(old!==s.backend||explicit||(!view.renderer.software&&enhanced!==(s.quality==='enhanced')))view.select(explicit)
  else view.resetBudget()
  sync()
  restart()
}

click('reset',()=>apply(defaults()))
click('retry',()=>update({backend:'gpu'},true))
click('probe',()=>probe(view))
bind('profile','change',e=>{
  const config=graphicsProfile(e.target.value)
  if(config)update(config,config.backend==='gpu')
})
bind('backend','change',e=>update({backend:e.target.value},e.target.value==='gpu'))
bind('quality','change',e=>update({quality:e.target.value}))
bind('adaptive','change',e=>update({adaptive:e.target.checked}))
bind('orbit','change',e=>{s.orbit=e.target.checked;if(app.paused&&s.orbit)cameraControls.pause()})
bind('wire','change',e=>update({wire:e.target.checked}))
bind('whichScene','change',e=>{
  const scene=scenes.find(item=>item.id===e.target.value)
  app.pose=home()
  app.time=0
  update({scene:scene.id,time:scene.light})
})
for(const el of all('[name=time]'))el.addEventListener('change',()=>update({time:el.value}))
for(const key of ['trees','fog'])bind(key,'input',e=>update({[key]:Number(e.target.value)}))

// Dashboard telemetry is sampled from real animation callbacks. The benchmark
// has a separate accumulator so that graph smoothing cannot affect its results.
function drawGraph(){
  chart($('graph'),meter.points,$('metric').value,Number($('range').value)*1000)
  $('graph').setAttribute('aria-label','Recent '+$('metric').selectedOptions[0].text.toLowerCase())
}
function paintStats(point){
  if(point){
    value('fps',decimal(point.fps),'FPS')
    value('frame',decimal(point.frame),'ms')
    value('cpu',decimal(point.cpu),'ms')
  }
  text('tris',integer(view.triangles))
  $('res').replaceChildren(String(view.canvas.width),element('b','×'),String(view.canvas.height))
  const gpu=view.gpu
  if(gpu)text('gpuTime',gpu.samples?'GPU '+decimal(gpu.medianMs)+' ms':'GPU timer '+gpu.status)
  drawGraph()
}
for(const key of ['metric','range'])bind(key,'change',drawGraph)

const pages=['dashboard','benchmarks','system']
function navigate(page,write=true){
  if(!pages.includes(page))page='dashboard'
  if(app.benchmark&&page!=='dashboard')cancel('Benchmark stopped. Only completed runs are saved.')
  if(write&&location.hash!=='#'+page)history.pushState(null,'','#'+page)
  app.page=page
  for(const id of pages)$(id).hidden=id!==page
  $('status').hidden=page!=='dashboard'
  for(const a of all('nav a')){
    if(a.hash==='#'+page)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
  document.title='GhostEngine · '+page[0].toUpperCase()+page.slice(1)
  if(page==='benchmarks')runs.display()
  if(page==='system')describe(view)
  if(page==='dashboard')restart()
  window.scrollTo(0,0)
}
for(const a of all('a[href^="#"]'))a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  if(!app.benchmark)navigate(a.hash.slice(1))
})
window.addEventListener('hashchange',()=>navigate(location.hash.slice(1),false))

function setup(){
  if(app.benchmark||document.querySelector('dialog[open]'))return
  list('plan',[
    ['Scene',sceneName(s.scene)],['Renderer',view.renderer.name],
    ['Quality',PRESETS[view.quality]+(s.adaptive?' · Adaptive':' · Fixed')],
    ['View',s.time[0].toUpperCase()+s.time.slice(1)+(s.wire?' · Wireframe':' · Solid')]
  ])
  $('setup').showModal()
}
click('run',setup)
click('start',()=>{
  $('setup').close()
  navigate('dashboard')
  const display=currentViewport(),target=$('target').value
  const run=new Run({
    version:__GHOSTENGINE_VERSION__,duration:Number(selected('duration')),settings:{...s},
    renderer:view.renderer.name,quality:view.quality,target,viewport:renderTarget(target,display),
    antialias:!!view.renderer.msaa
  })
  app.benchmark={run,display,warming:null,start:null}
  view.resetBudget()
  lock(true)
  phase('Warming up',0,warmup)
  $('stop').focus({preventScroll:true})
})
function lock(active){
  document.body.classList.toggle('running',active)
  $('progress').hidden=!active
  for(const id of ['run','settings','whichScene','help','keys'])$(id).disabled=active
  for(const btn of all('.tools button, #reset'))btn.disabled=active
  document.querySelector('nav').inert=active
}
function phase(title,elapsed,duration){
  text('phase',title)
  text('countdown',((duration-elapsed)/1000).toFixed(1)+' s')
  $('meter').value=elapsed/duration
}
function finish(){
  app.benchmark=null
  lock(false)
  view.resetBudget()
  restart()
  $('run').focus({preventScroll:true})
}
function cancel(reason='Benchmark canceled. No result saved.'){
  if(!app.benchmark)return
  finish()
  toast(reason)
}
click('stop',()=>cancel())

function viewportChanged(){
  const viewport=currentViewport()
  return app.benchmark.display.some((n,i)=>n!==viewport[i])
}

function flyby(now,interval){
  const state=app.benchmark,{run}=state
  if(viewportChanged()){
    cancel('Viewport changed. Benchmark canceled to keep results comparable.')
    return
  }
  state.warming??=now
  const warm=now-state.warming
  if(warm<warmup){
    phase('Warming up',warm,warmup)
    // End the warm-up on the same camera used by the first timed frame.
    return {pose:route(.95+.05*warm/warmup),time:warm/1000}
  }
  if(state.start===null){
    state.start=now
    view.resetTiming()
  }else if(previous)run.sample(interval,previous)
  if(run.complete){
    view.renderer.timer?.poll()
    runs.add(run.finish(view.gpu))
    finish()
    navigate('benchmarks')
    return
  }
  const elapsed=now-state.start,duration=run.config.duration*1000
  phase('Benchmarking',elapsed,duration)
  return {pose:route(elapsed/duration),time:elapsed/1000}
}

function frame(now){
  requestAnimationFrame(frame)
  if(app.page!=='dashboard'||document.hidden||document.querySelector('dialog[open]')){
    previous=null
    return
  }
  const interval=previous?now-previous.at:0
  const point=previous&&!previous.changed?meter.add(now,interval,previous.cpu):null
  let pose=app.pose,time=app.time
  if(app.benchmark){
    const fly=flyby(now,interval)
    if(!fly)return
    pose=fly.pose
    time=fly.time
  }else if(!app.paused){
    const delta=Math.min(interval/1000,.1)
    app.time+=delta
    if(s.orbit)pose.yaw=(pose.yaw+delta*.15)%TAU
  }
  const sample=view.render(pose,time,interval,app.benchmark)
  if(!sample)return
  if(app.capture){
    app.capture=false
    view.snapshot().toBlob(blob=>download(blob,'GhostEngine-'+s.scene+'-'+s.time+'.png'))
  }
  const axes=[pose.yaw,pose.pitch].join('/')
  if(axes!==lastAxes){
    orientation($('axes'),pose)
    lastAxes=axes
  }
  if(!previous||point||sample.changed)paintStats(point)
  previous={...sample,at:now}
}

window.addEventListener('resize',()=>{
  if(app.benchmark&&viewportChanged())
    cancel('Viewport resized. No partial result saved.')
  if(app.page==='benchmarks')runs.draw()
  else if(app.page==='system')describe(view)
  else drawGraph()
})
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)cancel('Tab hidden. No partial result saved.')
  else restart()
})
window.addEventListener('pagehide',()=>view.recovery.end())
sync()
navigate(location.hash.slice(1),false)
requestAnimationFrame(frame)
