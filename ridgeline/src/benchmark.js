import {$,btn,esc,head,toast,download} from './ui.js'
import {neutral,eye,up} from './sim.js'
import {ASSET_QUALITY} from './asset-quality.js'
import {bore} from './exposure.js'
import {clearShot} from './combat.js'
import {DEFAULT_SQUAD_RANGE,ENEMY_RANGE} from './engagement.js'
import {emulated,PRESETS as presets} from './performance.js'
import {GpuTimer,summarizeMs} from './diagnostic-timing.js'
import {pos,point,bearing,diff,dist,clamp,lerp} from './world.js'

const STEP=1/30, DURATION=60, WARM=4
const clock=()=>performance.now()
const rounded=(v,places=2)=>Number.isFinite(v)?Number(v.toFixed(places)):null
const smooth=u=>{u=clamp(u,0,1);return u*u*(3-2*u)}
const mixAngle=(a,b,u)=>a+diff(b,a)*smooth(u)
const cameras={
  overlook:{label:'Overlook'},
  detail:{label:'Chapel door',x:-4.1,z:-8.95,yaw:-1.105,pitch:-.045},
  valley:{label:'Valley',x:-6.7,z:49.25,yaw:.085,pitch:-.16},
  sight:{label:'Rifle sight',x:-6.7,z:49.25,yaw:.015,pitch:-.16,aim:true}
}
export const cameraViews=Object.keys(cameras)
const poseOf=u=>({x:u.x,z:u.z,yaw:u.yaw,pitch:u.pitch,crouch:u.crouch,moving:u.moving})
export function placeCamera(sim,id,initial){
  if(!cameraViews.includes(id))throw Error('Unknown view')
  const lead=sim.players[0],squad=sim.squads[0],cam=cameras[id]
  for(const u of sim.units)Object.assign(u,initial[u.id])
  if(id!=='overlook'){
    Object.assign(lead,{x:cam.x,z:cam.z,yaw:cam.yaw,pitch:cam.pitch})
    if(id==='detail'){
      Object.assign(squad[1],{x:-6.25,z:-8.93,yaw:-.91,crouch:false})
    }else{
      const positions=[[-.62,5.9],[1.8,4.1],[.62,6.3],[2.1,4.3]]
      squad.forEach((u,j)=>{
        const [turn,d]=positions[j]
        Object.assign(u,sim.world.safe(point(lead,cam.yaw+turn,d)),{yaw:cam.yaw+(j%2?.35:-.22)})
      })
    }
  }
  return {...neutral(),yaw:lead.yaw,pitch:lead.pitch,aim:!!cam.aim}
}

// A route through the unmodified First Light scene, driven through the ordinary
// player controller at 30 Hz. Every crossed step runs, even on a very slow frame.
const phases=[[0,'Overlook'],[3,'Valley sweep'],[10,'Village approach'],[24,'Chapel road'],[28,'Rescue'],[33,'Escort'],[51,'Extraction']]
const stageAt=t=>phases.findLast(([start])=>start<=t)?.[1]||phases[0][1]
export class RescueTrack{
  constructor(sim){
    this.sim=sim;this.tick=0;this.lead=sim.players[0]
    this.start=poseOf(this.lead)
    this.input={...neutral(),yaw:this.start.yaw,pitch:this.start.pitch}
    this.events={rescueAt:null,extractedAt:null,viewAt:null,orders:0}
    this.beforeExit=pos(-20,39.8)
    this.captive=pos(1.75,-12.15)
    this.goals=[[1.4,cameras.valley],[9.8,pos(-.5,-5.8)],[26.5,this.captive],[33,this.beforeExit],[55.65,sim.extract]]
    this.goalIndex=0;this.path=[]
  }
  drive(t,i){
    const p=this.lead,goal=this.goals[this.goalIndex]
    if(!goal||t<goal[0])return
    // A revive can put the approach behind schedule. Wait for the scout
    // before starting the escort and make up lost time on the way out.
    if(this.goalIndex===3&&!this.sim.saved)return
    if(!this.path.length)this.path=this.sim.world.nav.path(p,goal[1])
    const target=this.path[0]
    if(!target)return
    if(dist(p,target)<.02){
      this.path.shift()
      if(!this.path.length){
        if(!this.goalIndex)this.events.viewAt=rounded(t)
        this.goalIndex++
      }
      return
    }
    i.sprint=this.events.rescueAt>35||p.blood<100&&!i.aim
    const pace=Math.min(1,dist(p,target)/((i.sprint?6.4:3.95)*STEP))
    const angle=bearing(p,target)-i.yaw
    i.x=Math.sin(angle)*pace;i.z=Math.cos(angle)*pace
  }
  heading(t){
    const p=this.lead
    if(t<3.8)return [mixAngle(this.start.yaw,cameras.valley.yaw,t/3.8),lerp(this.start.pitch,cameras.valley.pitch,smooth(t/3.8))]
    if(t<9.8){
      const pan=t<5?0:t<6.6?mixAngle(0,-.65,(t-5)/1.6):t<7.2?mixAngle(-.65,.6,(t-6.6)/.6):mixAngle(.6,0,(t-7.2)/2.6)
      const center=lerp(cameras.valley.yaw,.06,smooth((t-4.8)/1.8))
      const settle=smooth((t-7.4)/1.35)
      return [mixAngle(center+pan,cameras.valley.yaw,settle),cameras.valley.pitch+(1-settle)*.045*Math.sin((t-3.8)*Math.PI/3)]
    }
    if(t<23.7)return [.115+.16*Math.sin((t-9.8)*.9),-.12+.07*smooth((t-10)/10)]
    if(t<26.5)return [mixAngle(.09,-.645,(t-23.7)/.8),-.055]
    if(t<31)return [mixAngle(-.645,.13,(t-26.5)/1.4),lerp(-.05,-.42,smooth((t-27.7)/1.5))]
    if(t<33)return [mixAngle(.13,-3,(t-31.6)/.68),lerp(-.42,-.04,smooth(t-31.4))]
    if(t<50){
      const target=this.path[0]||this.beforeExit
      const a=dist(p,target)<.3?this.input.yaw:bearing(p,target)
      return [mixAngle(this.input.yaw,a,.25),-.04+.11*smooth((t-38)/8)]
    }
    if(t<55.65)return [mixAngle(this.input.yaw,bearing(p,this.sim.prisoner),.24),-.1]
    return [mixAngle(this.input.yaw,t<57.65?bearing(p,this.sim.extract):bearing(p,this.captive),.26),-.075]
  }
  step(){
    const sim=this.sim,k=this.tick++,t=k*STEP,p=this.lead
    const order=(id,g=0,at=null)=>{if(sim.order(0,g,id,at))this.events.orders++}
    if(k===18)order('silent')
    if(k===120){
      order('hold')
      // Give the marksman and machine gunner a forward pair to cover the ridge.
      if(p.kit==='recon'||p.kit==='support'){
        order('free',2)
        order('move',2,cameras.valley)
      }
    }
    if(k===240)order('free')
    if(k===357)order('follow')
    if(k===555)order('hold',1)
    if(k===626)order('follow',1)
    if(k===735)order('move',1,sim.prisoner)
    if(k===793)order('hold',2)
    if(k===990)order('follow')
    if(k===1365)order('silent')
    if(k===1554)order('move',2,this.captive)
    const [yaw,pitch]=this.heading(t)
    const i={...neutral(),yaw,pitch}
    // The ridge comes into view of the sentries during the valley sweep.
    // Raise the sights there, then lower them to check the valley and advance.
    const ridge=k>=120&&k<270
    if(ridge||k>=294&&k<855||k>=990&&k<1300){
      const origin=bore(p)
      let enemy=null,best=Infinity
      for(const g of sim.guards){
        const range=dist(p,g)
        if(!g.hp||range>ENEMY_RANGE||!sim.world.visible(p,g,eye(p),eye(g))||!clearShot(sim,p,g,up(g)-.1))continue
        if(g.phase!=='engage'&&Math.abs(diff(bearing(p,g),yaw))>1.3)continue
        if(sim.world.protected(origin,g,origin.y,up(g)-.1))continue
        const priority=g.id===sim.execution?.id ? .3 : g.target===p.id ? .5 : g.phase==='engage' ? .72 : 1
        const score=range*priority
        if(score<best){enemy=g;best=score}
      }
      const desired=enemy?bearing(p,enemy):yaw
      const elevation=enemy?Math.atan2(up(enemy)-.1-up(p),dist(p,enemy)):pitch
      i.yaw=mixAngle(this.input.yaw,desired,.59)
      i.pitch=lerp(this.input.pitch,elevation,.66)
      i.aim=!!enemy&&ridge
      // Release between rounds so automatic weapons settle between shots.
      if(enemy&&!p.trigger&&Math.abs(diff(desired,i.yaw))<.014&&Math.abs(elevation-i.pitch)<.012)i.fire=true
    }
    if(k===855||k===1270)sim.reload(0)
    if(p.bleeding&&!i.fire&&!i.aim){i.bandage=true;i.prone=true}
    else this.drive(t,i)
    if(t>=29&&!sim.saved&&!sim.release&&sim.nextInteraction(0)?.action==='vip')sim.interact(0)
    this.input=sim.inputs[0]=i
    sim.step(STEP)
    if(sim.saved&&this.events.rescueAt==null)this.events.rescueAt=rounded(sim.time)
    if(sim.status==='won'&&this.events.extractedAt==null)this.events.extractedAt=rounded(sim.time)
    return i
  }
  advance(seconds,onEvent,view){
    const end=Math.min(DURATION*30,Math.floor(seconds*30+1e-7))
    while(this.tick<end){
      if(this.tick===end-1)view?.remember()
      this.step()
      if(this.sim.events.length){
        if(onEvent)for(const event of this.sim.events)onEvent(event)
        this.sim.events.length=0
      }
    }
    return this.input
  }
}

const mib=n=>rounded(n/1048576,3)
const heap=()=>Number.isFinite(performance.memory?.usedJSHeapSize)?mib(performance.memory.usedJSHeapSize):null
const size=view=>{
  const el=view.renderer.domElement||view.canvas
  return {width:el.width,height:el.height}
}
const dimensions=r=>r.width+' × '+r.height
const pretty=v=>v==null?'—':Number(v).toLocaleString('en-US',{maximumFractionDigits:2})
const rendererAPI=r=>r.software?(r.fast?'CPU · WebAssembly':'CPU · JavaScript'):'WebGL 2'
function rendererDetails(view){
  const renderer=view.renderer,api=rendererAPI(renderer)
  if(renderer.software)return {api,software:true,simd:!!renderer.simd,name:'Ghost Commander software renderer',
    reason:renderer.fallbackReason||null,previousDriver:renderer.previousDriver||null}
  let name='Unavailable',vendor=null
  try{
    const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
    name=(ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))||gl.getParameter(gl.RENDERER)||name
    vendor=(ext&&gl.getParameter(ext.UNMASKED_VENDOR_WEBGL))||gl.getParameter(gl.VENDOR)||null
  }catch{}
  return {api,name,vendor,software:emulated(name)||null}
}
function rendererLabel({renderer,initialRenderer,rendererFallback}){
  if(!rendererFallback)return renderer.name
  const {phase,second}=rendererFallback
  const transition=phase==='previous'?'Started on CPU after an earlier fallback':
    phase==='startup'?'Started on CPU':
    'WebGL 2 → CPU at '+pretty(second)+' s into '+(phase==='warmup'?'warm-up':'the route')
  const driver=renderer.previousDriver||(initialRenderer.api==='WebGL 2'?initialRenderer.name:null)
  return transition+' ('+renderer.reason+')'+(driver?' · '+driver:'')
}

// Count shared attributes and textures only once, including shader uniforms,
// atlases and the terrain's generated shadow mask. The texture estimate is the
// RGBA8-equivalent image allocation with mip levels, plus the sun atlas.
export function sceneMemory(view){
  const textures=new Map(),geometries=new Set(),materials=new Set(),buffers=new Set()
  const attribute=a=>{const v=a?.data?.array||a?.array;if(v?.buffer)buffers.add(v.buffer)}
  function texture(t,key){
    if(t?.isTexture&&(!textures.has(t)||key.startsWith('env.')))textures.set(t,key)
    else if(Array.isArray(t))for(const v of t)if(v?.isTexture)texture(v,key)
  }
  function material(m){
    if(Array.isArray(m)){for(const v of m)material(v);return}
    if(!m||materials.has(m))return
    materials.add(m)
    for(const key in m)texture(m[key],'material.'+key)
    if(m.uniforms)for(const [name,u] of Object.entries(m.uniforms))texture(u?.value,'shader.'+name)
  }
  for(const root of [view.scene,view.hands]){
    texture(root?.background,'background');texture(root?.environment,'environment')
    root?.traverse(obj=>{
      material(obj.material)
      const g=obj.geometry
      if(g&&!geometries.has(g)){
        geometries.add(g);attribute(g.index)
        for(const a of Object.values(g.attributes||{}))attribute(a)
      }
      attribute(obj.instanceMatrix);attribute(obj.instanceColor)
    })
  }
  const env=view.env||{}
  for(const [prefix,group] of [['env.',env],['env.cover.',env.cover],['env.atlases.',env.atlases],['env.textures.',env.textures]]){
    if(!group)continue
    for(const [key,value] of Object.entries(group)){
      texture(value,prefix+key)
      if(value?.isMaterial)material(value)
    }
  }
  texture(view.shade,'actorShade')
  for(const [key,u] of Object.entries(env.uniforms||{}))texture(u?.value,'shader.'+key)
  // Both shadow maps use depth + R8. Count each target once, including
  // a retained actor map when no near unit is currently casting a shadow.
  const shadows=[]
  if(env.shadowBytes)shadows.push(['env.atlas',env.atlas,env.shadowBytes])
  const caster=env.casters?.target
  if(caster)shadows.push(['env.casters.target',caster,caster.width*caster.height*5])
  let shadowBytes=0
  for(const [,target,amount] of shadows){
    textures.delete(target?.depthTexture)
    textures.delete(target?.texture)
    shadowBytes+=amount
  }
  const inventory=[]
  let bytes=0,geometryBytes=0,unknown=0
  for(const [t,name] of textures){
    const before=bytes
    const images=Array.isArray(t.image)?t.image:[t.image]
    for(const image of images){
      if(!image?.width||!image?.height){unknown++;continue}
      let w=image.width,h=image.height,depth=image.depth||1
      bytes+=w*h*depth*4
      while(t.generateMipmaps&&(w>1||h>1||(t.isData3DTexture&&depth>1))){
        w=Math.max(1,w>>1);h=Math.max(1,h>>1)
        if(t.isData3DTexture)depth=Math.max(1,depth>>1)
        bytes+=w*h*depth*4
      }
    }
    inventory.push({name,width:images[0]?.width??null,height:images[0]?.height??null,
      layers:images[0]?.depth||images.length,
      mipmaps:!!t.generateMipmaps,estimatedMiB:mib(bytes-before)})
  }
  for(const [prefix,target,amount] of shadows){
    for(const [suffix,fraction] of [['depthTexture',.8],['texture',.2]]){
      inventory.push({name:prefix+'.'+suffix,width:target?.width??null,height:target?.height??null,layers:1,
        mipmaps:false,estimatedMiB:mib(amount*fraction)})
    }
    bytes+=amount
  }
  if(view.resolve){
    const {width,height}=view.resolve.target
    for(const name of ['resolve.color','resolve.depth']){
      inventory.push({name,width,height,layers:1,mipmaps:false,estimatedMiB:mib(width*height*4)})
      bytes+=width*height*4
    }
  }
  for(const b of buffers)geometryBytes+=b.byteLength
  const renderer=view.renderer,tracked=renderer.info?.memory
  return {textureCount:inventory.length,estimatedTextureMiB:mib(bytes),unknownTextureSizes:unknown,textures:inventory,
    shadowBytes,shadowAtlasMiB:mib(shadowBytes),
    geometryCount:geometries.size,geometryBufferMiB:mib(geometryBytes),materials:materials.size,
    rendererTextures:tracked?.textures??null,rendererGeometries:tracked?.geometries??null,
    wasmArenaBytes:renderer.fast?.memory?.buffer?.byteLength??null,
    wasmHeapMiB:renderer.fast?.memory?.buffer?mib(renderer.fast.memory.buffer.byteLength):null,
    workerHeapMiB:renderer.background?.bytes?mib(renderer.background.bytes):null,
    usedJSHeapMiB:heap()}
}

export function distribution(values){
  const ordered=values.filter(Number.isFinite).sort((a,b)=>a-b),n=ordered.length
  if(!n)return null
  const median=(ordered[Math.floor((n-1)/2)]+ordered[Math.floor(n/2)])/2
  return {median:rounded(median,3),p95:rounded(ordered[Math.ceil(n*.95)-1],3),max:rounded(ordered[n-1],3)}
}
export function summarizeFrames(frames){
  if(!frames.length)return null
  const metric=k=>distribution(frames.map(f=>f[k]))
  const interval=metric('ms')
  const min=frames.reduce((a,b)=>a.width*a.height<b.width*b.height?a:b)
  const max=frames.reduce((a,b)=>a.width*a.height>b.width*b.height?a:b)
  const medianPixels=distribution(frames.map(f=>f.width*f.height)).median
  // The midpoint of two different resolutions need not be a real frame.
  const typical=frames.find(f=>f.width*f.height===medianPixels)
  const span=frames.reduce((sum,f)=>sum+f.ms,0)
  // Classify the draw that produced these dimensions. Its preceding display
  // interval may still include time spent waiting on the previous renderer.
  const paths=new Map()
  for(const {api,width,height} of frames){
    if(!api)continue
    if(!paths.has(api))paths.set(api,[])
    paths.get(api).push(width*height)
  }
  return {frames:frames.length,observedSeconds:rounded(span/1000,3),
    parallelFrames:frames.filter(f=>f.parallel).length,
    rendererSubmissions:Array.from(paths,([api,pixels])=>({api,frames:pixels.length,medianPixels:distribution(pixels).median})),
    medianFPS:rounded(1000/interval.median),averageFPS:rounded(1000*frames.length/span),
    p95FrameMs:interval.p95,p99FrameMs:rounded(frames.map(f=>f.ms).sort((a,b)=>a-b)[Math.ceil(frames.length*.99)-1],3),
    framesOver34ms:frames.filter(f=>f.ms>34).length,framesOver50ms:frames.filter(f=>f.ms>50).length,
    framesAtLeast1s:frames.filter(f=>f.ms>=1000).length,frameIntervalMs:interval,
    cpuFrameMs:metric('cpu'),simulationMs:metric('simulation'),renderSubmitMs:metric('render'),
    drawCalls:metric('calls'),triangles:metric('triangles'),
    internalResolution:{medianPixels,median:typical?{width:typical.width,height:typical.height}:null,
      min:{width:min.width,height:min.height},max:{width:max.width,height:max.height},
      final:{width:frames.at(-1).width,height:frames.at(-1).height}}}
}
// Compare consecutive rendered views, including turns without walking. A
// scoped view counts as aiming even if the player holds the sight steady.
function cameraPose({position,rotation,fov}){
  return {x:position.x,y:position.y,z:position.z,yaw:-rotation.y,pitch:rotation.x,fov}
}
function movingOrAiming(frame,last,aim){
  // Ignore the subpixel tail of head bob when the player stops.
  return aim>=.5||frame.x!==last.x||Math.abs(frame.y-last.y)>.0001||frame.z!==last.z||
    frame.yaw!==last.yaw||Math.abs(frame.pitch-last.pitch)>.00001||frame.fov!==last.fov
}
function cameraActivity(frames){
  const movingOrAiming={frames:0,ms:0},still={frames:0,ms:0}
  for(const f of frames){
    const group=f.active?movingOrAiming:still
    group.frames++;group.ms+=f.completedMs??f.ms
  }
  const stats=({frames,ms})=>({frames,observedSeconds:rounded(ms/1000,3),averageFPS:ms?rounded(1000*frames/ms):null})
  return {movingOrAiming:stats(movingOrAiming),still:stats(still)}
}
function playtestStats(frames){
  const hudMs=distribution(frames.map(f=>f.hud))
  const gpuFrameMs=summarizeMs(frames.map(f=>f.gpu?.ms))
  const shadowTriangles=distribution(frames.map(f=>f.casters))
  const scopedFrames=frames.filter(f=>f.scoped).length
  return {...summarizeFrames(frames),hudMs,gpuFrameMs,shadowTriangles,scopedFrames}
}

// Bounded history for editor playtests and the optional F3 overlay.
export class PlaytestProfile {
  constructor(){
    this.frames=[];this.write=0;this.total=0;this.previous=null
  }
  beginDraw(renderer){
    this.sampleGPU=null
    if(renderer.software){this.dispose();return}
    const timer=this.timer??=new GpuTimer(renderer.getContext())
    if(!timer.supported)return
    timer.poll()
    const sample={}
    if(timer.begin('field',sample))this.sampleGPU=sample
  }
  endDraw(){
    if(this.sampleGPU)this.timer.end()
  }
  dispose(){
    this.timer?.dispose()
    this.timer=null
  }
  sample(at,info,camera,aim=0){
    const frame={...info,at,...cameraPose(camera)}
    const last=this.previous
    this.previous=frame
    if(!last||at<=last.at)return
    frame.active=movingOrAiming(frame,last,aim)
    frame.ms=at-last.at
    this.total+=frame.ms
    frame.end=this.total
    this.frames[this.write]=frame
    this.write=(this.write+1)%3600
  }
  recent(ms){
    const ring=this.frames
    const recent=ring.slice(this.write).concat(ring.slice(0,this.write))
    return recent.filter(f=>this.total-f.end<ms)
  }
  report(){
    const frames=this.recent(60000)
    if(!frames.length)return null
    const windows=[]
    let batch=[]
    const flush=()=>{
      if(!batch.length)return
      const middle=batch[Math.floor(batch.length/2)]
      const camera={x:rounded(middle.x),z:rounded(middle.z),headingDegrees:rounded((middle.yaw*180/Math.PI%360+360)%360,1)}
      if(Number.isFinite(middle.fov)){
        camera.height=rounded(middle.y)
        camera.pitchDegrees=rounded(middle.pitch*180/Math.PI,1)
        camera.fovDegrees=rounded(middle.fov,2)
      }
      windows.push({startSecond:rounded((batch[0].end-batch[0].ms)/1000),camera,...playtestStats(batch)})
      batch=[]
    }
    for(const f of frames){
      if(batch.length&&f.end-batch[0].end>=2000)flush()
      batch.push(f)
    }
    flush()
    return {...playtestStats(frames),gpuTimer:this.timer?.state??null,cameraActivity:cameraActivity(frames),windows}
  }
}

const frameInfo=view=>{
  const info=view.renderer.info?.render
  return {...size(view),api:rendererAPI(view.renderer),parallel:!!view.renderer.parallelFrame,
    calls:info?.calls??null,triangles:info?.triangles??null}
}
function navigation(){
  const n=performance.getEntriesByType('navigation')[0]
  return {type:n?.type||null,responseEndMs:rounded(n?.responseEnd),
    firstContentfulPaintMs:rounded(performance.getEntriesByName('first-contentful-paint')[0]?.startTime),
    htmlEncodedBytes:n?.encodedBodySize||null,htmlTransferBytes:n?.transferSize||null}
}
const stageLabel=t=>stageAt(Math.max(0,t))
const cameraButtons=active=>cameraViews.map(k=>btn(cameras[k].label,'bench-'+k,'','slim '+(k===active?'selected':''))).join('')


export class Benchmark{
  constructor(app){
    this.app=app;this.active=false;this.report=null;this.mode='idle'
    this.startup={menuReadyMs:null,firstDeployToDrawMs:null,firstDeployToNextFrameMs:null}
    this.diagnostics=false;this.live=null
    this.event=e=>{
      const a=this.app
      a.view.event(e);a.sound.event(e);a.weapons.event(e);a.hud.event(e)
    }
    if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{
      this.prev=null;this.resetInterval()
      if(document.hidden&&this.mode==='run')this.interruptions++
    })
  }
  menuReady(){
    this.startup.menuReadyMs??=rounded(clock())
  }
  resetInterval(){
    if(this.live)this.live.previous=null
    if(this.play)this.play.previous=null
  }
  deployStart(){
    this.endPlaytest()
    this.play=this.app.playtest?new PlaytestProfile():null
    this.deployAt=clock();this.drawPending=true;this.live=null
    this.diagMemory=null;this.diagRenderer=null;this.diagSource=null;this.nextDiag=0
  }
  endPlaytest(){
    this.play?.dispose()
    this.play=null
  }
  rendered(simulation,hudStart){
    const a=this.app
    if(this.drawPending){
      this.drawPending=false
      const since=clock()-this.deployAt
      if(this.active)this.runDeployMs=rounded(since)
      if(this.startup.firstDeployToDrawMs==null){
        const stamp=this.deployAt
        Object.assign(this.startup,{firstDeployToDrawMs:rounded(since),firstDeploySource:this.active?(this.mode==='camera'?'camera':'benchmark'):'mission',
          firstDeployPreset:presets[a.view.quality]||a.settings.quality})
        requestAnimationFrame(()=>{this.startup.firstDeployToNextFrameMs=rounded(clock()-stamp)})
      }
    }
    if((!this.diagnostics&&!this.play)||!a.view?.sim||document.hidden)return
    const at=clock(),v=a.view
    if(this.play&&a.screen==='game'){
      this.play.sample(at,{...frameInfo(v),cpu:at-this.frameStart,render:v.drawMs,simulation,
        hud:at-hudStart,gpu:this.play.sampleGPU,scoped:v.scoped,
        casters:v.renderer.software?null:v.shadowTriangles},v.camera,v.aim)
    }
    if(!this.diagnostics)return
    // Only actual pauses and tab changes break the clock. Even multi-second
    // stalls count toward the displayed rate, just as they do on the route.
    this.live??=new PlaytestProfile()
    this.live.sample(at,{cpu:at-(this.frameStart??at)},v.camera,v.aim)
    if(this.nextDiag>at)return
    this.nextDiag=at+320
    if(this.diagSource!==v.renderer){
      this.diagSource=v.renderer;this.diagRenderer=rendererDetails(v);this.diagMemory=null
    }
    const r=this.diagRenderer
    const history=this.live.recent(15000),recent=history.slice(-120)
    const {movingOrAiming,still}=cameraActivity(history)
    const rate=g=>g.frames?pretty(g.averageFPS)+' ('+g.frames+'f)':'—'
    const s=distribution(recent.map(f=>f.ms)),cpu=distribution(recent.map(f=>f.cpu))
    const info=frameInfo(v)
    const fps=recent.length?1000*recent.length/recent.reduce((t,f)=>t+f.ms,0):null
    if(!this.diagMemory||at>=this.nextMemory){
      this.diagMemory=sceneMemory(v)
      this.nextMemory=at+3000
    }
    const mem=this.diagMemory
    this.diag.textContent=[
      (presets[v.quality]||a.settings.quality)+'   /   '+r.api+(r.simd?' SIMD':'')+(info.parallel?' + worker':'')+'   /   '+dimensions(info),
      'FPS '+pretty(fps)+'    P95 '+pretty(s?.p95)+' ms    CPU '+pretty(cpu?.median)+' ms',
      '15 s FPS   Move/aim '+rate(movingOrAiming)+'   Still '+rate(still),
      'Draw calls '+pretty(info.calls)+'    Triangles '+pretty(info.triangles),
      'Textures ~'+pretty(mem.estimatedTextureMiB)+' MiB    Meshes '+pretty(mem.geometryBufferMiB)+' MiB',
      (heap()!=null?'JS heap '+pretty(heap())+' MiB    ':'')+'F3 to hide',
      r.reason||r.name
    ].join('\n')
  }
  toggle(){
    this.diagnostics=!this.diagnostics
    this.nextDiag=0;this.live=null;this.diagMemory=null
    if(!this.diag){
      this.diag=document.createElement('pre')
      this.diag.id='bench-diag'
      $('#app').append(this.diag)
    }
    this.diag.hidden=!this.diagnostics
    if(this.diagnostics){
      this.diag.textContent='Diagnostics enabled  /  F3 to hide'
      if(!this.app.sim)toast('Diagnostics enabled for the next deployment.')
    }
  }
  playtestButton(){
    const r=this.play?.report()
    if(!r||r.observedSeconds<1)return ''
    const label='Save stats · '+pretty(r.averageFPS)+' FPS · '+pretty(r.p95FrameMs)+' ms p95'
    return btn(label,'bench-playtest','download','slim','title="Save frame times and camera locations from this playtest"')
  }
  savePlaytest(){
    const a=this.app,r=this.play?.report()
    if(!r||!a.playtest||!a.sim)return
    const {map}=a.sim
    const report={version:'ridgeline-playtest-2',createdUTC:new Date().toISOString(),
      mission:map.name,objects:map.items.length,guards:a.sim.guards.length,trailNodes:map.roads.reduce((n,p)=>n+p.length,0),
      renderer:rendererDetails(a.view),preset:presets[a.view.quality],assetQuality:a.view.env.assetQuality,adaptive:!!a.settings.adaptive,
      viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},...r,
      notes:['Most recent 60 seconds or 3,600 completed frames of active play. Pauses and menus are excluded.',
        'Move/aim includes camera translation, turning, zoom changes and holding the sight up. Still covers the remaining draws.',
        'Windows give approximate camera coordinates in editor metres and clockwise degrees from north.',
        'Intervals use completed draw submissions. CPU times do not measure GPU execution.',
        'Simulation covers fixed steps and HUD covers overlay drawing. Shadow triangles count the moving character depth pass.',
        'GPU samples time WebGL commands on selected frames, excluding the HUD and browser composition. Missing or invalid results contribute no samples.',
        'Camera height is world Y in metres. Pitch and vertical field of view are in degrees.']}
    if(a.sim.operation){
      const {name,index,seed,stage,visibility}=a.sim.operation
      report.operation={name,index,seed,stage:stage+1,visibility,night:a.sim.night,difficulty:a.sim.difficulty,
        activeGuards:a.sim.guards.filter(u=>u.hp>0).length}
    }
    download('ghost-commander-playtest.json',JSON.stringify(report,null,2))
  }
  action(id){
    const op=id.slice(6)
    if(op==='playtest')return this.savePlaytest()
    if(op==='enhanced'||op==='high')return this.compare(op)
    if(op==='assets'&&this.mode==='camera'){
      const v=this.app.view
      const assetQuality=v.env.assetQuality==='high'?'basic':'high'
      v.load(this.scene,0,{...v.settings,assetQuality})
      return this.camera(this.viewKey,this.clean)
    }
    if(cameraViews.includes(op))return this.camera(op)
    if(op==='run')this.run()
    if(op==='stop')this.stop()
    if(op==='clean'||op==='show')this.camera(this.viewKey,op==='clean')
    if(op==='copy')this.copy()
    if(op==='download'&&this.report)download('ghost-commander-benchmark.json',JSON.stringify(this.report,null,2))
  }
  open(mode){
    const a=this.app
    if(this.active)this.stop()
    if(a.net||a.sim||a.playtest||!['menu','settings'].includes(a.screen))return false
    this.returnTo={screen:a.screen,history:a.history.slice(),unlocked:a.input.unlocked,
      side:a.side,group:a.group,choice:a.choice}
    this.mode=mode;this.active=true;this.prev=null;this.runDeployMs=null
    a.input.unlocked=true
    // Keep captures comparable regardless of the player's saved squad or range.
    a.start(a.original,0,false,'scout',[],false)
    if(!a.sim){this.stop();return false}
    this.scene=a.sim
    this.scene.squadRange=DEFAULT_SQUAD_RANGE
    this.initial=a.sim.units.map(poseOf)
    a.screen='benchmark';$('#app').dataset.screen='benchmark'
    a.input.reset()
    return true
  }
  stop(){
    if(!this.active)return
    const a=this.app,prev=this.returnTo
    this.gpuTimer?.dispose();this.gpuTimer=null
    this.mode='idle';this.active=false;this.drawPending=false
    this.track=null;this.initial=null;this.frames=null
    if(this.scene&&a.sim===this.scene){a.sim=null;a.view?.clear()}
    this.scene=null
    a.history=prev.history;a.side=prev.side;a.group=prev.group;a.choice=prev.choice
    a.input.unlocked=prev.unlocked
    a.last=clock();a.acc=0;a.hud.reset();a.tapFire=false
    $('#app').removeAttribute('data-bench')
    a.show(prev.screen)
  }
  selectPose(id){
    const a=this.app,v=a.view
    this.viewKey=id
    this.poseInput=placeCamera(this.scene,id,this.initial)
    // Camera cuts restart motion and detail selection. Carrying the previous
    // viewing distance across a cut changes which mesh the comparison shows.
    v.resetActors()
    a.input.heading(this.scene.players[0])
    v.kick=0;v.walk=0;v.step=0;v.crouch=0;v.aim=Number(this.poseInput.aim);v.clock=0
  }
  compare(quality){
    const v=this.app.view
    if(this.mode!=='camera'||v.renderer.software||!['high','enhanced'].includes(v.quality))return
    // A reference camera can switch programs without changing the next mission.
    v.settings={...v.settings,quality:quality||(v.quality==='high'?'enhanced':'high')}
    this.nextDiag=0
    this.camera(this.viewKey,this.clean)
  }
  camera(id='overlook',clean=false){
    if(!cameraViews.includes(id))return false
    if(this.mode!=='camera'&&!this.open('camera'))return false
    this.clean=!!clean
    this.selectPose(id)
    $('#app').dataset.bench=clean?'clean':'camera'
    this.draw(0,this.poseInput,true)
    const v=this.app.view,canCompare=!v.renderer.software&&['high','enhanced'].includes(v.quality)
    const presetsBar=canCompare?`<div class="bench-presets row" role="group" aria-label="Compare presets">
      ${['high','enhanced'].map(q=>btn(presets[q],'bench-'+q,'','slim '+(q===v.quality?'selected':''),
        'aria-pressed="'+(q===v.quality)+'" title="Press C to switch presets"')).join('')}
      <kbd>C</kbd></div>`:''
    $('#screen').innerHTML=clean?'<button class="bench-reveal" aria-label="Show camera controls" data-do="bench-show"></button>':
      `<div class="bench-camera row wrap" aria-label="Reference views">
        ${presetsBar}
        ${btn('Assets · '+ASSET_QUALITY[v.env.assetQuality],'bench-assets','cube','slim','title="Compare Basic and High assets in this camera only"')}
        ${v.renderer.software&&v.settings.quality==='enhanced'?'<span class="mono">Software · High · Fast</span>':''}
        ${cameraButtons(id)}
        ${btn('Hide UI','bench-clean','eye','slim','title="Click anywhere to restore controls"')}
        ${btn('Back','bench-stop','close','slim')}
      </div>`
    return true
  }
  run(){
    const previous=this.app.view?.renderer
    if(!this.open('warmup'))return false
    this.elapsed=0;this.frames=[];this.interruptions=0;this.report=null
    this.warmFrames=0;this.measurement=null;this.memory=[];this.viewKey=null
    this.prev=null;this.lastLabel=-1
    this.track=new RescueTrack(this.scene)
    $('#app').dataset.bench='run'
    $('#screen').innerHTML=`<section class="bench-progress">
        <div class="row between"><span id="bench-phase">Warming up</span><span id="bench-time" class="mono">4 s</span>
        ${btn('Stop','bench-stop','close','slim')}</div>
        <div class="bench-track"><div id="bench-fill"></div></div>
      </section>`
    this.fill=$('#bench-fill');this.phase=$('#bench-phase');this.timer=$('#bench-time')
    this.initialRenderer=rendererDetails(this.app.view)
    this.rendererFallback=this.initialRenderer.reason?
      {phase:previous===this.app.view.renderer?'previous':'startup',second:null}:null
    this.selectPose('overlook')
    return true
  }
  begin(){
    this.selectPose('overlook');this.mode='run';this.elapsed=0
    const r=this.app.view.renderer
    if(!r.software)this.gpuTimer=new GpuTimer(r.getContext())
    this.lastLabel=-1
    this.memory.push({second:0,...sceneMemory(this.app.view)})
    this.measurement={viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},
      warmupSeconds:rounded(this.warmElapsed),warmupFrames:this.warmFrames,initialResolution:size(this.app.view)}
    this.app.hud.reset()
  }
  draw(dt,input,clean=false){
    const a=this.app
    a.input.yaw=input.yaw;a.input.pitch=input.pitch;a.input.crouch=input.crouch
    const alpha=this.mode==='run'&&this.track.tick?clamp(this.elapsed*30-this.track.tick,0,1):1
    // Poll asynchronously and bracket sampled WebGL draws only. Normal
    // missions, reference views, warm-up and software never start queries.
    const timer=this.gpuTimer
    let job
    if(timer&&!a.view.renderer.software){
      timer.poll()
      const started=timer.begin('route')
      try{job=a.view.render(dt,input,0,0,alpha,true)}
      finally{if(started)timer.end()}
    }else job=a.view.render(dt,input,0,0,alpha,this.mode!=='camera')
    if(!this.rendererFallback&&a.view.renderer.fallbackReason&&this.mode!=='camera'){
      this.rendererFallback={phase:this.mode,second:rounded(this.elapsed,3)}
    }
    if(!clean&&this.mode==='run'){
      a.weapons.frame(this.scene.players[0],Math.min(.25,dt))
      a.sound.frame(this.scene.players[0],Math.min(.25,dt))
    }
    const scene=this.scene
    const finish=()=>{
      if(this.scene!==scene)return
      if(!clean)a.hud.draw(Math.min(.25,dt))
      this.rendered()
    }
    if(job)return job.then(finish)
    finish()
  }
  progress(){
    const tenth=Math.floor(this.elapsed*10)
    if(tenth===this.lastLabel)return
    this.lastLabel=tenth
    const warm=this.mode==='warmup',duration=warm?WARM:DURATION
    this.fill.style.transform='scaleX('+clamp(this.elapsed/duration,0,1)+')'
    this.phase.textContent=warm?'Warming up':stageLabel(this.elapsed)
    this.timer.textContent=warm?Math.ceil(duration-this.elapsed)+' s':Math.floor(this.elapsed)+' / 60 s'
  }
  frame(t){
    if(!this.active&&!this.diagnostics&&!this.play)return false
    const started=this.frameStart=clock()
    if(!this.active)return false
    if(this.mode==='results')return true
    if(document.hidden){this.prev=null;return true}
    const ms=this.prev==null?0:Math.max(0,t-this.prev)
    this.prev=t
    const dt=ms/1000
    if(this.mode==='camera'){
      this.draw(0,this.poseInput,true)
      return true
    }
    this.elapsed+=dt
    if(this.mode==='warmup'){
      if(this.elapsed<WARM||this.warmFrames<3){
        const id=this.elapsed<WARM/3?'overlook':this.elapsed<2*WARM/3?'detail':'valley'
        if(id!==this.viewKey)this.selectPose(id)
        this.warmFrames++
        const job=this.draw(dt,this.poseInput)
        this.progress()
        return job||true
      }
      this.warmElapsed=this.elapsed
      this.begin()
      const job=this.draw(0,this.track.input)
      this.lastPose=cameraPose(this.app.view.camera)
      this.progress()
      const route=this.track
      const mark=()=>{if(route===this.track)this.lastSubmission=clock()}
      if(job)return job.then(mark)
      mark()
      return true
    }
    const input=this.track.advance(this.elapsed,this.event,this.app.view)
    const afterSim=clock()
    const job=this.draw(dt,input);this.progress()
    if(job){
      const route=this.track
      return job.then(()=>{if(route===this.track)this.measured(ms,started,afterSim)})
    }
    this.measured(ms,started,afterSim)
    return true
  }
  measured(ms,started,afterSim){
    const submitted=clock()
    const pose=cameraPose(this.app.view.camera)
    if(ms>0)this.frames.push({second:this.elapsed,ms,completedMs:submitted-this.lastSubmission,
      simulation:afterSim-started,render:submitted-afterSim,
      active:movingOrAiming(pose,this.lastPose,this.app.view.aim),
      cpu:submitted-started,...frameInfo(this.app.view)})
    this.lastPose=pose
    this.lastSubmission=submitted
    if(this.elapsed>=30&&this.memory.length===1)this.memory.push({second:rounded(this.elapsed),...sceneMemory(this.app.view)})
    if(this.elapsed>=DURATION)this.finish()
  }
  finish(){
    const a=this.app,s=this.scene
    const summary=summarizeFrames(this.frames)
    if(this.gpuTimer){
      this.gpuTimer.poll()
      const gpu=this.gpuTimer.stats('route')
      summary.gpuFrameMs={...gpu,medianMs:rounded(gpu.medianMs),p95Ms:rounded(gpu.p95Ms)}
      this.gpuTimer.dispose();this.gpuTimer=null
    }
    this.memory.push({second:60,...sceneMemory(a.view)})
    const changes={}
    for(const key of ['textureCount','estimatedTextureMiB','geometryCount','geometryBufferMiB','usedJSHeapMiB','wasmHeapMiB','workerHeapMiB']){
      const first=this.memory[0][key],last=this.memory.at(-1)[key]
      changes[key]=first==null||last==null?null:rounded(last-first,3)
    }
    this.report={
      version:'ridgeline-rescue-1',createdUTC:new Date().toISOString(),
      mission:s.map.name,durationSeconds:DURATION,
      browser:navigator.userAgent,requestedBackend:a.settings.backend,initialRenderer:this.initialRenderer,
      renderer:rendererDetails(a.view),rendererFallback:this.rendererFallback,
      requestedPreset:presets[a.settings.quality],preset:presets[a.view.quality]||a.settings.quality,assetQuality:a.view.env.assetQuality,adaptive:!!a.settings.adaptive,
      fov:a.settings.fov,headMotion:!!a.settings.motion,
      startup:{...navigation(),...this.startup,currentDeployToDrawMs:this.runDeployMs},
      ...this.measurement,...summary,
      cameraActivity:cameraActivity(this.frames),
      finalViewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},
      hiddenInterruptions:this.interruptions,diagnosticsVisible:this.diagnostics,
      missionResult:{difficulty:s.difficulty,status:s.status,...this.track.events,...s.stats},
      sceneMemory:this.memory,memoryChange:changes,
      windows:Array.from({length:6},(_,i)=>({startSecond:i*10,...summarizeFrames(
        this.frames.filter(f=>f.second>i*10&&(i===5||f.second<=(i+1)*10)))})),
      notes:[
        'The route advances in 1,800 fixed simulation steps. Frame intervals use animation timestamps after warm-up, sampled at loop entry when a worker is active.',
        'Camera activity uses intervals between completed submissions. Moving or aiming includes walking, turning, zoom changes and holding the sight up.',
        'Renderer submissions count measured draws only. Fallback seconds are relative to the indicated phase. Previous means the run reused an earlier fallback.',
        'CPU timings include simulation, HUD, rendering submission and any wait for the raster worker. GPU times are sparse WebGL timer samples of the 3D draw, excluding warm-up, HUD and Software.',
        'Parallel frames combine two parts of a single software draw. Worker memory is reported separately in workerHeapMiB.',
        'Texture estimates include RGBA8 images, all array layers and generated mip levels, plus the directional shadow atlas (depth + R8). The WebAssembly arena is separate. No total device memory estimate is implied.',
        'Memory changes compare the final sample to the warm scene. Lazy allocation and garbage collection can move these readings.',
        'Startup is measured once per page. Browser caches may be warm. Hidden-tab time is excluded from the route.'
      ]
    }
    this.frames=null;this.mode='results'
    $('#app').dataset.bench='results'
    this.results()
  }
  results(){
    const r=this.report,m=r.sceneMemory.at(-1),range=r.internalResolution
    const metric=(label,value)=>`<div><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`
    const win=r.missionResult.status==='won'
    const slowest=r.windows.filter(w=>w.frames).sort((a,b)=>a.averageFPS-b.averageFPS)[0]
    $('#screen').innerHTML=head('Performance','60 s benchmark')+
      `<section class="bench-report stack enters">
        <div class="eyebrow">${esc(r.preset)} &nbsp; / &nbsp; ${esc(r.renderer.api)} &nbsp; / &nbsp; ${range.median?dimensions(range.median):pretty(range.medianPixels)+' px'} median</div>
        <h2>${win?'Rescue complete':'Route complete'}</h2>
        <p class="muted">${esc(r.mission)} · Scout · ${r.frames.toLocaleString()} frames in ${pretty(r.observedSeconds)} s after ${r.warmupSeconds} s of warm-up<br>${esc(rendererLabel(r))}${r.parallelFrames?' · '+pretty(r.parallelFrames)+' frames drawn in parallel':''}</p>
        <div class="bench-metrics">
          ${metric('Average FPS',pretty(r.averageFPS))}
          ${metric('95th percentile',pretty(r.p95FrameMs)+' ms')}
          ${metric('Slowest 10 s · FPS',pretty(slowest?.averageFPS))}
          ${metric('CPU median',pretty(r.cpuFrameMs?.median)+' ms')}
          ${metric('Draw calls · median',pretty(r.drawCalls?.median))}
          ${metric('Triangles · median',pretty(r.triangles?.median))}
          ${metric('Textures · estimated',pretty(m.estimatedTextureMiB)+' MiB')}
          ${metric('First deploy to draw',pretty(r.startup.firstDeployToDrawMs)+' ms')}
          ${metric('Median FPS',pretty(r.medianFPS))}
        </div>
        ${r.gpuFrameMs?.samples>=3?`<p class="muted">WebGL draw · <b class="sea">${pretty(r.gpuFrameMs.medianMs)} ms</b> median GPU time · ${pretty(r.gpuFrameMs.p95Ms)} ms P95 &nbsp; / &nbsp; ${r.gpuFrameMs.samples} samples</p>`:''}
        <p class="muted">Moving or aiming · ${pretty(r.cameraActivity.movingOrAiming.averageFPS)} FPS (${pretty(r.cameraActivity.movingOrAiming.frames)} frames) &nbsp; / &nbsp; Still · ${pretty(r.cameraActivity.still.averageFPS)} FPS (${pretty(r.cameraActivity.still.frames)} frames)<br>
        ${pretty(r.framesOver50ms)} frames over 50 ms. Slowest stretch at ${slowest?.startSecond}–${slowest?.startSecond+10} s.
        ${r.framesAtLeast1s?`<br>Gaps of at least 1 s · ${r.framesAtLeast1s}. Longest gap · ${pretty(r.frameIntervalMs.max/1000)} s. CPU time excludes waits between frames.<br>`:''}
        Internal resolution ranged from ${dimensions(range.min)} to ${dimensions(range.max)} and finished at ${dimensions(range.final)}.</p>
        <div class="row wrap">
          ${btn('Copy results','bench-copy','copy','primary')}
          ${btn('Save JSON','bench-download','download')}
          ${btn('Run again','bench-run','play')}
          ${btn('Camera views','bench-overlook','eye')}
        </div>
        <textarea id="bench-data" readonly hidden rows="4" aria-label="Benchmark report"></textarea>
      </section>`
    $('#screen').scrollTop=0
  }
  async copy(){
    if(!this.report)return
    const report=JSON.stringify(this.report,null,2)
    try{await navigator.clipboard.writeText(report);toast('Benchmark copied')}
    catch{
      const field=$('#bench-data')
      if(!field)return
      field.hidden=false;field.value=report;field.select()
      let done=false
      try{done=document.execCommand('copy')}catch{}
      if(done){field.hidden=true;toast('Benchmark copied')}
      else{field.focus();field.select();toast('Press Ctrl+C or ⌘C to copy the selected report.')}
    }
  }
}
