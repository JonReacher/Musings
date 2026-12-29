import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {MapEdits,editableMap,editorJSON,importMap,move} from '../ridgeline/src/editor-state.js'
import {checkMission,defaultMap,emptyMap,item,pos} from '../ridgeline/src/world.js'
import {depotMap,practiceMap} from '../ridgeline/src/practice.js'
import {exportMission,protectedLibrary,readMission} from './src/files.js'

const source=value=>'{"metadata":'+value+','+JSON.stringify(emptyMap()).slice(1)

test('all Studio templates pass Commander’s mission checks after a JSON round trip',()=>{
  const original=defaultMap()
  const demos=['switchback','rimrock-pass','hillside-check','pine-hollow'].map(name=>
    JSON.parse(readFileSync(new URL('./examples/'+name+'.json',import.meta.url),'utf8')))
  for(const raw of [original,practiceMap(original),depotMap(original),...demos]){
    const file=exportMission(readMission(JSON.stringify(raw)))
    assert.deepEqual(JSON.parse(file),raw)
    assert.equal(checkMission(importMap(file)).name,raw.name)
  }
})

test('BOM import, edits and export preserve inert metadata through Commander',()=>{
  const raw=emptyMap()
  raw.terrain={height:'custom()',notes:['south']}
  raw.terrainPaint='h'+'.'.repeat(81**2-1)
  raw.intel=[{name:'future objective'}]
  raw.items.push({...item('patrol',0,0),plan:{custom:true},to:{x:4,z:6,wait:19}})
  raw.roads=[[pos(0,0),{x:10,z:10,note:'bend'}]]
  const state=new MapEdits(readMission('\uFEFF'+JSON.stringify(raw)))
  state.change(m=>{
    move(m,{index:4,end:true},pos(10,6))
    move(m,{line:0,node:1},pos(5,8))
  })
  raw.items[4].to.x=10
  Object.assign(raw.roads[0][1],pos(5,8))
  const file=exportMission(state.map)
  assert.match(file,/\n  "/)
  assert.deepEqual(JSON.parse(file),raw)
  const reopened=importMap(file)
  assert.deepEqual(JSON.parse(editorJSON(reopened)),raw)
  const played=checkMission(reopened)
  assert.equal(typeof played.terrain.height,'function')
  assert.equal(played.intel,undefined)
  assert.equal(played.items[4].plan,undefined)
})

test('unsupported input produces a useful error while blocked drafts remain editable',()=>{
  assert.throws(()=>readMission('{oops'),/valid JSON/)
  const raw=emptyMap(),read=()=>readMission(JSON.stringify(raw))
  raw.version=2
  assert.throws(read,/version 1/)
  raw.version=1
  raw.items.push(item('__proto__',1,2))
  assert.throws(read,/Unsupported.*5/)
  raw.items[4]=item('cabin',-9,56)
  assert.throws(()=>checkMission(read()),/blocked/)
  raw.seed=2**32
  assert.throws(read,/seed/)
  delete raw.seed
  raw.name={notes:'lost if converted to a string'}
  assert.throws(read,/name/)
})

test('reject irreversible numeric conversions without rejecting equivalent spellings or quoted IDs',()=>{
  for(const value of ['1e309','-1e-999','9007199254740993','0.10000000000000001','-9999999999999999']){
    assert.throws(()=>readMission(source(value)),/precision/)
  }
  const valid=source('[-1.20,12e-1,0.0,2.5E+2,1e-9,9007199254740991,"9007199254740993"]')
  assert.deepEqual(JSON.parse(exportMission(readMission(valid))),JSON.parse(valid))
})

test('reject duplicate keys and excessive nesting, ignoring punctuation in strings',()=>{
  assert.throws(()=>readMission(source('{"x":0,"\\u0078" :1}')),/Duplicate/)
  assert.throws(()=>readMission(source('['.repeat(1000)+'0'+']'.repeat(1000))),/nested/)
  const harmless=source('{"__proto__":{"author":true},"toJSON":"foo()","note":"\\\"x\\\":1e9999 []"}')
  const map=readMission(harmless)
  assert.equal(map.metadata,undefined)
  assert.deepEqual(JSON.parse(exportMission(map)),JSON.parse(harmless))
})

test('export keeps every field past the legacy UTF-8 boundary and import requires confirmation',()=>{
  const max=512*1024
  const raw={...emptyMap(),note:'😀'.repeat(120000)}
  raw.note+='a'.repeat(max-Buffer.byteLength(JSON.stringify(raw)))
  const text=JSON.stringify(raw)
  const compact=exportMission(readMission(text))
  assert.equal(Buffer.byteLength(compact),max)
  assert.deepEqual(JSON.parse(compact),raw)
  raw.note+='a'
  const over=JSON.stringify(raw)
  assert.throws(()=>readMission(over),/512 KiB/)
  const draft=readMission(over,{draft:true})
  const complete=exportMission(draft)
  assert.equal(Buffer.byteLength(complete),max+1)
  assert.deepEqual(JSON.parse(complete),raw)
  assert.equal(editorJSON(readMission(over,{confirmedLarge:true})),complete)
  assert.throws(()=>readMission(over.replace('"seed":443','"seed":1e309'),{confirmedLarge:true}),/precision/)
  assert.deepEqual(JSON.parse(editorJSON(draft)),raw)
})

test('protect rejected, malformed, stale or rounded library entries before writing',()=>{
  const original=emptyMap()
  const raw={...emptyMap(),name:'Saved',terrain:{notes:['east ridge']}}
  const list=[original,editableMap(raw)]
  assert.equal(protectedLibrary(null,[original]),false)
  assert.equal(protectedLibrary('[]',[original]),false)
  assert.equal(protectedLibrary(JSON.stringify([raw],null,2),list),false)
  assert.equal(protectedLibrary(editorJSON(list.slice(1)),list),false)
  const {terrain,...withoutNotes}=raw
  assert.equal(protectedLibrary(JSON.stringify([raw]),[original,withoutNotes]),true)
  assert.equal(protectedLibrary(JSON.stringify([raw,{version:2}]),list),true)
  for(const value of ['null','{}','[','['+source('1e400')+']','['+source('{"x":1,"x":2}')+']']){
    assert.equal(protectedLibrary(value,list),true)
  }
  raw.items[0].x=3.12345
  assert.equal(protectedLibrary(JSON.stringify([raw]),[original,editableMap(raw)]),true)
})

test('only unmodified neighbors of a skipped or normalized mission stay available',()=>{
  const first=defaultMap()
  const good=emptyMap()
  const changed={...emptyMap(),name:'  custom name',note:123}
  const list=[first,editableMap(good),editableMap(changed)]
  const raw=JSON.stringify([good,{version:2},changed])
  const slots=new Set()
  assert.equal(protectedLibrary(raw,list,slots),true)
  assert.deepEqual([...slots],[1])
  slots.clear()
  assert.equal(protectedLibrary(raw.replace('123}', '9007199254740993}'),list,slots),true)
  assert.equal(slots.size,0)
})
