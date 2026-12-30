import test from 'node:test'
import assert from 'node:assert/strict'
import {cleanMap,checkMission,emptyMap,item,deploymentWorld} from '../ridgeline/src/world.js'
import {configureEffects,editableMap,editorJSON,MapEdits,move,remove} from '../ridgeline/src/editor-state.js'
import {effects} from '../ridgeline/src/studio-effects.js'
import {MAX_CUES,cueModes,defaultCue} from '../ridgeline/src/studio-cues.js'
import {exportMission,readMission} from './src/files.js'
import {OperationDraft} from './src/operation-draft.js'

function scene(...cues){
  const m=emptyMap()
  m.items.push(item('truck',50,50),item('crate',60,60))
  m.studioEffects={version:1,cues}
  return m
}
const blast={id:'combat.blast',x:5,z:6}
const attached=item=>({id:'environment.wreck',mode:'attached',item})

test('every registered effect survives all compatible placements, save and deployment',()=>{
  for(const {id} of effects){
    const modes=cueModes(id)
    const map=emptyMap()
    map.items.push(item('crate',54,48))
    configureEffects(map,modes.map(mode=>({
      id,mode,x:54,z:48,...(mode==='attached'?{item:4}:{}),...(mode==='path'?{to:{x:50,z:-23}}:{}),
      until:84.1,delay:.25,interval:2.75,jitter:6,chance:75,height:4.5,time:'night',disabled:true
    })))
    const copy=readMission(exportMission(map))
    const result=deploymentWorld(copy).map
    assert.equal(result.version,1)
    assert.deepEqual(result.studioEffects,map.studioEffects)
    assert.deepEqual(result.studioEffects.cues.map(c=>c.mode),modes)
    const area=result.studioEffects.cues.find(c=>c.mode==='area')
    assert.equal(area.spread,8)
    assert.equal(area.count,3)
  }
  assert.deepEqual(checkMission(scene(blast)).studioEffects.cues,[defaultCue(blast.id,blast)])
  assert.equal(cleanMap(scene({id:'audio.snap',mode:'global'})).studioEffects.cues[0].mode,'global')
})

test('author metadata remains in the editor through changes and never reaches gameplay',()=>{
  const source=scene({...blast,mode:'path',to:{x:23,z:34,note:'end'},script:{t:2}})
  source.studioEffects.notes=['private']
  const state=new MapEdits(source)
  state.change(m=>{m.studioEffects.cues[0].height=30})
  state.change(m=>configureEffects(m,m.studioEffects.cues))
  const edited=JSON.parse(exportMission(state.map)),live=checkMission(state.map)
  assert.deepEqual(edited.studioEffects.notes,['private'])
  assert.equal(edited.studioEffects.cues[0].to.note,'end')
  assert.equal(edited.studioEffects.cues[0].script.t,2)
  assert.equal(live.studioEffects.cues[0].script,undefined)
  assert.equal(live.studioEffects.notes,undefined)
  assert.equal(live.studioEffects.cues[0].to.note,undefined)
  const custom={...emptyMap(),studioEffects:{label:'Legacy'}}
  const doc=editableMap(custom)
  assert.equal(doc.studioEffects,undefined)
  assert.throws(()=>configureEffects(doc,[blast]),/Custom/)
  assert.deepEqual(JSON.parse(editorJSON(doc)),custom)
  const map=editableMap(scene(blast))
  configureEffects(map,[])
  assert(!Object.hasOwn(map,'studioEffects'))
})

test('attachment indices survive moves, splices, batch erasure and history',()=>{
  const state=new MapEdits(scene(attached(5)))
  const cue=()=>state.map.studioEffects.cues[0]
  assert.equal(cue().x,60)
  state.change(m=>move(m,{index:5},{x:29,z:51}))
  assert.equal(cue().x,29)
  state.change(m=>remove(m,{index:4}))
  assert.equal(cue().item,4)
  state.change(m=>{m.items=m.items.filter(o=>o.k!=='crate')})
  assert.equal(cue().mode,'point')
  assert.equal(cue().x,29)
  assert(!Object.hasOwn(cue(),'item'))
  state.undo()
  assert.equal(cue().item,4)
  state.redo()
  assert.equal(cue().mode,'point')
})

test('deployment filters operation vehicles without shifting cues onto another asset',()=>{
  const d=new OperationDraft(editableMap(scene(attached(4),attached(5))))
  d.add('assault')
  d.op.vehicles='none'
  const map=d.candidate(),saved=editorJSON(map)
  const {items,studioEffects:{cues}}=deploymentWorld(map).map
  assert.equal(cues[0].mode,'point')
  assert.equal(cues[0].x,50)
  assert.equal(items[cues[1].item].k,'crate')
  assert.equal(cues[1].x,60)
  assert.equal(editorJSON(map),saved)
})

test('refuse invalid IDs, coordinates, settings, modes and unbounded schedules',()=>{
  for(const patch of [
    {id:'constructor'},{id:'combat.launch'},{scale:Infinity},{scale:null},{x:80},{z:NaN},
    {mode:'direction'},{mode:'path'},{mode:'path',to:{x:5.3,z:6.1}},{mode:'path',to:{x:120,z:2}},
    {mode:'area',spread:101},{mode:'area',count:2.5},{mode:'area',count:13},{mode:'area',count:0},
    {mode:'attached',item:0},{mode:'attached',item:8},{mode:'attached',item:'4'},{mode:'exec'},
    {delay:-1},{delay:3,until:1},{interval:.49},{interval:3601},{until:3601},
    {chance:-1},{jitter:101},{height:60.1},{time:'dawn'},{disabled:0},{time:null}
  ])assert.throws(()=>cleanMap(scene({...blast,...patch})),/Effect 1/)
  assert.throws(()=>cleanMap(scene(null)))
  assert.throws(()=>cleanMap({...emptyMap(),studioEffects:{version:1,cues:{}}}))
  assert.throws(()=>cleanMap({...emptyMap(),studioEffects:{version:2,cues:[blast]}}))
  assert.throws(()=>cleanMap(scene(...Array(MAX_CUES+1).fill(blast))))
  assert.equal(cleanMap(scene(...Array(MAX_CUES).fill(blast))).studioEffects.cues.length,MAX_CUES)
})
