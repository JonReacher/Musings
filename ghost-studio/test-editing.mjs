import test from 'node:test'
import assert from 'node:assert/strict'
import {MapEdits,cursorAt,editorJSON,gridName,place,terrainBrush} from '../ridgeline/src/editor-state.js'
import {emptyMap,item,MAX_GUARDS,MAX_ITEMS,pos} from '../ridgeline/src/world.js'
import {mapSizes,paintString} from '../ridgeline/src/landform.js'
import {duplicate,toolKeywords} from './src/editing.js'

test('duplicate keeps metadata and transforms, counts as a single edit, and fits at an edge',()=>{
  const mission=emptyMap()
  const prop={...item('casa',79,0,1,1.5),notes:{door:'red'}}
  mission.items.push(prop)
  const state=new MapEdits(mission)
  state.change(m=>duplicate(m,4))
  const saved=JSON.parse(editorJSON(state.map))
  assert.deepEqual(saved.items[4],prop)
  assert.deepEqual(saved.items[5],{...prop,x:69})
  assert.equal(state.past.length,1)
  state.undo()
  assert.deepEqual(JSON.parse(editorJSON(state.map)),mission)
  state.redo()
  assert.deepEqual(JSON.parse(editorJSON(state.map)),saved)
})

test('duplicating a patrol translates both endpoints and preserves endpoint data',()=>{
  const mission=emptyMap()
  const guard={...item('patrol',78,0),to:{x:79,z:15,pause:45},custom:'east'}
  mission.items.push(guard)
  const state=new MapEdits(mission)
  state.change(m=>duplicate(m,4))
  const saved=JSON.parse(editorJSON(state.map))
  assert.deepEqual(saved.items[4],guard)
  assert.deepEqual(saved.items[5],{...guard,x:76,to:{...guard.to,x:77}})
})

test('duplicates obey the same required markers, guard and object limits as placement',()=>{
  const mission=emptyMap()
  for(let i=0;i<4;i++)assert.throws(()=>duplicate(mission,i),/required/i)
  for(let i=0;i<MAX_GUARDS;i++)place(mission,'guard',pos(i,10))
  assert.throws(()=>duplicate(mission,4),/20 guards/)
  while(mission.items.length<MAX_ITEMS)place(mission,'bush',pos(0,0))
  assert.throws(()=>duplicate(mission,MAX_ITEMS-1),/Object limit/)
  assert.equal(mission.items.length,MAX_ITEMS)
})

test('search includes authoring identifiers, accents, group names and runtime labels',()=>{
  assert.match(toolKeywords('cactus','Cardón','Siesta Village'),/cactus cardon .*siesta village/)
  assert.match(toolKeywords('cabin','Chalet','Structures'),/cabin chalet/)
})

test('every field size maps edge strokes, grid sectors and patrol duplicates to the same bounds',()=>{
  for(const size of mapSizes){
    const bound=size/2,side=bound+1,edge=bound-1
    const map={...emptyMap(),version:2,landform:{base:'flat',seed:22,size,relief:100,notes:{road:'north'}}}
    place(map,'patrol',pos(edge-1,0),0,1,pos(edge,16))
    const state=new MapEdits(map)
    const nw=cursorAt(pos(-2000,-2000),true,bound),ne=cursorAt(pos(2000,-2000),false,bound)
    assert.deepEqual(nw,pos(-edge,-edge))
    assert.deepEqual(ne,pos(edge,-edge))
    assert.equal(gridName(nw,bound),'A1')
    assert.equal(gridName(ne,bound),'H1')
    assert.equal(gridName(pos(bound/4,-bound/4),bound),'F4')

    const distances=new Map()
    const brush=terrainBrush(state.map,'c',4,nw,(i,d)=>distances.set(i,d))
    brush.stroke(ne)
    assert.equal(distances.get(bound/2),1)
    assert.equal(distances.get(side*2+bound/2),3)
    assert.ok(!distances.has(side*3+bound/2))
    state.change(brush.apply)
    const paint=paintString(state.map)
    assert.equal(paint.length,side**2)
    assert.equal(paint.slice(0,side),'c'.repeat(side))
    assert.equal(paint.slice(3*side),'.'.repeat(side**2-3*side))
    state.change(m=>duplicate(m,4))
    const saved=JSON.parse(editorJSON(state.map))
    assert.equal(saved.items[5].to.x,edge-2)
    assert.deepEqual(saved.landform,map.landform)
  }
})
