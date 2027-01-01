import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import asc from 'assemblyscript/asc'
import {Matrix4,PerspectiveCamera} from 'three'
import {createFire} from '../src/fire.js'
import {fireAtlas,fireRanges} from '../src/fire-art.js'
import {STREAK} from '../src/embers.js'
import {fireLight,fireParticles} from '../src/fire-raster.js'
import {CombatLights} from '../src/combat-light.js'
import {combatLight} from '../src/combat-raster.js'
import {moonlight} from '../src/moonlight.js'
import {applyAir,cameraAir} from '../src/atmosphere.js'
import {larkspurDay} from '../src/color-grade.js'
import {sampleMist} from '../src/mist.js'
import {Sensor,NIGHT,THERMAL} from '../src/vision.js'

// The scalar build is also the reference for each SIMD path. Use dyadic
// gradients here so stepping by four pixels is exact in single precision.
const source=await readFile(new URL('../src/pixels.ts',import.meta.url),'utf8')
const width=15,height=7,count=width*height
const sky=65536,pine=sky+2048**2*4,cover=pine+1024**2*4
const grass=cover+1024**2*4,tuft=grass+512**2*4,surface=tuft+256**2*4
const blank=0xff112233
async function compile(simd){
  const result=await asc.compileString(source,{optimizeLevel:3,runtime:'stub',noAssert:true,enable:simd?['simd']:[]})
  if(result.error)throw Error(result.stderr.toString())
  const module=new WebAssembly.Module(result.binary)
  const wasm=new WebAssembly.Instance(module).exports
  const start=wasm.init(width,height),mem=wasm.memory.buffer
  const rgb=new Uint32Array(mem,start,count),depth=new Float32Array(mem,start+count*4,count)
  // Synthetic textures with distinct texels and nonuniform alpha.
  const pixels=new Uint32Array(mem,sky,(surface+10*512**2*4-sky)/4)
  for(let i=0;i<pixels.length;i++)pixels[i]=Math.imul(i,0x5d9f91)
  new Uint8Array(mem,4256,9).set([87,157,66,106,105,100,134,109,57])
  for(let i=0;i<7;i++)wasm.prepare(i,true)
  wasm.materials(true)
  wasm.tint(0xff948474)
  return {module,wasm,mem,rgb,depth,end:start+count*8}
}
const scalar=await compile(false),vector=await compile(true)
const kernels=[scalar,vector]
test('Combat lighting preserves sky and depth across scalar, SIMD and JS paths',()=>{
  const w=97,h=53,n=w*h
  const cam=new PerspectiveCamera(65,w/h,.09,420)
  cam.position.set(1,1.5,5)
  cam.rotation.y=.3
  cam.updateMatrixWorld()
  const lights=new CombatLights()
  lights.event({type:'shot',start:cam.position,yaw:.3},0)
  lights.flash({x:-2,y:4,z:-7},0,4,.2,.8)
  lights.update(.01,cam)
  const depth=Float32Array.from({length:n},(_,i)=>i<2*w?0:[.3,.07,.1,64,.55][i%5])
  const reference={w,h,cx:w/2,cy:h/2,rgb:new Uint32Array(n).fill(blank),depth:depth.slice()}
  combatLight(reference,cam,lights)
  assert.equal(reference.rgb[0],blank)
  assert.notEqual(reference.rgb[n-1],blank)
  for(const {module} of kernels){
    const fast=new WebAssembly.Instance(module).exports
    const start=fast.init(w,h),mem=fast.memory.buffer
    const r={...reference,fast,rgb:new Uint32Array(mem,start,n),depth:new Float32Array(mem,start+4*n,n)}
    r.depth.set(depth);r.rgb.fill(blank)
    combatLight(r,cam,lights)
    assert.deepEqual(r.depth,depth)
    for(let i=0;i<n;i++)for(const shift of [0,8,16]){
      assert(Math.abs((r.rgb[i]>>>shift&255)-(reference.rgb[i]>>>shift&255))<=1)
    }
  }
})

for(const high of [false,true])test((high?'High':'Basic')+' fire light, smoke, flames and sensor masks agree in JS and both Wasm kernels',()=>{
  const w=81,h=47,n=w*h
  const camera=new PerspectiveCamera(65,w/h,.09,420)
  camera.position.set(0,1.5,5)
  camera.updateMatrixWorld()
  const map={version:4,theater:{fire:'always',detail:'high'},items:[{k:'blaze',x:0,z:0,r:0,s:1}],seed:413}
  const world={height:()=>0,meshGround:()=>0,solids:[]}
  const fire=createFire({map,world,night:true},world,high)
  const sensor=new Sensor(w,h)
  const base={w,h,cx:w/2,cy:h/2,sensor}
  const input=new Uint32Array(n).fill(0xff130d0a)
  const depth=Float32Array.from({length:n},(_,i)=>[0,64,.35,.14,.14,.14,.12][i%7])
  // Use independent framebuffers so the atlas cannot overwrite the texture
  // probes used by the rest of the kernel suite.
  const paths=kernels.map(({module})=>{
    const fast=new WebAssembly.Instance(module).exports
    const start=fast.init(w,h)
    fast.memory.grow(128)
    const memory=fast.memory.buffer
    return {...base,fast,matrices:new Float32Array(memory,4096,32),cache:new WeakMap(),
      arena:start+n*8,reserve:end=>assert(end<=memory.byteLength),
      rgb:new Uint32Array(memory,start,n),depth:new Float32Array(memory,start+n*4,n)}
  })
  for(const vision of [0,NIGHT,THERMAL]){
    fire.prepare(camera,w,h,1.75,null,vision)
    const trails=fire.particles.subarray(0,fire.count*12).some((v,i)=>i%12===5&&v===STREAK)
    assert.equal(trails,vision!==THERMAL)
    const expected={...base,vision,rgb:input.slice(),depth:depth.slice()}
    for(const r of [expected,...paths]){
      r.vision=vision;r.rgb.set(input);r.depth.set(depth)
      if(vision!==THERMAL)fireLight(r,camera,fire)
      fireParticles(r,fire)
      assert.deepEqual(r.depth,depth)
      assert.notDeepEqual(r.rgb,input)
      for(let i=0;i<n;i++)for(const shift of [0,8,16,24]){
        const actual=r.rgb[i]>>>shift&255,want=expected.rgb[i]>>>shift&255
        assert(Math.abs(actual-want)<=3,`Pixel ${i}, channel ${shift} expected ${want}, got ${actual}`)
      }
    }
    assert.deepEqual(paths[0].rgb,paths[1].rgb)
  }
  // Include a subpixel streak, clipped viewport edges, every orientation
  // and horizontal and vertical zero components in the two Wasm paths.
  const vectors=[[0,0],[15,0],[0,-13],[-17,11],[10,-9],[-14,-9],[12,16]]
  const p=Float32Array.from(vectors.flatMap(([dx,dy],i)=>[
    2.43+12.79*i,20+i*3,.98*dx,dy,.22,STREAK,.68,2.35,1.7,1.1,.72,19]))
  for(const vision of [0,NIGHT]){
    const expected={...base,vision,rgb:input.slice(),depth:depth.slice()}
    for(const r of [expected,...paths]){
      r.vision=vision;r.rgb.set(input);r.depth.set(depth)
      fireParticles(r,{particles:p,count:vectors.length,highAssets:high})
      assert.notDeepEqual(r.rgb,input)
      assert.deepEqual(r.depth,depth)
      for(let i=0;i<n;i++)for(const shift of [0,8,16]){
        const actual=r.rgb[i]>>>shift&255,want=expected.rgb[i]>>>shift&255
        assert(Math.abs(actual-want)<=1,'Streak mismatch at '+i+' '+shift)
      }
    }
    assert.deepEqual(paths[0].rgb,paths[1].rgb)
  }
  fire.dispose()
})

test('cropped fire sprites reuse columns across rows without leaking into sky memory',()=>{
  // Exceed the first-page scratch budget and include nonaligned starts,
  // wide halos, overlapping sprites and a partly occluded scalar tail.
  const w=14613,h=7,n=w*h
  const atlas=fireAtlas(true),spans=fireRanges(atlas)
  const sprites=new Float32Array([
    8236.25,4.125,8192,5,.45,49,.76,.1,.5,.85,.94,11,
    7296.75,3.25,13704,6,.4,15,.91,.5,1,.72,.4,0,
    7294,3.75,7401,6,.38,56,.53,1,1,.81,.22,9,
    7327.25,1.875,31.5,6,.41,51,.74,.1,.62,.85,1,0,
    14612,2,15,4,.2,57,.69,.9,1,.8,.16,7
  ])
  const frames=kernels.map(({module})=>{
    const f=new WebAssembly.Instance(module).exports
    const base=f.init(w,h),image=base+n*8,ranges=image+atlas.byteLength
    const list=ranges+spans.byteLength,mask=list+sprites.byteLength
    f.memory.grow(80)
    const mem=f.memory.buffer,bytes=new Uint8Array(mem)
    bytes.set(atlas,image);bytes.set(spans,ranges)
    new Float32Array(mem,list,sprites.length).set(sprites)
    bytes.fill(203,sky,sky+256)
    const rgb=new Uint32Array(mem,base,n),depth=new Float32Array(mem,base+n*4,n)
    for(let i=0;i<n;i++){
      bytes[mask+i]=i*13
      depth[i]=i%9===0?64:(i%3)*.18
    }
    return [0,mask].map(aperture=>{
      rgb.fill(blank)
      f.fireParticles(image,list,sprites.length/12,aperture,0,false,true)
      const expected=rgb.slice()
      assert(rgb.some(p=>p!==blank))
      rgb.fill(blank)
      f.fireParticles(image,list,sprites.length/12,aperture,ranges,false,true)
      assert(bytes.subarray(sky,sky+256).every(b=>b===203))
      assert.deepEqual(rgb,expected)
      return expected
    })
  })
  assert.deepEqual(frames[0],frames[1])
})

test('large clipped smoke rows and opaque glow retain every channel behind irregular cover',()=>{
  for(const highAssets of [false,true])for(const [w,h] of [[319,153],[6511,5]]){
    // Cross the row-cache size limit and exercise partial SIMD groups.
    const n=w*h,paths=kernels.map(({module})=>{
      const fast=new WebAssembly.Instance(module).exports
      const start=fast.init(w,h)
      fast.memory.grow(96)
      const mem=fast.memory.buffer
      return {w,h,fast,cache:new WeakMap(),arena:start+n*8,
        reserve:end=>assert(end<=mem.byteLength),
        rgb:new Uint32Array(mem,start,n),depth:new Float32Array(mem,start+n*4,n)}
    })
    const sensor={aperture:Uint8Array.from({length:n},(_,i)=>i*147)}
    const input=Uint32Array.from({length:n},(_,i)=>0xff000000|Math.imul(i,0x13ab85))
    const depth=Float32Array.from({length:n},(_,i)=>
      (i%w+(i/w|0))%19<9?0:[64,.17,.078,.125,.086][(i%w/11|0)%5])
    const parts=[
      w/2,91,w,383,0,52,.74,0,.6,.36,.19,0,
      w-20.25,43,154,209,.13,53,.72,0,.51,.29,.18,13,
      58.25,-13.5,157,201,.182,51,.65,0,.47,.31,.13,17,
      w/2,35,w*.51,112,.139,56,.611,1,.52,1,.054,11,
      15,13,117,105,0,56,.0015,1,.044,.058,1,0,
      167,92,-17.5,7.25,.119,STREAK,.83,3.74,1.6,.9,.27,13]
    const fire={highAssets,particles:Float32Array.from(parts),count:parts.length/12}
    for(const vision of [0,NIGHT]){
      for(const r of paths){
        Object.assign(r,{vision,sensor,night:null})
        r.depth.set(depth)
        r.rgb.set(input)
        fireParticles(r,fire)
        const all=r.rgb.slice()
        r.night={}
        r.rgb.set(input)
        fireParticles(r,fire)
        assert.ok(all.every((c,i)=>c===r.rgb[i]),'A cropped halo changed a visible channel')
        assert.deepEqual(r.depth,depth)
        assert.ok(all.some((c,i)=>c!==input[i]))
      }
      assert.ok(paths[0].rgb.every((c,i)=>c===paths[1].rgb[i]),'Row interpolation changed a channel')
    }
  }
})

test('fog and exposure match the JS renderer in both Wasm kernels, including sky, hands and odd widths',()=>{
  const input=new Uint32Array(count),depth=new Float32Array(count)
  for(const visibility of [0,25,142,500])for(const exposure of [60,101,140])for(const night of [false,true]){
    const air=cameraAir({visibility,exposure},night)
    for(let i=0;i<count;i++){
      input[i]=0xff000000|Math.imul(i+4,0x273afb)
      depth[i]=[0,64,128,1/290,1/25,1/500,.0625,1/(i+1),1/(visibility||1)][i%9]
    }
    const expected=input.slice()
    applyAir({rgb:expected,depth},air)
    for(const k of kernels){
      k.rgb.set(input);k.depth.set(depth)
      applyAir({rgb:k.rgb,depth:k.depth,fast:k.wasm},air)
      assert.deepEqual(k.depth,depth)
      for(let i=0;i<count;i++)for(const shift of [0,8,16,24]){
        const actual=k.rgb[i]>>>shift&255,want=expected[i]>>>shift&255
        assert(Math.abs(actual-want)<=1,`Pixel ${i}, channel ${shift} expected ${want}, got ${actual}`)
      }
    }
    compare()
  }
})

test('Larkspur daylight and fog share one pass across JS, scalar and SIMD',()=>{
  const w=347,h=9,n=w*h,grade=larkspurDay()
  const input=Uint32Array.from({length:n},(_,i)=>0xff000000|Math.imul(i,0x6d0c13))
  const depth=Float32Array.from(input,(_,i)=>[0,.08,64,.9,.04,128,0,.002,.2][i%9])
  const camera=new PerspectiveCamera(60,w/h,.1,420)
  for(const air of [null,cameraAir({visibility:240},false,null,false),cameraAir({visibility:120},false)]){
    const grid=sampleMist({air},camera)
    const rgb=input.slice()
    applyAir({w,h,rgb,depth},air,grid,grade)
    for(const {module} of kernels){
      const fast=new WebAssembly.Instance(module).exports
      const start=fast.init(w,h),table=start+8*n
      fast.memory.grow(Math.ceil(grade.atlas.length/65536))
      const mem=fast.memory.buffer
      new Uint8Array(mem,table,grade.atlas.length).set(grade.atlas)
      const frame={w,h,fast,rgb:new Uint32Array(mem,start,n),depth:new Float32Array(mem,start+4*n,n),
        gradeAddress:()=>table}
      frame.rgb.set(input)
      frame.depth.set(depth)
      applyAir(frame,air,grid,grade)
      assert.deepEqual(frame.depth,depth)
      for(let i=0;i<n;i++)for(const shift of [0,8,16,24]){
        assert(Math.abs((frame.rgb[i]>>>shift&255)-(rgb[i]>>>shift&255))<=1)
      }
    }
  }
})

test('drifting fog matches JS in both kernels at depth breaks and odd row ends',()=>{
  const w=917,h=53,n=w*h
  const camera=new PerspectiveCamera(68,16/9,.055,420)
  camera.position.set(3,3,-15)
  camera.rotation.set(-.15,-.32,.04)
  camera.updateMatrixWorld()
  const air=cameraAir({visibility:120,exposure:135},false)
  const grid=sampleMist({air},camera,1.5,{x:3,z:2})
  const depth=Float32Array.from({length:n},(_,i)=>[0,64,.01,1/23,1/125,1/380][i%6])
  const reference={w,h,rgb:new Uint32Array(n).fill(blank),depth:depth.slice()}
  applyAir(reference,air,grid)
  for(const {module} of kernels){
    const fast=new WebAssembly.Instance(module).exports
    const start=fast.init(w,h),mem=fast.memory.buffer
    const r={w,h,fast,rgb:new Uint32Array(mem,start,n),depth:new Float32Array(mem,start+4*n,n)}
    r.depth.set(depth);r.rgb.fill(blank)
    applyAir(r,air,grid)
    assert.deepEqual(r.depth,depth)
    for(let i=0;i<n;i++)for(const shift of [0,8,16]){
      assert(Math.abs((r.rgb[i]>>>shift&255)-(reference.rgb[i]>>>shift&255))<=1)
    }
  }
})

test('the vector sensor matches JS exactly, including odd row tails and cold sky',()=>{
  const {wasm,rgb,depth,end}=vector,sensor=new Sensor(width,height)
  for(let i=0;i<count;i++)depth[i]=i%3?i*.125:0
  const saved=depth.slice()
  for(const mode of [NIGHT,THERMAL])for(const world of [null,depth]){
    for(let i=0;i<count;i++)rgb[i]=Math.imul(i+31,0x738bdd87)
    const expected=rgb.slice()
    sensor.apply(expected,mode,2.41,1.24,world)
    sensor.apply(rgb,mode,2.41,1.24,world,wasm,end)
    assert.deepEqual(rgb,expected)
    assert.deepEqual(depth,saved)
  }
})
function compare(){
  assert.deepEqual(vector.rgb,scalar.rgb)
  assert.deepEqual(vector.depth,scalar.depth)
}

test('night lamps, sky, hands and flashlights agree in JS and both Wasm kernels',()=>{
  const field={x0:-12,z0:-12,cell:8,w:4,h:4,texels:new Uint32Array(4*4*5),floorOrigin:-48,floorUnit:1/3}
  for(let i=0;i<5;i++)field.texels.fill(0x90576880-i*0x070605,i*16,i*16+16)
  const camera={matrixWorld:new Matrix4().makeTranslation(0,1.5,0),projectionMatrix:new Matrix4()}
  camera.projectionMatrix.elements[5]=2000/height
  const input=new Uint32Array(count),depth=new Float32Array(count)
  for(let i=0;i<count;i++){
    input[i]=0xff603a20+i*0x010101
    depth[i]=[0,.25,.25,.25,.25,.25,.125,64,128,256,512,1,.5,.25,.25][i%width]
  }
  input[13]=0xfe9bddff
  input[14]=0xfd487bbb
  for(const [floorOrigin,floorUnit] of [[-48,1/3],[-54,.5]])for(const torch of [true,false])for(const n of [0,2]){
    const zones=new Float32Array([7,-1,.25,1,0,-4,.25,.78])
    Object.assign(field,{floorOrigin,floorUnit,circuits:{count:n,zones}})
    camera.matrixWorld.elements[13]=floorOrigin+144*floorUnit+1.5
    field.torch=torch
    const expected=input.slice()
    moonlight({rgb:expected,depth,w:width,h:height,cx:width/2,cy:height/2},camera,field)
    if(n)assert((expected[13]&255)<70)
    else assert.equal(expected[13],0xff9bddff)
    for(const k of kernels){
      k.rgb.set(input);k.depth.set(depth)
      new Float32Array(k.mem,4096,16).set(camera.matrixWorld.elements)
      new Uint32Array(k.mem,k.end,field.texels.length).set(field.texels)
      new Float32Array(k.mem,4160,16).set(zones)
      k.wasm.moonlight(k.end,4,4,-12,-12,8,1000,torch,floorOrigin,floorUnit,n)
      assert.deepEqual(k.depth,depth)
      for(let i=0;i<count;i++)for(const shift of [0,8,16,24]){
        const actual=k.rgb[i]>>>shift&255,want=expected[i]>>>shift&255
        assert(Math.abs(actual-want)<=2,`Pixel ${i}, channel ${shift} expected ${want}, got ${actual}`)
      }
    }
  }
})

test('thermal silhouettes are antialiased even at equal visible brightness',()=>{
  for(const {wasm,rgb,depth} of kernels){
    const mid=count>>1
    depth.fill(0);rgb.fill(blank);rgb[mid]=0x33112233
    wasm.resolve(false)
    assert.equal(rgb[mid],0x33112233)
    wasm.resolve(true)
    assert.equal(rgb[mid],0x99112233)
    assert((rgb[mid-1]>>>24)<255)
  }
  compare()
})

test('edge resolve reads original neighbours, including odd row tails, and leaves depth alone',()=>{
  const dark=0xff101010,white=0xffffffff
  for(const {wasm,rgb,depth} of kernels){
    rgb.fill(dark)
    for(let i=0;i<count;i++)depth[i]=i/256
    const before=depth.slice()
    const specks=[width*3+3,width*3+width-2]
    for(const i of specks)rgb[i]=white
    // A subtle texture fluctuation should survive the edge test.
    rgb[width*2+8]=0xff141414
    const expected=rgb.slice()
    for(const i of specks){
      expected[i]=0xff888888
      for(const offset of [-width,width,-1,1]){
        if((i+offset)%width!==width-1)expected[i+offset]=0xff2e2e2e
      }
    }
    wasm.resolve()
    assert.deepEqual(rgb,expected)
    assert.deepEqual(depth,before)
  }
  compare()
})

test('Wasm spans preserve coverage and depth across mip boundaries and odd row ends',()=>{
  for(const mode of [1,2,3,6,7,8,9,10,11,12,15]){
    for(const {wasm,rgb,depth} of kernels){
      rgb.fill(blank);depth.fill(0)
      for(let i=0;i<count;i+=5)depth[i]=2
      // A single triangle covers all rows. Vary 1/z from 1/32 to ~.5.
      wasm.triangle(mode,0xff977957,0,0,1/32,-1/8,0,32,0,33/32,7/8,0,0,32,1/32,-1/8,1)
      assert(rgb.some(c=>c!==blank),'empty mode '+mode)
      for(let i=0;i<count;i+=5){
        assert.equal(depth[i],2)
        assert.equal(rgb[i],blank)
      }
    }
    compare()
  }
})

test('village SIMD samples all nine layers, wrapped UVs, masked depths and odd row ends like scalar',()=>{
  // Build the texture in unused equipment memory, away from the framebuffer.
  const side=64
  for(const {wasm,mem} of kernels){
    const start=wasm.fieldAddress()
    const pixels=new Uint32Array(mem,start,9*side*side)
    for(let i=0;i<pixels.length;i++)pixels[i]=0xff000000|Math.imul(i,0x7aa213)
    wasm.prepareVillage(start,side)
  }
  try{
    for(let mode=24;mode<=32;mode++)for(const step of [.25,1,8]){
      for(const {wasm,rgb,depth} of kernels){
        rgb.fill(blank);depth.fill(0)
        for(let i=0;i<count;i+=5)depth[i]=2
        wasm.triangle(mode,0xffb0f085,0,0,.5,-.25,-1,32,0,.5,step-.25,-1,0,32,.5,-.25,step-1)
        assert(rgb.some(c=>c!==blank))
        for(let i=0;i<count;i+=5)assert.equal(rgb[i],blank)
      }
      compare()
    }
  }finally{
    for(const {wasm} of kernels)wasm.prepareVillage(0,0)
  }
})

test('foliage holes accept the sky, solid samples block it, nearer geometry wins',()=>{
  for(const {wasm,mem,rgb,depth} of kernels){
    const card=new Uint32Array(mem,tuft,256**2)
    for(let i=0;i<card.length;i++)card[i]=i&16?0xff488848:0
    wasm.prepare(4,true)
    rgb.fill(blank);depth.fill(0)
    depth[5]=2
    wasm.triangle(3,0,0,0,1,0,0,32,0,1,2,0,0,32,1,0,1)
    for(let i=0;i<count;i++)assert.equal(depth[i],i===5?2:(i%width)&1)
    const before=rgb.slice()
    wasm.backdrop(.1,8,.6)
    for(let i=0;i<count;i++){
      if(depth[i])assert.equal(rgb[i],before[i])
      else assert.notEqual(rgb[i],before[i])
    }
  }
  compare()
})

test('batched opaque projection accepts a scalar tail and returns crossing faces for clipping',()=>{
  for(const {wasm,mem,rgb,depth,end} of kernels){
    rgb.fill(blank);depth.fill(0)
    const matrix=new Float32Array(mem,4096,16)
    matrix.fill(0)
    matrix[0]=matrix[5]=matrix[10]=matrix[15]=1
    const n=7,indices=end+12*n,colors=indices+4*9,scratch=colors+4*3
    new Float32Array(mem,end,n*3).set([
      -5,-2,-1, -1,-2,-1, -3,2,-1, 0,0,.1,
       1,-2,-1,  5,-2,-1,  3,2,-1
    ])
    new Uint32Array(mem,indices,9).set([0,1,2, 0,1,3, 4,5,6])
    new Uint32Array(mem,colors,3).set([0xff556677,0xff888888,0xff123456])
    assert.equal(wasm.batch(0,0,end,n,9,scratch,.09,1,0,0),1)
    assert.equal(new Uint32Array(mem,scratch+n*24,1)[0],3)
    assert(rgb.includes(0xff556677))
    assert(rgb.includes(0xff123456))
    assert(!rgb.includes(0xff888888))
  }
  compare()
})

test('a bottom vertex on a pixel center never extends the opposite edge across the row',()=>{
  for(const {wasm,mem,rgb,depth,end} of kernels){
    // The two edges meet at (2, 5.5). The third edge ends at y=1.
    rgb.fill(blank);depth.fill(0)
    wasm.triangle(6,0xff998855,8,0,1,0,0,2,5.5,1,0,0,11,1,1,0,0)
    assert(depth.includes(1))
    assert(depth.subarray(width*5).every(z=>z===0))
    // Project the same face through the separate flat-color path.
    rgb.fill(blank);depth.fill(0)
    const matrix=new Float32Array(mem,4096,16)
    matrix.fill(0)
    matrix[0]=matrix[5]=matrix[10]=matrix[15]=1
    new Float32Array(mem,end,9).set([.5,3.5,-1, -5.5,-2,-1, 3.5,2.5,-1])
    new Uint32Array(mem,end+36,4).set([0,1,2,0xff998855])
    wasm.batch(0,0,end,3,3,end+52,.09,1,0,0)
    assert(depth.includes(1))
    assert(depth.subarray(width*5).every(z=>z===0))
  }
  compare()
})

test('narrow material faces clip at both screen edges and preserve nearer pixels',()=>{
  for(const {wasm,rgb,depth} of kernels){
    rgb.fill(blank);depth.fill(0)
    depth[width*3]=2
    // Two triangles per wall, each extending above and below the image.
    const point=(x,y)=>[x,y,.375+y/16,0,0]
    for(const x of [-1,width-1]){
      const a=point(x,-2),b=point(x+2,-2),c=point(x+2,10),d=point(x,10)
      wasm.triangle(6,0xffaa9966,...a,...b,...c)
      wasm.triangle(6,0xffaa9966,...a,...c,...d)
    }
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const i=y*width+x,covered=x===0||x===width-1
      assert.equal(depth[i],i===width*3?2:covered ? .375+(y+.5)/16 : 0)
      assert.equal(rgb[i]!==blank,covered&&i!==width*3)
    }
  }
  compare()
})

test('horizontal and vertical spans agree at pixel centers on a shared diagonal',()=>{
  for(const {wasm,rgb,depth} of kernels){
    for(const x of [0,1])for(const flip of [false,true]){
      const point=(i,j)=>[x+i,flip?height-j:j,1,0,0]
      const a=point(0,0),b=point(1,height),c=point(0,height),d=point(8,0)
      // At the middle row, both spans end exactly at x+.5. Only one may own it.
      const pixel=width*3+x
      rgb.fill(blank);depth.fill(0)
      wasm.triangle(6,0xff998855,...a,...b,...c)
      assert.equal(depth[pixel],x&1)
      depth.fill(0)
      wasm.triangle(6,0xff998855,...a,...b,...d)
      assert.equal(depth[pixel],1-(x&1))
    }
  }
  compare()
})

test('batched terrain preserves holes in occluders and the partial edge tiles',()=>{
  const w=35,h=35
  for(const {wasm,mem} of kernels){
    const start=wasm.init(w,h),depth=new Float32Array(mem,start+4*w*h,w*h)
    const matrix=new Float32Array(mem,4096,16)
    matrix.fill(0)
    matrix[0]=matrix[5]=matrix[10]=matrix[15]=1
    // One triangle per tile. The last two cross partial tiles at the viewport edges.
    const triangles=[[0,0],[16,0],[32,0],[0,32]]
    const vertices=triangles.flatMap(([x,y])=>[x,y,x,y+16,x+16,y])
    const n=vertices.length/2,base=start+8*w*h,indices=base+12*n,scratch=indices+4*n
    const positions=new Float32Array(mem,base,n*3),ids=new Uint32Array(mem,indices,n)
    for(let i=0;i<n;i++){
      positions.set([vertices[2*i]-w/2,h/2-vertices[2*i+1],-1],3*i)
      ids[i]=i
    }
    try{
      const draw=()=>wasm.batch(1,0,base,n,n,scratch,.09,1,0,0)
      depth.fill(2)
      const holes=[2*w+18,2*w+32,32*w+2]
      for(const i of holes)depth[i]=0
      draw()
      for(const i of holes)assert.equal(depth[i],1)
      assert.equal(depth[2*w+2],2)
      // An occluder in an earlier pass must not hide this batch after a clear.
      depth.fill(0)
      draw()
      assert.equal(depth[2*w+2],1)
    }finally{
      wasm.init(width,height)
    }
  }
})

test('batched cutouts preserve UV coverage across a rejected card, a clipped face and a scalar tail',()=>{
  for(const mode of [2,3,15]){
    for(const {wasm,mem,rgb,depth,end} of kernels){
      const matrix=new Float32Array(mem,4096,16)
      matrix.fill(0)
      matrix[0]=matrix[5]=matrix[10]=matrix[15]=1
      const n=9,uv=end+n*12,indices=uv+n*8,scratch=indices+12*4
      const positions=new Float32Array(mem,end,n*3)
      for(let i=0;i<4;i++)positions.set([0,0,-31],i*3)
      const v=(x,y)=>[(x-width/2)/16,(height/2-y)/16,-1]
      positions.set([...v(0,0),...v(0,16),...v(1,1),0,0,.125,...v(16,0)],12)
      new Float32Array(mem,uv,n*2).set([0,1, 0,0, 0,0, 0,0, 1,1],8)
      new Uint32Array(mem,indices,12).set([0,1,2, 0,2,3, 4,5,8, 4,8,7])
      rgb.fill(blank);depth.fill(0)
      assert.equal(wasm.batch(mode,0,end,n,12,scratch,.09,16,0,0),1)
      assert.equal(new Int32Array(mem,scratch+24*n,1)[0],9)
      const coverage=depth.slice(),colors=rgb.slice()
      rgb.fill(blank);depth.fill(0)
      const shade=mode===3?wasm.tuftShade(positions[12],positions[14]):0
      wasm.triangle(mode,shade,0,0,1,0,1,0,16,1,0,0,16,0,1,1,1)
      assert(coverage.includes(1)&&coverage.includes(0))
      assert.deepEqual(coverage,depth)
      assert.deepEqual(rgb,colors)
    }
    compare()
  }
})

test('meadow cards keep the scalar fade and row split without projecting reserved slots',()=>{
  // Each plane of the same .5 m tuft at 13.5 m, then longer distances
  // where a scope should retain detail that the wider view no longer sees.
  const ranges=[.25,2,8,8,13.5,13.5,17,18,22.125,24.5,25,27.875,28,28.125,31,-3]
  const active=ranges.length*4,n=active+80,length=active/4*6
  const plain=[0,1,2,3,4,5,6,7,8,9,10,11,12],wide=[0,1,2,3,4,6],scope=plain.slice(0,10)
  for(const [mode,focal,visible] of [[0,28,plain],[1,7,wide],[2,7,wide],[1,28,scope],[2,28,scope]])
  for(const [lo,hi] of [[0,height],[0,3],[3,height]]){
    const results=kernels.map(({wasm,mem,end,rgb,depth})=>{
      const mat=new Float32Array(mem,4096,16)
      mat.fill(0)
      mat[0]=mat[5]=mat[10]=mat[15]=1
      const p=new Float32Array(mem,end,n*3),uv=new Float32Array(mem,end+n*12,n*2)
      const idx=new Uint32Array(mem,end+n*20,length),scratch=end+n*20+length*4
      const projected=new Int32Array(mem,scratch,n*4)
      projected.fill(123456)
      for(const [i,d] of ranges.entries()){
        const k=4*i
        p.set([-.5,0,-d, .5,0,-d, .5,.5,-d, -.5,.5,-d],3*k)
        uv.set([0,.49, .49,.49, .49,0, 0,0],2*k)
        idx.set([k,k+1,k+2,k,k+2,k+3],6*i)
      }
      rgb.fill(blank);depth.fill(0)
      wasm.rows(lo,hi)
      try{
        wasm.terrainSpan(548,false,true,mode)
        assert.equal(wasm.batch(3,0,end,n,length,scratch,.09,focal,0,0),0)
        assert.ok(projected.slice(active*4).every(x=>x===123456))
        // Only the rejection flag is defined on discarded cards.
        for(const i of ranges.keys())for(let j=0;j<4;j++){
          assert.equal(projected[16*i+4*j]!==32,visible.includes(i),`field ${mode} focal ${focal} card ${i}`)
        }
        return visible.map(i=>projected.slice(16*i,16*i+16))
      }finally{wasm.rows(0,height);wasm.terrainSpan(196,false,false,0)}
    })
    assert.deepEqual(...results)
    compare()
  }
})

test('minified leaves keep covered colour and preserve holes after repeated downsampling',()=>{
  for(const {wasm,mem,rgb,depth,end} of kernels){
    const card=new Uint32Array(mem,tuft,256**2)
    // A transparent magenta background would tint the opaque green if
    // uncovered colours leaked into the lower mip levels.
    for(const spacing of [2,4]){
      for(let i=0;i<card.length;i++)card[i]=i%spacing?0x00ff00ff:0xff00c800
      wasm.prepare(4,true)
      wasm.batch(3,0,end,0,0,end,.09,400,0,0)
      rgb.fill(blank);depth.fill(0)
      const q=1/64
      wasm.triangle(3,0,0,0,q,0,0,32,0,q,q,0,0,32,q,0,q)
      if(spacing===2){
        assert(depth.every(z=>z===q))
        assert(rgb.every(c=>(c&0xff00ff)===0&&(c>>>8&255)>120&&c>>>24===255))
      }else{
        assert(depth.every(z=>z===0))
        assert(rgb.every(c=>c===blank))
      }
    }
  }
  compare()
})

test('late road photographs rebuild the terrain grain without rebaking the source grass',()=>{
  for(const {wasm,mem} of kernels){
    const field=new Uint8Array(mem,grass,512**2*4)
    const loaded=field.slice()
    wasm.materials(false)
    assert(field.some((x,i)=>i%4===2&&x!==loaded[i]))
    wasm.materials(true)
    assert.deepEqual(field,loaded)
  }
})

test('Siesta wheel ruts stay distinct across coarse light-map cells and SIMD tails',()=>{
  for(const {wasm,mem,rgb,depth} of kernels){
    const mask=new Uint32Array(mem,cover,1024**2),tile=new Uint32Array(mem,grass,512**2)
    const oldMask=mask.slice(),oldTile=tile.slice()
    try{
      wasm.terrainSpan(708,true)
      // A straight track with uniform midday lighting and no texture grain.
      for(let z=510;z<=513;z++)for(let x=508;x<=515;x++){
        const d=Math.abs(x-511.5)*708/1024
        mask[z*1024+x]=0xffffff00|Math.round(255*(1-d/3.2))
      }
      wasm.prepare(2,true)
      tile.fill(0x800080)
      rgb.fill(blank);depth.fill(0)
      const left=-7.5*7/32
      wasm.triangle(1,0,0,0,1,left,0,32,0,1,left+7,0,0,32,1,left,0)
      const luminance=i=>rgb[i]>>8&255
      for(const track of [3,11]){
        assert(luminance(track)+16<luminance(7))
        assert(luminance(track)+16<luminance(track<7?1:13))
      }
    }finally{
      wasm.terrainSpan(196,false)
      mask.set(oldMask);tile.set(oldTile)
    }
  }
  compare()
})

test('four-pixel terrain filtering matches scalar road, rock and soil samples at both map edges',()=>{
  const samples=kernels.map(({mem})=>new Uint32Array(mem,cover,1024**2))
  const original=samples.map(a=>a.slice())
  try{
    for(const data of samples)for(let i=0;i<data.length;i++){
      // Adjacent taps can disagree about the nearest excavation, cliff
      // or road. Keep the three colour channels independently observable.
      const profile=[0,1,77,122,149,187,254,255][(i+(i>>10))&7]
      data[i]=(Math.imul(i,0x61793)&0xffffff)|(profile<<24)
    }
    for(const mode of [1,2])for(const x of [-1030,-1024,-5,1019,1024])for(const z of [-1026,-2,1023]){
      for(const {wasm,rgb,depth} of kernels){
        wasm.terrainSpan(2048,false,false,mode)
        rgb.fill(blank);depth.fill(0)
        // The far vertex lies outside the map in the last two cases.
        // Exercise four-lane groups and the scalar remainder on every row.
        wasm.triangle(1,0,0,0,1,x,z,32,0,1,x+21,z+5,0,32,1,x+2,z+23)
        assert.ok(depth.every(d=>d===1))
      }
      compare()
    }
  }finally{
    kernels.forEach(({wasm},i)=>{
      samples[i].set(original[i])
      wasm.terrainSpan(196,false,false)
    })
  }
})

test('large maps filter coarse ground shadows across a two-metre cell, including SIMD tails',()=>{
  for(const {wasm,mem,rgb,depth} of kernels){
    const mask=new Uint32Array(mem,cover,1024**2),tile=new Uint32Array(mem,grass,512**2)
    const oldMask=mask.slice(),oldTile=tile.slice()
    try{
      wasm.terrainSpan(2036,false,true)
      tile.fill(0x800080)
      for(let z=511;z<=512;z++){
        mask[z*1024+511]=0x202020
        mask[z*1024+512]=0xc0c0c0
      }
      rgb.fill(blank);depth.fill(0)
      const left=-7.5/8
      wasm.triangle(1,0,0,0,1,left,0,32,0,1,left+4,0,0,32,1,left,0)
      const ramp=Array.from(rgb.slice(0,width),c=>c&255)
      for(let i=1;i<width;i++)assert(ramp[i]>ramp[i-1]&&ramp[i]-ramp[i-1]<15,ramp)
    }finally{
      mask.set(oldMask);tile.set(oldTile)
      wasm.terrainSpan(196,false,false)
    }
  }
  compare()
})

test('wide alpine maps retain meadow colours and shade exposed rock separately',()=>{
  for(const {wasm,mem,rgb,depth} of kernels){
    const mask=new Uint32Array(mem,cover,1024**2),original=mask.slice()
    const middle=512*1024+512
    try{
      const sample=(span,arid,alpha=255)=>{
        wasm.terrainSpan(span,arid,!arid)
        mask[middle]=(alpha<<24)|0x00ffc000
        wasm.prepare(2,true)
        return mask[middle]
      }
      const meadow=sample(196,false)
      assert.equal(sample(260,false),meadow)
      assert.equal(sample(2036,false),meadow)
      assert.notEqual(sample(260,false,128),meadow)
      assert.notEqual(sample(708,true),meadow)
      const draw=span=>{
        wasm.terrainSpan(span,false,true)
        mask.fill(meadow)
        rgb.fill(blank);depth.fill(0)
        wasm.triangle(1,0,0,0,1,957,-984,32,0,1,960,-984,0,32,1,957,-981)
        return rgb.slice()
      }
      assert.deepEqual(draw(196),draw(2036))
    }finally{
      mask.set(original)
      wasm.terrainSpan(196,false)
    }
  }
  compare()
})

test('vertical rock projection varies with height even at constant x/z and editor distance',()=>{
  for(const {wasm,mem,rgb,depth,end} of kernels){
    const mask=new Uint32Array(mem,cover+(512*1024+512)*4,1)
    const mip=new Uint16Array(mem,surface+1048576+688128,64**2)
    const original=mask[0],saved=mip.slice()
    try{
      const matrix=new Float32Array(mem,4096,16)
      matrix.fill(0)
      matrix[0]=matrix[5]=matrix[10]=matrix[15]=1
      wasm.terrainSpan(2036,false,true)
      wasm.batch(1,0,end,0,0,end,.09,128,0,0)
      mask[0]=0xff808080
      for(let row=0;row<64;row++)mip.fill(row*2,row*64,row*64+64)
      rgb.fill(blank);depth.fill(0)
      const q=1/64
      wasm.triangle(1,0,0,0,q,0,0,32,0,q,0,0,0,32,q,0,0)
      assert.equal(new Set(rgb).size,height)
      for(let y=0;y<height;y++)assert(rgb.subarray(y*width,(y+1)*width).every(c=>c===rgb[y*width]))
    }finally{
      mask[0]=original;mip.set(saved)
      wasm.terrainSpan(196,false,false)
      wasm.batch(1,0,end,0,0,end,.09,400,0,0)
    }
  }
  compare()
})

test('single-mip material faces and transitions select the same texels at every depth',()=>{
  for(const {wasm,mem,rgb,depth,end} of kernels){
    const mips=[0,524288,655360,688128].map(offset=>new Uint16Array(mem,surface+offset,1))
    const previous=mips.map(tex=>tex[0])
    try{
      // The first texel of each mip has a distinct darkening factor.
      mips.forEach((tex,i)=>{tex[0]=32*(i+1)})
      wasm.batch(1,0,end,0,0,end,.09,256,0,0)
      for(const q of [1,1/2,1/4,1/8,1/16]){
        const slope=q===1/16?1/16:0
        rgb.fill(blank);depth.fill(0)
        wasm.triangle(6,0xff808080,0,0,q,0,0,32,0,q+32*slope,0,0,0,32,q,0,0)
        for(let i=0;i<count;i++){
          const density=256*(q+(i%width+.5)*slope)
          const shade=density>=144?112:density>=72?96:density>=36?80:64
          assert.equal(rgb[i],0xff000000+shade*0x010101)
        }
      }
    }finally{
      mips.forEach((tex,i)=>{tex[0]=previous[i]})
      wasm.batch(1,0,end,0,0,end,.09,400,0,0)
    }
  }
  compare()
})

test('scenery tiles preserve depth holes, closer faces and visibility after a frame reset',()=>{
  const w=19,h=11
  for(const {wasm,mem} of kernels){
    const start=wasm.init(w,h),depth=new Float32Array(mem,start+4*w*h,w*h)
    const matrix=new Float32Array(mem,4096,16)
    matrix.fill(0)
    matrix[0]=matrix[5]=matrix[10]=matrix[15]=1
    const base=start+8*w*h,n=6,indices=base+12*n,length=3*256
    const positions=new Float32Array(mem,base,3*n)
    for(const x of [0,8]){
      positions.set([x-w/2,h/2,-1, x-w/2,h/2-8,-1, x+8-w/2,h/2,-1],x?9:0)
    }
    const ids=new Uint32Array(mem,indices,length),colors=indices+4*length
    for(let j=0;j<length;j++)ids[j]=j%3
    new Uint32Array(mem,colors,length/3).fill(0xff773355)
    const draw=()=>wasm.batch(0,0,base,n,length,colors+4*length/3,.09,1,0,0)
    try{
      // Prime both scenery depth snapshots with a fully covered tile
      // and a second tile containing just one hole.
      const hole=w+9
      depth.fill(2);depth[hole]=0
      for(let i=0;i<64;i++)draw()
      ids.set([3,4,5])
      draw()
      assert.equal(depth[hole],1)
      assert.equal(depth[w+1],2)
      matrix[0]=matrix[5]=matrix[10]=.25
      draw()
      assert.equal(depth[w+1],4)
      matrix[0]=matrix[5]=matrix[10]=1
      depth.fill(0)
      wasm.tint(0xff948474)
      draw()
      assert.equal(depth[w+1],1)
    }finally{
      wasm.init(width,height)
    }
  }
})

test('glass preserves the sight line and depth while shading its rim and upper reflection',()=>{
  const base=0xffb0c8e0
  for(const {wasm,rgb,depth} of kernels){
    rgb.fill(base);depth.fill(0)
    depth[1]=1
    const before=depth.slice()
    // The sight is translucent at depth .5. The foreground covers pixel 1.
    wasm.triangle(5,0,0,0,.5,0,0,32,0,.5,1,0,0,32,.5,0,2)
    assert.equal(rgb[1],base)
    assert.deepEqual(depth,before)
    const dimming=(x,y)=>(base&255)-(rgb[y*width+x]&255)
    const center=dimming(7,3)
    assert(center>0&&center<=10)
    assert(dimming(14,3)>center)
    assert(dimming(7,5)>center)
    // Colour changes through the coating, but the visible heat survives.
    rgb.fill(0x50b0c8e0)
    wasm.triangle(5,0,0,0,.5,0,0,32,0,.5,1,0,0,32,.5,0,2)
    assert(rgb.every(c=>c>>>24===0x50))
    assert(dimming(7,3)>0)
  }
  compare()
})

test('a close rock face interpolates baked light across SIMD spans and scalar tails',()=>{
  for(const {wasm,mem,rgb,depth,end} of kernels){
    const matrix=new Float32Array(mem,4096,16)
    matrix.fill(0)
    matrix[0]=matrix[5]=matrix[10]=matrix[15]=1
    const n=3,indices=end+n*12,grain=indices+16,lighting=grain+36
    // A triangle spanning the panel with constant UVs and depth.
    const vertex=(x,y)=>[(x-width/2)/256,(height/2-y)/256,-1]
    new Float32Array(mem,end,9).set([...vertex(0,0),...vertex(0,32),...vertex(32,0)])
    new Uint32Array(mem,indices,4).set([0,1,2,0xff808080])
    new Float32Array(mem,grain,9).set([0,0,1,0,0,1,0,0,1])
    const draw=light=>{
      new Uint32Array(mem,lighting,1)[0]=light
      rgb.fill(blank);depth.fill(0)
      wasm.batch(0,0,end,n,3,lighting+4,.09,256,grain,lighting)
      assert(depth.every(z=>z===1))
      assert(rgb.every(c=>(c>>>24)===255))
    }
    draw(0)
    assert(rgb.every(c=>c===rgb[0]))
    draw(72|(72<<8)|(184<<16))
    for(let i=1;i<width;i++)assert((rgb[i]&255)>(rgb[i-1]&255))
  }
  compare()
})

test('split rows keep foreground depth, bring in sky, handle odd tails and stop at the seam',()=>{
  const split=width*3
  for(const {wasm,mem,rgb,depth,end} of kernels){
    wasm.init(width,height)
    rgb.fill(blank);depth.fill(0)
    wasm.rows(3,height)
    wasm.backdrop(-2,10,0)
    assert(rgb.every((c,i)=>i<split?c===blank:c!==blank))
    const incoming=new Uint32Array(mem,end,split),z=new Float32Array(mem,end+split*4,split)
    for(let i=0;i<split;i++){
      incoming[i]=0xff314a7b
      z[i]=i%3===0?0:1
      depth[i]=i%3===2?2:0
    }
    const below=rgb.slice(split)
    wasm.composite(end,split,0)
    assert.deepEqual(rgb.slice(split),below)
    for(let i=0;i<split;i++){
      assert.equal(rgb[i],i%3===2?blank:incoming[i])
      assert.equal(depth[i],i%3)
    }
    wasm.init(width,height)
  }
  compare()
})

test('worker merge skips the clear prefix and preserves foreground at any packet offset',()=>{
  const n=width*3
  for(const {wasm,mem,rgb,depth,end} of kernels){
    const incoming=new Uint32Array(mem,end,n),z=new Float32Array(mem,end+n*4,n)
    for(let i=0;i<n;i++){
      incoming[i]=0xff314a00+i
      z[i]=i%2
    }
    for(const first of [0,1,15,16,17,31,32,n-1,n]){
      rgb.fill(blank);depth.fill(0)
      depth[first]=2 // At n this is the first pixel below the split.
      for(let i=first+1;i<n;i++)depth[i]=z[i] // Worker wins ties, including sky.
      assert.equal(wasm.cleanPrefix(n),first)
      wasm.composite(end,n,first)
      for(let i=0;i<=n;i++){
        const copied=i>first&&i<n
        assert.equal(rgb[i],copied?incoming[i]:blank)
        assert.equal(depth[i],copied?z[i]:i===first?2:0)
      }
    }
  }
  compare()
})

test('1080p depth tiles cover the last complete tile without touching textures or frame pixels',()=>{
  // Grow a separate instance so the small fixtures keep their typed views.
  const wasm=new WebAssembly.Instance(vector.module).exports
  for(const h of [1080,974]){
    const w=1920,start=wasm.init(w,h),base=start+w*h*8
    wasm.memory.grow(1)
    const mem=wasm.memory.buffer
    const pos=new Float32Array(mem,base,9),ids=new Uint32Array(mem,base+36,3*3000)
    const m=new Float32Array(mem,4096,16)
    m[0]=m[5]=m[10]=m[15]=1
    const tileBottom=h-(h%8),y=h/2-tileBottom+8
    pos.set([w/2-8,y,-1, w/2-8,y-8,-1, w/2,y,-1])
    for(let i=0;i<ids.length;i++)ids[i]=i%3
    const tiles=new Float32Array(mem,start-128*1024,(w>>3)*(h>>3))
    const rgb=new Uint32Array(mem,start,w*h),depth=new Float32Array(mem,start+4*w*h,w*h)
    const panorama=new Uint32Array(mem,sky,2048**2)
    panorama[0]=panorama[1024]=blank
    rgb.fill(blank);depth.fill(2)
    const draw=()=>wasm.batch(1,0,base,3,ids.length,base+36+ids.byteLength,.09,1,0,0)
    draw()
    assert.equal(tiles.at(-1),2)
    assert.equal(rgb[0],blank)
    const hole=w*(tileBottom-6)+w-6
    depth[hole]=0
    draw()
    assert.equal(tiles.at(-1),0)
    assert.equal(depth[hole],1)
    assert.equal(panorama[0],blank)
    assert.equal(panorama[1024],blank)
  }
})

test('near operators reuse opaque depth but refresh their tiles for each draw',()=>{
  // Fill the first 8 × 8 tile. Opening a single pixel must expose cloth
  // there, even after a previous actor was completely hidden by the tile.
  const w=24,h=16,length=6001*3
  const results=[]
  for(const kernel of kernels){
    const wasm=new WebAssembly.Instance(kernel.module).exports
    const start=wasm.init(w,h),base=start+w*h*8,idx=base+36,colors=idx+length*4
    const grain=colors+72,scratch=grain+36
    wasm.memory.grow(2)
    const mem=wasm.memory.buffer,m=new Float32Array(mem,4096,32)
    m.fill(0)
    m[0]=m[5]=m[10]=m[15]=m[16]=m[21]=m[26]=m[31]=1
    new Float32Array(mem,base,9).set([-12,8,-1,-12,0,-1,-4,8,-1])
    const ids=new Uint32Array(mem,idx,length)
    for(let j=0;j<ids.length;j++)ids[j]=j%3
    new Float32Array(mem,colors,18).set([.3,.8,.2,.5,.3,.1,.6,.1,.2,0,1,0,0,1,0,0,1,0])
    new Float32Array(mem,grain,9).set([0,0,-1,0,0,-1,0,0,-1])
    const rgb=new Uint32Array(mem,start,w*h),depth=new Float32Array(mem,start+4*w*h,w*h)
    const draw=()=>wasm.batch(0,1,base,3,length,scratch,.09,1,grain,0)
    rgb.fill(blank);depth.fill(2)
    assert.equal(draw(),0)
    assert(rgb.every(c=>c===blank))
    depth[w+1]=0
    assert.equal(draw(),0)
    assert.notEqual(rgb[w+1],blank)
    assert.equal(depth[w+1],1)
    assert.equal(rgb.filter(c=>c!==blank).length,1)
    results.push({rgb,depth})
  }
  assert.deepEqual(results[0],results[1])
})

test('operator albedo keeps RGB on each mip and respects row splits, depth, and page boundaries',()=>{
  const swatches=[0xff42ac31,0xff989053,0xff325998,0xff4f76b6,0xff5d793f,0xffdfdfdf,0xff556f76]
  for(const {wasm,mem,rgb,depth} of kernels){
    const atlas=new Uint32Array(mem,wasm.fieldAddress(),swatches.length*512**2)
    swatches.forEach((v,i)=>atlas.fill(v,i*512**2,(i+1)*512**2))
    wasm.prepareField()
    for(const [layer,texel] of swatches.entries()){
      for(const density of [0,1,2,4,8,16,32]){
        rgb.fill(blank);depth.fill(0);depth[width*4+1]=2
        wasm.rows(2,6)
        const uv=density/16
        wasm.triangle(17+layer,0xffffffff,0,0,1,0,0,32,0,1,uv,0,0,32,1,0,uv)
        for(let i=0;i<count;i++){
          if(i<width*2||i>=width*6||i===width*4+1){
            assert.equal(rgb[i],blank)
            continue
          }
          assert.equal(depth[i],1)
          for(let shift=0;shift<=16;shift+=8){
            assert.equal(rgb[i]>>shift&255,((texel>>shift&255)*127)>>7)
          }
        }
      }
    }
    wasm.rows(0,height)
  }
  compare()
})

test('operator batches interpolate vertex light with spare projection space and return near-plane clips',()=>{
  for(const {wasm,mem,rgb,depth,end} of kernels){
    const n=5,idx=end+12*n,colors=idx+9*4,grain=colors+24*n,scratch=grain+12*n
    const m=new Float32Array(mem,4096,32)
    m.fill(0)
    m[0]=m[5]=m[10]=m[15]=m[16]=m[21]=m[26]=m[31]=1
    new Float32Array(mem,end,3*n).set([-9,-5,-1,9,-5,-1,-9,6,-1,9,6,-1,0,0,.1])
    new Uint32Array(mem,idx,9).set([0,1,2,1,3,2,0,3,4])
    new Float32Array(mem,colors,3*n).set([.2,.3,.9, 1,.3,.2, .2,.3,.9, 1,.3,.2, 1,1,1])
    new Float32Array(mem,colors+n*12,3*n).set(Array.from({length:n},()=>[0,1,0]).flat())
    new Float32Array(mem,grain,3*n).set(Array.from({length:n},()=>[.28,.36,-1]).flat())
    rgb.fill(blank);depth.fill(0)
    assert.equal(wasm.batch(0,1,end,n,9,scratch,.09,1,grain,0),1)
    assert.equal(new Uint32Array(mem,scratch+n*24,1)[0],6)
    const row=rgb.subarray(3*width,4*width)
    assert(depth.every(z=>z===1))
    for(let i=1;i<width;i++){
      assert((row[i]&255)>(row[i-1]&255))
      assert((row[i]>>16&255)<(row[i-1]>>16&255))
    }
    assert(row.every(c=>(c&0xff00)===(row[0]&0xff00)))
    // With a sensor attached, only the visible part of the mesh carries
    // inverse heat in alpha, including the scalar tail after a SIMD group.
    const copy=rgb.slice()
    const heat=scratch+n*24+16
    new Uint8Array(mem,heat,n).fill(143)
    depth.fill(0)
    for(let i=0;i<depth.length;i+=5)depth[i]=2
    wasm.batch(0,1,end,n,9,scratch,.09,1,grain,0,heat)
    for(let i=0;i<rgb.length;i++){
      assert.equal(rgb[i]&0xffffff,copy[i]&0xffffff)
      assert.equal(rgb[i]>>>24,i%5===0?255:112)
    }
    // A hot engine panel has no clothing atlas.
    depth.fill(0)
    wasm.batch(0,1,end,n,9,scratch,.09,1,0,0,heat)
    assert(rgb.every(c=>c>>>24===112))
  }
  compare()
})

test('operator and first-person lighting agree across SIMD lanes, rotated normals and an odd tail',()=>{
  // Three complete groups and a three-vertex tail. Each triangle crosses a
  // different part of the screen so that every lane contributes to the image.
  const n=15
  const positions=[],colors=[],normals=[]
  for(let j=0;j<n;j+=3){
    const x=j-width/2
    positions.push(x,-4,-1, x+3,-4,-1, x+1.5,4,-1)
  }
  for(let i=0;i<n;i++){
    const t=2*Math.PI*i/n
    normals.push(Math.cos(t)*.8,Math.sin(t)*.8,i%2?.6:-.6)
    colors.push((i%5+1)/5,(i%7+2)/8,(i%3+2)/4)
  }
  for(const kind of [1,2])for(const sunlight of [.12,.63,1]){
    for(const {wasm,mem,rgb,depth,end} of kernels){
      const idx=end+12*n,base=idx+4*n,grain=base+24*n
      const m=new Float32Array(mem,4096,32)
      m.fill(0)
      m[0]=m[5]=m[10]=m[15]=1
      m.set([.8,.6,0,.36, -.6,.8,0,.8, 0,0,1,-.48, 0,0,0,sunlight],16)
      new Float32Array(mem,end,3*n).set(positions)
      new Uint32Array(mem,idx,n).set(Array.from({length:n},(_,i)=>i))
      new Float32Array(mem,base,6*n).set([...colors,...normals])
      new Float32Array(mem,grain,3*n).set(Array.from({length:n},()=>[0,0,-1]).flat())
      rgb.fill(blank);depth.fill(0)
      assert.equal(wasm.batch(0,kind,end,n,n,grain+12*n,.09,1,grain,0),0)
      assert(rgb.slice(-width).every(pixel=>pixel!==blank))
    }
    compare()
  }
})

test('a projected silhouette blends once per pixel, respects foreground depth and clears between actors',()=>{
  for(const {wasm,mem,rgb,depth} of kernels){
    const p=wasm.shadowAddress()
    new Float32Array(mem,p,8).set([16,16,48,16,48,112,16,112])
    // A second triangle on top of the first must not darken it twice.
    new Uint16Array(mem,p+32,9).set([0,1,2,2,3,0,0,1,2])
    wasm.castShadow(4,9,90,0,0,0,0,0)
    const sample=(u,v)=>{
      rgb.fill(0xffffffff)
      depth.fill(0);depth[2]=2
      const before=depth.slice()
      wasm.triangle(-1,0,0,0,1,u,v,32,0,1,u,v,0,32,1,u,v)
      assert.equal(rgb[2],0xffffffff)
      assert.deepEqual(depth,before)
      return rgb[0]&255
    }
    assert.equal(sample(.5,.5),165)
    assert.equal(sample(.67,.3),165)
    assert.equal(sample(.25,.5),210)
    assert.equal(sample(.1,.5),255)
    assert.equal(sample(1,1),255)
    wasm.castShadow(4,0,0,0,0,0,0,0)
    assert.equal(sample(.5,.5),255)
  }
  compare()
})

test('operator atlas samples truncate fractional texels and clamp to the page',()=>{
  for(const {wasm,mem,rgb,depth} of kernels){
    const atlas=new Uint32Array(mem,wasm.fieldAddress(),512**2)
    atlas.fill(0xff000000)
    wasm.prepareField()
    for(const [x,y] of [[-.125,-.25],[3.875,7.75],[510.625,511.25],[512,512]]){
      const s=Math.max(0,Math.min(511,Math.floor(x)))
      const t=Math.max(0,Math.min(511,Math.floor(y)))
      atlas[t*512+s]=0xff406080
      rgb.fill(blank);depth.fill(0)
      const u=x/512,v=y/512
      wasm.triangle(17,0xffffffff,0,0,1,u,v,32,0,1,u,v,0,32,1,u,v)
      assert(rgb.every(c=>c===0xff3f5f7f))
      atlas[t*512+s]=0xff000000
    }
  }
  compare()
})

test('operator spans preserve perspective, light and depth after occluded groups and at row tails',()=>{
  const outside=i=>i<width||i>=count-width
  const blocked=i=>{
    const x=i%width
    return (x>=4&&x<8)||x===9||x===13
  }
  for(const {wasm,mem} of kernels){
    const page=new Uint32Array(mem,wasm.fieldAddress()+5*512**2*4,512**2)
    for(let i=0;i<page.length;i++)page[i]=0xff000000|Math.imul(i,0x95873f)
    wasm.prepareField()
  }
  // Nonuniform depth and oblique UVs exercise the repeated additions. A
  // four-pixel jump can otherwise change the last bits of depth or UVs.
  for(const kind of [1,2])for(const page of [-1,5]){
    for(const {wasm,mem,rgb,depth,end} of kernels){
      const n=4,idx=end+12*n,base=idx+12,grain=base+24*n
      const matrix=new Float32Array(mem,4096,32)
      matrix.fill(0)
      matrix[0]=matrix[5]=matrix[10]=matrix[15]=matrix[16]=matrix[21]=matrix[26]=1
      matrix[19]=.36;matrix[23]=.8;matrix[27]=-.48;matrix[31]=.91
      const vertex=(x,y,d)=>[(x-width/2)*d/256,(height/2-y)*d/256,-d]
      new Float32Array(mem,end,n*3).set([
        ...vertex(-1,-1,3.1),...vertex(-1,34,5.3),...vertex(34,-1,7.9),0,0,-1
      ])
      new Uint32Array(mem,idx,3).set([0,1,2])
      new Float32Array(mem,base,6*n).set([
        1,.3,.87, .13,.72,.42, .71,.98,.11, 0,0,0,
        .6,.8,0, 0,1,0, 0,.6,-.8, 0,0,1
      ])
      new Float32Array(mem,grain,3*n).set([.06,.1,page, .21,.7,page, .91,.02,page, 0,0,page])
      rgb.fill(blank)
      for(let i=0;i<count;i++)depth[i]=blocked(i)?2:0
      wasm.rows(1,height-1)
      assert.equal(wasm.batch(0,kind,end,n,3,grain+12*n,.09,256,grain,0),0)
      wasm.rows(0,height)
      for(let i=0;i<count;i++){
        assert.equal(rgb[i]===blank,outside(i)||blocked(i))
        if(outside(i)||blocked(i))assert.equal(depth[i],blocked(i)?2:0)
        else assert(depth[i]>0&&depth[i]<1)
      }
      assert(new Set(rgb).size>width)
    }
    compare()
  }
})

test('weapon relief confines light to the hand depth range in both submission orders',()=>{
  for(const {wasm,rgb,depth} of kernels){
    let reference
    for(const early of [0,1]){
      rgb.fill(0xff888888)
      depth.fill(early?.12:0)
      const i=width*3+7
      depth[i]=(early?256:1)*2
      depth[i-1]=depth[i+1]=depth[i]*1.06
      depth[i-width]=depth[i+width]=depth[i]*1.06
      const before=depth.slice()
      wasm.handFinish(125,early)
      assert((rgb[i]&255)<108)
      for(let j=0;j<count;j++)if(before[j]<1)assert.equal(rgb[j],0xff888888)
      assert.deepEqual(depth,before)
      if(early)assert.deepEqual(rgb,reference)
      reference=rgb.slice()
    }
  }
  compare()
})

test('vector weapon relief matches every scalar byte across silhouettes, odd strides and sensor masks',()=>{
  // These dimensions may grow memory beyond the shared fixtures.
  const isolated=kernels.map(k=>new WebAssembly.Instance(k.module).exports)
  for(const [w,h,f] of [[69,33,105],[192,85,449],[237,64,1344]])for(const early of [true,false]){
    const n=w*h,scale=early?256:1
    const samples=isolated.map(wasm=>{
      const start=wasm.init(w,h),mem=wasm.memory.buffer
      const rgb=new Uint32Array(mem,start,n),depth=new Float32Array(mem,start+4*n,n)
      for(let j=0;j<n;j++){
        rgb[j]=Math.imul(j+23,0x734bb11f)
        const x=j%w,y=Math.floor(j/w)
        depth[j]=x<w/4||j%27===4?0:j%8===5?scale*.25:
          j%17===13&&early?.063:scale*(1.75+.18*Math.sin(x*.057)+.14*Math.cos(y*.2)+j%8*.000344)
      }
      const original=rgb.slice(),z=depth.slice()
      wasm.handFinish(f,early)
      assert.deepEqual(depth,z)
      assert(rgb.some((v,i)=>v!==original[i]))
      assert(rgb.every((v,i)=>v>>>24===original[i]>>>24))
      return rgb.slice()
    })
    assert.deepEqual(samples[0],samples[1])
  }
})

test('four-wide equipment lighting preserves mixed fabric and metal runs and scalar tails',()=>{
  for(const textured of [false,true]){
    const result=kernels.map(({wasm,mem,end})=>{
      // Exercise the lighting pass without rasterizing any indices.
      const n=157,base=end+n*12,surface=base+n*24,grain=surface+n*8,scratch=grain+n*12
      const matrix=new Float32Array(mem,4096,32)
      matrix.fill(0)
      matrix[0]=matrix[5]=matrix[10]=matrix[15]=1
      matrix.set([.8,0,-.6,.36, 0,1,0,.48, .6,0,.8,-.8, .15,-.06,-.28,.81],16)
      const p=new Float32Array(mem,end,3*n),c=new Float32Array(mem,base,6*n)
      const s=new Float32Array(mem,surface,2*n),t=new Float32Array(mem,grain,3*n)
      for(let i=0;i<n;i++){
        const a=i*.04
        p.set([.12*Math.sin(a),.22-i*.003,-.19-i*.002],i*3)
        c.set([.02+i*.001,.38,.86-i*.003],i*3)
        c.set([.6*Math.sin(a),.8,.6*Math.cos(a)],(i+n)*3)
        s.set([.13+i*.005,.5+.5*Math.sin(i)],i*2)
        t[3*i+2]=i%17<3?2:-1
      }
      wasm.batch(0,2,end,n,0,scratch,.025,42,textured?grain:0,surface,0)
      return new Uint32Array(mem,scratch+n*16,n).slice()
    })
    assert(new Set(result[0]).size>90)
    assert.deepEqual(result[0],result[1])
  }
})

test('close weapon reflections use the material channels without changing projection',()=>{
  for(const {wasm,mem,end,rgb,depth} of kernels){
    const n=3,idx=end+12*n,base=idx+12,surface=base+n*24
    const matrix=new Float32Array(mem,4096,32)
    matrix.fill(0)
    matrix[0]=matrix[5]=matrix[10]=matrix[15]=matrix[16]=matrix[21]=matrix[26]=1
    matrix[27]=matrix[31]=1
    new Float32Array(mem,end,n*3).set([-.15,.12,-.5,-.15,-.45,-.5,.45,.12,-.5])
    new Uint32Array(mem,idx,3).set([0,1,2])
    new Float32Array(mem,base,n*6).set([
      .24,.25,.23,.24,.25,.23,.24,.25,.23,
      0,0,1,0,0,1,0,0,1
    ])
    const draw=(rough,metal)=>{
      new Float32Array(mem,surface,6).set([rough,metal,rough,metal,rough,metal])
      rgb.fill(blank);depth.fill(0)
      assert.equal(wasm.batch(0,2,end,n,3,surface+n*8,.025,42,0,surface),0)
      return rgb[width*3+7]&255
    }
    const matte=draw(.9,.01),z=depth.slice()
    const polished=draw(.2,.96)
    assert(polished>matte)
    assert.deepEqual(depth,z)
  }
  compare()
})

test('High paint stays inside its atlas cell at both label sizes, including the smallest mip',()=>{
  for(const {wasm,mem,rgb,depth} of kernels){
    const base=wasm.fieldAddress(),paint=new Uint32Array(mem,base,1024**2)
    const dark=0xff000000,red=0xff0000ee
    paint.fill(0xff00ee00)
    const tiles=[[0,0,256],[256,512,256],[512,512,128],[128,768,128],[768,768,128],[512,896,128]]
    for(const [left,top,size] of tiles){
      for(let y=top;y<top+size;y++)paint.fill(red,1024*y+left,1024*y+left+size)
    }
    wasm.preparePaint(base)
    try{
      for(const [left,top,size] of tiles){
        const u=left/1024,v=top/1024,mode=left===768?14:13
        for(const reach of [.02,size/1024+.75]){
          rgb.fill(blank);depth.fill(0)
          // Overshoot deliberately. The triangle begins in a red cell
          // and must never sample green, even at the edge of a label.
          wasm.triangle(mode,0xffffff,0,0,1,u,v,32,0,1,u+reach,v,0,32,1,u,v+reach)
          assert(depth.every(z=>z===1))
          assert(rgb.every(v=>(v&255)>150&&!(v&0xff00)&&v!==dark))
        }
      }
      // A lighted pane must keep the transmission marker until the
      // night pass. Thermal skips that pass and sees the cooler glass.
      rgb.fill(blank);depth.fill(0)
      wasm.triangle(14,0xfda4a7aa,0,0,1,0,0,32,0,1,.1,0,0,32,1,0,.1)
      assert(rgb.every(v=>v>>>24===253&&(v&255)>110&&(v&255)<190))
    }finally{wasm.preparePaint(0)}
    rgb.fill(blank);depth.fill(0)
    wasm.triangle(13,0xffffff,0,0,1,0,0,32,0,1,.1,0,0,32,1,0,.1)
    assert(rgb.every(c=>c===blank))
    assert(depth.every(z=>z===0))
  }
  compare()
})

test('High filters short trails, wheel tracks, street joints and cover edges across SIMD lanes',()=>{
  const saved=kernels.map(({wasm,mem})=>{
    const mask=new Uint32Array(mem,cover,1024**2),tile=new Uint32Array(mem,grass,512**2)
    const oldMask=mask.slice(),oldTile=tile.slice()
    wasm.preparePaint(wasm.fieldAddress())
    return {mask,tile,oldMask,oldTile}
  })
  function draw(span,arid,mode,x,z,size){
    for(const {wasm,rgb,depth} of kernels){
      wasm.terrainSpan(span,arid,!arid,mode)
      rgb.fill(blank);depth.fill(0)
      wasm.triangle(1,0,0,0,1,x,z,32,0,1,x+size,z,0,32,1,x,z+size)
      assert(depth.every(v=>v===1))
    }
    compare()
  }
  try{
    for(const [i,{mask,tile}] of saved.entries()){
      const {wasm}=kernels[i]
      tile.fill(0x800080)
      wasm.terrainSpan(128,false,true,1)
      wasm.prepare(3,true);wasm.materials(true)
      mask.fill(0x202020)
      for(let z=511;z<=512;z++)mask[z*1024+512]=0xc0c0c0
    }
    // The centre of the road crosses two light texels on a 128 m field.
    draw(128,false,1,-7.5/128,0,.25)
    const ramp=scalar.rgb.slice(0,width).map(v=>v&255)
    assert(ramp.every((v,i)=>!i||v>ramp[i-1]&&v-ramp[i-1]<16),ramp)
    for(const [i,{mask,tile}] of saved.entries()){
      for(let p=0;p<mask.length;p++)mask[p]=Math.imul(p,0x6735981)
      for(let j=0;j<8;j++)mask[(510+j)*1024+512]=((254+(j&1))<<24)|0x5a7181
      for(let p=0;p<tile.length;p++)tile[p]=0x605060|(Math.imul(p,0x679321)&0x3f3f3f)
      const {wasm}=kernels[i]
      wasm.prepare(3,true);wasm.materials(true)
    }
    for(const [span,arid,mode] of [[196,false,0],[708,true,0],[172,false,1],[2036,false,1],[178,false,2]]){
      for(const p of [-span*.5-.25,-.3125,-.125,0,.75,span*.5-.125])
        draw(span,arid,mode,p,p,.875)
    }
    // Opposite signs, both ends of the quadratic warp, and signed and
    // unsigned 16-bit wrap. Keep gradients exact throughout each row.
    for(const {mask} of saved)mask.fill(0x205c8160)
    for(const mode of [1,2])for(const x of [-998,-784,-392,-196,0,196,392,784,998]){
      draw(2036,false,mode,x,-x,4)
      draw(2036,false,mode,x,x-512/(mode===1?167.18368:80),4)
      assert.ok(new Set(scalar.rgb).size>12)
    }
  }finally{
    for(const [i,{wasm}] of kernels.entries()){
      const {mask,tile,oldMask,oldTile}=saved[i]
      mask.set(oldMask);tile.set(oldTile)
      wasm.preparePaint(0);wasm.terrainSpan(196,false,false,0)
      wasm.prepare(3,true);wasm.materials(true)
    }
  }
})

test('the High desert horizon blends beyond sight range without disturbing depth',()=>{
  const blue=0xffdda477
  for(const {wasm,mem,rgb,depth} of kernels){
    const skyMap=new Uint32Array(mem,sky,2048**2),before=skyMap.slice()
    try{
      skyMap.fill(blue)
      wasm.terrainSpan(708,true,false)
      wasm.preparePaint(wasm.fieldAddress())
      rgb.fill(blank)
      const samples=[0,1/310,1/275,1/260,1/220]
      for(let i=0;i<count;i++)depth[i]=samples[i%5]
      const original=depth.slice()
      wasm.backdrop(0,32,0)
      for(let i=0;i<count;i++){
        if(i%5<2)assert.equal(rgb[i],blue)
        else if(i%5===2)assert((rgb[i]&255)>(blank&255)&&(rgb[i]&255)<(blue&255))
        else assert.equal(rgb[i],blank)
      }
      assert.deepEqual(depth,original)
    }finally{
      skyMap.set(before)
      wasm.preparePaint(0)
      wasm.terrainSpan(196,false,false)
    }
  }
  compare()
})

test('street profiles match JS across vector groups, scalar tails and large-field filtering',async()=>{
  const {streetTone}=await import('../src/field-surface.js')
  const grain=0x699970
  for(const {wasm,mem,rgb,depth} of kernels){
    const mask=new Uint32Array(mem,cover,1024**2),tile=new Uint32Array(mem,grass,512**2)
    const oldMask=mask.slice(),oldTile=tile.slice()
    try{
      wasm.terrainSpan(2036,false,true,2)
      tile.fill(grain)
      wasm.prepare(3,true);wasm.materials(true)
      const draw=()=>{
        rgb.fill(blank);depth.fill(0)
        const left=-7.5/8
        wasm.triangle(1,0,0,0,1,left,0,32,0,1,left+4,0,0,32,1,left,0)
      }
      // Neutral grey albedo and a channel-specific grain make it possible
      // to read back the selected road, pavement and earth multipliers.
      for(const q of [0,79,80,118,119,122,128,134,240,254]){
        mask.fill((q<<24)|0x808080)
        wasm.prepare(2,true)
        draw()
        const expected=streetTone(q,grain)*0x010101
        for(const c of rgb)assert.equal(c&0xffffff,expected)
      }
      for(let z=511;z<=512;z++){
        mask[z*1024+511]=0x50808080
        mask[z*1024+512]=0xa0808080
      }
      draw()
      // The joint is much narrower than one cell on a 2 km map.
      assert.equal(rgb[7]&255,streetTone(120,grain))
      assert.equal(rgb[0]&255,streetTone(80,grain))
      assert.equal(rgb[14]&255,streetTone(160,grain))
    }finally{
      wasm.terrainSpan(196,false,false,0)
      mask.set(oldMask);tile.set(oldTile)
      wasm.prepare(3,true);wasm.materials(true)
    }
  }
  compare()
})

// The scalar and SIMD kernels use distinct receiver footprints. Pin each
// stage to its own M5 framebuffer so an apparent speedup cannot hide a
// shift in which pixels are shaded as a group.
test('lighting preserves M5 colours at silhouettes, sky, the near plane and clipped smoke',()=>{
  const w=131,h=81,n=w*h
  const camera={matrixWorld:new Matrix4().makeTranslation(0,1.5,0),projectionMatrix:new Matrix4()}
  const field={w:37,h:37,x0:-9,z0:-9,cell:.5,floorOrigin:-2,floorUnit:.25,step:2.25,torch:true}
  const texels=Uint32Array.from({length:37*37*5},(_,i)=>i%17?(8<<24)|(Math.imul(i,0x73c519)&0xffffff):0)
  field.data=new Uint8Array(texels.buffer)
  const particles=new Float32Array([
    23,14,71,19,0,59,.42,.15,1,.62,.1,0,
    15.7,31,38.25,53,.54,13,.34,.5,1,.75,.34,9,
    54,39,47,35,.45,49,.75,.05,.22,.21,.19,6,
    115,44,92,55,.52,56,.43,1,1,.53,.08,10,
    116,41.5,4,11,.76,57,.57,.76,1,.59,.13,12
  ])
  const fire={field,night:true,pulses:[.93,.82,1.17],particles,count:particles.length/12}
  const sensor={aperture:Uint8Array.from({length:n},(_,i)=>i*23)}
  const input=Uint32Array.from({length:n},(_,i)=>((i%109?255:253+i%2)<<24)|(Math.imul(i,0x3dbbad)&0xffffff))
  const depth=Float32Array.from({length:n},(_,i)=>{
    const x=i%w
    if(i<w*31)return x>=32&&x<43?16:0
    return [.25,.124,.29,.43,.875,64,0,.21875][Math.floor(x/17)]
  })
  const hash=rgb=>rgb.reduce((h,c)=>Math.imul(h^c,16777619),2166136261)>>>0
  for(const {module} of kernels){
    const fast=new WebAssembly.Instance(module).exports
    const start=fast.init(w,h)
    fast.memory.grow(96)
    const mem=fast.memory.buffer
    const r={w,h,fast,cy:h/2,matrices:new Float32Array(mem,4096,32),cache:new WeakMap(),sensor,
      arena:start+n*8,reserve:end=>assert(end<=mem.byteLength),
      rgb:new Uint32Array(mem,start,n),depth:new Float32Array(mem,start+n*4,n)}
    r.rgb.set(input);r.depth.set(depth)
    moonlight(r,camera,field)
    const results=[hash(r.rgb)]
    fireLight(r,camera,fire)
    results.push(hash(r.rgb))
    for(const vision of [0,NIGHT]){
      r.vision=vision
      r.rgb.set(input)
      fireParticles(r,fire)
      results.push(hash(r.rgb))
    }
    assert.deepEqual(r.depth,depth)
    assert.deepEqual(results,module===vector.module
      ?[1328338636,1740714064,274139501,4062754388]
      :[3498053805,2787043403,274139501,4062754388])
  }
})
