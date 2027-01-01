import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {batchScenery,syncScenery,unbatchScenery} from '../src/scenery-gl.js'
import {cullEnvironment,fullTerrain,Occluders,staticBounds} from '../src/visibility.js'
import {makeTerrain} from '../src/ground.js'
import {RidgeView,tileRidges} from '../src/ridge.js'
import {glassBounds,binocularRadius,binocularOffset} from '../src/optic.js'
import {scopeRadius} from '../src/kits.js'

function ground(edge,height){
  const n=edge+26
  const g=new T.PlaneGeometry(2*n,2*n,n,n).rotateX(-Math.PI/2)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i)))
  g.userData.gridEdge=edge
  return g
}
function view(){
  const cam=new T.PerspectiveCamera(65,16/9,.055,420)
  cam.position.set(0,1.6,0)
  cam.updateMatrixWorld()
  return cam
}
const box=(x,z,y=3,w=1)=>new T.Box3(new T.Vector3(x-w,0,z-w),new T.Vector3(x+w,y,z+w))

test('only verified wall panels may suppress an operator and a partial opening keeps it visible',()=>{
  const cam=view(),f=new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  for(const aligned of [true,false]){
    const walls=new Occluders()
    walls.add(box(0,-3,3,1),aligned)
    walls.update(cam,f,2)
    assert.ok(walls.count)
    assert.equal(walls.hidden(box(0,-7,2,.4),true),aligned)
    assert.equal(walls.hidden(box(3,-7,2,.4),true),false)
    assert.equal(walls.hidden(box(0,-1,2,.4),true),false)
  }
})

test('scope and binocular draws round outwards at mixed aspect ratios and real pixel scales',()=>{
  for(const [w,h] of [[1536,779],[711,320],[390,844],[1919,1079]])for(const scale of [.58,1,1.25,2]){
    const width=Math.round(w*scale),height=Math.round(h*scale)
    const view={w,h,canvas:{width,height},aimX:-.071,aimY:.083,env:{}}
    assert.equal(glassBounds(view,0),null)
    for(const scoped of [false,true]){
      view.scoped=scoped
      const zoom=scoped?0:4
      const [x,y,sx,sy]=glassBounds(view,zoom)||[0,0,width,height]
      assert.ok(x>=0&&y>=0&&x+sx<=width&&y+sy<=height)
      const r=scoped?scopeRadius(w,h):binocularRadius(w,h)
      const dx=(r+(scoped?0:binocularOffset(r)))*width/w,dy=r*height/h
      const cx=width*.5*(1+(scoped?view.aimX:0)),cy=height*.5*(1+(scoped?view.aimY:0))
      assert.ok(x<=Math.max(0,cx-dx-4)&&x+sx>=Math.min(width,cx+dx+4))
      assert.ok(y<=Math.max(0,cy-dy-4)&&y+sy>=Math.min(height,cy+dy+4))
      if(scoped&&w===1536)assert.ok(sx*sy<width*height*.55)
    }
    view.env.night={}
    assert.equal(glassBounds(view,0),null)
    view.env={combatLights:{waveCount:1}}
    assert.equal(glassBounds(view,0),null)
  }
})

test('a ridge must hide the entire box and leave the near plane clear',()=>{
  const cam=view()
  for(const sign of [-1,1])for(const across of [true,false]){
    const make=(gap=0)=>{
      const g=ground(42,(x,z)=>(across?x:z)*sign===12&&Math.abs(across?z:x)>=gap?7:0)
      return new RidgeView(g).prepare(cam,2)
    }
    const behind=box(across?25*sign:0,across?0:25*sign)
    const front=box(across?11*sign:0,across?0:11*sign)
    const crest=behind.clone()
    crest.max.y=15
    const ridge=make()
    assert.equal(ridge.hidden(behind),true)
    assert.equal(ridge.hidden(front),false)
    assert.equal(ridge.hidden(crest),false)
    assert.equal(make(1).hidden(behind),false)
    cam.position.y=.1
    assert.equal(ridge.prepare(cam,2),null)
    cam.position.y=1.6
  }
})

test('cached ridge rejection stays behind the actual triangles throughout a small camera step',()=>{
  const g=ground(32,(x,z)=>Math.hypot(x,z)<9?0:
    4+3*Math.cos(x*.31+z*.22)+1.3*Math.sin(z*.48-x*.18))
  const cam=view(),ridges=new RidgeView(g),mesh=new T.Mesh(g)
  const ray=new T.Raycaster(),delta=new T.Vector3()
  let hidden=0
  for(let j=0;j<80;j++){
    const x=Math.cos(j*.49)*26,z=Math.sin(j*.49)*26
    const tile=box(x,z,2+j%9,.5+j%4)
    cam.position.set(0,1.6,0)
    if(!ridges.prepare(cam,2).hidden(tile))continue
    hidden++
    for(const sign of [-1,1]){
      cam.position.set(sign*.124,1.6+sign*.124,-sign*.124)
      assert.ok(ridges.prepare(cam,2).hidden(tile))
      for(const tx of [tile.min.x,x,tile.max.x])for(const tz of [tile.min.z,z,tile.max.z]){
        delta.set(tx,tile.max.y,tz).sub(cam.position)
        ray.far=delta.length()
        ray.set(cam.position,delta.normalize())
        assert.ok(ray.intersectObject(mesh).length,'a rejected corner can see the camera')
      }
    }
  }
  assert.ok(hidden>20)
})

test('large fields and canal districts hide only whole tiles behind the rendered ridge',()=>{
  for(const districts of [true,false]){
    const height=(x,z)=>z===-14?9:Math.max(0,x-180)*.01
    const terrain=makeTerrain({},null,{bound:256,span:548,generated:true,height,districts})
    const tiles=[terrain,...terrain.children],{edge,heights}=tileRidges(terrain)
    assert.equal(edge,280)
    for(const tile of tiles){
      const p=tile.geometry.attributes.position
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i)
        if(Math.max(Math.abs(x),Math.abs(z))<=edge)
          assert.equal(heights[(z+edge)/2*(edge+1)+(x+edge)/2],p.getY(i))
      }
    }
    const prop=staticBounds(new T.Mesh(new T.BoxGeometry(2,3,2).translate(0,1.5,-45)))
    const cam=view(),f=new T.Frustum()
    const env={terrain,blockers:new Occluders(),cover:{orders:[],grass:new T.Group()},scenery:[prop]}
    const draw=(y,gpu=true)=>{
      cam.position.y=y
      cam.updateMatrixWorld()
      f.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
      cullEnvironment(env,cam,f,46,974,gpu)
    }
    const behind=tiles.find(t=>t.geometry.boundingBox.containsPoint(new T.Vector3(0,0,-195)))
    const source=behind.geometry.index.array
    draw(1.6)
    assert.ok(f.intersectsBox(behind.geometry.boundingBox))
    assert.equal(behind.layers.isEnabled(0),false)
    assert.equal(prop.visible,false)
    draw(1.6,false)
    assert.equal(prop.visible,true)
    draw(25)
    assert.equal(behind.layers.isEnabled(0),true)
    assert.equal(prop.visible,true)
    draw(.1)
    assert.equal(behind.layers.isEnabled(0),true)
    assert.equal(prop.visible,true)
    assert.equal(behind.geometry.index.array,source)
    assert.equal(behind.geometry.drawRange.count,Infinity)
  }
})

test('the WebGL terrain index reuses a stable view and restores the full sun and software source',()=>{
  const g=ground(48,(x,z)=>z===-14?6:0)
  const terrain=new T.Mesh(g),cam=view(),f=new T.Frustum()
  const env={terrain,blockers:new Occluders(),cover:{orders:[],grass:new T.Group()},scenery:[]}
  const draw=(gpu=true)=>{
    cam.updateMatrixWorld()
    f.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    cullEnvironment(env,cam,f,46,974,gpu)
  }
  const original=g.index.array,copy=original.slice()
  draw()
  const visible=g.index.array,n=g.drawRange.count,rev=g.index.version
  assert.ok(n>0&&n<original.length)
  assert.notEqual(visible,original)
  assert.deepEqual(g.index.updateRanges,[{start:0,count:n}])
  draw()
  assert.equal(g.index.version,rev)
  fullTerrain(terrain)
  assert.equal(g.index.array,original)
  assert.equal(g.drawRange.count,Infinity)
  assert.deepEqual(g.index.updateRanges,[])
  draw()
  assert.equal(g.index.array,visible)
  assert.equal(g.drawRange.count,n)
  assert.ok(g.index.version>rev)
  cam.rotation.y=Math.PI
  draw()
  assert.notEqual(g.drawRange.count,n)
  draw(false)
  assert.equal(g.index.array,original)
  assert.deepEqual(original,copy)
  assert.equal(g.drawRange.count,Infinity)
})

test('WebGL pages share vertices and keep separate tile visibility, shadow and fallback indices',()=>{
  const scene=new T.Scene(),material=new T.ShaderMaterial()
  const tiles=Array.from({length:24},(_,i)=>{
    const mesh=new T.Mesh(new T.BoxGeometry().translate(i,1,-5),material)
    mesh.userData.distant=i%2===0
    mesh.visible=i%3!==0
    return mesh
  })
  const original=tiles.map(({geometry:g})=>[g.attributes.position.array.slice(),g.index.array.slice()])
  const pages=batchScenery(scene,tiles)
  assert.equal(pages.length,2)
  syncScenery(pages)
  for(const {page,group} of pages){
    assert.equal(page.geometry.drawRange.count,Infinity)
    for(const [i,mesh] of group.entries()){
      const g=mesh.geometry,p=page.geometry
      const {vertexStart,indexStart}=page.getGeometryRangeAt(i)
      assert.equal(page.userData.distant,mesh.userData.distant)
      assert.equal(page.getVisibleAt(i),mesh.visible)
      assert.equal(p.attributes.position.array.buffer,g.attributes.position.array.buffer)
      g.index.array.forEach((n,k)=>assert.equal(p.index.array[indexStart+k],vertexStart+n))
      mesh.visible=false
    }
  }
  syncScenery(pages)
  assert.ok(pages.every(({page})=>!page.visible))
  unbatchScenery(scene,{pages})
  assert.equal(scene.children.length,tiles.length)
  for(const [i,mesh] of tiles.entries()){
    assert.equal(mesh.parent,scene)
    assert.deepEqual(mesh.geometry.attributes.position.array,original[i][0])
    assert.deepEqual(mesh.geometry.index.array,original[i][1])
  }
})
