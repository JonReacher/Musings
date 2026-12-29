import test from 'node:test'
import assert from 'node:assert/strict'
import {MapEdits,editorJSON,place} from '../ridgeline/src/editor-state.js'
import {emptyMap,item,MAX_GUARDS,MAX_ITEMS,pos} from '../ridgeline/src/world.js'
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
