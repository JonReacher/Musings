import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {existsSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {deploymentWorld,emptyMap,item,at} from '../ridgeline/src/world.js'
import {editableMap,editorJSON,MapEdits} from '../ridgeline/src/editor-state.js'
import {missionChoice,roster,rosterOptions,selectedMap} from '../ridgeline/src/roster.js'
import {produce,provenance,open,adopt} from './headless/produce.mjs'
import {catalog} from './headless/catalog.mjs'
import {patch,edit} from './headless/edit.mjs'
import {validate} from './headless/validate.mjs'
import {planRecipe} from './headless/recipe.mjs'

const raw=map=>JSON.parse(editorJSON(map))
const recipe={name:'Stone Hill',description:'Hold the road.',seed:117,pack:'europe',
  terrain:{base:'flat'},landmarks:{town:[0,0]},roads:{main:[[-90,0],'town',[90,0]]},
  sites:{hill:{at:'town',type:'ruins',width:74},gate:{type:'outpost',at:{from:'hill',offset:[79,0]},width:56}},
  scatter:{rim:{biome:'pine',at:{between:['hill','gate'],offset:[0,-48]},radius:18,count:15}},
  mission:{enemies:[[-20,0],{at:[0,2],to:[15,2]}]},
  operations:[{name:'Town Watch',template:'assault',stages:[
    {name:'Get in',goals:[{kind:'secure',at:{at:'town',radius:2,other:[12,0]}}]},
    {name:'Get out',goals:[{kind:'extract'}]}]}]}
const cli=fileURLToPath(new URL('./level.mjs',import.meta.url))
const run=(...args)=>{
  const p=spawnSync(process.execPath,[cli,...args],{encoding:'utf8'})
  assert.equal(p.stderr,'')
  const result=JSON.parse(p.stdout)
  assert.equal(p.status,result.ok===false?1:0)
  return result
}
function temp(t){
  const d=mkdtempSync(join(tmpdir(),'studio-'))
  t.after(()=>rmSync(d,{recursive:true,force:true}))
  return d
}

test('catalog reflects the Studio library and compact locations have stable, scoped seeds',()=>{
  assert.equal(catalog('assets').length,66)
  const [jeep]=catalog('assets','jeep')
  assert.equal(jeep.group,'Vehicles & cargo')
  assert.ok(jeep.drivable&&jeep.replacesAutoParking)
  assert.equal(jeep.scale,1)
  assert.ok(catalog('assets','church').some(o=>o.k==='churchRuin'))
  assert.ok(catalog('sites','fort').options.density)
  assert.ok(catalog('biomes','forest').mix.fir)
  const p=planRecipe(recipe)
  assert.equal(p.groups['scatter.rim'].x,39.5)
  assert.equal(p.groups['scatter.rim'].z,-48)
  const a=produce(recipe).map,b=produce(recipe).map
  assert.equal(editorJSON(a),editorJSON(b))
  assert.equal(validate(a).ok,true)
  assert.deepEqual(raw(open(editorJSON(a))),raw(a))
  assert.ok(!JSON.stringify(a).includes('studioRecipe'))
  for(const coop of [true,false])assert.equal(deploymentWorld(a,a.deployment,coop).map.operation.stages.length,2)
})

test('recipe terrain reproduces local grass and water and allows removing both in an update',()=>{
  const terrain={base:'valley',grassDensity:120,grassZones:[{x:60,z:-50,radius:14,density:0}],
    waterBodies:[{x:-40,z:30,radius:9,level:4.25,kind:'pond',seed:41}]}
  const r={name:'Timberline',size:256,seed:5,terrain}
  const source=produce(r).map
  assert.deepEqual(source.landform,{...terrain,seed:5,size:256,relief:100})
  assert.ok(source.terrain.height(-40,30)<4.25)
  assert.deepEqual(raw(open(editorJSON(source))),raw(source))
  const fresh={...r,terrain:{base:'valley'}}
  const updated=produce(fresh,{source}).map
  assert.deepEqual(updated.landform,produce(fresh).map.landform)
  assert.equal(updated.terrain.waters?.length??0,0)
})

test('strict input rejects unknown fields, bad locations, unsafe edits and unsupported tasks',()=>{
  for(const [input,error] of [
    [{szie:128},/szie/],[{size:310},/terrain/],[{sites:{b:{type:'desert',at:'b'}}},/Circular/],
    [{roads:{main:['nowhere',[0,0]]}},/Unknown location/],[{sites:{a:{type:'house',at:[0,0]}}},/type/],
    [{mission:{enemies:[{at:[0,0],to:[.1,0]}]}},/patrol/i],
    [{operations:[{stages:[{goals:[{kind:'flee'}]}]}]},/goal/],
    [{operations:[{stages:[{goals:[{kind:'search',after:1}]}]}]},/prerequisite/],
    [{terrain:{range:[70,100]}},/range/],[{budget:{items:100}},/budget/],
    [{environment:{visibility:12}},/visibility/],[{seed:-1},/seed/]
  ])assert.throws(()=>produce({name:'test',...input}),error)
  assert.throws(()=>patch({}, {}, ['__proto__.a=4']),/Unsafe/)
  assert.throws(()=>patch({}, JSON.parse('{"constructor":{"a":23}}')),/Unsafe/)
})

test('terrain controls reuse swept brush, graded road profiles and centimetre limits',()=>{
  const {map}=produce({name:'Terrace',terrain:{base:'flat',range:[-3,12]},regions:{
    north:{brush:'cliff',path:[[-65,-60],[65,-60]],radius:22},
    pad:{brush:'flat',at:[40,0],radius:15,elevation:8},gorge:{brush:'canyon',at:[-40,0],radius:18}
  },roads:{approach:{path:[[-60,40],[60,40]],grade:9,heights:[1,7]}}})
  const height=map.terrain.height
  assert.equal(height(40,0),8)
  assert.equal(height(0,40),4)
  assert.equal(height(0,-60),12)
  assert.equal(height(-40,0),-3)
  const r=patch(provenance(map).recipe,{regions:{pad:{elevation:6}}})
  const result=produce(r,{source:map})
  assert.deepEqual(result.changed,['terrain'])
  assert.equal(result.map.terrain.height(40,0),6)
  assert.equal(result.map.terrain.height(0,-60),12)
  assert.deepEqual(result.map.roads,map.roads)
})

test('changes to time, objectives, difficulty or one site leave unrelated content intact',()=>{
  const source=produce(recipe).map,original=raw(source)
  const update=assignments=>produce(patch(recipe,{},assignments),{source})
  const night=update(['environment.time=night'])
  assert.deepEqual(night.changed,['environment'])
  assert.equal(night.map.environment.time,'night')
  assert.deepEqual(night.map.items,source.items)
  const op=update(['operations.0.level=veteran','operations.0.stages.0.goals.0.kind=search'])
  assert.deepEqual(op.changed,['operations'])
  assert.deepEqual(op.map.landform,source.landform)
  assert.deepEqual(op.map.items,source.items)
  assert.equal(op.map.operations[0].level,'veteran')
  assert.equal(op.map.operations[0].stages[0].goals[0].kind,'search')
  const next=update(['sites.gate.type=fort','sites.gate.seed=4'])
  assert.deepEqual(next.changed,['sites.gate'])
  const unrelated=m=>m.items.filter(o=>o.gs!=='sites.gate')
  assert.deepEqual(unrelated(raw(next.map)),unrelated(original))
  assert.notDeepEqual(next.map.items,source.items)
  const removed=produce(patch(recipe,{scatter:{rim:null}}),{source})
  assert.ok(!raw(removed.map).items.some(o=>o.gs==='scatter.rim'))
  assert.deepEqual(produce(recipe,{source,regenerate:['scatter.rim']}).changed,['scatter.rim'])
  assert.deepEqual(raw(source),original)
})

test('recipe history survives Studio edits and refuses conflicting regeneration even after another update',()=>{
  const r=structuredClone(recipe),created=produce(r).map
  r.name='New'
  assert.equal(produce(r,{source:created}).map.name,'New')
  const history=new MapEdits(created)
  const index=raw(created).items.findIndex(o=>o.gs==='sites.hill')
  history.change(m=>{
    m.items[index].x+=.25
    m.items.push({...item('desk',80,72),gs:'environment',note:'hand placed'})
  })
  const changed=patch(recipe,{environment:{time:'night'}})
  const next=produce(changed,{source:editorJSON(history.map)})
  assert.deepEqual(raw(next.map).items,raw(history.map).items)
  assert.throws(()=>produce(patch(changed,{sites:{hill:{damage:.1}}}),{source:next.map}),/Manual edit in sites.hill/)
  const old=raw(produce({name:'v4'}).map)
  old.deployment={notes:'private'}
  const updated=produce({name:'v4',environment:{time:'night'}},{source:editableMap(old)})
  assert.deepEqual(raw(updated.map).deployment,old.deployment)
  assert.throws(()=>produce({name:'v4',operations:[{}]},{source:old}),/Manual edit/)
})

test('imported classic files upgrade through Studio and preserve unrelated author fields',()=>{
  const source=JSON.stringify({...emptyMap(),note:'author'})
  const map=edit(source,{environment:{visibility:167},theater:{region:'industry'}},['items.0.x=-23'])
  assert.equal(map.version,4)
  assert.equal(map.environment.visibility,167)
  assert.equal(at(map,'alpha').x,-23)
  const next=edit(editorJSON(map),{},['theater.fire=off'])
  assert.equal(next.theater.fire,'off')
  assert.equal(raw(next).note,'author')
  assert.throws(()=>edit(JSON.stringify({...emptyMap(),theater:{custom:true}}),{theater:{region:'coast'}}),/theater/)
  assert.throws(()=>edit(editorJSON(produce(recipe).map),{},['studioRecipe.version=2']),/history/)
})

test('new destinations, budget gates, duplicate keys and mixed batches report failures with JSON',t=>{
  const d=temp(t),path=join(d,'sample.json'),bad=join(d,'bad.json'),out=join(d,'out.json')
  writeFileSync(path,JSON.stringify({...recipe,budget:{assets:0}}))
  writeFileSync(bad,'{"name":"a","name":"b"}')
  assert.equal(run('build',path,'-o',out).ok,false)
  assert.ok(!existsSync(out))
  assert.equal(run('build',path,'-o',out,'--draft').issues[0].code,'budget')
  assert.equal(run('export',out,'-o',join(d,'release.json'),'--runtime').ok,false)
  assert.match(run('build',path,'-o',out,'--draft').error,/EEXIST/)
  assert.match(run('build',bad,'-o',out).error,/Duplicate/)
  assert.equal(run('validate',out,'--invalid').ok,false)
  const batch=run('batch',bad,path,'--rolls','3,4','--budget','{}','-o',join(d,'variants'))
  assert.deepEqual(batch.runs.map(r=>r.ok),[false,true,true])
  const [a,b]=batch.runs.slice(1).map(r=>JSON.parse(readFileSync(r.output)))
  assert.deepEqual(a.landform,b.landform)
  assert.deepEqual(a.items,b.items)
  assert.equal(a.deployment.seed,3)
  assert.equal(b.deployment.seed,4)
  assert.deepEqual(run('batch',path,'--seeds','7,8','--budget','{}','-o',d).runs.map(r=>r.ok),[true,true])
})

test('roster selection remains independent of local saves and escapes mission names',()=>{
  const app={library:[emptyMap()],roster:roster([{...emptyMap(),name:'New <Campaign>'}]),choice:missionChoice('roster0')}
  assert.equal(selectedMap(app).name,'New <Campaign>')
  assert.match(rosterOptions(app,true),/selected.*&lt;Campaign&gt;/)
  app.library.push(emptyMap())
  assert.equal(selectedMap(app).name,'New <Campaign>')
  assert.equal(missionChoice('1'),1)
  assert.equal(missionChoice('siesta'),'siesta')
})

for(const id of ['crossroads','summit','freight'])test('production recipe reproduces '+id+' and passes the authored budget',()=>{
  const read=group=>readFileSync(new URL('./examples/production/'+group+'/'+id+'.json',import.meta.url),'utf8')
  const recipe=JSON.parse(read('recipes')),mission=read('missions')
  assert.equal(editorJSON(produce(recipe).map),mission)
  const report=validate(mission,{budget:recipe.budget})
  assert.equal(report.ok,true,JSON.stringify(report.issues))
  assert.equal(report.warnings,0)
})

test('adopt adds named procedural groups to manual maps while protecting imported layers',()=>{
  const original={...emptyMap(),notes:['first draft'],items:[...emptyMap().items,{...item('desk',35,4),owner:'author'}]}
  const source=adopt(JSON.stringify(original))
  const r=provenance(source).recipe
  const newly=produce({...r,scatter:{wood:{biome:'forest',at:[-34,-40],radius:19,count:10}}},{source})
  assert.equal(newly.map.items.length,original.items.length+10)
  assert.deepEqual(raw(newly.map).items.slice(0,5),original.items)
  assert.deepEqual(raw(newly.map).notes,original.notes)
  assert.deepEqual(newly.changed,['scatter.wood'])
  assert.throws(()=>produce({...r,terrain:{base:'flat'}},{source:newly.map}),/Imported terrain/)
  assert.throws(()=>adopt(editorJSON(source)),/already/)
})

test('local grade updates skip distant strokes and exactly match replay including dependencies',()=>{
  const r={name:'Split pass',size:512,regions:{
    west:{at:[-175,50],brush:'cliff',radius:22},
    pad:{at:[-174,52],brush:'flat',radius:14},
    east:{at:[157,-42],brush:'raise',radius:42,step:5},
    ridge:{path:[[167,-45],[189,0]],brush:'ridge',radius:12}
  },roads:{track:{path:[[127,-43],[172,18]],grade:9}}}
  const source=produce(r).map
  for(const change of [
    {regions:{west:{at:[-158,48]}}},
    {regions:{west:null}},
    {regions:{pad:{elevation:28}}},
    {regions:{east:{step:3}}},
    {roads:{track:{grade:14}}},
    {regions:{north:{at:[0,-180],brush:'basin'}}}
  ]){
    const revision=patch(r,change),update=produce(revision,{source})
    const full=produce(revision)
    assert.ok(Array.isArray(update.terrainPass))
    assert.ok(update.terrainPass.length<5)
    assert.deepEqual(update.map.terrainPaint,full.map.terrainPaint)
    assert.deepEqual(update.map.landform,full.map.landform)
    assert.deepEqual(update.map.items,source.items)
  }
  assert.equal(produce({...r,seed:4},{source}).terrainPass,'all')
  assert.deepEqual(produce(r,{source,regenerate:['regions.west']}).terrainPass,['regions.west','regions.pad'])
})

test('difficulty alone preserves inferred operation zones and trigger settings',()=>{
  const r={name:'Assault',sites:{a:{at:[0,0],type:'town'}},operations:[{template:'cooperative'},{template:'defense'}]}
  const source=produce(r).map
  const next=produce(patch(r,{},['operations.0.level=scout']),{source}).map
  assert.deepEqual(next.operations,[{...source.operations[0],level:'scout'},source.operations[1]])
  assert.deepEqual(catalog('schema','stages'),['name','mode','when','visibility','goals'])
})

test('published quick start and reference snippets remain executable',()=>{
  for(const path of ['AGENTS.md','docs/production.md','docs/sites.md']){
    const md=readFileSync(new URL('./'+path,import.meta.url),'utf8')
    const snippets=[...md.matchAll(/```json\s*([\s\S]*?)```/g)]
    assert.ok(snippets.length)
    for(const [,text] of snippets){
      const r=JSON.parse(text),result=produce(r)
      const report=validate(result.map,{budget:r.budget})
      assert.equal(report.ok,true,JSON.stringify(report.issues))
      assert.equal(report.warnings,0,JSON.stringify(report.issues))
    }
  }
})

test('verify detects hand changes and cannot replace the original',t=>{
  const file=join(temp(t),'mission.json'),map=produce(recipe).map
  writeFileSync(file,editorJSON(map))
  assert.ok(run('verify',file).ok)
  map.items[0].x--
  const saved=editorJSON(map)
  writeFileSync(file,saved)
  const result=run('verify',file)
  assert.equal(result.ok,false)
  assert.deepEqual(result.differences,['mission'])
  assert.equal(readFileSync(file,'utf8'),saved)
  assert.throws(()=>planRecipe({...recipe,regions:{zone:null}}),/--patch/)
})
