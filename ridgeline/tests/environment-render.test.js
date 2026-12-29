import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three'
import {applyAir,cameraAir,lampGain,skyRadius} from '../src/atmosphere.js'
import {environmentDefaults} from '../src/environment.js'
import {createResolve} from '../src/resolve.js'
import {sunUniforms} from '../src/sun.js'
import {NightLights} from '../src/night.js'

const channels=c=>[c&255,c>>>8&255,c>>>16&255]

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
    const pass=createResolve(enhanced,night,air)
    pass.start(renderer,620,360,camera,hands,env)
    pass.draw(renderer)
    const u=renderer.u
    assert(pass.target.depthTexture)
    assert.equal(u.sceneZ.value,pass.target.depthTexture)
    assert.equal(u.airGain.value,1.25)
    assert.equal(u.airDensity.value,air.density)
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
