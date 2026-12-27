import test from 'node:test'
import assert from 'node:assert/strict'
import {FrameBudget,emulated,renderScale,pixels} from '../src/performance.js'

const settings={quality:'medium',backend:'auto',adaptive:true}
test('High · Fast holds native laptop resolution across an automatic renderer switch',()=>{
  const s={...settings,quality:'native',adaptive:false}
  const b=new FrameBudget(true)
  for(const size of [[1920,974],[1920,1080],[1280,720]]){
    for(const path of ['webgl','software']){
      assert.equal(renderScale(...size,1,pixels[path].native,b.factor),1)
      assert.equal(renderScale(3840,2160,1,pixels[path].native,b.factor),.5)
    }
  }
  b.sample(0,0,s,false)
  assert.equal(b.sample(1.7,16,s,false),false)
  assert.equal(b.sample(1.7,16,s,false),true)
  b.reset()
  for(let i=0;i<200;i++)assert.equal(b.sample(.059,48,s,true),false)
  assert.equal(b.factor,1)
})
test('adaptive WebGL reduces work while a named GPU recovers from startup stalls',()=>{
  const b=new FrameBudget(true)
  for(const t of [0,.33,.41])assert.equal(b.sample(t,2,settings,false),false)
  assert.equal(b.factor,.65)
  for(let i=0;i<150;i++)assert.equal(b.sample(1/60,2,settings,false),false)
  assert(b.factor>.65)
  b.reset()
  for(const t of [0,.31,.32,.33])assert.equal(b.sample(t,2,settings,false),false)
  assert.equal(b.sample(.34,2,settings,false),true)
  b.reset()
  for(const t of [0,.05,.05,.05,.05])assert.equal(b.sample(t,2,settings,false),false)
  assert.equal(b.factor,.78)
  b.reset()
  for(let i=0;i<10;i++)assert.equal(b.sample(.4,4,{...settings,backend:'gpu',adaptive:false},false),false)
  assert.equal(b.factor,1)
})
test('software adapts to sustained missed frames quickly but ignores one expensive upload',()=>{
  const b=new FrameBudget()
  b.sample(0,0,settings,true)
  b.sample(.17,150,settings,true)
  for(let i=0;i<7;i++)b.sample(1/60,10,settings,true)
  assert.equal(b.factor,1)
  b.resetClock()
  for(let i=0;i<7;i++)b.sample(1/30,21,settings,true)
  assert(b.factor<1)
})
test('recognizes emulation without blacklisting ordinary integrated GPUs or masked names',()=>{
  for(const name of ['ANGLE, SwiftShader Device (Subzero)','Mesa llvmpipe','lavapipe','softpipe','swrast',
    'Microsoft Basic Render Driver','D3D11 WARP','Software Rasterizer'])assert.ok(emulated(name),name)
  for(const name of ['','WebKit WebGL','ANGLE (Intel, Iris Xe)','AMD Radeon','Apple M2','NVIDIA GeForce'])assert.ok(!emulated(name),name)
})
test('a single stall, startup or focus change cannot force a renderer switch',()=>{
  const b=new FrameBudget()
  for(const seconds of [1.5,.7,1/60,1/60,.65])assert.equal(b.sample(seconds,2,settings,false),false)
  b.resetClock()
  assert.equal(b.sample(1.7,2,settings,false),false)
  assert.equal(b.sample(.42,2,settings,false),false)
  assert.equal(b.sample(.43,2,settings,false),true)
})
test('detects sustained slow WebGL independently of adapter name and honors fixed WebGL',()=>{
  for(const [backend,adaptive,expect] of [['auto',true,true],['auto',false,true],['gpu',true,true],['gpu',false,false]]){
    const b=new FrameBudget()
    for(let i=0;i<6;i++)assert.equal(b.sample(.1,2,{...settings,backend,adaptive},false),false)
    assert.equal(b.sample(.1,2,{...settings,backend,adaptive},false),expect)
    assert.equal(b.sample(.7,2,{...settings,backend,adaptive},true),false)
  }
})
test('adaptive scale targets 60, bounds resolution, restores it gradually and respects fixed settings',()=>{
  const b=new FrameBudget()
  const run=(n,seconds,work)=>{for(let i=0;i<n;i++)b.sample(seconds,work,settings,true)}
  run(80,1/60,10)
  assert.equal(b.factor,1)
  run(25,1/30,26)
  assert(b.factor<1)
  run(180,1/30,26)
  assert.equal(b.factor,2/3)
  run(40,1/60,8)
  assert.equal(b.factor,2/3)
  run(120,1/60,8)
  assert(b.factor>2/3&&b.factor<.8)
  b.sample(1/20,31,{...settings,adaptive:false},true)
  assert.equal(b.factor,1)
})

test('small windows retain native pixels and a 30 Hz CPU display with headroom keeps its budget',()=>{
  assert.equal(renderScale(500,250,1,pixels.software.medium,2/3),1)
  assert.equal(renderScale(1920,1080,1,pixels.webgl.medium,.75),.5)
  assert.equal(renderScale(320,180,2,pixels.software.medium,2/3),2)
  const b=new FrameBudget()
  for(let i=0;i<150;i++)b.sample(1/30,9,settings,true)
  assert.equal(b.factor,1)
})
test('sustained slow graphics get a recovery path after exhausting the scaling budget',()=>{
  const b=new FrameBudget()
  let switched=false
  for(let i=0;i<140&&!switched;i++)switched=b.sample(.05,2,settings,false)
  assert(switched)
  assert.equal(b.factor,.65)
  b.reset()
  for(let i=0;i<180;i++)assert.equal(b.sample(.05,46,settings,true,false),false)
  assert.equal(b.factor,.4)
  for(let i=0;i<1400;i++)b.sample(1/60,8,settings,true)
  assert.equal(b.factor,1)
  for(let i=0;i<120;i++)assert.equal(b.sample(.05,2,{...settings,backend:'gpu',adaptive:false},false),false)
})
