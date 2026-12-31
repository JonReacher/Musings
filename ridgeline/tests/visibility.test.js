import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Batch} from '../src/mesh.js'
import {CardOrder,Occluders,SplitRows,TerrainIndex,cullEnvironment,staticBounds} from '../src/visibility.js'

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

test('terrain layer rejects an offscreen parent without hiding a visible child or changing the shadow geometry',()=>{
  const env=world(),root=env.terrain=tile(-10),child=tile(10)
  root.add(child)
  root.layers.enable(2)
  cull(env,camera(),540,true)
  assert.equal(root.visible,true)
  assert.equal(root.layers.isEnabled(0),false)
  assert.equal(root.layers.isEnabled(2),true)
  assert.equal(child.layers.isEnabled(0),true)
  const reverse=camera()
  reverse.rotation.y=Math.PI;reverse.updateMatrixWorld()
  cull(env,reverse,540,true)
  assert.equal(root.layers.isEnabled(0),true)
  assert.equal(child.layers.isEnabled(0),false)
  assert.equal(child.geometry.drawRange.count,Infinity)
})

test('split scenery never drops a corner, a near-plane cut or the other half of a straddling tile',()=>{
  const split=new SplitRows(),cam=camera()
  split.set(cam.matrixWorldInverse.elements,0)
  assert.equal(split.side(null),0)
  const box=new T.Box3(new T.Vector3(-2,-1,-9),new T.Vector3(2,1,-7))
  assert.equal(split.side(box),0)
  assert.equal(split.side(box.translate(new T.Vector3(0,3,0))),1)
  assert.equal(split.side(box.translate(new T.Vector3(0,-6,0))),-1)
  assert.equal(split.side(box.translate(new T.Vector3(0,0,7))),0)
  let seed=318
  const next=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  let skipped=0
  const point=new T.Vector3()
  for(let i=0;i<3000;i++){
    cam.position.set(2000*next()-1000,140*next(),2000*next()-1000)
    cam.rotation.set(next()*2-1,Math.PI*2*next(),.3*next(),'YXZ')
    cam.updateMatrixWorld()
    box.setFromCenterAndSize(point.set(400*next()-200,100*next()-50,400*next()-200).add(cam.position),
      new T.Vector3(next()*130,next()*25,next()*130))
    const focal=150+3000*next(),rows=201+Math.floor(137*next())
    const side=split.set(cam.matrixWorldInverse.elements,(rows-270)/focal).side(box)
    if(!side)continue
    skipped++
    for(const {x} of [box.min,box.max])for(const {y} of [box.min,box.max])for(const {z} of [box.min,box.max]){
      point.set(x,y,z).applyMatrix4(cam.matrixWorldInverse)
      assert.ok(point.z<-.09)
      const screen=270+focal*point.y/point.z
      assert.ok(side>0?screen<rows:screen>rows)
    }
  }
  assert.ok(skipped>500)
})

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

test('large hidden areas reactivate on a turn without changing equal-distance draw order',()=>{
  const env=world(),cam=camera()
  for(let i=0;i<320;i++)env.scenery.push(tile(i<160?60:-60))
  const all=env.scenery.slice()
  let n=0
  const check=env.blockers.intersectsBox.bind(env.blockers)
  env.blockers.intersectsBox=box=>{n++;return check(box)}
  for(let turn=0;turn<4;turn++){
    cam.rotation.y=(turn%2)*Math.PI
    cam.updateMatrixWorld()
    n=0;cull(env,cam)
    const k=(turn%2)*160
    assert.deepEqual(env.scenery.filter(m=>m.visible),all.slice(k,k+160))
    assert.ok(n<=164)
  }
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

test('a landscape tile uses exactly one silhouette and restores the nearby model when scoped',()=>{
  const env=world(),large=tile(85),coarse=tile(85.3),trim=tile(85.2)
  for(const mesh of [large,coarse,trim]){
    Object.assign(mesh.userData,{lodBox:large.geometry.boundingBox,range:.176,distant:mesh===coarse})
    env.scenery.push(mesh)
  }
  trim.userData.trim=.081
  for(const [angle,height,expected] of [[70,360,coarse],[70,540,coarse],[70,720,large],[12,540,large],[70,360,coarse]]){
    cull(env,camera(angle),height)
    assert.deepEqual([large,coarse].filter(m=>m.visible),[expected])
    assert.equal(trim.visible,angle===12)
  }
})

test('Siesta can skip hidden batches past the High sky dome without clipping the actor frustum',()=>{
  const cam=camera(),env=world(),village=tile(258),beyond=tile(305)
  env.scenery.push(village,beyond)
  const matrix=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  const frustum=new T.Frustum().setFromProjectionMatrix(matrix)
  env.uniforms={aridTerrain:{value:true}}
  for(const tier of ['basic','high','high','basic']){
    env.assetQuality=tier
    cullEnvironment(env,cam,frustum,28)
    assert(village.visible)
    assert.equal(beyond.visible,tier==='basic')
    assert(frustum.intersectsBox(beyond.geometry.boundingBox))
  }
})

test('the split-row plane skips only batches lying entirely above or below the seam',()=>{
  const box=new T.Box3(new T.Vector3(-4,1,-12),new T.Vector3(2,6,-6))
  for(const x of [-1,.23,1])for(const y of [-1,1])for(const z of [-.8,.4]){
    for(let w=-12;w<16;w++){
      const distances=[]
      for(const a of [-4,2])for(const b of [1,6])for(const c of [-12,-6])distances.push(a*x+b*y+c*z+w)
      const side=distances.every(d=>d>.02)?1:distances.every(d=>d<-.02)?-1:0
      const m=new T.Matrix4().elements
      m[1]=x;m[5]=y;m[9]=z;m[13]=w
      assert.equal(new SplitRows().set(m,0).side(box),side)
    }
  }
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
  cull(env,cam,360,true)
  assert.deepEqual(g.index.updateRanges,[{start:0,count:6}])
  env.blockers=new Occluders()
  cull(env,cam)
  assert.deepEqual(g.index.updateRanges,[])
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

test('Adjacent walls hide a distant tile only if they cover its full width and height',()=>{
  const view=new Occluders(),cam=camera()
  cam.position.set(0,1.5,0)
  const box=(x,y,z,u,v,w)=>new T.Box3(new T.Vector3(x,y,z),new T.Vector3(u,v,w))
  const target=box(-6,-1,-112,6,5,-90)
  view.boxes.push(box(-3,.25,-23,.1,3,-23),box(-.1,.25,-22,3,3,-22))
  function visible(enabled=true){
    view.update(cam,{intersectsBox:()=>true},1.5,enabled)
    return view.intersectsBox(target)
  }
  assert.ok(visible(false))
  assert.ok(!visible())
  view.boxes[1].min.x=.13
  assert.ok(visible())
  view.boxes[1].min.x=-.1
  view.boxes[1].max.y=1.63
  assert.ok(visible())
  view.boxes[1].max.y=3
  cam.position.y=4
  assert.ok(visible())
})
