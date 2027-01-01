import assert from 'node:assert/strict'
import {test} from 'node:test'
import {BufferGeometry,Group,Mesh} from 'three'
import {cleanLandform,generatedTerrain,needsLandscape} from '../src/landform.js'
import {waterSizes,waterTriangles,waterReach,nearWater} from '../src/water.js'
import {shoreProfiles,profileWidth} from '../src/water-reflection.js'
import {grassType,habitat,localDensity,moisture,moistureField,species} from '../src/ecology.js'
import {meadowPatches} from '../src/meadow.js'
import {cleanMap,emptyMap,World} from '../src/world.js'
import {theaterDefaults} from '../src/theater.js'
import {environmentDefaults} from '../src/environment.js'

const flat={size:224,base:'flat',seed:331,relief:100}
const lake={kind:'lake',radius:23,level:-.3,x:-26,z:19,seed:882}

test('uplands are deterministic at survey points across different map extents and grass settings',()=>{
  for(const base of ['valley','foothills']){
    const r={...flat,base}
    const a=generatedTerrain(r),b=generatedTerrain({...r,size:512,grassDensity:0})
    const c=generatedTerrain({...r,seed:r.seed+1})
    let total=0,distinct=0
    for(let j=-111;j<=111;j+=3.25)for(let i=-111;i<=111;i+=4.5){
      const h=a.height(i,j)
      assert.ok(h>=-50&&h<=70)
      assert.equal(h,b.height(i,j))
      if(h!==c.height(i,j))distinct++
      total++
    }
    assert.ok(distinct>.98*total)
    assert.ok(needsLandscape(r))
  }
  assert.equal(needsLandscape({...flat,grassDensity:150}),false)
  assert.equal(needsLandscape({...flat,waterBodies:[lake]}),true)
})

test('validated terrain bounds biome density, water count, size, elevation, footprint and separation',()=>{
  for(const grassDensity of [-1,0.5,151,null,'125'])assert.throws(()=>cleanLandform({...flat,grassDensity}),/density/)
  for(const grassDensity of [0,100,150])assert.equal(cleanLandform({...flat,grassDensity}).grassDensity,grassDensity)
  const recipe=waterBodies=>cleanLandform({...flat,waterBodies})
  for(const bad of [null,[],Array(65).fill(lake),[lake,lake],[undefined]])assert.throws(()=>recipe(bad),/water/i)
  for(const change of [{kind:'sea'},{x:105},{z:NaN},{radius:49},{radius:-1},{level:70},{seed:1.1}]){
    assert.throws(()=>recipe([{...lake,...change}]),/water/)
  }
  const result=recipe([{...lake,extra:'ignored'}])
  assert.deepEqual(result.waterBodies,[lake])
  assert.notEqual(result.waterBodies[0],lake)
})

test('near trees, distant ridges and the next pond occupy separate reflection rows',()=>{
  const w={...lake,x:-65,z:8},terrain=generatedTerrain({...flat,size:320,
    waterBodies:[w,{...w,x:65}]})
  const tree={k:'fir',r:0,s:1,x:w.x+24,z:w.z}
  const before=shoreProfiles(terrain,[])
  const data=shoreProfiles(terrain,[tree])
  assert.equal(data.byteLength,2*3*profileWidth*4)
  assert.ok(data[1]>60)
  assert.equal(data[1],data[(profileWidth-1)*4+1],'angles around zero wrap continuously')
  assert.deepEqual(data.subarray(profileWidth*4),before.subarray(profileWidth*4))
  const ridge=shoreProfiles({...terrain,height:(x,z)=>x<w.x-60?14:0},[])
  assert.ok(ridge[4*(2*profileWidth+profileWidth/2)]>30)
  assert.equal(ridge[4*(2*profileWidth+profileWidth/2)+1],0)
})

test('local grass blends in order, validates circle bounds and reuses the height field',()=>{
  const p={x:16,z:-22,radius:10,density:0},q={...p,radius:4,density:150}
  const land=grassZones=>cleanLandform({...flat,grassZones})
  for(const bad of [null,[],Array(129).fill(p),[false]])assert.throws(()=>land(bad),/grass/)
  for(const change of [{x:Infinity},{z:-113},{radius:0},{radius:115},{density:151},{density:1.5}])
    assert.throws(()=>land([{...p,...change}]),/grass/)
  const recipe=land([p,q])
  const read=x=>localDensity(90,recipe.grassZones,x,p.z)
  assert.equal(read(16),150)
  assert.equal(read(21),0)
  assert.ok(Math.abs(read(25)-45)<1e-8)
  assert.equal(read(26),90)
  assert.equal(generatedTerrain(recipe),generatedTerrain(flat))
})

test('a grass clearing only changes nearby roots. A lone meadow can grow on a bare map',()=>{
  const map=cleanMap({...emptyMap(),version:2,landform:flat}),world=new World(map)
  const circle={x:6,z:8,radius:10,density:0}
  const mask={samples:new Uint8Array(4*1024*1024).fill(255)}
  function roots(landform){
    const grass=new Group(),sim={map:{...map,landform},world}
    const add=(g,m)=>{
      const mesh=new Mesh(new BufferGeometry(),m)
      g.add(mesh)
      return mesh
    }
    const update=meadowPatches(grass,add,sim,mask,true,32)
    update({x:0,z:0},46)
    const items=[]
    for(const {geometry:g} of grass.children)for(let i=0;i<g.drawRange.count;i+=12){
      const v=g.attributes.tuft.array,j=i/12*32
      const x=v[j]/32,z=v[j+1]/32,r=Math.hypot(x-circle.x,z-circle.z)
      items.push({x,z,r,h:v[j+2]})
    }
    return items
  }
  const original=roots(flat),bare=roots({...flat,grassZones:[circle]})
  assert.ok(original.some(p=>p.r<7))
  assert.ok(!bare.some(p=>p.r<7))
  assert.deepEqual(bare.filter(p=>p.r>10.1),original.filter(p=>p.r>10.1))
  const isolated=roots({...flat,grassDensity:0,grassZones:[{...circle,density:150}]})
  assert.ok(isolated.length>0&&isolated.every(p=>p.r<10.1))
})

test('water clips to the playable triangles, keeps a dry edge and respects later manual heights',()=>{
  for(const [kind,radius] of Object.entries(waterSizes)){
    const w={...lake,kind,radius},recipe={...flat,waterBodies:[w]}
    const t=generatedTerrain(recipe),water=t.waters[0]
    const {x,z,level}=w
    let area=0,edges=0
    waterTriangles(water,t.height,(a,b,c)=>{
      const size=(b.z-a.z)*(c.x-a.x)-(b.x-a.x)*(c.z-a.z)
      assert.ok(size>=-1e-9)
      area+=size/2
      for(const p of [a,b,c]){
        assert.ok(p.depth>=0)
        assert.ok(Math.abs(t.height(p.x,p.z)+p.depth-level)<1e-5)
        if(!p.depth)edges++
      }
    })
    assert.ok(area>radius*5&&edges>12,kind)
    assert.ok(nearWater(t.waters,x,z,1))
    assert.equal(nearWater(t.waters,x+waterReach(radius),z),false)
    assert.equal(t.height(96,96),0)
    // An absolute edit across the entire pool removes all water triangles.
    const edits=[[0,...Array((flat.size/2+1)**2).fill(200)]]
    const filled=generatedTerrain({...recipe,edits})
    waterTriangles(filled.waters[0],filled.height,()=>assert.fail('water above dry grade'))
  }
})

test('soil, grass and trees share a seeded climate and respond to slope, timberline and water',()=>{
  const size=128,field=moistureField(flat.seed,size,size)
  for(const [x,z] of [[0,0],[-50,3],[52,-41]]){
    const wet=moisture(flat.seed,x+.5,z+.5)
    assert.ok(Math.abs(field[(z+64)*size+x+64]/255-Math.min(1,Math.max(0,wet)))<.13)
  }
  const forest={landform:flat,theater:{region:'forest'}}
  assert.equal(habitat(forest,{height:x=>x*2})(0,0).grass,0)
  assert.equal(habitat(forest,{height:()=>58})(0,0).grove,0)
  const t=generatedTerrain({...flat,waterBodies:[lake]})
  const centre=habitat(forest,t)(lake.x,lake.z)
  assert.ok(centre.wet&&!centre.grass&&!centre.grove)
  assert.deepEqual(species('desert','trees',{bank:true}),{palm:1})
  assert.deepEqual(species('desert','trees',{bank:false}),{cactus:1})
  assert.equal(grassType('forest',{bank:true},.3),3)
  assert.notEqual(grassType('snow',{bank:true},.3),3)
})

test('2 km grass uses fixed buffers and regenerates identical cards after crossing the map',()=>{
  const map=cleanMap({...emptyMap(),version:4,environment:environmentDefaults,
    landform:{...flat,size:2000},theater:{...theaterDefaults,region:'forest'}})
  const group=new Group(),world=new World(map)
  const add=(g,material)=>{
    const mesh=new Mesh(new BufferGeometry(),material)
    g.add(mesh)
    return mesh
  }
  const sim={map,world},mask={samples:new Uint8Array(4*1024*1024).fill(255)}
  const refresh=meadowPatches(group,add,sim,mask,true,32)
  const slots=group.children
  assert.equal(slots.length,36)
  const buffers=slots.map(t=>t.geometry.attributes.position.array)
  const around=(x,z)=>refresh({x,z},46)
  around(885,885)
  const copy=slots.map(t=>{
    const {attributes,drawRange}=t.geometry
    return {count:drawRange.count,positions:attributes.position.array.slice(0,drawRange.count*2),
      uv:attributes.uv.array.slice(0,drawRange.count*4/3)}
  })
  assert.ok(copy.reduce((s,t)=>s+t.count,0)>1200)
  const versions=slots.map(t=>t.geometry.attributes.position.version)
  around(885,885)
  assert.deepEqual(slots.map(t=>t.geometry.attributes.position.version),versions)
  for(let x=-990;x<=990;x+=121)around(x,-x)
  around(885,885)
  assert.equal(slots.length,36)
  for(const [i,t] of slots.entries()){
    const {attributes,drawRange,index,boundingSphere}=t.geometry,{count,positions,uv}=copy[i]
    assert.equal(count,drawRange.count)
    assert.ok(count<=index.count)
    assert.equal(attributes.position.array,buffers[i])
    assert.deepEqual(attributes.position.array.subarray(0,count*2),positions)
    assert.deepEqual(attributes.uv.array.subarray(0,count*4/3),uv)
    if(count)assert.ok(Number.isFinite(boundingSphere.radius)&&boundingSphere.center.x>780)
  }
  const disabled=new Group()
  map.landform.grassDensity=0
  meadowPatches(disabled,add,sim,mask,true,32)
  assert.equal(disabled.children.length,0)

  const preview=new Group()
  const update=meadowPatches(preview,add,{...sim,previewGrass:true},mask,true,32)
  const storage=preview.children.map(o=>o.geometry.attributes.position.array)
  const shown=grassDensity=>{
    update.setCover({grassDensity})
    update({x:0,z:0},28)
    return preview.children.reduce((n,o)=>n+o.geometry.drawRange.count,0)
  }
  const lush=shown(150)
  assert.ok(lush>0)
  assert.equal(shown(0),0)
  assert.equal(shown(150),lush)
  preview.children.forEach((o,i)=>assert.equal(o.geometry.attributes.position.array,storage[i]))
})
