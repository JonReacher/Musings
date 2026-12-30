import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {at,emptyMap,item,pos} from '../ridgeline/src/world.js'
import {configureTheater,editorJSON} from '../ridgeline/src/editor-state.js'
import {readMission} from './src/files.js'
import {repair,validate} from './headless/validate.mjs'

const example=name=>readFileSync(new URL('./examples/'+name+'.json',import.meta.url),'utf8')
const flat=()=>{
  const m={...emptyMap(),version:2,landform:{base:'flat',size:160,seed:2,relief:100}}
  configureTheater(m)
  return m
}

test('Studio import checks preserve author data and distinguish file bytes from the co-op payload',()=>{
  const m=flat(),original=validate(m)
  m.description='夜'.repeat(180000)
  m.items[0].x=-2.555
  const file=JSON.stringify(m),v=validate(file)
  assert.equal(v.mode,'static')
  assert.equal(v.ok,true)
  assert.equal(v.info,1)
  assert.equal(v.issues[0].code,'normalized')
  assert.equal(v.metrics.bytes,Buffer.byteLength(file))
  assert.ok(v.metrics.transferUnits-original.metrics.transferUnits<10)
  assert.equal(v.metrics.coop,true)
  const editable=readMission(file,{confirmedLarge:true}),before=editorJSON(editable)
  assert.equal(validate(editable).metrics.bytes,Buffer.byteLength(before))
  assert.equal(editorJSON(editable),before)
  assert.match(validate('{"version":2,"version":1}').issues[0].cause,/Duplicate/)
  assert.equal(validate('{').ok,false)
  assert.equal(validate({...m,version:7}).issues[0].code,'format')
  assert.equal(validate({...m,items:m.items.slice(1)}).ok,false)
})

test('blocked classic markers have item locations and explicit repairs preserve all other data',()=>{
  for(const k of ['alpha','bravo','extract','prisoner','guard','patrol']){
    const m=flat()
    m.items.push(item('guard',-20,0),{...item('patrol',25,0),to:{x:25,z:14,note:'south'}})
    const o=at(m,k),end=k==='patrol',p=end?o.to:o,index=m.items.indexOf(o)
    m.items.push({...item('crate',p.x,p.z),note:'leave this here'})
    const before=JSON.stringify(m),v=validate(m)
    assert.equal(v.ok,false)
    assert.equal(v.issues[0].code,'layout')
    assert.equal(v.issues[0].location.item,index)
    assert.equal(v.issues[0].location.end,end)
    assert.throws(()=>repair(m,{item:index,radius:.1}),/radius/)
    assert.throws(()=>repair(m,{item:m.items.length-1}),/marker/)
    const {map,change}=repair(m,{item:index,end})
    assert.equal(validate(map).ok,true)
    assert.equal(JSON.stringify(m),before)
    assert.equal(change.kind,k)
    assert.equal(change.end,end)
    Object.assign(p,change.to)
    assert.deepEqual(JSON.parse(editorJSON(map)),m)
    assert.throws(()=>repair(map,{item:index}),/not blocked/)
  }
})

test('the Commander grid rejects a sealed objective and inaccessible extraction',()=>{
  for(const k of ['prisoner','extract']){
    const m=flat()
    at(m,'prisoner').z=10
    at(m,k).z=-30
    for(let x=-78;x<=78;x+=6)m.items.push(item('wall',x,0))
    const v=validate(m)
    assert.equal(v.errors,1)
    assert.match(v.issues[0].cause,/No route/)
  }
  assert.match(validate({...flat(),collectIntel:true}).issues[0].cause,/three Intel/)
})

test('operations use real dependencies, alternate markers, both rosters and classic fallback',()=>{
  const m=JSON.parse(example('iron-junction'))
  const v=validate(m)
  assert.equal(v.ok,true)
  assert.equal(v.metrics.operations,5)
  assert.equal(v.metrics.soloSpawn.friendlies,5)
  assert.equal(v.metrics.coopSpawn.friendlies,10)
  assert.ok(v.metrics.soloSpawn.enemies<v.metrics.coopSpawn.enemies)
  m.deployment.index=0
  assert.equal(validate(m).ok,true)
  m.operations[0].stages[0].goals[0].after=1
  assert.match(validate(m).issues[0].cause,/prerequisite/)
  m.operations[0].stages[0].goals[0].after=0
  m.operations[1].alpha.other={...m.operations[1].bravo}
  const issue=validate(m).issues[0]
  assert.equal(issue.location.operation,2)
  assert.ok(issue.location.marker)
  assert.match(issue.cause,/Separate Alpha/)
})

test('review reports obstructed approaches, road blocks, intersections and duplicate placements',()=>{
  const m=flat()
  m.items.push(item('tent',0,0),item('wall',0,4),item('crate',5,4),item('crate',5,4),
    item('rock',5,4),item('wall',79,60),item('blaze',5,4))
  m.roads=[[pos(-20,4),pos(20,4)]]
  const v=validate(m)
  assert.equal(v.errors,0)
  assert.equal(v.metrics.rooms,1)
  assert.equal(v.metrics.doors,2)
  assert.equal(v.metrics.fires,1)
  for(const code of ['door','road','edge','intersection','duplicate']){
    const issue=v.issues.find(i=>i.code===code)
    assert.ok(issue?.cause&&issue.fix&&Number.isFinite(issue.location.x),code)
  }
  assert.ok(!v.issues.some(i=>i.location.kind==='blaze'))
})

test('mesh checks detect cliffs under a rigid prop and along a route',()=>{
  const m=flat()
  at(m,'alpha').x=0
  at(m,'prisoner').x=0
  m.landform.edits=[[40*81+40,1200]]
  m.items.push(item('tank',2.9,0),item('crate',-1.8,0))
  m.roads=[[pos(0,-8),pos(0,8)]]
  const v=validate(m)
  assert.equal(v.errors,0)
  for(const code of ['grounding','road-slope','route-slope'])assert.ok(v.issues.some(i=>i.code===code),code)
})

test('budgets never strip scenery, prioritize errors and reject unknown keys',()=>{
  const m=flat()
  m.items.push(item('fir',30,4),item('fir',30,4))
  const before=JSON.stringify(m)
  const v=validate(m,{limit:1,budget:{assets:1,bytes:8,triangles:0,sheetBytes:1}})
  assert.equal(v.ok,false)
  assert.equal(v.issues[0].severity,'error')
  assert.equal(v.errors,4)
  assert.equal(v.warnings,1)
  assert.equal(v.omitted,4)
  assert.equal(v.metrics.assets,2)
  assert.equal(JSON.stringify(m),before)
  for(const budget of [{cooop:true},{coop:'yes'},{rooms:-1},null])
    assert.equal(validate(m,{budget}).issues[0].code,'budget')
})

test('co-op limit is optional for solo authors and enforceable for shared missions',()=>{
  const m=emptyMap()
  for(let z=-76;z<76;z+=3)for(let x=-76;x<76;x+=3)
    if(m.items.slice(0,4).every(o=>Math.hypot(x-o.x,z-o.z)>8))m.items.push(item('fir',x,z))
  const v=validate(m)
  assert.equal(v.metrics.coop,false)
  assert.equal(v.ok,true)
  assert.equal(v.issues[0].code,'transfer')
  const strict=validate(m,{budget:{coop:true}})
  assert.equal(strict.errors,1)
  assert.equal(strict.issues[0].code,'transfer')
})

test('explicit effect budgets can block export while resource pressure alone warns',()=>{
  const map=flat()
  map.studioEffects={version:1,cues:[
    {id:'environment.smoke',mode:'area',x:1,z:2,count:9,interval:2,spread:6},
    {id:'environment.wreck',x:4,z:1,disabled:true}
  ]}
  const first=validate(map)
  assert(first.ok)
  assert(first.issues.some(q=>q.code==='effects'))
  assert.equal(first.metrics.effectInstances,9)
  assert.equal(first.metrics.effectRate,4.5)
  assert.equal(first.metrics.effects.peak.instances,9)
  const v=validate(map,{budget:{effectInstances:8,effectRate:4}})
  assert(!v.ok)
  assert.deepEqual(v.issues.filter(q=>q.code==='budget').map(q=>q.location.field),['effectInstances','effectRate'])
})
