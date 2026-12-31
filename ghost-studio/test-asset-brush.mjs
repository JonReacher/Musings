import test from 'node:test'
import assert from 'node:assert/strict'
import {checkMission,dist,edgeDist,emptyMap,fieldTypes,item,MAX_JEEPS,pos,roadDist} from '../ridgeline/src/world.js'
import {editorJSON,MapEdits,place} from '../ridgeline/src/editor-state.js'
import {assetStroke} from './src/asset-brush.js'
import {exportMission,readMission} from './src/files.js'
import {footprint,outside,overlaps,sitePlan} from './src/sites.js'
import {populationSettings,previewPopulation,populationBatch,removePopulation} from './src/population.js'

const field=(size=160,base='flat')=>({...emptyMap(),version:2,landform:{size,base,seed:122,relief:100}})
const settings={mode:'paint',kind:'bush',radius:10,spacing:4,scale:.75,rotation:1,snap:false}
function stroke(map,p,options={}){
  return assetStroke(map,{...settings,...options},p)
}

test('all 66 props can be brushed at their chosen size and turn with one reversible edit',()=>{
  const kinds=Object.keys(fieldTypes).filter(k=>fieldTypes[k][3])
  assert.equal(kinds.length,66)
  for(const kind of kinds){
    const state=new MapEdits(field(224,'rolling')),before=editorJSON(state.map)
    const q=pos(-36,-42),scale=kind==='jeep'?1:1.15
    const d=stroke(state.map,q,{kind,snap:true,rotation:3,scale:1.15})
    d.stroke(pos(52,-42))
    assert.ok(d.points.length>=2,kind)
    assert.deepEqual(d.points[0],item(kind,-36,-42,3,scale))
    assert.equal(editorJSON(state.map),before)
    assert.ok(state.change(d.apply))
    assert.equal(state.past.length,1)
    assert.deepEqual(state.map.items.slice(4),d.points)
    for(const [i,o] of d.points.entries()){
      assert.equal(o.k,kind)
      assert.equal(o.s,scale)
      assert.equal(o.r,3)
      assert.ok(Number.isInteger(o.x)&&Number.isInteger(o.z))
      assert.ok(edgeDist(q,pos(52,-42),o.x,o.z)<=10)
      for(const prior of d.points.slice(0,i)){
        assert.ok(dist(prior,o)>=4)
        assert.equal(overlaps(footprint(prior),footprint(o)),false)
      }
    }
    const file=exportMission(state.map)
    assert.equal(checkMission(readMission(file)).items.length,d.points.length+4)
    state.undo()
    assert.equal(editorJSON(state.map),before)
    state.redo()
    assert.equal(exportMission(state.map),file)
  }
  for(const kind of ['alpha','prisoner','guard','patrol','road','extract','__proto__'])
    assert.throws(()=>stroke(emptyMap(),pos(0,0),{kind,mode:'erase'}),/environmental asset/)
})

test('fast and slow strokes match, a wider brush fills a band and a break leaves an unpainted gap',()=>{
  const map=field(224,'canyon'),origin=pos(-80,9)
  const fast=stroke(map,origin),slow=stroke(map,origin)
  fast.stroke(pos(80,9))
  for(let i=1;i<=160;i++)slow.stroke(pos(-80+i,9))
  assert.deepEqual(slow.points,fast.points)
  const line=stroke(map,origin,{radius:1})
  line.stroke(pos(80,9))
  assert.ok(line.points.length>20&&fast.points.length>line.points.length*2)
  assert.ok(fast.points.some(o=>Math.abs(o.z-origin.z)>7))
  assert.ok(line.points.every(o=>Math.abs(o.z-origin.z)<=1))
  const cut=stroke(map,origin)
  cut.stroke(pos(80,9),true)
  assert.ok(cut.points.every(o=>Math.abs(o.x)>=70))
  assert.throws(()=>stroke(map,origin,{radius:0}),/dimensions/)
  assert.throws(()=>stroke(map,origin,{spacing:0}),/dimensions/)
})

test('erase uses the entire swept circle, preserves overlapping kinds and retains all surviving author fields',()=>{
  const raw=field()
  raw.roads=[[{...pos(-75,12),name:'west'},pos(75,12)]]
  raw.items.push({...item('patrol',-50,11),to:{...pos(54,11),instructions:['keep']}},
    {...item('fir',0,12),note:'same spot'},item('bush',0,12,3,.55),item('bush',-30,14,2,2),
    {...item('bush',40,14.01),author:{id:'keep'}},item('bush',61,12),item('bush',62.01,12))
  raw.note='keep'
  const state=new MapEdits(raw),d=stroke(state.map,pos(-60,12),{mode:'erase',radius:2})
  d.stroke(pos(60,12))
  d.stroke(pos(-60,12))
  assert.equal(d.points.length,3)
  assert.deepEqual(JSON.parse(editorJSON(state.map)),raw)
  assert.ok(state.change(d.apply))
  const expected=raw.items.filter((_,i)=>![6,7,9].includes(i))
  assert.deepEqual(JSON.parse(exportMission(state.map)),{...raw,items:expected})
  state.undo()
  assert.deepEqual(JSON.parse(exportMission(state.map)),raw)
  state.redo()
  assert.deepEqual(JSON.parse(exportMission(state.map)).items,expected)
  const missed=stroke(state.map,pos(0,-50),{mode:'erase'})
  assert.equal(state.change(missed.apply),false)
  const broken=stroke(state.map,pos(-60,12),{kind:'fir',mode:'erase'})
  broken.stroke(pos(60,12),true)
  assert.equal(broken.points.length,0)
})

test('asset painting respects trails, patrols, starts, doors, foundations, existing props and the 2 km boundary',()=>{
  const map=field(2000,'canyon')
  map.roads=[[pos(-40,10),pos(40,10)]]
  map.items.push(item('tent',-18,0,1),item('truck',27,-7),{...item('patrol',-30,-10),to:pos(38,-5)})
  const d=stroke(map,pos(0,0),{kind:'fir',radius:32,spacing:3})
  d.stroke(pos(-9,56))
  assert.ok(d.points.length>5)
  const {sites}=sitePlan(map)
  for(const o of d.points){
    assert.ok(roadDist(map.roads,o.x,o.z)>2.2)
    assert.ok(dist(o,map.items[0])>7)
    const patrol=map.items.at(-1)
    assert.ok(edgeDist(patrol,patrol.to,o.x,o.z)>2)
    for(const s of sites){
      assert.ok(!overlaps(footprint(o),s.box))
      for(const door of s.doors)assert.ok(!overlaps(footprint(o),door))
    }
  }
  const edge=stroke(map,pos(999,-999),{radius:24})
  assert.ok(edge.points.length>0)
  for(const o of edge.points)assert.equal(outside(footprint(o),1000),false)
})

test('painting past 640 is lossless and erasing one plant never claims its surviving batch or a hand placement',()=>{
  const base=field(512)
  const planted=previewPopulation(base,{...populationSettings(base),count:900,biome:'low',whole:true})
  assert.ifError(planted.error)
  const state=new MapEdits(planted.map),target=state.map.items[4]
  const d=stroke(state.map,pos(80,30),{radius:32})
  assert.ok(state.change(d.apply))
  const before=exportMission(state.map)
  const eraser=stroke(state.map,target,{mode:'erase',radius:1})
  assert.equal(eraser.points.length,1)
  state.change(eraser.apply)
  assert.equal(populationBatch(state.map,4).indices.length,899)
  const after=readMission(exportMission(state.map))
  removePopulation(after,4)
  assert.deepEqual(after.items.slice(4),d.points)
  state.undo()
  assert.equal(exportMission(state.map),before)
})

test('painting jeeps respects existing parking, fixed scale and the fleet limit',()=>{
  const map=field(320)
  place(map,'jeep',pos(90,90))
  const brush=stroke(map,pos(0,0),{kind:'jeep',radius:48})
  assert.equal(brush.points.length,MAX_JEEPS-1)
  brush.apply(map)
  assert(map.items.slice(4).every(o=>o.k==='jeep'&&o.s===1))
  assert.throws(()=>place(map,'jeep',pos(-90,90)),/jeeps/)
  assert.equal(stroke(map,pos(-90,90),{kind:'jeep'}).points.length,0)
})
