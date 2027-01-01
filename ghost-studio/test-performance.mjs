import test from 'node:test'
import assert from 'node:assert/strict'
import {emptyMap,fieldTypes,item,isSolid,World} from '../ridgeline/src/world.js'
import {editorJSON,environmentDefaults,MapEdits} from '../ridgeline/src/editor-state.js'
import {theaterDefaults} from '../ridgeline/src/theater.js'
import {mapSizes} from '../ridgeline/src/landform.js'
import {planInteriors} from '../ridgeline/src/rooms.js'
import {readMission} from './src/files.js'
import {areaSide,performanceReview,previewCosts,sheetBytes,highSheetBytes} from './src/performance.js'

const scene=(size=160)=>({...emptyMap(),version:4,
  landform:{size,base:'flat',relief:100,seed:443},
  environment:{...environmentDefaults,time:'night'},
  theater:{...theaterDefaults,region:'europe',skyline:true}})

test('equal areas include the selection, clipped edges and both sides of a tile boundary',()=>{
  for(const side of mapSizes){
    const map=scene(side),edge=side/2-1,half=areaSide/2
    const assets=[item('crate',-edge,edge),item('fir',edge,-edge),item('bush',-edge,-edge)]
    for(let i=-7;i<8;i++)assets.push(item('oak',27+i,27-i))
    map.items.push(item('guard',27,27),...assets)
    map.roads.push([{x:25,z:27},{x:32,z:27}])
    for(const focus of [assets[0],assets[1],assets[2],{x:0,z:0},{x:27,z:27}]){
      const {areas,all}=performanceReview(map,focus)
      assert.equal(all.count,assets.length)
      const local=areas[0].area
      assert.ok(areas.length<=4)
      for(const {area:a} of areas){
        assert.ok(Math.max(Math.abs(a.x),Math.abs(a.z))+half<=side/2)
        const inside=assets.filter(o=>o.x>=a.x-half&&o.x<a.x+half&&o.z>=a.z-half&&o.z<a.z+half)
        assert.equal(a.count,inside.length)
        assert.equal(a.solid,inside.filter(o=>isSolid(o.k)).length)
      }
      if(focus.k)assert.ok(local.count>=1)
      if(focus.x===27)assert.equal(local.count,15)
    }
  }
})

test('only identical transforms count as extra, and review never edits author data or history',()=>{
  const source=emptyMap()
  source.theater={fire:'always',region:'unreleased'}
  source.environment={time:'night'}
  const same=item('desk',-20,-17)
  source.items.unshift({...same,label:'keep me'})
  source.items.push({...same,label:'also keep'},item('desk',-20,-17,1),item('desk',-20,-17,0,.9),
    item('desk',-20,-16.99),item('rock',-20,-17),{...same,other:{value:4}})
  const state=new MapEdits(readMission(JSON.stringify(source))),before=editorJSON(state.map)
  state.change(m=>{m.items.push(item('desk',0,0))})
  state.undo()
  const report=performanceReview(state.map)
  assert.deepEqual(report.overlaps,[{first:0,count:3,last:10}])
  assert.equal(report.copies,2)
  assert.equal(report.all.count,7)
  assert.equal(report.areas.length,1)
  assert.ok(!report.active&&!report.night&&!report.fixtures)
  assert.deepEqual(JSON.parse(editorJSON(state.map)),source)
  assert.equal(editorJSON(state.map),before)
  assert.ok(state.redo())
  assert.equal(performanceReview(state.map).all.count,8)
})

test('model samples include walk-in collisions, foliage and lighting, and never attach geometry to a draft',()=>{
  const map=scene()
  map.items.push(item('church',32,-25),item('fir',-29,2),item('bush',0,10),
    item('oak',-23,-30),item('lampPost',18,43),item('blaze',4,-10),item('blaze',6,-12))
  const lit=performanceReview(map)
  assert.equal(lit.all.rooms,1)
  assert.equal(lit.all.leaves,2+4+32)
  assert.ok(lit.all.triangles>1000&&lit.all.boxes>lit.all.solid)
  assert.equal(lit.all.solid,4)
  assert.equal(lit.all.fires,2)
  assert.equal(lit.sprites,110)
  assert.ok(lit.all.lamps>1&&lit.skyline)
  assert.ok(!map.rooms&&!map.items.some(o=>o.plan))
  const worldMap=readMission(JSON.stringify(map))
  planInteriors(worldMap)
  assert.equal(lit.all.boxes,new World(worldMap).solids.length)
  map.environment.fixtures=false
  map.theater.detail='basic'
  const dark=performanceReview(map)
  assert.ok(dark.active&&dark.skyline)
  assert.equal(dark.all.lamps,0)
  assert.equal(dark.all.leaves,6)
  assert.equal(dark.sprites,44)
  assert.ok(dark.all.triangles<lit.all.triangles)
  map.environment.time='day'
  assert.equal(performanceReview(map).sprites,0)
  map.theater.fire='always'
  assert.equal(performanceReview(map).sprites,44)
  map.theater.fire='off'
  assert.equal(performanceReview(map).skyline,false)
})

test('asset quality changes the estimated models independently of pack decoration and light settings',()=>{
  const map=scene()
  map.items.push(item('terrace',0,0),item('hedge',12,3),item('oak',14,7),item('blaze',6,7))
  const original=editorJSON(map)
  for(const detail of ['high','basic']){
    map.theater.detail=detail
    const basic=performanceReview(map,undefined,'basic')
    const high=performanceReview(map)
    assert.equal(basic.quality,'basic')
    assert.equal(high.quality,'high')
    assert.deepEqual(performanceReview(map,undefined,'basic'),basic)
    assert.equal(basic.all.leaves,detail==='high'?12+24:0)
    assert.equal(high.all.leaves,detail==='high'?20+32:0)
    assert.ok(high.all.triangles>basic.all.triangles)
    assert.equal(high.sprites,basic.sprites)
    for(const k of ['count','solid','boxes','rooms','fires','lamps'])assert.equal(high.all[k],basic.all[k],k)
  }
  map.theater.detail='high'
  assert.equal(editorJSON(map),original)
})

test('every placeable asset contributes geometry, shared sheets stay constant',()=>{
  const map=scene()
  assert.equal(performanceReview(map).all.triangles,0)
  assert.equal(sheetBytes,11.25*1024**2)
  assert.equal(highSheetBytes,13*1024**2)
  for(const assets of ['basic','high'])for(const [kind,meta] of Object.entries(fieldTypes)){
    if(!meta[3])continue
    map.items=[item(kind,0,0)]
    const {all}=performanceReview(map,undefined,assets)
    assert.ok(Number.isInteger(all.triangles)&&all.triangles>0,kind)
    assert.equal(all.solid,+isSolid(kind),kind)
  }
})

test('measured counts require a completed 3D preview of this draft',()=>{
  const map=scene(),view={indexed:map,solidCount:57,
    renderer:{info:{render:{calls:12,triangles:3210}},w:840,h:540},
    env:{night:{lights:[{},{}],data:new Uint8Array(32)},fire:{count:23,field:{data:new Uint8Array(80)}}}}
  assert.deepEqual(previewCosts(view,map),{width:840,height:540,solidCount:57,lights:2,lightBytes:112,
    particles:23,calls:12,triangles:3210,grassBytes:0,grassTriangles:0,waterTriangles:0})
  assert.equal(previewCosts(null,map),null)
  assert.equal(previewCosts(view,scene()),null)
  assert.equal(previewCosts({...view,dirty:true},map),null)
  assert.equal(previewCosts({...view,disposed:true},map),null)
  assert.equal(previewCosts({...view,env:{}},map).lightBytes,0)
})

test('3D review counts live grass and water triangles and the full grass allocation once',()=>{
  const map=scene(),index={array:new Uint16Array(24),count:24}
  const patch=(count,visible=true)=>({visible,geometry:{index,drawRange:{count},
    attributes:{position:{array:new Float32Array(48)}}}})
  const grass={visible:true,children:[patch(12),patch(0),patch(24,false),patch(18)]}
  const pool={...patch(Infinity),userData:{water:true}}
  const env={cover:{grass},water:{},scenery:[{visible:true,userData:{}},pool,{...pool,visible:false}]}
  const view={indexed:map,env,renderer:{info:{render:{}},tuft:{}}}
  const report=previewCosts(view,map)
  assert.equal(report.grassBytes,4*48*4+24*2)
  assert.equal(report.grassTriangles,10)
  assert.equal(report.waterTriangles,8)
  grass.visible=false
  assert.equal(previewCosts(view,map).grassTriangles,0)
  assert.equal(previewCosts(view,map).grassBytes,report.grassBytes)
})
