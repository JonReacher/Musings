import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {MapEdits,configureMission,editorJSON,environmentDefaults,importMap,mapStatus,move} from '../ridgeline/src/editor-state.js'
import {deploymentNight} from '../ridgeline/src/environment.js'
import {paintString} from '../ridgeline/src/landform.js'
import {Mission} from '../ridgeline/src/sim.js'
import {checkMission,cleanMap,emptyMap,item,mapBound,pos,World} from '../ridgeline/src/world.js'
import {exportMission,protectedLibrary,readMission} from './src/files.js'
import {configureTerrain,sculptBrush} from './src/terrain.js'

const night={time:'night',fixtures:false,visibility:25,sky:'desert',backdrop:'open',exposure:60}
const recipe={size:224,base:'highlands',seed:243,relief:97}
const mission=(environment=night)=>({...emptyMap(),version:3,environment})
const example=name=>JSON.parse(readFileSync(new URL('./examples/'+name+'.json',import.meta.url)))
const settings=(map,changes)=>map.change(draft=>configureMission(draft,changes))

test('appearance settings require explicit, safe values and the correct terrain format',()=>{
  const raw=mission()
  for(const environment of [undefined,null,[],false,{},'day'])assert.throws(()=>cleanMap({...raw,environment}))
  const invalid={
    time:['dusk',12,'Night'],fixtures:['false',0,1],visibility:['50',1,24,501,27.1,Infinity],
    sky:['unknown','https://example.com','__proto__'],backdrop:['trees',false],exposure:[59,141,60.1,'90']
  }
  for(const [key,values] of Object.entries(invalid)){
    for(const bad of [undefined,null,...values]){
      const text=JSON.stringify(mission({...night,[key]:bad}))
      assert.throws(()=>readMission(text))
      assert.throws(()=>importMap(text))
    }
  }
  for(const config of [environmentDefaults,night,{...night,exposure:140,visibility:500}])
    assert.deepEqual(checkMission(mission(config)).environment,config)
  for(const map of [{...raw,landform:null},{...raw,terrainPaint:[[1,1,'c']]},
    {...raw,landform:recipe,terrainPaint:'.'.repeat(6561)}])assert.throws(()=>checkMission(map),/terrain/)
})

test('rescue rules stay in the legacy format and explicit false or free values remain editable',()=>{
  for(const source of [emptyMap(),{...emptyMap(),teamRescue:false,initialRoe:'free'},example('pine-hollow')]){
    const state=new MapEdits(source)
    assert.equal(settings(state,{environment:environmentDefaults}),false)
    assert.ok(settings(state,{teamRescue:true,initialRoe:'return'}))
    assert.equal(state.map.version,source.version)
    const sim=new Mission(checkMission(state.map),{coop:true})
    assert.ok(sim.map.teamRescue&&sim.map.initialRoe==='return')
    assert.ok(sim.teams.flat().every(o=>o.roe==='hold'))
    settings(state,{teamRescue:false,initialRoe:'free'})
    assert.deepEqual(JSON.parse(editorJSON(state.map)),source)
    for(const bad of [{teamRescue:1},{initialRoe:'hold'}])assert.throws(()=>settings(state,bad))
  }
})

test('old author fields cannot supply a setting or be overwritten by an upgrade',()=>{
  const options={environment:night,teamRescue:true,initialRoe:'return'}
  for(const [key,value] of [['environment',night],['environment',null],['landform',recipe],['initialRoe','custom'],['teamRescue',{pair:2}]]){
    for(const original of [emptyMap(),example('pine-hollow')]){
      if(key==='landform'&&original.version===2)continue
      const raw={...original,[key]:value},state=new MapEdits(raw)
      assert.equal(state.map[key],undefined)
      assert.equal(settings(state,{environment:environmentDefaults}),false)
      assert.throws(()=>settings(state,options),new RegExp(key))
      assert.equal(state.past.length,0)
      assert.deepEqual(JSON.parse(exportMission(state.map)),raw)
      settings(state,key==='teamRescue'?{initialRoe:'return'}:{teamRescue:true})
      assert.deepEqual(JSON.parse(editorJSON(state.map))[key],value)
    }
  }
})

test('upgrading unpainted, painted, graded and dense maps keeps sampled heights and author data',()=>{
  for(const raw of [emptyMap(),example('switchback'),example('rimrock-pass'),example('pine-hollow')]){
    const state=new MapEdits(raw),before=new World(checkMission(state.map))
    assert.ok(settings(state,{environment:night}))
    const saved=exportMission(state.map)
    assert.deepEqual(JSON.parse(saved),{...raw,version:3,environment:night})
    const imported=importMap(exportMission(readMission(saved))),after=new World(checkMission(imported))
    assert.equal(mapBound(imported),before.bound)
    assert.equal(after.sight,before.sight)
    assert.deepEqual(after.map.items,before.map.items)
    assert.equal(after.solids.length,before.solids.length)
    assert.equal(paintString(imported),paintString(raw))
    for(let i=0;i<=250;i++){
      const x=(i/125-1)*before.bound,z=Math.sin(i)*before.bound
      assert.equal(after.height(x,z),before.height(x,z))
      assert.equal(after.meshGround(x,z),before.meshGround(x,z))
      assert.equal(after.blocked(x,z,.4),before.blocked(x,z,.4))
    }
    assert.ok(state.undo())
    assert.deepEqual(JSON.parse(editorJSON(state.map)),raw)
    assert.ok(state.redo())
    assert.equal(exportMission(state.map),saved)
  }
})

test('v3 legacy brushes retain the original mask until a generated feature is requested',()=>{
  const state=new MapEdits(mission())
  const stroke=code=>state.change(sculptBrush(state.map,code,4,pos(0,0)).apply)
  for(const code of 'hrv'){
    stroke(code)
    assert.equal(state.map.terrainPaint[3280],code)
    assert.equal(state.map.landform,undefined)
  }
  stroke('c')
  assert.equal(state.map.landform.size,160)
  assert.equal(paintString(state.map)[3280],'c')
  assert.equal(state.map.version,3)
  stroke('f')
  assert.ok(state.map.landform.edits.length)
  state.change(m=>configureTerrain(m,recipe))
  assert.deepEqual(state.map.environment,night)
  assert.equal(mapBound(state.map),112)
  assert.equal(state.map.version,3)
  assert.ok(state.map.landform.edits.length)
  assert.deepEqual(readMission(exportMission(state.map)),state.map)
})

test('resetting v3 preserves nested author data and blocked drafts remain repairable',()=>{
  const raw={...mission({...night,notes:{mood:'late',frames:[4,8]}}),landform:{...recipe,notes:'graded'},
    intel:[{name:'inert'}],terrain:{height:'inert'},roads:[[{x:4,z:5,label:'east'},pos(5,6)]]}
  raw.items.push({...item('patrol',-20,-10),to:{x:-10,z:-4,delay:3},label:'watch'})
  raw.items.push(item('crate',raw.items[0].x,raw.items[0].z))
  const state=new MapEdits(readMission(JSON.stringify(raw)))
  settings(state,{environment:environmentDefaults})
  assert.equal(state.map.version,3)
  assert.equal(mapStatus(state.map).point,state.map.items[0])
  state.change(m=>move(m,{index:5},pos(-60,40)))
  const copy=importMap(exportMission(state.map))
  Object.assign(raw.environment,environmentDefaults)
  Object.assign(raw.items[5],pos(-60,40))
  assert.deepEqual(JSON.parse(editorJSON(copy)),raw)
  assert.equal(protectedLibrary(JSON.stringify([raw]),[emptyMap(),copy]),false)
  const runtime=checkMission(copy)
  assert.deepEqual(runtime.environment,environmentDefaults)
  assert.equal(runtime.intel,undefined)
  assert.equal(runtime.landform.notes,undefined)
  assert.equal(runtime.items[4].to.delay,undefined)
  assert.equal(runtime.roads[0][0].label,undefined)
})

test('deployment uses authored time on entry and preserves an override for the same map',()=>{
  const old={...emptyMap(),environment:night},dark=mission(),day=mission(environmentDefaults)
  assert.equal(deploymentNight(old),false)
  assert.equal(deploymentNight(dark,old,false),true)
  assert.equal(deploymentNight(day,dark,true),false)
  assert.equal(deploymentNight(old,dark,true),false)
  assert.equal(deploymentNight(day,day,true),true)
  assert.equal(deploymentNight(dark,dark,false),false)
  assert.equal(deploymentNight(old,emptyMap(),true),true)
  assert.equal(new Mission(checkMission(old)).night,false)
  const a=new Mission(checkMission(dark)),b=new Mission(checkMission(dark),{night:false})
  assert.equal(a.night,true)
  assert.equal(b.night,false)
  assert.deepEqual(a.players.map(p=>[p.x,p.z,p.yaw]),b.players.map(p=>[p.x,p.z,p.yaw]))
  assert.equal(a.random(),b.random())
})
