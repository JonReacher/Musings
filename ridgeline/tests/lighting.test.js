import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {bakeUniform} from '../bake-uniform.mjs'
import {decodeUniform,dress} from '../src/rig.js'
import {bakeSun,sunUniforms} from '../src/sun.js'
import {createResolve} from '../src/resolve.js'
import {configureMaterials} from '../src/quality.js'
import {cables} from '../src/cables.js'
import {exposedRock,makeTerrain,slopeLight} from '../src/ground.js'
import {generatedTerrain,mapSizes} from '../src/landform.js'

test('hillside light is stable across missions with a floor in deep shade',()=>{
  const light=slopeLight()
  assert.equal(light,slopeLight())
  assert.equal(light.length,129*129)
  assert(light.every(t=>t>=.49&&t<=1))
  assert(light.some(t=>t<.55))
  assert(light.some(t=>t===1))
})

test('rock coverage blends continuously at the outer edge while the mesh keeps its exact diagonal',()=>{
  for(const size of mapSizes){
    const b=size/2,cells=(b+1)**2
    const terrain=generatedTerrain({size,base:'flat',seed:443,relief:100},[[cells-1,1,'c']])
    const rock=exposedRock(terrain)
    assert.equal(rock(b-2,b-2),0)
    assert.ok(rock(b,b)>.8)
    assert.ok(rock(b-.5,b-.5)>rock(b-1.5,b-1.5))
    const near=rock(b-1+.001,b-1),far=rock(b-1-.001,b-1)
    assert.ok(near>0&&near<1&&Math.abs(near-far)<.005,'no rock seam across the triangle diagonal')
    const mesh=makeTerrain({},null,terrain)
    const ray=new T.Raycaster(new T.Vector3(0,100,0),new T.Vector3(0,-1,0))
    for(const [x,z] of [[b,b],[b-.5,b-.5],[b-1.5,b-1.5],[b+24,b+24]]){
      ray.ray.origin.set(x,100,z)
      const [hit]=ray.intersectObject(mesh)
      assert(Math.abs(hit.point.y-terrain.height(x,z))<.0001)
    }
    if(size>=512){
      const left=mesh.geometry,right=mesh.children[0].geometry
      assert(left.index.array instanceof Uint16Array)
      for(const attr of ['position','normal']){
        const a=new T.Vector3().fromBufferAttribute(left.attributes[attr],64)
        const b=new T.Vector3().fromBufferAttribute(right.attributes[attr],0)
        assert.deepEqual(a,b)
      }
    }
    mesh.traverse(tile=>tile.geometry.dispose());mesh.material.dispose()
  }
})

test('uniform lighting only uses the spare kit channel and keeps team colours intact',async()=>{
  const file=await readFile(new URL('../assets/alpine-soldier.glb',import.meta.url))
  const source=decodeUniform(file),bytes=bakeUniform(file),baked=decodeUniform(bytes)
  for(const [level,lod] of baked.lods.entries()){
    const factors=lod.dyes.filter((v,i)=>i%4===1)
    assert(factors.every(v=>v>=44&&v<=68))
    assert(factors.some(v=>v<56)&&factors.some(v=>v>64))
    for(const team of [0,1,2]){
      const before=dress(source,level,team),after=dress(baked,level,team)
      assert(after.some((v,i)=>v<before[i]))
      for(let i=0;i<factors.length;i++)if(['id','patch2'].includes(baked.channels[lod.dyes[4*i]])){
        for(let j=3*i;j<3*i+3;j++)assert.equal(after[j],before[j])
      }
    }
    for(let i=1;i<lod.dyes.length;i+=4)lod.dyes[i]=0
  }
  assert.deepEqual(bytes,new Uint8Array(file))
})

test('both renderers use the same sagging cable and follow changes in drawing size',()=>{
  const {lightDir}=sunUniforms()
  const a=new T.Vector3(2,5,-11),b=new T.Vector3(12,6,-6)
  assert.equal(cables([],lightDir),null)
  assert.equal(cables([[a,a]],lightDir),null)
  const lines=cables([[a,b]],lightDir)
  const g=lines.geometry,{position,axis}=g.attributes
  assert.equal(g.index.count,5*6)
  const at=i=>new T.Vector3().fromBufferAttribute(position,i)
  for(let i=0;i<=5;i++){
    const expected=a.clone().lerp(b,i/5)
    expected.y-=.52*Math.sin(Math.PI*i/5)
    assert(at(2*i).distanceTo(expected)<1e-5)
    assert.deepEqual(at(2*i),at(2*i+1))
    assert.equal(axis.getW(2*i),-1)
    assert.equal(axis.getW(2*i+1),1)
    if(i<5)assert.deepEqual([...g.index.array.slice(i*6,i*6+3)],[2*i,2*i+1,2*i+2])
  }
  for(const [w,h] of [[1280,720],[721,405]]){
    lines.onBeforeRender({getDrawingBufferSize:size=>size.set(w,h)})
    assert.deepEqual(lines.material.uniforms.viewport.value.toArray(),[w,h])
  }
  g.dispose();lines.material.dispose()
})

test('the sun atlas includes hidden casters and survives camera motion and resolution changes',()=>{
  const scene=new T.Scene(),uniforms=sunUniforms()
  const leaves=new T.Texture()
  const material=new T.ShaderMaterial(),building=new T.Mesh(new T.BoxGeometry(),material)
  const terrain=new T.Mesh(new T.PlaneGeometry()),pines=new T.Mesh(new T.PlaneGeometry(),
    new T.ShaderMaterial({uniforms:{map:{value:leaves}}}))
  const tile=new T.Mesh(new T.PlaneGeometry())
  terrain.add(tile)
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
      assert.deepEqual(pines.geometry.index.updateRanges,[])
      // The shallow solar angle used to draw evenly spaced bands on
      // level ground. Offset both terrain tiles, never nearby props.
      for(const mesh of blockers.children){
        const ground=mesh.geometry===terrain.geometry||mesh.geometry===tile.geometry
        assert.equal(mesh.material.polygonOffset,ground)
        if(ground)assert.ok(mesh.material.polygonOffsetFactor>1)
      }
      draws.push(blockers.children.map(mesh=>mesh.geometry))
    }
  }
  building.visible=false
  bakeSun(renderer,scene,env,'medium')
  assert.deepEqual(draws[0],[building.geometry,terrain.geometry,tile.geometry])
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
  pines.geometry.index.addUpdateRange(0,3)
  const before=pines.geometry.index.version
  bakeSun(renderer,scene,env,'medium')
  assert.equal(pines.geometry.drawRange.count,3)
  assert.ok(pines.geometry.index.version>before)
  assert.deepEqual(draws[1],[building.geometry,terrain.geometry,tile.geometry,pines.geometry])
  assert.equal(released,1)
  assert.equal(uniforms.sunDepth.value,env.atlas.depthTexture)
  assert.equal(uniforms.detailLevel.value,1)
  for(const [quality,level] of [['low',0],['high',2],['enhanced',2],['high',2]]){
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
  assert.ok(pines.geometry.index.version>before)
  assert.equal(bound,saved)
  env.atlas.dispose()
  saved.dispose()
})

test('High resolves colour at the current size and discards only transient depth',()=>{
  const resolve=createResolve(),{target}=resolve
  assert.equal(target.texture.minFilter,T.NearestFilter)
  assert.equal(target.texture.magFilter,T.NearestFilter)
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

test('Enhanced programs replace High and Fast, including shared grass, only when the preset changes',()=>{
  const surface=()=>new T.ShaderMaterial({defines:{KEEP:1}})
  const mesh=()=>({material:surface()})
  const env={terrain:mesh(),material:surface(),mobile:surface(),gun:surface(),
    cover:{pines:mesh(),scrub:mesh(),grass:{children:[mesh()]}}}
  const all=[env.terrain.material,env.material,env.mobile,env.gun,
    env.cover.pines.material,env.cover.scrub.material,env.cover.grass.children[0].material]
  for(const key of ['native','enhanced','high','enhanced','low','native']){
    configureMaterials(env,key)
    const revisions=all.map(m=>m.version)
    configureMaterials(env,key)
    for(const [i,m] of all.entries()){
      assert.equal(m.defines.KEEP,1)
      assert.equal(!!m.defines.ENHANCED,key==='enhanced')
      assert.equal(!!m.defines.NATIVE_FAST,key==='native'&&i<4)
      const masked=key==='enhanced'&&i>=4
      assert.equal(m.blending,masked?T.CustomBlending:T.NormalBlending)
      assert.equal(m.blendSrcAlpha,masked?T.ZeroFactor:null)
      assert.equal(m.blendDstAlpha,masked?T.ZeroFactor:null)
      assert.equal(m.version,revisions[i])
    }
    configureMaterials(env,key,true)
    for(const m of all.slice(4)){
      assert.equal(m.blending,T.NormalBlending)
      assert.equal(m.blendSrcAlpha,null)
      assert.equal(m.blendDstAlpha,null)
    }
    configureMaterials(env,key,false)
    assert.equal(env.cover.pines.material.blending,key==='enhanced'?T.CustomBlending:T.NormalBlending)
    assert.deepEqual(all.map(m=>m.version),revisions)
  }
  env.cover.grass.children.length=0
  configureMaterials(env,'enhanced')
})

test('Enhanced reuses the scene depth with the correct rifle and world projections through a resize',()=>{
  const world=new T.PerspectiveCamera(67,16/9,.055,420)
  const hand=new T.PerspectiveCamera(53,16/9,.025,3)
  const pass=createResolve(true),env={uniforms:sunUniforms()}
  const renderer={setRenderTarget(){},render(mesh){this.u=mesh.material.uniforms}}
  function check(lens,camera,lo,hi,h){
    const {x,y,z,w}=lens.value
    assert.equal(x,hi)
    assert.equal(w,h*.5*camera.projectionMatrix.elements[5])
    for(const d of [camera.near,camera.near*8,camera.far]){
      const ndc=new T.Vector3(0,0,-d).applyMatrix4(camera.projectionMatrix).z
      const depth=lo+(ndc+1)*.5*(hi-lo)
      assert(Math.abs(z/(x-depth+y)-d)<1e-8)
    }
  }
  for(const [w,h,rifle] of [[1920,1080,hand],[832,468,null],[1280,720,hand]]){
    pass.start(renderer,w,h,world,rifle,env)
    pass.draw(renderer)
    const u=renderer.u
    assert.equal(u.sceneZ.value,pass.target.depthTexture)
    assert.equal(u.sceneZ.value.compareFunction,null)
    check(u.worldLens,world,rifle ? .125 : 0,1,h)
    if(rifle)check(u.handLens,hand,0,.125,h)
    else assert.equal(u.handLens.value.x,0)
  }
  pass.dispose()
})
