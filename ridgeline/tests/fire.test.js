import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,PerspectiveCamera} from 'three'
import {firesEnabled,createFire} from '../src/fire.js'
import {fireAtlas,fireRanges,SMOKE,HALO,SPARK,ROOFS} from '../src/fire-art.js'
import {fireLight,fireParticles} from '../src/fire-raster.js'
import {NightLights,utilityPoles} from '../src/night.js'
import {sampleLight} from '../src/moonlight.js'
import {cameraAir} from '../src/atmosphere.js'
import {sampleMist,mistWidth,mistHeight} from '../src/mist.js'
import {THERMAL,NIGHT} from '../src/vision.js'
import {theaterDefaults} from '../src/theater.js'
import {Batch} from '../src/mesh.js'
import {createResolve} from '../src/resolve.js'
import {sunUniforms} from '../src/sun.js'

const site={k:'blaze',x:0,z:0,r:0,s:1}
const world={height:()=>0,meshGround:()=>0,solids:[],bound:80}
const map=(opts,items=[site])=>({version:4,seed:451,theater:{...theaterDefaults,...opts},items})
const scene=(opts,items,ground=world,night=true)=>createFire({map:map(opts,items),world:ground,night})
function camera(z=12){
  const camera=new PerspectiveCamera(68,16/9,.09,420)
  camera.position.set(0,1.45,z)
  camera.updateMatrixWorld()
  return camera
}
function particles(fire,t=1.75,mode=0,wind=null,air=null){
  fire.prepare(camera(),640,360,t,air,mode,wind)
  assert(fire.particles.length>=fire.count*12)
  return Array.from({length:fire.count},(_,i)=>Array.from(fire.particles.slice(i*12,i*12+12)))
}

for(const high of [false,true])test((high?'High':'Basic')+' fire spans retain every bilinear footprint and preserve the smoke palette',()=>{
  const atlas=fireAtlas(high),ranges=fireRanges(atlas)
  assert.equal(fireRanges(atlas),ranges)
  assert.equal(fireAtlas(high),atlas)
  if(high){
    assert.notEqual(fireRanges(),ranges)
    assert.equal(fireRanges(atlas),ranges)
  }
  let skipped=0,colouredSmoke=false
  for(let id=0;id<62;id++)for(let j=1;j<127;j++){
    const row=(id&7)*128+((id>>3)*128+j)*1024
    const k=(id*128+j)*2
    skipped+=127-Math.max(0,ranges[k+1]-ranges[k])
    for(let i=1;i<127;i++){
      const p=(row+i)*4
      if(!(atlas[p]|atlas[p+1]|atlas[p+2]|atlas[p+3]))continue
      if(id>=SMOKE&&id<=SPARK&&!(atlas[p]===atlas[p+1]&&atlas[p]===atlas[p+2])){
        if(id>=HALO)assert.fail(`Tile ${id} needs all three channels`)
        colouredSmoke=true
      }
      // This texel can be sampled from the left or above as well.
      if(ranges[k]>i-1||ranges[k+1]<=i||ranges[k-2]>i-1||ranges[k-1]<=i)
        assert.fail(`Tile ${id}, texel ${i},${j} clipped`)
    }
  }
  assert(skipped>0)
  assert.equal(colouredSmoke,high)
})

test('versions 4 and 5 enable fire sites independently of electric lights on both asset tiers',()=>{
  for(const version of [1,2,3])assert.equal(firesEnabled({...map({fire:'always'}),version},true),false)
  assert.equal(scene({fire:'off',skyline:true}),null)
  assert.equal(scene({fire:'night'},[site],world,false),null)
  assert.equal(scene({},[]),null)
  for(const version of [4,5])for(const [night,fire] of [[true,'night'],[false,'always']]){
    const mission={map:{...map({fire}),version,environment:{fixtures:false}},world,night}
    for(const high of [false,true]){
      const result=createFire(mission,world,high)
      assert.equal(result.highAssets,high)
      assert.equal(result.sites.length,1)
      assert.equal(result.field.lights.length,1)
      assert.equal(result.horizon.length,0)
      result.dispose()
    }
  }
})

test('fire light passes through openings, dies at solid facades and flickers without rebaking',()=>{
  const wall={k:'terrace',top:2,bottom:2.25,y:0,h:8}
  const solids=[{...wall,left:-12,right:-.77},{...wall,left:.77,right:12}]
  const fire=scene({},[site],{...world,solids})
  const {field}=fire
  assert(sampleLight(field,0,1.6,5))
  assert.equal(sampleLight(field,4,1.6,5),0)
  assert.equal(sampleLight(field,0,1.6,16),0)
  assert(sampleLight(field,0,6.3,0))
  const original=field.data.slice()
  const cameraNear=camera(2)
  const draw=t=>{
    particles(fire,t)
    const depth=new Float32Array([64,.35,0])
    const rgb=new Uint32Array(3).fill(0xff181818)
    fireLight({rgb,depth,w:3,h:1,cx:1.5,cy:.5},cameraNear,fire)
    assert.deepEqual(depth,new Float32Array([64,.35,0]))
    assert.equal(rgb[2],0xff181818)
    assert((rgb[1]&255)>(rgb[1]>>8&255))
    assert((rgb[1]&255)>(rgb[0]&255))
    assert((rgb[1]&255)<235)
    return rgb
  }
  assert.notDeepEqual(draw(.1),draw(.7))
  assert.deepEqual(field.data,original)
  fire.dispose()
})

test('Studio time is repeatable, the wind carries smoke and high detail adds sparks and flame layers',()=>{
  const high=scene({detail:'high'}),basic=scene({detail:'basic'})
  const reference=particles(high)
  assert.deepEqual(particles(high),reference)
  assert.notDeepEqual(particles(high,2.3),reference)
  const reduced=particles(basic)
  for(const filter of [p=>p[5]<SMOKE,p=>p[5]>=SMOKE&&p[5]<HALO,p=>p[5]===SPARK]){
    assert(reduced.some(filter))
    assert(reference.filter(filter).length>reduced.filter(filter).length)
  }
  const smoke=wind=>particles(high,1.75,0,{x:wind,z:0}).filter(p=>p[5]>=SMOKE&&p[5]<HALO)
    .reduce((x,p)=>x+p[0],0)
  assert(smoke(6)>smoke(-6))
  const thermal=particles(high,1.75,THERMAL)
  assert(thermal.length>0&&thermal.every(p=>(p[5]<SMOKE||p[5]===SPARK)&&p[8]===p[9]&&p[9]===p[10]))
  assert(particles(high,1.75,NIGHT).every(p=>p[8]<p[9]&&p[9]>p[10]))
  const fogged=particles(high,1.75,0,null,cameraAir({visibility:25},false))
  assert(fogged[0][6]<reference[0][6])
  high.dispose();basic.dispose()
})

test('the skyline stays behind all opaque depth and leaves the ocean approach clear',()=>{
  const fire=scene({skyline:true},[])
  assert.equal(fire.field,null)
  const sky=particles(fire)
  assert(sky.every(p=>p[4]===0))
  assert(sky.some(p=>p[5]>=ROOFS))
  assert(sky.some(p=>p[5]<SMOKE))
  const rgb=new Uint32Array(640*360).fill(0xff111111)
  const depth=new Float32Array(640*360).fill(.001)
  fireParticles({rgb,depth,w:640,h:360},fire)
  assert(rgb.every(c=>c===0xff111111))
  depth.fill(0)
  fireParticles({rgb,depth,w:640,h:360},fire)
  assert(rgb.some(c=>c!==0xff111111))
  assert.equal(particles(fire,1.75,THERMAL).length,0)
  const coast=scene({region:'coast',skyline:true},[])
  assert(coast.horizon.length>0&&coast.horizon.length<fire.horizon.length)
  assert(coast.horizon.every(({x,z})=>z>0||Math.abs(x)>-z))
})

test('local particles preserve depth and disappear behind a wall or weapon',()=>{
  const fire=scene({})
  particles(fire)
  const depth=Float32Array.from({length:640*360},(_,i)=>i%640<320?64:1)
  const before=depth.slice(),rgb=new Uint32Array(depth.length).fill(0xff222222)
  fireParticles({rgb,depth,w:640,h:360},fire)
  assert.deepEqual(depth,before)
  assert(rgb.every(c=>c===0xff222222))
  depth.fill(.01)
  fireParticles({rgb,depth,w:640,h:360},fire)
  assert(rgb.some(c=>(c&255)>220))
  assert(depth.every(q=>q===Math.fround(.01)))
  fire.dispose()
})

test('skyline roofs follow the regional rim while local sites obey the camera far plane',()=>{
  const sim={map:map({skyline:true},[]),world,night:true}
  const flat=createFire(sim,world)
  const raised=createFire(sim,{height:()=>8,bound:80})
  const roofs=fire=>particles(fire).filter(p=>p[5]>=ROOFS).map(p=>p[1])
  assert(roofs(raised).every((y,i)=>y<roofs(flat)[i]))
  const distant=scene({},[{...site,z:-600}])
  assert.equal(particles(distant).length,0)
  distant.dispose()
})

test('Inferno mist scatters the current fire pulse locally on both render paths',()=>{
  const cam=camera(14),fire=scene({fire:'always'})
  const air=cameraAir({visibility:65},true)
  const env={air,night:true,infernoGlow:true,uniforms:sunUniforms()}
  const unlit=sampleMist(env,cam,1).slice()
  env.fire=fire
  const pass=createResolve(false,null,air,fire)
  const renderer={setRenderTarget(){},render(mesh){if(mesh.isMesh)this.u=mesh.material.uniforms}}
  pass.start(renderer,640,360,cam,cam,env)
  pass.draw(renderer,0,1)
  const lit=renderer.u.mistGrid.value.image.data.slice()
  assert.deepEqual(lit,sampleMist(env,cam,1))
  const centre=4*((mistWidth*mistHeight-1)/2)
  assert(lit[centre]>unlit[centre]+20)
  assert.equal(lit[centre+3],unlit[centre+3])
  assert.equal(lit[0],unlit[0])
  fire.pulses.fill(0)
  assert.deepEqual(sampleMist(env,cam,1),unlit)
  pass.dispose();fire.dispose()
})

test('a daytime WebGL fire resolves against both depth ranges in one instanced sprite pass',()=>{
  const fire=scene({fire:'always'},[site],world,false)
  const pass=createResolve(false,null,null,fire)
  const meshes=[]
  const renderer={setRenderTarget(){},render(mesh){meshes.push(mesh)}}
  const cam=camera(),env={uniforms:sunUniforms()}
  pass.start(renderer,640,360,cam,cam,env)
  pass.draw(renderer,0,1.75)
  assert.equal(meshes.length,2)
  const [resolve,sprites]=meshes
  const u=resolve.material.uniforms
  assert.equal(u.sceneZ.value,pass.target.depthTexture)
  assert.equal(u.fireField.value,fire.field.texture)
  assert.equal(u.handLens.value.x,.125)
  assert.equal(u.pulse.value,fire.pulses)
  assert.equal(sprites.geometry.instanceCount,fire.count)
  assert.equal(sprites.material.uniforms.sceneZ.value,pass.target.depthTexture)
  let releases=0
  for(const resource of [sprites.material,sprites.geometry,sprites.material.uniforms.fireArt.value,fire.field.texture])
    resource.addEventListener('dispose',()=>releases++)
  pass.dispose();fire.dispose()
  assert.equal(releases,4)
})

test('street poles follow sidewalks, avoid junction duplicates and leave a gap across buildings',()=>{
  const line=[{x:-24,z:0},{x:0,z:0},{x:24,z:0}]
  const streets={...map({roads:'paved'},[]),roads:[line,line]}
  const world={height:()=>0,terrain:{},blocked:()=>false,roadDistance:(x,z)=>Math.abs(z),
    roomAt:(x,z,pad)=>Math.abs(x+12)<3+pad&&Math.abs(z-3.5)<2+pad}
  const lines=utilityPoles({map:streets,world}),posts=lines.flat()
  assert.equal(lines[0].length,3)
  assert.equal(lines[0][1].breakBefore,true)
  assert.equal(lines[0][2].breakBefore,undefined)
  for(const [i,p] of posts.entries()){
    assert.equal(p.z,3.46)
    for(const q of posts.slice(i+1))assert(Math.hypot(p.x-q.x,p.z-q.z)>=3)
  }
  const trail=utilityPoles({map:{version:3,roads:[line]},world})
  assert.deepEqual(trail[0][1],{x:3.46,z:.4})
  const lights=new NightLights([{k:'shopHit',x:23,z:8}])
  const b=new Batch().at(24,0,3.46,-Math.PI*.5)
  b.use=()=>b
  lights.street(b,posts[2],0)
  assert.equal(lights.lights.length,1)
  assert.equal(lights.lights[0].x,24)
  assert(Math.abs(lights.lights[0].z-1.72)<1e-6)
  const manual=new NightLights([{k:'lampPost',x:23,z:3}])
  manual.add({location:new Matrix4()},'road',23,4,3)
  manual.street(b,posts[2],0)
  assert.equal(manual.lights.length,1)
})
