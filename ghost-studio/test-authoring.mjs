import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {existsSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {deploymentWorld,emptyMap} from '../ridgeline/src/world.js'
import {editorJSON,MapEdits} from '../ridgeline/src/editor-state.js'
import {applyActions} from './headless/actions.mjs'
import {catalog,template} from './headless/catalog.mjs'
import {produce,verify,provenance} from './headless/produce.mjs'
import {validate} from './headless/validate.mjs'
import {edit} from './headless/edit.mjs'
import {featureSettings,featureTypes,previewFeatures} from './src/features.js'
import {populationSettings,previewPopulation} from './src/population.js'
import {assetStroke} from './src/asset-brush.js'
import {OperationDraft,operationPoints} from './src/operation-draft.js'
import {battlePreset} from './src/battle-draft.js'
import {studioTemplates} from './src/templates.js'

const field=()=>produce({name:'Hill',size:224,seed:30,terrain:{base:'flat'},pack:'europe'}).map
const apply=(m,...steps)=>applyActions(editorJSON(m),steps)
const raw=m=>JSON.parse(editorJSON(m))

test('catalog and graphical library expose the same templates, markers, effects and feature settings',()=>{
  const list=catalog('templates')
  assert.deepEqual(Object.values(list),studioTemplates().map(([m])=>m.name))
  assert.equal(catalog('templates','ashbrook').groups,4)
  assert.equal(verify(template('ashbrook')).ok,true)
  assert.deepEqual(Object.keys(catalog('features')),Object.keys(featureTypes))
  for(const k of Object.keys(featureTypes)){
    const entry=catalog('features',k)
    assert.equal(entry.apply.kind,k)
    assert(entry.fields.includes('count'))
  }
  assert.equal(catalog('library','battle.apc').section,'vehicles')
  assert.equal(catalog('environment','fog')[2].visibility,120)
  assert.equal(catalog('battlefield','phases').frontline.find(p=>p.phase==='lull').reinforcements,0)
  assert.equal(catalog('triggers','enter').trigger.radius,12)
  assert.equal(catalog('effects','combat.blast').defaults.mode,'point')
  const cues=apply(field(),{op:'effect.add',cue:{id:'audio.echo',mode:'path',x:7,z:8}}).map.studioEffects.cues
  assert.equal(cues[0].count,1)
  assert.deepEqual(cues[0].to,{x:-3,z:8})
  assert.equal(catalog('markers','guard').combinedLimit,20)
  assert(catalog('actions','feature.place').fields.includes('options'))
  assert.throws(()=>template('missing'),/template/)
})

test('surveyed water, village, linked roads and vegetation exactly match Studio previews',()=>{
  const initial=field(),steps=[
    ['pond',{size:320,waterRadius:11,seed:45}],
    ['village',{count:2,seed:54,build:true,links:true}],
    ['trees',{count:22,seed:27}],
    ['shrubs',{count:21,seed:43}],
    ['rocks',{count:4,seed:90}]
  ]
  let expected=initial
  for(const [kind,options] of steps){
    const preview=previewFeatures(expected,{...featureSettings(expected,kind),...options})
    assert.ifError(preview.error)
    expected=preview.map
  }
  const {map,results}=apply(initial,...steps.map(([kind,options])=>({op:'feature.place',kind,options})))
  assert.equal(editorJSON(map),editorJSON(expected))
  assert.equal(results[1].sites.length,2)
  assert.equal(map.landform.waterBodies.length,1)
  assert(Array.isArray(results[1].sites[0].moves))
  assert.deepEqual(provenance(map),provenance(initial))
  assert.equal(apply(map,{op:'terrain.setup',removeWater:[0]}).map.landform.waterBodies,undefined)
})

test('grass circles, replacement and removal keep modified and manual objects',()=>{
  const initial=field()
  const {map,results}=apply(initial,
    {op:'feature.place',kind:'grass',options:{whole:false,x:34,z:21,radius:11,count:0}},
    {op:'terrain.survey',path:[[34,21],[10,10]]},
    {op:'feature.place',kind:'grass',options:{zone:0,count:67,x:25}},
    {op:'feature.place',kind:'trees',options:{count:10}})
  assert.equal(results[1].samples[0].density,0)
  assert.equal(results[1].samples[1].density,100)
  assert.deepEqual(map.landform.grassZones,[{x:25,z:21,radius:11,density:67}])
  const next=apply(map,{op:'asset.move',index:4,at:[-41.5,-32]},
    {op:'feature.place',kind:'trees',options:{count:7,seed:2,replace:true}},
    {op:'feature.place',kind:'grass',options:{zone:0,eraseZone:true}})
  assert.equal(next.results[1].replaced,9)
  assert.equal(next.map.landform.grassZones,undefined)
  assert.equal(next.map.items[4].x,-41.5)
  const cleared=apply(next.map,{op:'population.remove',index:5})
  assert.equal(cleared.map.items.length,5)
  assert.equal(cleared.results[0].batch.indices.length,7)
  assert.throws(()=>apply(cleared.map,{op:'population.remove',index:4}),/unchanged/)
})

test('Populate and continuous painting share seed, snapping and batch semantics',()=>{
  const initial=field(),options={count:10,x:33,z:0,radius:20,biome:'forest',seed:97}
  const proposal=previewPopulation(initial,{...populationSettings(initial),...options})
  const {map}=apply(initial,{op:'population.add',options})
  assert.equal(editorJSON(map),editorJSON(proposal.map))
  const stroke=assetStroke(map,{kind:'fir',mode:'paint',radius:5,spacing:4,rotation:1,scale:1,snap:true},{x:-60,z:-30})
  stroke.stroke({x:-38,z:-30})
  const history=new MapEdits(map)
  history.change(draft=>stroke.apply(draft))
  const brush={op:'asset.brush',kind:'fir',path:[[-60,-30],[-38,-30]],radius:5,r:1}
  const paint=apply(map,brush)
  assert(paint.results[0].changed>1)
  assert.equal(editorJSON(paint.map),editorJSON(history.map))
  const erased=apply(paint.map,{...brush,radius:7,mode:'erase'}).map
  assert.equal(editorJSON(erased),editorJSON(map))
  assert.throws(()=>apply(initial,{op:'population.add',options:{radius:6,count:90}}),
    e=>e.result?.found>0&&e.result.found<90)
  assert(apply(initial,{op:'population.add',options:{radius:6,count:90},allowPartial:true}).results[0].found<90)
})

test('terrain strokes, grade, survey, scale and local cost work on an existing file',()=>{
  const {map,results}=apply({...emptyMap(),notes:{keep:7}},
    {op:'map.pack',pack:'snow'},
    {op:'terrain.setup',settings:{base:'flat',size:224,seed:32}},
    {op:'terrain.brush',brush:'raise',path:[[0,0],[12,0]],radius:7,step:2},
    {op:'terrain.brush',brush:'flat',path:[[54,0]],radius:5,mode:'fixed',fixed:9},
    {op:'terrain.grade',path:[[-8,0],[6,0],[20,0]]},
    {op:'terrain.limit',min:-2,max:5},
    {op:'terrain.survey',path:[[54,0],[0,0]]},
    {op:'map.cost',quality:'basic',at:[5,5]})
  assert.equal(map.theater.region,'snow')
  assert.equal(results[3].level,9)
  assert.equal(results[6].samples[0].height,5)
  assert.equal(results[6].samples[0].protected,true)
  assert.equal(results[7].cost.quality,'basic')
  assert.equal(raw(map).notes.keep,7)
  assert.equal(apply(map,{op:'terrain.setup',clear:true}).map.landform.edits,undefined)
  const remote=apply(field(),{op:'force.add',id:'f',policy:'territorial'}).map
  assert.throws(()=>apply(remote,{op:'terrain.setup',settings:{size:160}}),/AI & Forces/)
})

test('road endpoints and bends, patrol ends and linear scenery are editable without a recipe rebuild',()=>{
  const {map,results}=apply(field(),
    {op:'road.draw',path:[[0,0],[5,0],[10,0]]},
    {op:'road.draw',line:0,fromStart:true,path:[[-10,0]]},
    {op:'road.bend',line:0,segment:1,at:[-4,2]},
    {op:'road.move',line:0,node:1,at:[-4,4]},
    {op:'road.remove',line:0,node:2},
    {op:'asset.place',kind:'patrol',at:[24,25],to:[24,35]},
    {op:'asset.move',index:4,end:true,at:[24,48]},
    {op:'asset.place',kind:'fence',at:[48,40]},
    {op:'asset.extend',index:5,sign:1},
    {op:'asset.inspect',kind:'terrace',at:[30,0]})
  assert.deepEqual(map.roads[0].map(p=>[p.x,p.z]),[[-10,0],[-4,4],[5,0],[10,0]])
  assert.equal(map.items[4].to.z,48)
  assert.equal(map.items[6].k,'fence')
  assert.equal(results.at(-1).site.doors.length,2)
  assert.deepEqual(apply(map,{op:'road.remove',line:0}).map.roads,[])
})

test('manual assignment, hearing preview and repair preserve a single shelter identity',()=>{
  const build=apply(field(),
    {op:'asset.place',kind:'terrace',at:[24,0]},
    {op:'force.add',policy:'garrison',id:'watch'},
    {op:'force.cap',cap:48},
    {op:'force.edit',id:'watch',changes:{response:30}},
    {op:'force.shelter',id:'watch',index:4,count:3},
    {op:'force.probe',id:'watch',at:[-6,0]},
    {op:'force.probe',id:'watch',at:[-6.01,0]},
    {op:'asset.inspect',index:4})
  const {map,results}=build,building=map.items[4].forceId
  assert(building)
  assert.deepEqual(results[5].shelters,[building])
  assert.deepEqual(results[6].shelters,[])
  assert.deepEqual(results[7].site.groups,['watch'])
  assert.equal(map.forces.cap,48)
  assert(validate(map).ok)
  const moved=apply(map,{op:'asset.move',index:4,at:[15,0]},{op:'asset.duplicate',index:4}).map
  assert.equal(moved.items[4].forceId,building)
  assert.equal(moved.items[5].forceId,undefined)
  const lost=apply(moved,{op:'asset.remove',index:4}).map
  assert(validate(lost).issues.some(i=>i.code==='force.missing'&&i.severity==='error'))
  const off=apply(lost,{op:'force.edit',id:'watch',changes:{enabled:false}}).map
  assert(validate(off).issues.some(i=>i.code==='force.missing'&&i.severity==='warning'))
  const repair=apply(lost,{op:'force.allocate',id:'watch'})
  assert.notEqual(repair.map.items[4].forceId,building)
  assert.equal(repair.results[0].missing,0)
  assert(validate(repair.map).ok)
})

test('graphical effect groups, saved presets, translations, triggers and attachment indices are portable',()=>{
  const {map,results}=apply(field(),
    {op:'asset.place',kind:'crate',at:[2,12]},{op:'asset.place',kind:'wall',at:[12,8]},
    {op:'effect.add',cue:{id:'combat.blast',mode:'attached',item:5}},
    {op:'effect.add',cue:{id:'environment.smoke',mode:'path',x:10,z:10,to:{x:31,z:34},count:4}},
    {op:'effect.edit',indices:[0,1],changes:{group:'Red',trigger:{kind:'wave'}}},
    {op:'asset.remove',index:4},{op:'asset.move',index:4,at:[14,18]},
    {op:'effect.duplicate',group:'Red'},
    {op:'effect.move',indices:[2,3],by:[1,3]},
    {op:'effect.inspect'},{op:'effect.preset',name:'Embers',indices:[2,3]})
  const [a,b,c,d]=map.studioEffects.cues
  assert.equal(a.item,4)
  assert.equal(a.x,14)
  assert.deepEqual(a,c)
  assert.equal(d.to.x,b.to.x-1)
  assert.equal(d.z,b.z+3)
  assert.deepEqual(results[9].inactive,[0,1,2,3])
  assert.equal(results[9].costs[1].instances,4)
  assert.equal(results.at(-1).preset.cues[0].mode,'point')
  assert(validate(map).issues.some(i=>i.code==='effect.trigger'))
  const next=apply(map,{op:'asset.remove',index:4},
    {op:'effect.edit',group:'Red',changes:{trigger:null,group:null}},
    {op:'effect.stamp',preset:results.at(-1).preset,at:[0,4]},
    {op:'effect.remove',group:'Embers'},
    {op:'effect.stamp',preset:'Industrial Fire',at:[31,17]}).map
  assert.equal(next.studioEffects.cues[0].mode,'point')
  assert.equal(next.studioEffects.cues[0].trigger,undefined)
  assert.equal(next.studioEffects.cues[0].group,undefined)
  assert.equal(next.studioEffects.cues.at(-1).group,'Industrial Fire')
  assert.equal(apply(template('alder-green'),{op:'effect.inspect'}).results[0].triggers.wave,true)
})

test('resolved operation rolls and template defaults match the graphical draft without mutating selection',()=>{
  const initial=field(),draft=new OperationDraft(initial)
  draft.add('raid')
  draft.deployment.seed=84
  const expected=draft.candidate(),roll=deploymentWorld(expected,draft.deployment,true).map
  const {map,results}=apply(initial,{op:'operation.add',template:'raid'},
    {op:'operation.select',index:1,seed:84},{op:'operation.roll',coop:true},{op:'operation.roll',index:0})
  assert.equal(editorJSON(map),editorJSON(expected))
  assert.deepEqual(results[2].points,operationPoints(draft.op,roll))
  assert.deepEqual(results[2].operation,roll.operation)
  assert.equal(results[3].points[0].k,'alpha')
  const more=apply(map,{op:'operation.duplicate'},
    {op:'operation.stage',action:'add'},
    {op:'operation.goal',stage:0,action:'add',kind:'secure',at:[72,17]},
    {op:'operation.post',action:'add',at:[-45,12],to:[-59,12]})
  const second=more.map.operations[1]
  assert.equal(second.stages[0].goals.at(-1).at.x,72)
  assert.equal(second.posts.at(-1).to.x,-59)
  assert.equal(more.map.deployment.index,2)
  const removed=apply(more.map,{op:'operation.remove'},{op:'operation.remove'}).map
  assert.equal(removed.version,4)
  assert.equal(removed.operations,undefined)
})

test('moving stages and tasks preserves arrivals, prerequisites and unknown nested author data',()=>{
  const initial=produce({name:'Bridge',size:224,terrain:{base:'flat'},operations:[
    {template:'raid',posts:[{at:[18,-20],stage:2}],stages:[{name:'A',goals:[
      {kind:'search',at:[33,13]},{kind:'secure',at:[11,11],after:1}]},
      {name:'B',goals:[{kind:'extract'}]}]}]}).map
  const custom=raw(initial)
  custom.operations[0].stages[1].notes={id:44}
  assert.throws(()=>apply(custom,{op:'operation.goal',index:1,stage:0,goal:1,action:'earlier'}),/prerequisites/)
  const moved=apply(custom,{op:'operation.stage',index:1,stage:1,action:'earlier'}).map
  assert.equal(raw(moved).operations[0].stages[0].notes.id,44)
  assert.equal(moved.operations[0].posts[0].stage,1)
  const next=apply(moved,{op:'operation.goal',stage:1,goal:0,action:'remove'}).map
  assert.equal(next.operations[0].stages[1].goals[0].after,0)
})

test('support row defaults, preset round trip, classic control and explicit deployment remain separate',()=>{
  const initial=field()
  const {map,results}=apply(initial,{op:'battlefield.enable'},
    {op:'battlefield.add',section:'barrages',kind:'mortar'},
    {op:'battlefield.add',section:'events',kind:'counterattack'},
    {op:'battlefield.control',enabled:true},{op:'battlefield.mirror',from:'enemy'},
    {op:'battlefield.preset'})
  const {preset}=results.at(-1)
  assert.deepEqual(preset,battlePreset(map.battlefield))
  const loaded=apply(initial,{op:'battlefield.load',preset}).map
  assert.deepEqual(loaded.battlefield,map.battlefield)
  const explicit=apply(loaded,{op:'force.import'}).map
  const adjusted=apply(explicit,{op:'battlefield.control',enabled:false}).map
  assert.deepEqual(adjusted.forces,explicit.forces)
  assert.equal(adjusted.battlefield.territory,undefined)
  assert.equal(adjusted.battlefield.events.length,1)
  assert.deepEqual(apply(adjusted,{op:'battlefield.disable'}).map.forces,explicit.forces)
  assert.throws(()=>apply(loaded,{op:'battlefield.control',enabled:false}),/Import/)
})

test('invalid action parameters fail before an editor routine can normalize an encounter',()=>{
  const initial=field()
  for(const a of [null,{op:'__proto__'},{op:'force.shelter',id:'unknown',index:0,count:1},
    {op:'terrain.brush',path:[[0,0]],brush:'raise',radius:-2},
    {op:'asset.brush',kind:'guard',path:[[0,0]]},{op:'asset.place',kind:'patrol',at:[18,8]},
    {op:'asset.place',kind:'wall',at:[0,0],scale:7},{op:'asset.move',index:0,at:[200,0]},
    {op:'population.add',options:{seed:'7'}},{op:'feature.place',kind:'grass',options:{eraseZone:true}},
    {op:'feature.place',kind:'village',options:{radius:25}},{op:'operation.roll',index:1},
    {op:'effect.add',cue:{id:'combat.blast',x:0,z:0,timer:0}},
    {op:'effect.add',cue:{id:'combat.blast',x:0,z:0,trigger:{kind:'enter',radius:2,point:2}}}])
    assert.throws(()=>apply(initial,a),Error,JSON.stringify(a))
  assert.equal(verify(initial).ok,true)
  assert.throws(()=>edit(editorJSON(initial),{studioRecipe:null}),/protected/)
})

test('Level CLI preview reads actions from disk or JSON, validates, and never overwrites inputs',t=>{
  const dir=mkdtempSync(join(tmpdir(),'studio-apply-'))
  t.after(()=>rmSync(dir,{force:true,recursive:true}))
  const cli=fileURLToPath(new URL('./level.mjs',import.meta.url))
  const run=(...args)=>{
    const result=spawnSync(process.execPath,[cli,...args],{encoding:'utf8'})
    assert.equal(result.stderr,'')
    const answer=JSON.parse(result.stdout)
    assert.equal(result.status,answer.ok===false?1:0)
    return answer
  }
  const source=join(dir,'template.json'),out=join(dir,'out.json')
  assert(run('template','ashbrook','-o',source).ok)
  const original=readFileSync(source,'utf8')
  assert.equal(original,editorJSON(template('ashbrook')))
  const args=['apply',source,'--actions',JSON.stringify([{op:'force.edit',id:'farm',changes:{interval:11}}])]
  const preview=run(...args,'--preview')
  assert.equal(preview.preview,true)
  assert.equal(preview.forces.layer.groups[1].interval,11)
  assert.equal(run(...args,'--preview','-o',out).ok,false)
  assert(!existsSync(out))
  assert.equal(run('apply',source,'--actions','[{"op":"force.cap","cap":1}]','-o',out).ok,false)
  assert(!existsSync(out))
  const file=join(dir,'actions.json')
  writeFileSync(file,args[3])
  assert(run('apply',source,'--actions',file,'-o',out).ok)
  assert.equal(run(...args,'-o',source).ok,false)
  assert.equal(readFileSync(source,'utf8'),original)
  const next=JSON.parse(readFileSync(out,'utf8'))
  const expected=JSON.parse(original)
  expected.forces.groups[1].interval=11
  assert.deepEqual(next,expected)
})

test('duplicating a field preserves inferred support ownership without transferring credits',()=>{
  const map=template('slate-junction')
  const vehicles=map.battlefield.vehicles
  assert(vehicles.length)
  for(const v of vehicles)delete v.force
  const g=map.forces.groups.find(g=>g.faction==='friendly')
  const result=apply(map,{op:'force.duplicate',id:g.id}).map
  assert.equal(result.forces.groups.at(-1).enabled,false)
  assert(result.battlefield.vehicles.filter(v=>!v.f).every(v=>v.force===g.id))
  assert(result.battlefield.vehicles.filter(v=>v.f).every(v=>v.force===undefined))
  assert(validate(result).ok)
})
