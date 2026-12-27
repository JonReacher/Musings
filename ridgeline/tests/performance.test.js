import test from 'node:test'
import assert from 'node:assert/strict'
import {FrameBudget,emulated,renderScale,pixels,effectiveQuality,operatorRanges,operatorLevel} from '../src/performance.js'

test('operator detail tracks sight magnification and resolution without flapping between levels',()=>{
  const ranges=operatorRanges(540,67,true,'medium',{})
  assert.deepEqual(operatorRanges(1080,67,false,'high',{}),operatorRanges(1080,67,false,'enhanced',{}))
  const {near,mid}=ranges
  assert(near>0&&mid>near)
  for(const [boundary,inside] of [[near,0],[mid,1]]){
    assert.equal(operatorLevel(boundary*.99,-1,ranges),inside)
    assert.equal(operatorLevel(boundary*1.01,-1,ranges),inside+1)
    assert.equal(operatorLevel(boundary*1.10,inside,ranges),inside)
    assert.equal(operatorLevel(boundary*.96,inside+1,ranges),inside+1)
    assert.equal(operatorLevel(boundary*1.2,inside,ranges),inside+1)
    assert.equal(operatorLevel(boundary*.8,inside+1,ranges),inside)
  }
  assert.equal(operatorRanges(1080,67,true,'medium',{}).near,near*4)
  assert(operatorRanges(540,67,false,'medium',{}).near>near)
  assert.equal(operatorLevel(near*6,1,operatorRanges(540,23,true,'medium',{})),0)
  assert.equal(operatorLevel(mid*6,2,operatorRanges(540,23,true,'medium',{})),1)
})

const settings={quality:'medium',backend:'auto',adaptive:true}

test('Enhanced honours fixed 1080p and selects the High Fast workload only on Software',()=>{
  const fixed={quality:'enhanced',adaptive:false,backend:'gpu'}
  const b=new FrameBudget(true)
  assert.equal(effectiveQuality('enhanced',false),'enhanced')
  assert.equal(effectiveQuality('enhanced',true),'native')
  assert.equal(effectiveQuality('high',true),'high')
  assert.equal(effectiveQuality('toString',false),'medium')
  for(const software of [false,true]){
    b.configure(fixed,software,true)
    const key=effectiveQuality(fixed.quality,software)
    const area=(software?pixels.software:pixels.webgl)[key]
    assert.equal(renderScale(1536,864,1.25,area,b.factor),1.25)
    assert.equal(renderScale(3840,2160,1,area,b.factor),.5)
  }
  b.configure({...fixed,adaptive:true},true,true)
  assert.equal(b.factor,896/1920)
  assert(b.detail)
  assert.equal(fixed.quality,'enhanced')
  const adaptive={...fixed,adaptive:true}
  b.configure(adaptive,true,false)
  for(let i=0;i<80;i++)b.sample(.05,45,adaptive,true,false)
  assert.equal(Math.round(b.factor*1920),384)
})
const laptop={quality:'native',backend:'cpu',adaptive:true}
test('adaptive High · Fast starts at a playable area and sizes for movement, not a cached view',()=>{
  const b=new FrameBudget()
  const width=()=>Math.round(b.factor*1920)
  const run=(n,ms,cost,reuse=false)=>{for(let i=0;i<n;i++)b.sample(ms/1000,cost,laptop,true,true,reuse)}
  b.configure(laptop,true,true)
  assert.equal(width(),896)
  for(const [w,h] of [[1920,1080],[1920,974],[900,1600]]){
    const scale=renderScale(w,h,1,pixels.software.native,b.factor)
    assert(Math.abs(w*h*scale*scale-451584)<.01)
  }
  assert.equal(renderScale(720,360,1,pixels.software.native,b.factor),1)
  run(500,16,4,true)
  assert.equal(width(),896)
  run(1,1700,120)
  run(250,33.33,25)
  assert.equal(width(),896)
  run(80,38,31)
  assert.equal(width(),832)
  run(300,28.57,25)
  assert.equal(width(),832)
  run(150,32,22)
  assert.equal(width(),896)
  // A short glimpse at the sky between buildings cannot raise the budget.
  run(65,16.67,12)
  assert.equal(width(),896)
  run(240,16.67,10)
  assert(width()>896)
  const moving=width()
  run(2400,16,2,true)
  assert.equal(width(),moving)
  b.sample(.033,20,{...laptop,adaptive:false},true)
  assert.equal(b.factor,1)
})
test('High · Fast preserves detail through brief pressure and recovers from sustained overload',()=>{
  const b=new FrameBudget()
  const run=(n,ms,cost)=>{for(let i=0;i<n;i++)b.sample(ms/1000,cost,laptop,true)}
  run(20,50,43)
  assert.equal(Math.round(b.factor*1920),832)
  run(150,50,43)
  assert.equal(Math.round(b.factor*1920),512)
  run(300,33.33,22)
  assert.equal(Math.round(b.factor*1920),896)
  run(1600,16.67,8)
  assert.equal(b.factor,1)
  b.reset()
  b.sample(.02,6,{...laptop,backend:'auto'},false)
  assert.equal(b.factor,1)
  b.sample(.02,6,laptop,true)
  assert.equal(Math.round(b.factor*1920),896)
  b.sample(.02,6,settings,true)
  assert.equal(b.factor,1)
})
test('High · Fast accounts for slow presentation and for disabled WebAssembly',()=>{
  const b=new FrameBudget()
  for(let i=0;i<90;i++)b.sample(.045,29,laptop,true,true)
  assert.equal(Math.round(b.factor*1920),832)
  b.configure(laptop,true,false)
  assert.equal(Math.round(b.factor*1920),512)
  for(let i=0;i<200;i++)b.sample(1/60,7,laptop,true,false,true)
  assert.equal(Math.round(b.factor*1920),512)
  for(let i=0;i<80;i++)b.sample(.05,45,laptop,true,false)
  assert.equal(Math.round(b.factor*1920),384)
  b.sample(.05,45,{...laptop,adaptive:false},true,false)
  assert.equal(b.factor,1)
})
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
