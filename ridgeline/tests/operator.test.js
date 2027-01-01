import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {deflateRawSync,inflateRawSync} from 'node:zlib'
import * as T from 'three'
import {packUniform,filterUniform} from '../pack-uniform.mjs'
import {decodeUniform,compactMesh,dress,dressCartel,fabric,skin} from '../src/rig.js'
import {populateIdentity} from '../src/identity.js'
import {jointsFor,bindPose,poseDepth,poseRows,poseBounds} from '../src/pose-gl.js'
import {createContacts,addContacts,castOperators,projectShadow} from '../src/actor-shadows.js'
import {sunUniforms} from '../src/sun.js'
import {height} from '../src/world.js'

const file=readFileSync(new URL('../assets/alpine-soldier.glb',import.meta.url))
const header=bytes=>JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))
const gltf=header(file),rig=decodeUniform(file)
const identity=()=>Float32Array.from({length:rig.size},(_,i)=>[0,5,10].includes(i%12)?1:0)
const nearly=(a,b,tol=1e-5)=>assert(Math.abs(a-b)<tol,a+' vs '+b)

test('each glTF scene owns a skeleton and three indexed levels of detail',()=>{
  assert.deepEqual(gltf.scenes.map(s=>s.name),['Operator','Scout'])
  assert.equal(rig.size,28*12)
  assert.equal(rig.gun,22)
  assert.equal(gltf.skins.length,2)
  assert.notEqual(gltf.skins[0].skeleton,gltf.skins[1].skeleton)
  for(const [i,scene] of gltf.scenes.entries()){
    const [root,primary]=scene.nodes
    const {joints,skeleton}=gltf.skins[i]
    assert.equal(root,skeleton)
    assert.equal(joints.length,28)
    const visited=new Set()
    function visit(id){
      assert(!visited.has(id))
      visited.add(id)
      for(const c of gltf.nodes[id].children??[])if(gltf.nodes[c].mesh===undefined)visit(c)
    }
    visit(root)
    assert.deepEqual(visited,new Set(joints))
    const levels=gltf.nodes[primary].extensions.MSFT_lod.ids
    for(const [l,id] of [primary,...levels].entries()){
      const node=gltf.nodes[id]
      assert.equal(node.skin,i)
      assert.equal(node.mesh,i*3+l)
      assert.equal(gltf.meshes[node.mesh].primitives.length,2)
    }
  }
  const unaligned=Buffer.alloc(file.length+4)
  file.copy(unaligned,3)
  const shifted=decodeUniform(unaligned.subarray(3,-1))
  assert.deepEqual(shifted.bind,rig.bind)
  assert.deepEqual(shifted.lods[0].position,rig.lods[0].position)
  assert.deepEqual(shifted.atlas,rig.atlas)
  assert.deepEqual([...rig.atlas.slice(0,2)],[255,216])
  assert.throws(()=>decodeUniform(file.subarray(0,-1)),/Invalid uniform/)
})

function validateGeometry(suit,budget){
  const matrix=identity()
  for(const [level,source] of suit.lods.entries()){
    const {indices,position,normals,colors,bones,weights,uv,dyes}=source
    const n=position.length/3
    assert(n>0&&n<65536)
    assert.equal(indices.length%3,0)
    assert(indices.length/3<=budget[level],level+' over budget at '+indices.length/3+' triangles')
    assert.equal(normals.length,position.length)
    assert.equal(colors.length,position.length)
    assert.equal(uv.length,2*n)
    assert.equal(dyes.length,n*4)
    assert.equal(weights.length,n*4)
    assert.equal(bones.length,n*4)
    assert(position.every(Number.isFinite)&&normals.every(Number.isFinite)&&colors.every(Number.isFinite))
    assert(bones.every(b=>b<matrix.length/12))
    for(let i=0;i<n;i++){
      const j=i*4
      assert.equal(weights[j]+weights[j+1],255)
      assert(weights[j]>=weights[j+1]&&!weights[j+2]&&!weights[j+3])
      assert(!weights[j+1]||bones[j]!==bones[j+1])
      assert(dyes[j]<rig.channels.length)
      const page=dyes[j+3]>>5
      assert(page<=4)
      if(page)for(let c=0;c<2;c++)assert(uv[i*2+c]>0&&uv[i*2+c]<1)
      nearly(Math.hypot(normals[i*3],normals[i*3+1],normals[i*3+2]),1)
    }
    const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
    for(let k=0;k<indices.length;k+=3){
      const x=indices[k],y=indices[k+1],z=indices[k+2]
      assert(x<n&&y<n&&z<n)
      a.fromArray(position,x*3)
      b.fromArray(position,y*3).sub(a)
      c.fromArray(position,z*3).sub(a)
      assert(b.cross(c).lengthSq()>1e-24,'degenerate face '+k/3+' at level '+level)
      // Backends sample one texture array page for the whole triangle.
      for(const j of [y,z]){
        assert.equal(dyes[x*4],dyes[j*4])
        assert.equal(dyes[x*4+3]>>5,dyes[j*4+3]>>5)
      }
    }
    const p=new Float32Array(position.length),v=new Float32Array(normals.length)
    skin(source,matrix,p,v)
    // Applying an identity matrix may turn a signed zero into +0.
    assert(p.every((x,i)=>x===position[i]))
    assert(v.every((x,i)=>x===normals[i]))
  }
}

test('every operator and scout mesh is finite, skinnable and within its draw budget',()=>{
  validateGeometry(rig,[45000,6000,1100])
  validateGeometry(rig.scout,[28000,4000,900])
})

test('WebGL actor and shadow palettes address the same joint rows as the CPU pose',()=>{
  const shadow=poseDepth()
  for(const body of [rig,rig.scout]){
    const palette=new Float32Array(body.size)
    for(let i=0;i<palette.length;i++)palette[i]=Math.sin(i*.32)
    shadow.uniformsNeedUpdate=false
    bindPose(palette)(null,null,null,null,shadow)
    assert.equal(shadow.uniforms.poseRows.value,palette)
    assert.equal(shadow.uniformsNeedUpdate,true)
    for(const source of body.lods){
      const n=source.position.length,positions=new Float32Array(n),normals=new Float32Array(n)
      skin(source,palette,positions,normals)
      const a=jointsFor(source)
      assert.equal(a.count,n/3)
      assert.ok(!a.normalized)
      const geometry={attributes:{joints:a,position:new T.BufferAttribute(source.position,3)}}
      const world=new T.Matrix4().makeRotationY(1.05).setPosition(42,3,-17)
      const bounds=poseBounds(geometry,palette,world),point=new T.Vector3()
      for(let i=0;i<n;i+=3){
        assert.ok(bounds.containsPoint(point.fromArray(positions,i).applyMatrix4(world)))
      }
      for(let i=0;i<n/3;i+=17){
        const weight=a.getZ(i)/255
        for(const [v,w,expected] of [[source.position,1,positions],[source.normals,0,normals]]){
          for(let j=0;j<3;j++){
            const row=k=>palette[k]*v[3*i]+palette[k+1]*v[3*i+1]+palette[k+2]*v[3*i+2]+palette[k+3]*w
            const first=row(4*(a.getX(i)+j)),second=row(4*(a.getY(i)+j))
            nearly(first+(second-first)*weight,expected[3*i+j])
          }
        }
      }
    }
  }
  assert.throws(()=>bindPose(new Float32Array(poseRows*4+1)),/joint capacity/)
  shadow.dispose()
})

test('packed stream keeps all field vertices and only references authored vertices on laptops',async()=>{
  const bytes=await packUniform(file)
  assert.equal(header(bytes).animations,undefined)
  assert(bytes.length<file.length)
  const full=decodeUniform(bytes,{shared:false}),fast=decodeUniform(bytes,{laptop:true,shared:false})
  const payload=deflateRawSync(filterUniform(bytes),{level:9})
  assert(payload.length<.85*deflateRawSync(bytes,{level:9}).length)
  const encoded=Buffer.concat([Buffer.alloc(3),inflateRawSync(payload)]).subarray(3)
  const restored=decodeUniform(encoded,{filtered:true})
  assert.deepEqual(Buffer.from(restored.lods[0].dyes.buffer),bytes)
  assert.deepEqual(restored,full)
  assert.deepEqual(decodeUniform(encoded,{filtered:true,laptop:true}),fast)
  for(const [gpu,cpu] of [[full,fast],[full.scout,fast.scout]]){
    assert.notEqual(gpu.lods[0].laptopIndices.buffer,bytes.buffer)
    assert.deepEqual(compactMesh(gpu.lods[0]),cpu.lods[0])
    delete gpu.lods[0].laptopIndices
  }
  assert.deepEqual(full,rig)
  assert.notEqual(full.lods[0].dyes.buffer,bytes.buffer)
  for(const [original,slim] of [[rig,fast],[rig.scout,fast.scout]]){
    assert.deepEqual(slim.lods.slice(1),original.lods.slice(1))
    const vertices=mesh=>{
      const set=new Set()
      for(let i=0;i<mesh.position.length;i+=3)set.add(mesh.position.subarray(i,i+3).join(','))
      return set
    }
    const all=vertices(original.lods[0])
    for(const p of vertices(slim.lods[0]))assert(all.has(p))
    assert(slim.lods[0].indices.length<.65*original.lods[0].indices.length)
    const countEye=m=>m.dyes.filter((v,i)=>!(i%4)&&rig.channels[v]==='eye').length
    assert.equal(countEye(slim.lods[0]),countEye(original.lods[0]))
  }
  validateGeometry(fast,[22000,6000,1100])
  validateGeometry(fast.scout,[14000,4000,900])
})

test('viewer animation times increase, rotations take short arcs and gait loops meet exactly',()=>{
  const bin=28+file.readUInt32LE(12)
  const stream=id=>{
    const a=gltf.accessors[id],view=gltf.bufferViews[a.bufferView]
    assert.equal(a.componentType,5126)
    return new Float32Array(file.buffer,file.byteOffset+bin+view.byteOffset,view.byteLength/4)
  }
  const loops=['Idle','Walk','Run','Crouch','Creep','Aim','Low aim']
  const scout=['Scout idle','Scout waiting','Scout walk','Scout run']
  assert.deepEqual(gltf.animations.map(a=>a.name),[...loops,'Down','Reload','Vault','Melee','Optics','Medic',...scout])
  for(const clip of gltf.animations){
    const tracks=new Set()
    for(const {sampler,target} of clip.channels){
      const key=target.node+'/'+target.path
      assert(!tracks.has(key))
      tracks.add(key)
      const {input,output}=clip.samplers[sampler]
      const times=stream(input),values=stream(output),stride=values.length/times.length
      assert.equal(times[0],0)
      assert(times.every((v,i)=>Number.isFinite(v)&&(!i||v>times[i-1])))
      assert(values.every(Number.isFinite))
      if(target.path==='rotation'){
        assert.equal(stride,4)
        for(let j=0;j<values.length;j+=4){
          nearly(Math.hypot(...values.subarray(j,j+4)),1)
          if(j)assert(values.subarray(j,j+4).reduce((t,q,k)=>t+q*values[j-4+k],0)>=0)
        }
      }else assert.equal(stride,3)
      if(loops.includes(clip.name)||scout.includes(clip.name)){
        assert.deepEqual(values.subarray(0,stride),values.subarray(-stride))
      }
    }
  }
})

test('the knife and binoculars use the same meshes and visibility tracks as the rig',()=>{
  assert.deepEqual(Object.keys(rig.props),['stowed','empty','blade','sling','binoculars'])
  for(const [name,source] of Object.entries(rig.props)){
    assert(source.indices.length>0)
    assert(source.indices.every(i=>i<source.position.length/3))
    assert(source.normals.every(Number.isFinite))
    const node=gltf.nodes.find(n=>n.name===name)
    assert.deepEqual(node.scale??[1,1,1],name==='stowed'?[1,1,1]:[0,0,0])
  }
  for(const [name,objects] of [['Melee',['blade','stowed','empty']],['Optics',['binoculars','sling']],
      ['Medic',['sling']]]){
    const action=gltf.animations.find(a=>a.name===name)
    for(const prop of objects){
      const channel=action.channels.find(({target:t})=>t.path==='scale'&&gltf.nodes[t.node].name===prop)
      assert(channel,name+' is missing '+prop)
    }
  }
})

test('Siesta clothing uses canvas on every level without changing the alpine uniforms',()=>{
  for(const [level,lod] of rig.lods.entries()){
    const base=dress(rig,level,2),original=fabric(rig,level,2)
    const outfits=new Set()
    for(const style of ['patrol','guard','lookout']){
      const colors=base.slice(),grain=original.slice()
      dressCartel(rig,level,style,colors,grain)
      const shirt=lod.dyes.findIndex((n,i)=>!(i%4)&&rig.channels[n]==='camo'&&lod.position[i/4*3+1]<1.56)/4
      assert(shirt>=0)
      assert.equal(grain[shirt*3+2],5)
      outfits.add(colors[shirt*3])
      assert(colors.every(Number.isFinite))
    }
    assert.equal(outfits.size,3)
    assert.deepEqual(base,dress(rig,level,2))
    assert.deepEqual(original,fabric(rig,level,2))
  }
})

test('team colors, woven patches, facial variations and blink poses stay independent',()=>{
  for(const [suit,side] of [[rig,0],[rig,1],[rig,2],[rig.scout,3]]){
    const base=suit.lods[0],colors=dress(suit,0,side),grain=fabric(suit,0,side)
    const layers=new Set(grain.filter((v,i)=>i%3===2))
    assert.deepEqual(layers,new Set(side===3?[-1,3,4,5]:[-1,side,3,4,5]))
    const a=populateIdentity(base,1,side,suit.channels,colors,0)
    const b=populateIdentity(base,1,side,suit.channels,colors,0)
    assert.deepEqual(a.colors,b.colors)
    assert.deepEqual(a.position,b.position)
    assert.notEqual(a.position,base.position)
    assert.notEqual(a.colors,colors)
    const changed=a.blink(1,1)
    assert(a.position.some((v,i)=>v!==b.position[i]))
    assert(a.position.every((v,i)=>v===b.position[i]||i>=changed.start&&i<changed.start+changed.count))
    assert.equal(a.blink(1,1),undefined)
    a.blink(1,0)
    b.blink(1,0)
    assert.deepEqual(a.position,b.position)
    assert.deepEqual(dress(suit,0,side),colors)
    if(side!==3){
      const other=populateIdentity(base,2,side,suit.channels,colors,0)
      assert.notDeepEqual(a.colors,other.colors)
      assert.notDeepEqual(a.position,other.position)
    }
  }
})

test('the boot shadow follows the contacting end of the sole and vanishes in the air',()=>{
  const feet=createContacts(1,null),ground=new T.Matrix4()
  const a={root:new T.Group(),palette:identity(),rig}
  const matrix=new T.Matrix4()
  addContacts(feet,a,ground)
  assert.equal(feet.count,2)
  feet.getMatrixAt(0,matrix)
  nearly(matrix.elements[12],rig.bind[16*3])
  nearly(matrix.elements[13],.025)
  const centre=matrix.elements[14]
  const angle=-.8,off=16*12
  a.palette[off+5]=a.palette[off+10]=Math.cos(angle)
  a.palette[off+6]=-Math.sin(angle)
  a.palette[off+9]=Math.sin(angle)
  a.palette[off+7]=a.palette[off+6]*(.219-rig.bind[16*3+2])
  feet.count=0
  addContacts(feet,a,ground)
  feet.getMatrixAt(0,matrix)
  assert(matrix.elements[14]<centre-.065)
  assert(matrix.elements[10]<.3)
  a.root.position.y=.38
  feet.count=0
  addContacts(feet,a,ground)
  assert.equal(feet.count,0)
  feet.geometry.dispose();feet.material.dispose();feet.dispose()
})

test('software shadow masks follow the terrain and fade to contact without touching the sky texture',()=>{
  const grid=new T.Mesh(new T.PlaneGeometry(1,1,2,5))
  const buffer=new ArrayBuffer(65536),start=7168+16384
  for(const source of [rig,rig.scout]){
    const low=source.lods[2],actor={root:new T.Group(),palette:identity(),rig:source}
    let projected
    const kernel={memory:{buffer},shadowAddress:()=>start,castShadow(...args){projected=args}}
    actor.root.position.set(9,height(9,25),25)
    const floor=()=>new T.Matrix4().makeTranslation(9,actor.root.position.y+.065,25)
    for(const range of [2,6,9]){
      actor.root.rotation.y=range
      assert(projectShadow(kernel,actor,floor(),1,grid,range**2))
      const [n,indices,alpha,contact]=projected
      assert.equal(n,low.position.length/3)
      assert.equal(indices,low.indices.length)
      assert.equal(alpha===0,range===9)
      assert(contact>0)
      assert(new Float32Array(buffer,start,2*n).every((v,i)=>v>0&&v<(i%2?128:64)))
      assert.deepEqual(new Uint16Array(buffer,start+8*n,indices),low.indices)
      const p=grid.geometry.attributes.position
      for(let i=0;i<p.count;i++)nearly(p.getY(i),height(p.getX(i),p.getZ(i))+.037)
    }
    kernel.shadowAddress=()=>65536-32
    assert(!projectShadow(kernel,actor,floor(),1,grid,4))
  }
  grid.geometry.dispose();grid.material.dispose()
})

test('near shadows use the nearest actors, reuse depth and restore the renderer on failure',()=>{
  const camera=new T.PerspectiveCamera(),env={uniforms:sunUniforms()},screen=new T.WebGLRenderTarget()
  const actors=[8,2,5,3,1,1].map((x,id)=>{
    const root=new T.Group()
    root.position.x=x
    root.visible=id!==4
    return {root,level:id===5?1:0,levels:[{geometry:new T.BufferGeometry()}]}
  })
  let target=screen
  const renderer={capabilities:{maxTextureSize:2048},getRenderTarget:()=>target,
    setRenderTarget:value=>{target=value},clear(){},render(){assert.notEqual(target,screen)}}
  function render(q){castOperators(renderer,env,actors,camera,q)}
  render('native')
  assert.equal(target,screen)
  assert.deepEqual(actors.map(a=>a.casting),[false,true,false,true,false,false])
  const first=env.casters.target
  render('native')
  assert.equal(env.casters.target,first)
  assert.equal(env.uniforms.castDepth.value,first.depthTexture)
  let released=0
  first.addEventListener('dispose',()=>released++)
  render('high')
  assert.equal(released,1)
  assert.equal(actors.filter(a=>a.casting).length,4)
  const high=env.casters.target
  render('enhanced')
  assert.equal(env.casters.target,high)
  assert.equal(actors.filter(a=>a.casting).length,4)
  renderer.render=()=>{throw Error('failed draw')}
  assert.throws(()=>render('high'),/failed draw/)
  assert.equal(target,screen)
  render('low')
  assert.equal(env.casters,null)
  assert(actors.every(a=>!a.casting))
  assert.equal(env.uniforms.castTexel.value.length(),0)
})
