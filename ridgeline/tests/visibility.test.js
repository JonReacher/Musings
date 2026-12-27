import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Batch} from '../src/mesh.js'
import {CardOrder,Occluders,TerrainIndex,cullEnvironment,staticBounds} from '../src/visibility.js'

function camera(fov=70){
  const cam=new T.PerspectiveCamera(fov,16/9,.055,400)
  cam.updateMatrixWorld()
  return cam
}
function cull(env,cam,pixels=360,blend=false){
  const matrix=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  cullEnvironment(env,cam,new T.Frustum().setFromProjectionMatrix(matrix),28,pixels,blend)
}
function tile(depth){
  const g=new T.BoxGeometry().translate(0,0,-depth)
  return staticBounds(new T.Mesh(g))
}
const world=()=>({scenery:[],blockers:new Occluders(),cover:{orders:[],grass:new T.Group()}})

test('terrain visibility preserves complete cells, row order and shared WebGL indices',()=>{
  const g=new T.PlaneGeometry(29,14,29,14)
  const index=new TerrainIndex(g),source=g.index.array.slice()
  const all={intersectsBox:()=>true}
  index.update(all)
  assert.deepEqual(index.array,source)
  const ends={intersectsBox:box=>box.min.x< -10||box.max.x>12}
  index.update(ends)
  const expected=source.filter((_,i)=>Math.floor(i/6)%29<12||Math.floor(i/6)%29>=24)
  assert.deepEqual(index.array.subarray(0,index.count),expected)
  const revision=index.version
  index.update(ends)
  assert.equal(index.version,revision)
  index.update({intersectsBox:()=>false})
  assert.equal(index.count,0)
  index.update(all)
  assert.deepEqual(index.array,source)
  assert.deepEqual(g.index.array,source)
})

test('splitting trim keeps every triangle, normal and winding without unused vertices',()=>{
  function triangles(mask){
    const b=new Batch().at(2,3,4,Math.PI*.5,1.3)
    b.box(1,1,1,.08,2,3,0xaabbcc,.3,.2,.1,mask)
    assert.equal(new Set(b.indices).size,b.positions.length/3)
    const vertices=b.indices.map(i=>[...b.positions.slice(i*3,i*3+3),...b.normals.slice(i*3,i*3+3)])
    const result=[]
    for(let i=0;i<vertices.length;i+=3)result.push(JSON.stringify(vertices.slice(i,i+3)))
    return result.sort()
  }
  const original=triangles(7)
  for(const faces of [1,2,4])assert.deepEqual([...triangles(faces),...triangles(7^faces)].sort(),original)
})

test('a distant trim tile returns at higher resolution or while aiming, with fixed indices',()=>{
  const env=world(),large=tile(46),trim=tile(45)
  trim.userData.trim=.1
  env.scenery.push(trim,large)
  const original=trim.geometry.index.array.slice()
  cull(env,camera())
  assert.equal(trim.visible,false)
  assert.equal(large.visible,true)
  assert.equal(env.scenery[0],large)
  cull(env,camera(20))
  assert.equal(trim.visible,true)
  cull(env,camera())
  assert.equal(trim.visible,false)
  cull(env,camera(),1080)
  assert.equal(trim.visible,true)
  assert.deepEqual(trim.geometry.index.array,original)
  assert.deepEqual(trim.geometry.drawRange,{start:0,count:Infinity})
})

test('wall cones reject only fully covered bounds and skip near-plane intersections',()=>{
  const env=world(),cam=camera(110)
  const hidden=tile(10),front=tile(1),edge=tile(10),above=tile(10)
  edge.geometry.boundingBox.translate(new T.Vector3(5,0,0))
  above.geometry.boundingBox.translate(new T.Vector3(0,5,0))
  env.scenery.push(hidden,front,edge,above)
  env.blockers.add(new T.Box3(new T.Vector3(-1,-1,-3),new T.Vector3(1,1,-2)))
  cull(env,cam)
  assert.equal(hidden.visible,false)
  for(const m of [front,edge,above])assert.equal(m.visible,true)
  cam.position.z=-1.91
  cam.updateMatrixWorld()
  cull(env,cam)
  assert.equal(hidden.visible,true)
})

test('culled cards remain in the shadow index and reappear when the view clears',()=>{
  const env=world(),cam=camera(),g=new T.BufferGeometry()
  const vertices=[],indices=[]
  for(const x of [0,18]){
    const i=vertices.length/3
    vertices.push(x,-1,-20,x+1,-1,-20,x+1,1,-20,x,1,-20)
    indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setIndex(indices)
  env.cover.orders.push(new CardOrder(new T.Mesh(g),6))
  env.blockers.add(new T.Box3(new T.Vector3(-1,-1,-3),new T.Vector3(1,1,-2)))
  cull(env,cam)
  assert.equal(g.drawRange.count,6)
  assert.deepEqual([...g.index.array.slice(0,6)],indices.slice(6))
  assert.deepEqual([...g.index.array].sort(),indices.slice().sort())
  env.blockers=new Occluders()
  cull(env,cam)
  assert.equal(g.drawRange.count,12)
  assert.deepEqual([...g.index.array],indices)
  // Switch between blended foliage and opaque software cutouts while
  // stationary. Both orders must include all cards for the shadow bake.
  cull(env,cam,360,true)
  assert.deepEqual([...g.index.array],[...indices.slice(6),...indices.slice(0,6)])
  const version=g.index.version
  cull(env,cam,360,true)
  assert.equal(g.index.version,version)
  cull(env,cam)
  assert.deepEqual([...g.index.array],indices)
})

test('overlapping pines blend far to near within a cell and keep the broader face behind the narrow one',()=>{
  const g=new T.BufferGeometry(),vertices=[],indices=[]
  for(const z of [3,9])for(const [x,d] of [[1,0],[0,1]]){
    const i=vertices.length/3
    vertices.push(5-x,0,z-d,5+x,0,z+d,5+x,6,z+d,5-x,6,z-d)
    indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setIndex(indices)
  const order=new CardOrder(new T.Mesh(g),12,true)
  const eye=new T.Vector3(5,1,0),view={intersectsBox:()=>true}
  const cards=(...ids)=>ids.flatMap(i=>indices.slice(i*6,i*6+6))
  assert.equal(order.cells.length,1)
  order.update(eye,view,true)
  assert.deepEqual([...g.index.array],cards(2,3,0,1))
  const version=g.index.version
  order.update(eye.set(5,1,.2),view,true)
  assert.equal(g.index.version,version)
  order.update(eye.set(-5,1,9),view,true)
  assert.deepEqual([...g.index.array],cards(1,0,3,2))
  order.update(eye,view,false)
  assert.deepEqual([...g.index.array],indices)
  order.update(eye.set(-90,1,9),view,true)
  assert.deepEqual([...g.index.array],indices)
})
