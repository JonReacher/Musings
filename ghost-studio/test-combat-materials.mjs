import test from 'node:test'
import assert from 'node:assert/strict'
import {cleanMap,emptyMap,item} from '../ridgeline/src/world.js'
import {MapEdits,editorJSON} from '../ridgeline/src/editor-state.js'
import {applyActions} from './headless/actions.mjs'
import {catalog} from './headless/catalog.mjs'
import {exportMission,readMission} from './src/files.js'

test('Studio and Level CLI share combat material validation, edit history and portable export',()=>{
  const map=emptyMap()
  const {map:edited,results}=applyActions(editorJSON(map),[
    {op:'asset.place',kind:'wall',at:[5,0],material:'sheet'},
    {op:'asset.inspect',index:4},
    {op:'asset.extend',index:4,sign:1},
    {op:'asset.place',kind:'bush',at:[5,8]},
    {op:'asset.material',index:6,material:'dense'},
    {op:'asset.duplicate',index:6}
  ])
  assert.equal(results[1].site.materials.sheet.speed,.8)
  assert(catalog('assets','wall').find(o=>o.k==='wall').combatMaterials.includes('board'))
  const reopened=readMission(exportMission(edited))
  assert.deepEqual(cleanMap(reopened).items.slice(4).map(o=>o.combatMaterial),['sheet','sheet','dense','dense'])
  const state=new MapEdits(reopened)
  state.change(m=>applyActions(editorJSON(m),[{op:'asset.material',index:4,material:'auto'}]).map)
  assert(!('combatMaterial' in state.map.items[4]))
  state.undo()
  assert.equal(state.map.items[4].combatMaterial,'sheet')
  for(const [index,material] of [[0,'glass'],[4,'dense'],[6,'sheet'],[4,'__proto__'],[4,null]]){
    assert.throws(()=>applyActions(editorJSON(edited),[{op:'asset.material',index,material}]),/Invalid combat material/)
  }
})

test('legacy author fields remain distinct from validated combat overrides',()=>{
  const raw=emptyMap()
  raw.items.push({...item('wall',20,6),material:'custom author field'})
  const state=new MapEdits(raw)
  assert.equal(JSON.parse(editorJSON(state.map)).items.at(-1).material,'custom author field')
  assert.deepEqual(cleanMap(raw).items.at(-1),item('wall',20,6))
  raw.items.at(-1).combatMaterial={speed:Infinity}
  assert.throws(()=>cleanMap(raw),/Invalid combat material/)
})
