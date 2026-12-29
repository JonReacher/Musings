import * as T from 'three'
import {emulated} from './performance.js'
import {createDiagnosticScene} from './diagnostic-scene.js'
import {stages,round,StageSamples,shouldSkip,biggestChange} from './diagnostic-plan.js'
import {GpuTimer} from './diagnostic-timing.js'

// One draw call, no shadows or texture reads. Keep the same camera, framing
// and shading while increasing only the size of the drawing buffer.
function cubeTest(renderer){
  const camera=new T.PerspectiveCamera(42,16/9,.1,10)
  camera.position.z=4
  const scene=new T.Scene()
  const box=new T.Mesh(new T.BoxGeometry(1.5,1.5,1.5),new T.ShaderMaterial({
    vertexShader:`
      varying vec2 st;varying vec3 color;
      void main(){
        st=uv;
        vec3 n=normalMatrix*normal;
        vec3 paint=mix(vec3(.14,.44,.40),vec3(.99,.61,.23),abs(normal.y));
        color=paint*(.56+.53*max(0.,dot(n,vec3(.49,.58,.65))));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 st;varying vec3 color;
      void main(){
        vec2 edge=min(st,1.-st);
        float line=1.-smoothstep(.004,.008,min(edge.x,edge.y));
        gl_FragColor=vec4(mix(color,vec3(.91,.96,.81),line*.7),1.);
      }`
  }))
  scene.add(box)
  return {
    draw(t){
      box.rotation.set(.49+.14*Math.sin(t*1.7),.55+t*.94,.05)
      renderer.info.reset()
      renderer.clear()
      renderer.render(scene,camera)
    },
    dispose(){box.geometry.dispose();box.material.dispose()}
  }
}

function adapterInfo(gl){
  let ext
  try{ext=gl.getExtension('WEBGL_debug_renderer_info')}catch{}
  const info=name=>String(gl.getParameter(name)||'Unknown').slice(0,300)
  const renderer=info(ext?.UNMASKED_RENDERER_WEBGL??gl.RENDERER)
  return {api:'WebGL 2',renderer,vendor:info(ext?.UNMASKED_VENDOR_WEBGL??gl.VENDOR),
    driverInfoExposed:!!ext,emulated:emulated(renderer),maxTextureSize:gl.getParameter(gl.MAX_TEXTURE_SIZE),
    maxRenderbufferSize:gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),version:info(gl.VERSION)}
}

export const reportVersion='ghost-commander-gpu-1'
const clock=()=>performance.now()
const watchdogMs=8000
const contextOptions={alpha:false,antialias:false,stencil:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true}

export const recoveryReasons={
  loss:'WebGL context lost during diagnostics',
  shader:'WebGL shader failed during diagnostics',
  gpuError:'WebGL reported a rendering error',
  stall:'WebGL stalled during diagnostics',
  timeout:'GPU diagnostics timed out',
  interrupted:'GPU diagnostics were interrupted'
}

// The diagnostic context is intentionally independent of the game View.
// Never include Software play in WebGL measurements. A second attempt
// with the game's fixed WebGL settings requires a separate user action.
export class DiagnosticRun {
  constructor(canvas,map,progress,checkpoint,declined=null,assetQuality='basic'){
    this.canvas=canvas
    this.map=map
    this.progress=progress
    this.checkpoint=checkpoint
    this.controller=new AbortController()
    this.signal=this.controller.signal
    this.report={
      version:reportVersion,createdUTC:new Date().toISOString(),status:'running',stage:'context',assetQuality,
      browser:navigator.userAgent,viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},
      contextOptions:{...contextOptions,failIfMajorPerformanceCaveat:!declined},
      adapter:null,timerAvailable:false,stages:[],
      notes:[
        'The cube uses one draw call. Game layers replay the same valley camera sweep. Full scene adds units, contact shadows and the weapon.',
        'The scene uses High · Fast before the High and Enhanced passes. Buffer sizes are fixed. Gameplay simulation, matchmaking and HUD are excluded.',
        'Frame intervals use foreground animation callbacks. Submit time measures CPU work to queue a draw. GPU time uses sparse EXT_disjoint_timer_query_webgl2 samples only.',
        'First draws and warm-up are excluded from FPS. Skipped passes protect against escalating load. Adapter labels may be generic.'
      ]
    }
    if(declined)this.report.initialAttempt={status:declined.status,contextMs:declined.contextMs,
      contextError:declined.contextError??null,failIfMajorPerformanceCaveat:true}
  }
  stop(reason='cancelled'){
    if(!this.signal.aborted)this.controller.abort(reason)
  }
  check(){
    if(this.signal.aborted)throw this.signal.reason
    if(this.gl?.isContextLost())throw 'loss'
    if(document.hidden)throw 'hidden'
  }
  nextFrame(){
    this.check()
    return new Promise((resolve,reject)=>{
      const abort=()=>{cancelAnimationFrame(id);reject(this.signal.reason)}
      const id=requestAnimationFrame(()=>{
        this.signal.removeEventListener('abort',abort)
        const now=clock()
        // A blocked main thread can resume in the animation callback
        // ahead of the interval watchdog. Check the previous pulse first.
        if(document.hidden)return reject('hidden')
        if(now-this.pulse>=watchdogMs)return reject('timeout')
        this.pulse=now
        resolve(now)
      })
      this.signal.addEventListener('abort',abort,{once:true})
    })
  }
  connect(){
    const {canvas,report}=this
    const start=clock()
    const options=report.contextOptions
    try{this.gl=canvas.getContext('webgl2',options)}
    catch{report.contextError='context creation exception'}
    const gl=this.gl
    report.contextMs=round(clock()-start)
    if(!gl)throw 'unavailable'
    this.check()
    report.adapter=adapterInfo(gl)
    report.contextAttributes=gl.getContextAttributes()
    if(report.adapter.emulated)throw 'emulated'
    const r=this.renderer=new T.WebGLRenderer({canvas,context:gl,...options})
    r.setClearColor(0x0d1b19)
    r.autoClear=false
    r.info.autoReset=false
    r.debug.onShaderError=(ctx,program,vs,fs)=>{
      if(ctx.isContextLost())throw 'loss'
      // Only include error codes and failed stages. Never copy shader
      // sources, local paths or raw driver output into a shareable report.
      const failed=s=>!ctx.getShaderParameter(s,ctx.COMPILE_STATUS)
      const log=[ctx.getProgramInfoLog(program),ctx.getShaderInfoLog(vs),ctx.getShaderInfoLog(fs)].join(' ')
      report.shaderError={vertex:failed(vs),fragment:failed(fs),codes:[...new Set(log.match(/\bX\d{4}\b/g)||[])]}
      throw 'shader'
    }
    this.timer=new GpuTimer(gl)
    report.timerAvailable=this.timer.supported
    this.cube=cubeTest(r)
  }
  // Check GL errors only at boundaries, outside the steady timing loop.
  inspect(){
    this.check()
    const gl=this.gl,error=gl.getError()
    if(error===gl.CONTEXT_LOST_WEBGL)throw 'loss'
    if(error!==gl.NO_ERROR){
      this.report.glError='0x'+error.toString(16)
      throw 'gpuError'
    }
  }
  refreshTimings(){
    if(!this.timer)return
    for(const row of this.report.stages)if(row.status!=='skipped'){
      const gpu=this.timer.stats(row.id)
      row.gpu={...gpu,medianMs:round(gpu.medianMs),p95Ms:round(gpu.p95Ms)}
    }
  }
  async measure(stage){
    const {renderer,gl,report,timer}=this
    const {width,height,id,mode}=stage
    const sample=this.active=new StageSamples()
    report.stage=id
    this.phase='setup'
    this.checkpoint(report)
    this.progress(stage,sample)
    await this.nextFrame()
    this.check()
    const start=clock()
    if(mode==='cube')renderer.setSize(width,height,false)
    else{
      this.world??=await createDiagnosticScene(renderer,this.map,this.signal,report.assetQuality)
      this.check()
      await this.world.prepare(mode,width,height)
      this.check()
    }
    const workload=mode==='cube'?this.cube:this.world
    sample.setupMs=round(clock()-start)
    this.inspect()
    if(gl.drawingBufferWidth!==width||gl.drawingBufferHeight!==height)throw 'size'
    let at=await this.nextFrame(),update=0
    while(!sample.done){
      this.check()
      this.phase=sample.measuring?'measuring':'warmup'
      timer.poll()
      const elapsed=sample.ms/1000
      const queried=sample.measuring&&timer.begin(id)
      const then=clock()
      try{workload.draw(elapsed)}finally{if(queried)timer.end()}
      const cpu=clock()-then
      this.check()
      const {calls,triangles}=renderer.info.render
      const now=await this.nextFrame()
      const problem=sample.add(now-at,{cpu,calls,triangles})
      at=now
      if(problem)throw problem
      if(sample.frames===1)this.inspect()
      if(now-update>=200){
        this.progress(stage,sample)
        update=now
      }
    }
    this.inspect()
    report.stages.push(sample.result(stage,'complete'))
    this.active=null
    this.refreshTimings()
  }
  async run(){
    const {canvas,report}=this
    this.phase='context'
    const started=this.pulse=clock()
    const onLoss=()=>this.stop('loss')
    const onHidden=()=>{if(document.hidden)this.stop('hidden')}
    const onCreation=e=>{
      // Preserve a useful category, not arbitrary platform strings.
      const message=e.statusMessage||''
      report.contextError=/caveat|performance/i.test(message)?'performance caveat':
        /block|disabled|denied/i.test(message)?'blocked or disabled':'context creation error'
    }
    canvas.addEventListener('webglcontextlost',onLoss)
    canvas.addEventListener('webglcontextcreationerror',onCreation)
    document.addEventListener('visibilitychange',onHidden)
    const watchdog=setInterval(()=>{
      if(clock()-this.pulse>=watchdogMs)this.stop(document.hidden?'hidden':'timeout')
    },750)
    try{
      this.checkpoint(report)
      await this.nextFrame()
      this.connect()
      for(const stage of stages){
        if(shouldSkip(stage,report.stages)){
          report.stages.push({...stage,status:'skipped',reason:'Previous pass below the 1080p safety threshold'})
          continue
        }
        await this.measure(stage)
      }
      this.phase='finishing'
      // Give the final few async results a bounded chance to arrive.
      for(let i=0;i<4&&this.timer.pending.length;i++){
        await this.nextFrame()
        this.timer.poll()
      }
      this.inspect()
      report.status=report.stages.some(s=>s.status==='skipped')?'limited':'complete'
      report.stage=null
    }catch(error){
      const reason=this.signal.aborted?this.signal.reason:error
      report.stopPhase=this.phase
      report.status=['cancelled','hidden','timeout','unavailable','emulated','size','loss','stall','gpuError','shader','interrupted'].includes(reason)
        ?reason:'error'
      if(this.active){
        const stage=stages.find(s=>s.id===report.stage)
        report.stages.push(this.active.result(stage,'stopped'))
        this.active=null
      }
    }finally{
      clearInterval(watchdog)
      canvas.removeEventListener('webglcontextlost',onLoss)
      canvas.removeEventListener('webglcontextcreationerror',onCreation)
      document.removeEventListener('visibilitychange',onHidden)
      this.refreshTimings()
      report.elapsedMs=round(clock()-started)
      report.biggestChange=biggestChange(report.stages)
      // Lose only this disposable context. The game's surface and any
      // already-deployed mission never participate in this test.
      for(const target of [this.timer,this.world,this.cube,this.renderer])
        try{target?.dispose()}catch{}
      try{if(this.gl&&!this.gl.isContextLost())this.gl.getExtension('WEBGL_lose_context')?.loseContext()}catch{}
    }
    return report
  }
}
