import test from 'node:test'
import assert from 'node:assert/strict'
import {Benchmark,PlaytestProfile,RescueTrack,cameraViews,placeCamera,distribution,summarizeFrames,sceneMemory} from '../src/benchmark.js'
import {Mission} from '../src/sim.js'
import {checkMission,defaultMap,dist,diff} from '../src/world.js'

const mission=()=>new Mission(checkMission(defaultMap()),{difficulty:'scout'})
const initial=sim=>sim.units.map(({x,z,yaw,pitch,crouch,moving})=>({x,z,yaw,pitch,crouch,moving}))

test('reference views reset to the exact starting pose and keep the squad clear of walls',()=>{
  const sim=mission(),base=initial(sim),saved=new Map()
  const lead=sim.players[0]
  for(const id of [...cameraViews,...[...cameraViews].reverse()]){
    const i=placeCamera(sim,id,base)
    const pose=initial(sim)
    if(saved.has(id))assert.deepEqual(pose,saved.get(id))
    else saved.set(id,pose)
    assert.equal(i.yaw,lead.yaw);assert.equal(i.pitch,lead.pitch)
    assert.equal(i.aim,id==='sight')
    if(id==='overlook')assert.deepEqual(pose,base)
    for(const u of sim.friendlies)assert(!sim.world.blocked(u.x,u.z,.4),'actor inside a solid')
    for(const g of sim.guards)assert.deepEqual(pose[g.id],base[g.id])
    if(id==='detail'){
      const close=sim.squads[0].filter(u=>dist(u,lead)<3.5)
      assert.equal(close.length,1)
      assert(Math.abs(dist(close[0],lead)-2.15)<.02)
      assert(sim.world.clear(lead,close[0],.35))
    }
  }
  assert.equal(sim.time,0)
})

test('the real rescue uses collision-limited steps, squad commands, rapid turns and interaction',()=>{
  const sim=mission(),lead=sim.players[0]
  const original=initial(sim)
  const valley=placeCamera(sim,'valley',original)
  const valleyLocation={x:lead.x,z:lead.z}
  placeCamera(sim,'overlook',original)
  const track=new RescueTrack(sim),interact=sim.interact.bind(sim)
  let calls=0,distance=0,maxTurn=0,visited=false,aimedOnRidge=false
  sim.interact=side=>{
    assert.equal(sim.nextInteraction(side).action,'vip')
    calls++;interact(side)
  }
  for(let tick=1;tick<=1800;tick++){
    const before={x:lead.x,z:lead.z},yaw=track.input.yaw
    track.advance(tick/30)
    if(!track.events.viewAt&&track.input.aim&&track.input.fire)aimedOnRidge=true
    const step=dist(before,lead)
    assert(step<=3.95/30+.001,'script bypassed movement or collision')
    distance+=step
    maxTurn=Math.max(maxTurn,Math.abs(diff(track.input.yaw,yaw)))
    if(dist(lead,valleyLocation)<.025&&Math.abs(diff(track.input.yaw,valley.yaw))<.001
      &&Math.abs(track.input.pitch-valley.pitch)<.001)visited=true
  }
  assert(aimedOnRidge);assert(visited);assert(distance>132);assert(maxTurn>.16)
  assert.equal(calls,1);assert(sim.stats.shots>=4);assert(sim.stats.commands>=6)
  assert.equal(track.tick,1800)
  assert.equal(sim.saved,true);assert.equal(sim.status,'won')
  assert(track.events.rescueAt>=28&&track.events.rescueAt<32)
  assert(track.events.extractedAt>=55&&track.events.extractedAt<60)
})

test('late frames advance every fixed step exactly once and reproduce the same mission',()=>{
  const fine=new RescueTrack(mission()),slow=new RescueTrack(mission())
  for(let i=0;i<=3600;i++)fine.advance(i/60)
  const received=[]
  for(const t of [0,.4,.42,8,8,21.5,42.8,61,85])slow.advance(t,event=>received.push(event.type))
  assert.equal(slow.tick,1800)
  assert.deepEqual(initial(fine.sim),initial(slow.sim))
  assert.deepEqual(slow.events,fine.events)
  assert.deepEqual(slow.sim.stats,fine.sim.stats)
  assert.equal(received.filter(e=>e==='rescue').length,1)
  assert.equal(slow.sim.status,'won')
})

test('median, nearest-rank p95, strictly over 50 ms and actual resolution range',()=>{
  assert.equal(distribution([]),null)
  assert.deepEqual(distribution([7,1,3,2,NaN]),{median:2.5,p95:7,max:7})
  const frames=[...Array(18).fill(20),50,77].map((ms,i)=>({
    ms,cpu:8,render:7,simulation:1,calls:20+i,triangles:21001,
    width:i===4?960:1280,height:i===4?540:720
  }))
  const stats=summarizeFrames(frames)
  assert.equal(stats.medianFPS,50);assert.equal(stats.p95FrameMs,50)
  assert.equal(stats.framesOver50ms,1);assert.equal(stats.observedSeconds,.487)
  assert.equal(stats.cpuFrameMs.median,8);assert.equal(stats.drawCalls.median,29.5)
  assert.equal(stats.internalResolution.min.width,960)
  assert.equal(stats.internalResolution.max.width,1280)
  assert.equal(stats.internalResolution.final.height,720)
  assert.deepEqual(stats.internalResolution.median,{width:1280,height:720})
  assert.equal(summarizeFrames(frames.slice(3,5)).internalResolution.median,null)
})

test('a mixed run counts submitted frames and median pixels on each renderer',()=>{
  const frames=[
    ['WebGL 2',1280,720],['WebGL 2',960,540],
    ['CPU · WebAssembly',960,540],['CPU · WebAssembly',640,360],['CPU · WebAssembly',640,360]
  ].map(([api,width,height])=>({ms:20,api,width,height}))
  const stats=summarizeFrames(frames)
  assert.equal(stats.averageFPS,50)
  assert.deepEqual(stats.rendererSubmissions,[
    {api:'WebGL 2',frames:2,medianPixels:(1280*720+960*540)/2},
    {api:'CPU · WebAssembly',frames:3,medianPixels:640*360}
  ])
})

test('long frame gaps count in full even when the last one crosses the route deadline',()=>{
  const samples=[...Array(34).fill(1600),3531,5000]
  const r=summarizeFrames(samples.map(ms=>({ms,cpu:16,width:1920,height:974})))
  assert.equal(r.observedSeconds,62.931)
  assert.equal(r.framesAtLeast1s,36)
  assert.equal(r.frameIntervalMs.max,5000)
  assert.equal(r.averageFPS,.57)
  assert.equal(r.p95FrameMs,3531)
  assert.equal(r.cpuFrameMs.median,16)
})

test('live camera rates include long hitches, panning, zoom and held aim while excluding pauses',()=>{
  const profile=new PlaytestProfile(),info={width:960,height:540}
  const camera={position:{x:0,y:1,z:0},rotation:{x:0,y:0},fov:67}
  profile.sample(0,info,camera)
  camera.position.y+=.00002
  camera.rotation.x+=.000001
  profile.sample(20,info,camera)
  assert.equal(profile.report().cameraActivity.movingOrAiming.averageFPS,null)
  camera.position.x=1
  profile.sample(80,info,camera)
  camera.rotation.y=.5
  profile.sample(120,info,camera)
  camera.fov=57
  profile.sample(160,info,camera)
  profile.sample(220,info,camera,.9)
  profile.sample(3200,info,camera)
  profile.previous=null
  profile.sample(21000,info,camera)
  profile.sample(21020,info,camera)
  const r=profile.report()
  assert.equal(r.frames,7)
  assert.equal(r.framesAtLeast1s,1)
  assert.equal(r.observedSeconds,3.22)
  assert.deepEqual(r.cameraActivity.movingOrAiming,{frames:4,observedSeconds:.2,averageFPS:20})
  assert.deepEqual(r.cameraActivity.still,{frames:3,observedSeconds:3.02,averageFPS:.99})
  assert.deepEqual(profile.recent(15000).map(f=>f.ms),[20,60,40,40,60,2980,20])
  profile.sample(36020,info,camera)
  assert.deepEqual(profile.recent(15000).map(f=>f.ms),[15000])
})

test('a renderer switch retains the time of its first CPU draw in the correct phase',()=>{
  for(const phase of ['warmup','run']){
    const view={renderer:{},render(){this.renderer={software:true,fallbackReason:'Sustained WebGL stalls'}}}
    const b=new Benchmark({input:{},view})
    b.track={tick:0}
    b.mode=phase;b.elapsed=1.725
    b.draw(.1,{},true)
    b.mode='run';b.elapsed=5
    b.draw(.1,{},true)
    assert.deepEqual(b.rendererFallback,{phase,second:1.725})
  }
})

test('texture accounting includes mipmaps, shadow masks and atlases and deduplicates buffers',()=>{
  const texture=(n,mip=false)=>({isTexture:true,image:{width:n,height:n},generateMipmaps:mip})
  const atlas=texture(1024,true),shadow=texture(512),sky=texture(256),detail=texture(128)
  const mat={isMaterial:true,map:atlas,uniforms:{sky:{value:sky},repeat:{value:atlas}}}
  const shared=new Float32Array(1024*256)
  const mesh={geometry:{attributes:{position:{array:shared},normal:{array:shared.subarray(1)}}},material:mat}
  const root={traverse(fn){fn(mesh);fn(mesh)}}
  const mem=sceneMemory({renderer:{info:{memory:{textures:4,geometries:1}}},
    env:{shadows:shadow,atlases:{facet:atlas},detail},hands:root,scene:root})
  assert.equal(mem.textureCount,4)
  assert.equal(mem.estimatedTextureMiB,6.646)
  assert.equal(mem.geometryBufferMiB,1);assert.equal(mem.geometryCount,1)
  assert.equal(mem.rendererTextures,4)
})

test('texture arrays keep nine layers through every mip, sun attachments and Wasm memory count once',()=>{
  const array=n=>({isTexture:true,image:{width:n,height:n,depth:9},generateMipmaps:true})
  const surface=array(512),relief=array(256),width=3072,height=1536
  const depthTexture={isTexture:true,image:{width,height}},texture={...depthTexture}
  const uniforms={uPhoto:{value:surface},relief:{value:relief},sunDepth:{value:depthTexture}}
  const shadowBytes=width*height*5
  const env={uniforms,material:{isMaterial:true,uniforms},surface,relief,shadowBytes,atlas:{depthTexture,texture,width,height}}
  const renderer={fast:{memory:{buffer:{byteLength:32*1024*1024}}}}
  const mem=sceneMemory({env,renderer})
  assert.equal(mem.textureCount,4)
  assert.deepEqual(mem.textures.filter(t=>t.layers===9).map(t=>t.estimatedMiB),[12,3])
  assert.equal(mem.shadowBytes,shadowBytes)
  assert.equal(mem.shadowAtlasMiB,22.5)
  assert.equal(mem.estimatedTextureMiB,37.5)
  assert.equal(mem.wasmHeapMiB,32)
  assert.equal(mem.wasmArenaBytes,32*1024*1024)
})

test('settings reached from play, editor or a lobby cannot replace the active mission',()=>{
  for(const block of [{sim:{}},{net:{}},{playtest:true},{screen:'editor'}]){
    const app={screen:'settings',...block,start(){assert.fail('attempted to start in a live session')}}
    const b=new Benchmark(app)
    assert.equal(b.run(),false)
    assert.equal(b.camera('overlook'),false)
    assert.equal(b.active,false)
  }
})

test('playtest reports contain actual completed frames, local camera positions and bounded history',()=>{
  const profile=new PlaytestProfile()
  const info={width:960,height:540,triangles:31331,calls:41,render:6,cpu:8}
  const camera={position:{x:15,z:-26},rotation:{y:Math.PI/2}}
  assert.equal(profile.report(),null)
  for(let i=0;i<=200;i++)profile.sample(i*20,info,camera)
  profile.previous=null
  for(let i=0;i<=100;i++)profile.sample(70000+i*20,info,camera)
  const r=profile.report()
  assert.equal(r.frames,300)
  assert.equal(r.observedSeconds,6)
  assert.equal(r.averageFPS,50)
  assert.equal(r.framesOver34ms,0)
  assert.equal(r.p99FrameMs,20)
  assert.equal(r.internalResolution.medianPixels,960*540)
  assert.equal(r.windows.length,3)
  assert.deepEqual(r.windows[0].camera,{x:15,z:-26,headingDegrees:270})
  for(let i=1;i<=7400;i++)profile.sample(72000+i*10,info,camera)
  assert.equal(profile.frames.length,3600)
  assert.equal(profile.report().observedSeconds,36)
  for(let i=1;i<=1800;i++)profile.sample(146000+i*50,info,camera)
  assert.equal(profile.report().observedSeconds,60)
  assert.equal(profile.report().averageFPS,20)
})

test('playtest timing windows keep asynchronous GPU samples distinct from HUD and simulation',()=>{
  const profile=new PlaytestProfile()
  const camera={position:{x:7,y:3.2,z:4},rotation:{x:-Math.PI/6,y:-Math.PI/4},fov:51}
  const info={width:1920,height:974,cpu:10,simulation:2,render:5,hud:1,casters:44000,scoped:true}
  const sample={}
  profile.sample(0,info,camera)
  for(let i=1;i<=150;i++)profile.sample(i*20,{...info,gpu:i===25?sample:null},camera)
  const empty={samples:0,medianMs:null,p95Ms:null}
  assert.deepEqual(profile.report().gpuFrameMs,empty)
  sample.ms=4.75
  const r=profile.report()
  assert.equal(r.scopedFrames,150)
  assert.equal(r.shadowTriangles.median,44000)
  assert.equal(r.hudMs.median,1)
  assert.equal(r.simulationMs.median,2)
  assert.equal(r.renderSubmitMs.median,5)
  assert.deepEqual(r.gpuFrameMs,{samples:1,medianMs:4.75,p95Ms:4.75})
  assert.deepEqual(r.windows[0].gpuFrameMs,r.gpuFrameMs)
  assert.deepEqual(r.windows[1].gpuFrameMs,empty)
  assert.deepEqual(r.windows[0].camera,{x:7,z:4,height:3.2,headingDegrees:45,pitchDegrees:-30,fovDegrees:51})
  profile.beginDraw({getContext:()=>({getExtension:()=>null})})
  profile.endDraw()
  assert.equal(profile.report().gpuTimer,'unsupported')
  profile.beginDraw({software:true})
  profile.endDraw()
  assert.equal(profile.report().gpuTimer,null)
})

test('A coordinated assault can rescue the scout on Regular under covering fire',()=>{
  const sim=new Mission(checkMission(defaultMap()),{difficulty:'regular',squadRange:60})
  const track=new RescueTrack(sim)
  let coveringShots=0
  const count=e=>{
    if(e.type==='shot'&&[3,4].includes(e.id))coveringShots++
  }
  track.advance(8.4)
  assert(sim.order(0,2,'free'))
  assert(sim.order(0,1,'move',{x:0,z:12}))
  track.advance(15,count)
  assert(sim.order(0,2,'follow'))
  // The rear pair also covers the advance down to the chapel road.
  track.advance(24.6,count)
  assert(coveringShots>0)
  assert(sim.order(0,2,'free'))
  assert(sim.order(0,1,'move',sim.prisoner))
  track.advance(30)
  assert(sim.release&&sim.release.helper!==sim.players[0].id)
  track.advance(60)
  assert.equal(sim.status,'won')
  assert(sim.stats.alarms>0)
  assert(sim.stats.shots>0)
})
