import test from 'node:test'
import assert from 'node:assert/strict'
import {MapEdits,configureMission,editorJSON,environmentDefaults,importMap,mapStatus,move,place,remove} from '../ridgeline/src/editor-state.js'
import {at,checkMission,cleanMap,emptyMap,item,pos,World} from '../ridgeline/src/world.js'
import {planInteriors} from '../ridgeline/src/rooms.js'
import {Mission} from '../ridgeline/src/sim.js'
import {exportMission,readMission} from './src/files.js'

const landform={base:'flat',size:160,seed:99,relief:100}
function setup(){
  const m={...emptyMap(),version:3,landform,environment:environmentDefaults,collectIntel:true}
  m.items.push(item('desk',-12,0),item('desk',0,0),item('desk',12,0))
  return m
}
const switchTo=(s,collectIntel)=>s.change(m=>configureMission(m,{collectIntel}))

test('older collectIntel data remains inert and blocks any upgrade that would claim it',()=>{
  for(const legacy of [emptyMap(),{...emptyMap(),version:2,landform}])for(const collectIntel of [true,false,null,'script',{}]){
    const raw={...legacy,collectIntel,intel:[{name:'future case'}]}
    const state=new MapEdits(raw)
    assert.equal(checkMission(state.map).intel,undefined)
    assert.equal(switchTo(state,false),false)
    assert.throws(()=>switchTo(state,true),/custom.*collectIntel/)
    assert.throws(()=>state.change(m=>configureMission(m,{environment:{...environmentDefaults,time:'night'}})),/custom.*collectIntel/)
    assert.deepEqual(JSON.parse(editorJSON(state.map)),raw)
  }
  for(const collectIntel of ['true',1,null,[],{}])assert.throws(()=>cleanMap({...setup(),collectIntel}),/collectIntel/)
})

test('case letters and search sites follow the first three desks, quarter turn and scale',()=>{
  const raw=setup()
  raw.intel=[{id:-2,code:'untrusted',x:9,z:99,done:true}]
  raw.items[4].code='author'
  raw.items[5].r=1
  raw.items[5].s=2
  raw.items[6].r=2
  raw.items.push({...item('desk',22,42,3),code:{annotation:'reserved'}})
  const state=new MapEdits(readMission(JSON.stringify(raw)))
  const map=checkMission(state.map)
  assert.deepEqual(map.intel,[
    {id:-2,code:'A',name:'Case A',file:'Ledger',x:-12,z:2.05,index:4},
    {id:-3,code:'B',name:'Case B',file:'Manifest',x:-2.6,z:0,index:5},
    {id:-4,code:'C',name:'Case C',file:'Codes',x:12,z:-2.05,index:6}
  ])
  assert.deepEqual(map.items.slice(4).map(o=>o.code),['A','B','C',undefined])
  assert.deepEqual(JSON.parse(exportMission(state.map)),raw)
  assert(!JSON.stringify(map).includes('"code"'))
  assert(!JSON.stringify(map).includes('"intel"'))
  const sim=new Mission(map)
  assert.equal(sim.prisoner,null)
  assert(sim.intel.every(site=>!site.done))
  state.change(m=>remove(m,{index:5}))
  assert.deepEqual(state.map.intel[2],{id:-4,code:'C',name:'Case C',file:'Codes',x:24.05,z:42,index:6})
  state.change(m=>move(m,{index:6},pos(31,-37)))
  assert.equal(state.map.intel[2].x,33.05)
  assert.deepEqual(JSON.parse(editorJSON(state.map)).items[6].code,raw.items[7].code)
  state.undo();state.undo()
  assert.deepEqual(JSON.parse(exportMission(importMap(editorJSON(state.map)))),raw)
})

test('drafts can upgrade before placement and return to the stored team rescue',()=>{
  const raw={...emptyMap(),teamRescue:true,initialRoe:'return',terrainPaint:'.'.repeat(6561)}
  const state=new MapEdits(raw)
  switchTo(state,true)
  assert.equal(state.map.version,3)
  assert.deepEqual(state.map.environment,environmentDefaults)
  for(const [i,x] of [-12,0,12].entries()){
    assert.equal(state.map.intel.length,i)
    assert.match(mapStatus(state.map).message,/three Intel cases/)
    assert.deepEqual(importMap(editorJSON(state.map)),state.map)
    state.change(m=>place(m,'desk',pos(x,0)))
  }
  assert.match(mapStatus(state.map).message,/all three cases/)
  const p=at(state.map,'prisoner')
  state.change(m=>place(m,'crate',p))
  assert(mapStatus(state.map).ok)
  switchTo(state,false)
  assert.equal(mapStatus(state.map).point,at(state.map,'prisoner'))
  assert.equal(state.map.teamRescue,true)
  assert.equal(state.map.initialRoe,'return')
  assert.equal(state.map.intel,undefined)
  assert.equal(state.map.terrainPaint,raw.terrainPaint)
  state.undo()
  assert.equal(checkMission(state.map).intel.length,3)
  while(state.undo()){}
  assert.deepEqual(JSON.parse(editorJSON(state.map)),raw)
})

test('case validation locates the desk for spacing, blocked approaches, boundaries and inaccessible routes',()=>{
  const map=setup()
  function invalid(index,pattern){
    const result=mapStatus(map)
    assert(!result.ok)
    assert.match(result.message,pattern)
    assert.equal(result.point,map.items[index])
  }
  map.items[6].x=6.7
  invalid(6,/Case C.*6\.7 m.*Case B/)
  map.items[6].x=6.71
  assert(mapStatus(map).ok)
  map.items[6].z=79
  invalid(6,/Case C.*blocked.*map edge/)
  map.items[6].r=2
  assert(mapStatus(map).ok)
  map.items[6]=item('desk',12,0)
  map.items.push(item('fence',0,1))
  invalid(5,/Case B.*blocked/)
  map.items.pop()
  map.items.push(item('crate',-12,2))
  invalid(4,/Case A.*blocked/)
  map.items.pop()
  for(let x=-78;x<=78;x+=6)map.items.push(item('wall',x,15))
  invalid(4,/No route.*Case A/)
})

test('a tilted case can obstruct its own approach even on an otherwise empty hill',()=>{
  const map=setup()
  map.landform={size:192,base:'highlands',seed:1797,relief:84}
  map.items[6]=item('desk',21,16,3,1.5)
  const result=mapStatus(map)
  assert.match(result.message,/Case C.*tilt.*level the site/)
  assert.equal(result.point,map.items[6])
  map.items[6].x=27
  map.items[6].r=1
  assert.ok(mapStatus(map).ok)
})

test('an active desk never selects a trusted building variant even at a room centre',()=>{
  const source=setup()
  source.items.push(item('bodega',0,2.05))
  const plans=[false,true].map(collectIntel=>{
    const m=cleanMap({...source,collectIntel})
    planInteriors(m)
    return m.rooms[0].plan
  })
  assert.deepEqual(plans[0],plans[1])
  assert.equal(plans[1].site,undefined)
  const world=new World(checkMission(setup()))
  for(const site of world.map.intel){
    const desk=world.map.items[site.index]
    assert(world.blocked(desk.x,desk.z))
    assert(!world.blocked(site.x,site.z))
  }
})
