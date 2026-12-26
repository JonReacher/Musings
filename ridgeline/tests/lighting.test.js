import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {bakeSun,sunUniforms} from '../src/sun.js'
import {createResolve} from '../src/resolve.js'

test('the sun atlas includes hidden casters and survives camera motion and resolution changes',()=>{
  const scene=new T.Scene(),uniforms=sunUniforms()
  const leaves=new T.Texture()
  const material=new T.ShaderMaterial(),building=new T.Mesh(new T.BoxGeometry(),material)
  const terrain=new T.Mesh(new T.PlaneGeometry()),pines=new T.Mesh(new T.PlaneGeometry(),
    new T.ShaderMaterial({uniforms:{map:{value:leaves}}}))
  const mobile=new T.Mesh(new T.BoxGeometry())
  scene.add(building,terrain,pines,mobile)
  const env={uniforms,material,terrain,cover:{pines}}
  const saved=new T.WebGLRenderTarget(640,360)
  let bound=saved
  const draws=[]
  const renderer={
    capabilities:{maxTextureSize:4096},
    getRenderTarget:()=>bound,
    setRenderTarget:target=>{bound=target},
    clear(){},
    render(blockers){
      assert.notEqual(bound,saved)
      assert.deepEqual(pines.geometry.drawRange,{start:0,count:Infinity})
      draws.push(blockers.children.map(mesh=>mesh.geometry))
    }
  }
  building.visible=false
  bakeSun(renderer,scene,env,'medium')
  assert.deepEqual(draws[0],[building.geometry,terrain.geometry])
  assert.equal(bound,saved)
  const first=env.atlas
  let released=0
  first.addEventListener('dispose',()=>released++)
  building.visible=true
  saved.setSize(800,450)
  bakeSun(renderer,scene,env,'medium')
  assert.equal(env.atlas,first)
  assert.equal(draws.length,1)
  leaves.image={width:512,height:1024}
  pines.geometry.setDrawRange(0,3)
  bakeSun(renderer,scene,env,'medium')
  assert.equal(pines.geometry.drawRange.count,3)
  assert.deepEqual(draws[1],[building.geometry,terrain.geometry,pines.geometry])
  assert.equal(released,1)
  assert.equal(uniforms.sunDepth.value,env.atlas.depthTexture)
  assert.equal(uniforms.detailLevel.value,1)
  for(const [quality,level] of [['low',0],['high',2]]){
    bakeSun(renderer,scene,env,quality)
    bakeSun(renderer,scene,env,quality)
    assert.equal(uniforms.detailLevel.value,level)
    assert.equal(uniforms.shadowStep.value.x,1/env.atlas.width)
    assert.equal(uniforms.shadowStep.value.y,1/env.atlas.height)
    assert.equal(bound,saved)
  }
  assert.equal(draws.length,4)
  const last=env.atlas
  renderer.render=()=>{throw Error('render failed')}
  assert.throws(()=>bakeSun(renderer,scene,env,'low'),/render failed/)
  assert.equal(env.atlas,last)
  assert.equal(pines.geometry.drawRange.count,3)
  assert.equal(bound,saved)
  env.atlas.dispose()
  saved.dispose()
})

test('each resolve reads colour at the current size and discards only the transient depth attachment',()=>{
  const resolve=createResolve(),{target}=resolve
  let bound,depthHints=0,draws=0
  const gl={
    FRAMEBUFFER:0x8d40,DEPTH_ATTACHMENT:0x8d00,
    invalidateFramebuffer(buffer,attachments){
      assert.equal(bound,target)
      assert.equal(buffer,gl.FRAMEBUFFER)
      assert.deepEqual(attachments,[gl.DEPTH_ATTACHMENT])
      depthHints++
    }
  }
  const renderer={
    getContext:()=>gl,
    setRenderTarget(value){bound=value},
    render(tri){
      assert.equal(bound,null)
      assert.equal(depthHints,++draws)
      const u=tri.material.uniforms
      assert.equal(u.frame.value,target.texture)
      assert.deepEqual(u.pixel.value.toArray(),[1/target.width,1/target.height])
    }
  }
  let disposals=0
  target.addEventListener('dispose',()=>disposals++)
  for(const [w,h] of [[1280,720],[1280,720],[853,480],[853,480]]){
    resolve.start(renderer,w,h)
    assert.equal(bound,target)
    assert.equal(target.width,w)
    assert.equal(target.height,h)
    resolve.draw(renderer)
  }
  assert.equal(draws,4)
  assert.equal(disposals,2)
  resolve.dispose()
  assert.equal(disposals,3)
})
