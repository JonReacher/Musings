import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {PerspectiveCamera} from 'three'
import {applyAir,cameraAir,lampGain,skyRadius} from '../src/atmosphere.js'
import {environmentDefaults} from '../src/environment.js'
import {larkspurDay} from '../src/color-grade.js'
import {infernoFog,missionAir} from '../src/fog.js'
import {infernoMap} from '../src/inferno/map.js'
import {sampleMist,mistWidth,mistHeight} from '../src/mist.js'
import {THERMAL} from '../src/vision.js'
import {createResolve} from '../src/resolve.js'
import {sunUniforms} from '../src/sun.js'
import {NightLights} from '../src/night.js'

const channels=c=>[c&255,c>>>8&255,c>>>16&255]

test('Larkspur rolls bright lime into olive, cools water and preserves weapon colour and depth',()=>{
  const grade=larkspurDay()
  const source=[[223,234,57],[74,109,120],[181,181,181],[223,234,57],[83,111,64]]
  const rgb=Uint32Array.from(source,([r,g,b])=>0xff000000|b<<16|g<<8|r)
  const depth=Float32Array.of(.05,.1,0,64,.08),original=depth.slice()
  applyAir({rgb,depth},null,null,grade)
  const [leaf,lake,sky,weapon,shade]=Array.from(rgb,channels)
  assert(leaf[1]>leaf[0]+6&&leaf[0]>leaf[2]&&leaf[1]<170)
  assert(shade[1]>shade[0]+10&&shade[1]<110)
  // Water is outside the foliage key. Check the 80% mix against the first grade.
  for(const [i,old] of [81,104,124].entries()){
    assert(Math.abs(lake[i]-(.2*source[1][i]+.8*old))<=1)
  }
  assert(lake[2]>lake[1]&&lake[1]>lake[0])
  assert(sky[2]>sky[0]+40)
  assert.deepEqual(weapon,source[3])
  assert.deepEqual(depth,original)
  const pass=createResolve(false,null,null,null,false,false,grade)
  assert(pass.target.depthTexture,'the sky and weapon still need depth with fog off')
  pass.dispose()
})

test('authored landscape haze keeps its depth and color without a moving mist pass',()=>{
  const url=new URL('../../ghost-studio/examples/larkspur-pass/larkspur-pass.json',import.meta.url)
  const map=JSON.parse(readFileSync(url))
  for(const night of [false,true]){
    const air=missionAir(map,night)
    assert.equal(sampleMist({air},new PerspectiveCamera()),null)
    assert.equal(air.density,(Math.sqrt(20)-1)/240**2)
    assert.deepEqual(air.color,night?[19,31,49]:[173,187,197])
    assert.equal(missionAir(map,night,120).visibility,120)
    assert.equal(missionAir(map,night,0),null)
    assert.equal(missionAir({...map,landform:{base:'foothills'}},night).visibility,0)
    assert.equal(missionAir({...map,landform:{base:'rolling'}},night).visibility,240)
    assert.equal(missionAir({...map,battlefield:{}},night).visibility,240)
    assert.equal(map.environment.visibility,240)
  }
})

test('Inferno fog follows battlefield settings and scripted fire scenes, not mission names',()=>{
  const map=path=>JSON.parse(readFileSync(new URL(path+'.json',import.meta.url)))
  for(const preset of ['restrained','frontline','inferno'])assert(infernoFog(infernoMap(preset)))
  for(const id of ['cinder-inferno','cinder-story'])assert(infernoFog(map('../missions/'+id)))
  const example=id=>map('../../ghost-studio/examples/'+id)
  for(const id of ['ember-square','white-quay','last-bell'])assert(infernoFog(example('inferno/'+id)))
  const rescue=example('cinder-lane')
  rescue.name='Cinder Lane: Inferno'
  assert(!infernoFog(rescue))
  rescue.studioEffects={cues:[{id:'environment.wreck',disabled:true},{id:'audio.artillery'}]}
  assert(!infernoFog(rescue))
})

test('Inferno changes the light in the fog without changing visibility',()=>{
  const camera=new PerspectiveCamera(67,16/9,.055,420)
  camera.position.set(0,2,20)
  camera.updateMatrixWorld()
  for(const night of [false,true]){
    const env={night,air:cameraAir({visibility:120},night)}
    const cool=sampleMist(env,camera,1).slice()
    env.infernoGlow=true
    const warm=sampleMist(env,camera,1)
    for(let i=3;i<warm.length;i+=4)assert.equal(warm[i],cool[i])
    const centre=4*((mistWidth*mistHeight-1)/2)
    const [r,g,b]=warm.subarray(centre,centre+3)
    assert(r>g*1.4&&g>b*1.25)
    assert(night?r<165:r>180)
    env.infernoGlow=false
    assert.deepEqual(sampleMist(env,camera,1),cool)
    env.air=cameraAir({visibility:0},night)
    env.infernoGlow=true
    assert.equal(sampleMist(env,camera,1),null)
  }
})

test('the original look and default environment skip the extra filter',()=>{
  for(const night of [false,true]){
    assert.equal(cameraAir(undefined,night),null)
    assert.equal(cameraAir(environmentDefaults,night),null)
    assert.equal(lampGain(null,50),1)
  }
})

test('visibility leaves five percent contrast at the requested camera distance and never changes depth',()=>{
  for(const night of [false,true])for(const visibility of [25,100,500]){
    const air=cameraAir({visibility},night)
    const depth=Float32Array.from([64,1,4/visibility,1/visibility,1/visibility,0,1/skyRadius])
    const before=depth.slice(),rgb=new Uint32Array(depth.length).fill(0xff101010)
    rgb[4]=0xffd8d8d8
    applyAir({rgb,depth},air)
    assert.deepEqual(depth,before)
    // The opaque weapon is in a separate near depth range.
    assert.equal(rgb[0],0xff101010)
    assert.equal(rgb[5],rgb[6])
    for(const [i,light] of channels(rgb[4]).entries()){
      assert(Math.abs(light-channels(rgb[3])[i]-10)<=1)
      assert(channels(rgb[1])[i]<=channels(rgb[2])[i])
      assert(channels(rgb[2])[i]<=channels(rgb[3])[i])
    }
    assert(Math.abs(lampGain(air,visibility)-.05)<1e-12)
    assert(lampGain(air,2*visibility)<.005)
  }
})

test('exposure changes all visible channels and clamps highlights without wrapping',()=>{
  const depth=Float32Array.from([0,.01,64])
  for(const exposure of [60,140]){
    const rgb=new Uint32Array(depth.length).fill(0xff64c832)
    const air=cameraAir({exposure},false)
    applyAir({rgb,depth},air)
    for(const c of rgb)assert.deepEqual(channels(c),[exposure/2,Math.min(255,2*exposure),exposure])
    assert.equal(lampGain(air,155),exposure/100)
  }
})

test('WebGL uses a depth texture for fog and reuses the split projection across day, night and Enhanced',()=>{
  const camera=new PerspectiveCamera(67,16/9,.055,420)
  const hands=new PerspectiveCamera(53,16/9,.025,3)
  const env={uniforms:sunUniforms()}
  const field=new NightLights()
  field.bake({height:()=>0,solids:[]})
  const renderer={setRenderTarget(){},render(mesh){if(mesh.isMesh)this.u=mesh.material.uniforms}}
  for(const night of [null,field])for(const enhanced of [false,true]){
    const air=cameraAir({visibility:72,exposure:125},night)
    env.air=air;env.night=night
    const pass=createResolve(enhanced,night,air)
    pass.start(renderer,620,360,camera,hands,env)
    pass.draw(renderer)
    const u=renderer.u
    assert(pass.target.depthTexture)
    assert.equal(u.sceneZ.value,pass.target.depthTexture)
    assert.equal(u.airGain.value,1.25)
    assert.equal(u.airDensity.value,air.density)
    assert.equal(u.mistActive.value,true)
    assert.equal(u.mistGrid.value.image.data,env.mist.grid)
    const version=u.mistGrid.value.version
    pass.draw(renderer,THERMAL)
    assert.equal(u.mistActive.value,false)
    assert.equal(u.mistGrid.value.version,version)
    assert.deepEqual(u.airColor.value.toArray().map(c=>Math.round(c*255)),air.color)
    assert.equal(u.handLens.value.x,.125)
    assert.equal(u.worldLens.value.x,1)
    pass.dispose()
  }
  field.texture.dispose()
  const gainOnly=createResolve(false,null,cameraAir({exposure:80},false))
  assert.equal(gainOnly.target.depthTexture,null)
  gainOnly.dispose()
})

test('banks sit over the terrain, follow the wind and stay anchored through a zoom',()=>{
  const camera=new PerspectiveCamera(67,16/9,.055,420)
  camera.position.set(0,2,20)
  camera.updateMatrixWorld()
  const env={air:cameraAir({visibility:120},false),land:{height:()=>0,bound:80}}
  const grid=sampleMist(env,camera,0),start=grid.slice()
  const centre=4*((mistWidth*mistHeight-1)/2)
  const nearGround=start[centre+3]
  assert(nearGround>start[4*(mistWidth>>1)+3])
  camera.zoom=4;camera.updateProjectionMatrix()
  assert.equal(sampleMist(env,camera,0),grid)
  assert.deepEqual(grid.slice(centre,centre+4),start.slice(centre,centre+4))
  camera.zoom=1;camera.updateProjectionMatrix()
  const calm=sampleMist(env,camera,5).slice()
  assert.notDeepEqual(calm,start)
  assert.notDeepEqual(sampleMist(env,camera,5,{x:8,z:1}),calm)
  assert.deepEqual(sampleMist(env,camera,0),start)
  camera.position.y+=20;camera.updateMatrixWorld()
  assert(sampleMist(env,camera,0)[centre+3]<nearGround/2)
  const ridge={air:env.air,land:{height:()=>20,bound:80}}
  assert(sampleMist(ridge,camera,0)[centre+3]>grid[centre+3])
  assert.equal(sampleMist({air:cameraAir({exposure:90},false)},camera),null)
})
