// Loaded into the QA page by profile-battlefields.mjs, never into a release.
import {GpuTimer} from '../src/diagnostic-timing.js'

const now=()=>performance.now()
const tick=1/30
const g=globalThis.testGame
let scene,options,inputs,sim,view,renderer,gl,timer,stats,frame,setup,ready,begin
const scratch=new Uint8Array(4)
const metric=Object.create(null)
let stepMs=0
function measure(obj,fn,label){
  if(!obj?.[fn])return
  const original=obj[fn]
  obj[fn]=function(...args){
    const start=now(),result=original.apply(this,args),ms=now()-start
    const k=typeof label==='string'?label:label(...args)
    const m=metric[k]??={total:0,calls:0}
    m.total+=ms;m.calls++
    return result
  }
}
function probe(){
  const world=sim.world
  for(const fn of ['squadAI','guardAI','perceive','steer','aimAt'])measure(sim,fn,fn)
  for(const fn of ['move','blocked','trace','visible','roomAt'])measure(world,fn,'world.'+fn)
  measure(world.nav,'path','paths')
  for(const fn of ['actors','skybox','finishScene','mergeBackdrop','backgroundMeshes','finish','weapon','copyTextures'])
    measure(renderer,fn,fn)
  if(renderer.fast){
    // Wasm exports themselves are frozen. Time calls through an ordinary
    // facade on diagnostic runs only. Geometry is classified at raster().
    renderer.fast={...renderer.fast}
    for(const fn of ['moonlight','fireLight','fireParticles','atmosphere','resolve','backdrop','handFinish'])
      measure(renderer.fast,fn,'wasm.'+fn)
  }
  const kinds={0:'static',1:'ground',2:'pines',3:'grass',4:'shadows',15:'scrub'}
  measure(renderer,'raster',(_,inv,mode,kind)=>'raster.'+(kind?'moving':kinds[mode]??'other'))
  measure(view.env.fire,'prepare','fire.prepare')
  measure(g.hud,'draw','HUD')
}

function deploy(){
  g.start(scene.map,0,scene.coop,'regular',scene.squads,scene.night)
  if(g.screen!=='game')throw Error('Deployment failed')
  sim=g.sim;view=g.view;renderer=view.renderer
  gl=renderer.software?null:renderer.getContext()
  if(!!gl!==(options.backend==='gpu'))throw Error('Renderer fallback')
  // Builds before the local asset option always used the Basic library.
  if((view.env.assetQuality??'basic')!==options.assets)throw Error('Asset tier changed')
  if(view.canvas.width!==options.width||view.canvas.height!==options.height||view.quality!=='native')
    throw Error('Output dimensions or graphics changed')
}
function check(){
  if(view.renderer!==renderer||sim.status!=='live'||document.hidden||view.budget.factor!==1)
    throw Error('Workload changed at '+frame+' / '+sim.status)
}
function readback(){
  if(gl)gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,scratch)
}
async function run(start,n,record){
  for(let i=start;i<start+n;i++){
    frame=i
    if(scene.coop)sim.inputs[1]={...inputs[i][1]}
    timer?.poll()
    const timed=timer?.begin('route')
    const groups=sim.forces?.groups
    const total=groups&&groups.reduce((n,g)=>n+g.deployed,0)
    const t=now()
    if(inputs[i][0].interact)sim.interact(0)
    const job=g.update(tick,tick)
    if(job)await job
    const drawn=now()
    if(timed)timer.end()
    readback()
    const end=now()
    check()
    if(!record)continue
    const {calls,triangles}=renderer.info.render
    if(!calls||!triangles)throw Error('Empty scene')
    if(view.canvas.width!==options.width||view.canvas.height!==options.height)
      throw Error('Resolution changed')
    stats.push({ms:end-t,step:stepMs,render:view.drawMs,read:end-drawn,calls,triangles,
      worker:+!!renderer.parallelFrame,particles:view.env.fire?.count||0})
    if(groups){
      const active=sim.combatants.reduce((n,u)=>n+Number(u.side>=2&&u.hp>0),0)
      if(active>sim.forces.cap)throw Error('Shared AI budget exceeded')
      stats.at(-1).active=active
      stats.at(-1).inView=sim.combatants.reduce((n,u)=>n+Number(u.side>=2&&u.hp>0&&view.people[u.id].root.visible),0)
      stats.at(-1).arrivals=groups.reduce((n,g)=>n+g.deployed,0)-total
    }
  }
}
async function start(args){
  scene=args.scene;options=args.options;inputs=args.inputs
  g.input.unlocked=true
  g.input.sample=()=>({...inputs[frame][0]})
  Object.assign(g.settings,{backend:options.backend==='gpu'?'gpu':'cpu',adaptive:false,quality:'native',
    assetQuality:options.assets,motion:true,fov:67,mute:true,windSpeed:0,windDirection:0})
  frame=0
  begin=now()
  deploy()
  setup=now()-begin
}
async function warm(){
  const assets=now()-begin
  await view.render(0,g.input.sample(),0,0,1,options.backend==='worker')
  readback()
  ready=now()-begin
  if(options.backend==='worker'){
    const until=now()+15000
    while(!renderer.background?.ready&&now()<until)await new Promise(r=>setTimeout(r,20))
    if(!renderer.background?.ready)throw Error('No SIMD worker')
  }
  await run(0,options.warmup,false)
  const original=view.env
  const t=now()
  frame=0
  deploy()
  const restart=now()-t
  if(view.env!==original)throw Error('Scene was not retained on restart')
  if((options.backend==='js')!==!!(renderer.software&&!renderer.fast))
    throw Error('Unexpected software path')
  if(options.diagnose)probe()
  const step=sim.step
  sim.step=function(dt){
    const t=now()
    step.call(this,dt)
    stepMs=now()-t
  }
  timer=gl?new GpuTimer(gl):null
  stats=[]
  const ext=gl?.getExtension('WEBGL_debug_renderer_info')
  return {setup,assets,ready,restart,simd:!!renderer.simd,units:sim.units.length,guards:sim.guards.length,
    lights:view.env.night?.lights.length||0,fires:view.env.fire?.sites.length||0,
    driver:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):null}
}
function state(){
  const p=view.camera.position
  return {frame,time:sim.time,status:sim.status,stats:{...sim.stats},camera:[p.x,p.y,p.z,...view.camera.rotation.toArray()],
    ...(sim.operation?{operation:{seed:sim.operation.seed,stage:sim.operation.stage+1,visibility:sim.operation.visibility,
      bonus:sim.operation.bonus,arrivals:sim.guards.map(u=>!u.waiting)}}:{}),
    ...(sim.forces?{forces:sim.forces.groups.map(g=>[g.spec.id,g.deployed,g.remaining,g.pending])}:{}),
    actors:sim.units.map(u=>[u.x,u.z,u.yaw,u.hp,u.alert,u.mode,u.ammo,u.dead]),rounds:sim.rounds.length}
}
function capture(picture){
  const {width,height}=view.canvas
  let bytes
  if(gl){
    bytes=new Uint8Array(4*width*height)
    gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
  }else{
    const buf=renderer.rgb
    bytes=new Uint8Array(buf.buffer,buf.byteOffset,4*width*height)
  }
  // Two independent checksums cover the complete color buffer. This
  // readback happens after timing, never inside the normal draw path.
  const pixels=new Uint32Array(bytes.buffer,bytes.byteOffset,bytes.length/4)
  let a=0x811c9dc5,b=0
  for(const c of pixels){a=Math.imul(a^c,16777619);b=Math.imul(b,31)+c|0}
  const sample={...state(),rgba:[a>>>0,b>>>0]}
  if(picture){
    // Optional evidence from the same buffer as the checksums. WebGL
    // returns the bottom row first. Keep release UI outside the capture.
    const canvas=document.createElement('canvas')
    canvas.width=width;canvas.height=height
    const ctx=canvas.getContext('2d')
    const image=ctx.createImageData(width,height)
    for(let y=0;y<height;y++){
      const start=4*width*(gl?height-1-y:y)
      image.data.set(bytes.subarray(start,start+4*width),y*4*width)
    }
    ctx.putImageData(image,0,0)
    sample.image=canvas.toDataURL('image/png').split(',')[1]
  }
  return sample
}
function finish(){
  if(gl&&gl.getError()!==gl.NO_ERROR)throw Error('WebGL error')
  timer?.poll()
  const gpu=timer?.stats('route')??null
  timer?.dispose()
  return {stats,metric,gpu,final:state(),wasmBytes:renderer.fast?.memory.buffer.byteLength||0,
    workerBytes:renderer.background?.bytes||0,glResources:gl?renderer.info.memory:null}
}
globalThis.routeTest={start,warm,run,capture,finish}
