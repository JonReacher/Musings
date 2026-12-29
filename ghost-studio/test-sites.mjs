import test from 'node:test'
import assert from 'node:assert/strict'
import {checkMission,deploymentWorld,emptyMap,item,pos,roadDist,size} from '../ridgeline/src/world.js'
import {configureOperations,editableMap,editorJSON} from '../ridgeline/src/editor-state.js'
import {createOperation} from '../ridgeline/src/operation-plan.js'
import {europeanForm} from '../ridgeline/src/europe-types.js'
import {packPreset} from './src/packs.js'
import {footprint,groundRisk,overlaps} from './src/sites.js'
import {populationSettings,previewPopulation} from './src/population.js'
import {checkScatter,checkSite,generateScatter,generateSite,siteTypes} from './headless/sites.mjs'

function field(base='flat'){
  return editableMap({...emptyMap(),version:4,landform:{base,size:512,seed:334,relief:100},
    ...packPreset({},'europe'),roads:[[pos(-150,0),pos(150,0)],[pos(0,-150),pos(0,150)]]})
}
function append(map,items){
  return editableMap({...map,items:[...map.items,...items]})
}

test('each preset generates deterministic, editable structures around crossings with clear doorways',()=>{
  const map=field(),before=editorJSON(map)
  for(const [type,preset] of Object.entries(siteTypes)){
    const s={type,seed:712,width:120}
    const {items,warnings}=generateSite(map,s)
    assert.deepEqual(warnings,[],type)
    assert.ok(items.some(o=>preset.buildings.includes(europeanForm(o.k)?.family??o.k)),type)
    assert.deepEqual(items,generateSite(map,s).items,type)
    assert.notDeepEqual(items,generateSite(map,{...s,seed:713}).items,type)
    const world=deploymentWorld(append(map,items))
    for(const o of items){
      if(o.k==='blaze')continue
      const {w,d}=size(o)
      assert.ok(roadDist(map.roads,o.x,o.z)>=4.2+Math.hypot(w,d)/2,o.k)
      assert.ok(Math.max(Math.abs(o.x)+w/2,Math.abs(o.z)+d/2)<=60,o.k)
      assert.equal(groundRisk(o,world.meshGround),undefined,o.k)
      for(const q of map.items)assert.ok(!overlaps(footprint(o),footprint(q)),type)
    }
    for(const room of world.map.rooms??[])for(const p of room.plan.doors)
      assert.ok(world.clear(p,pos(p.x+5*p.dx,p.z+5*p.dz),.36),room.k)
  }
  assert.equal(editorJSON(map),before)
})

test('building mix, damage and stories work independently of layout and rotate with the site',()=>{
  const map=field()
  const spec={type:'town',x:65,z:70,turn:1,width:110,depth:75,layout:'street',seed:8,buildings:['shop','terrace']}
  const clean=generateSite(map,spec),hit=generateSite(map,{...spec,damage:1,story:'battle'})
  const houses=items=>items.filter(o=>europeanForm(o.k))
  const damaged=houses(hit.items)
  assert.ok(damaged.length>2&&damaged.every(o=>europeanForm(o.k).damage>0))
  assert.deepEqual(houses(clean.items),damaged.map(o=>({...o,k:europeanForm(o.k).family})))
  assert.ok(hit.items.some(o=>o.k==='blaze')&&clean.items.every(o=>o.k!=='blaze'))
  assert.ok(hit.items.every(o=>Math.abs(o.x-65)<=37.5&&Math.abs(o.z-70)<=55))
  assert.ok(generateSite(map,{...spec,density:.3}).target<clean.target)
  assert.notDeepEqual(generateSite(map,{...spec,layout:'dispersed'}).items,clean.items)
})

test('site passes avoid each other, patrols and operation areas on rolling terrain',()=>{
  let map=field('rolling')
  map=append(map,[{...item('patrol',-56,-43),to:pos(46,23)}])
  const op=createOperation(map,'cooperative')
  configureOperations(map,[op],{index:1,seed:42})
  for(const [i,type] of ['industry','pass','farm'].entries()){
    const {items}=generateSite(map,{type,width:95,x:(i-1)*60,z:-20,seed:101+i})
    assert.ok(items.length>10)
    for(const o of items)for(const q of map.items)assert.ok(!overlaps(footprint(o),footprint(q)),type)
    map=append(map,items)
  }
  checkMission(map)
  for(const coop of [false,true])assert.ok(deploymentWorld(map,map.deployment,coop).map.operation)
})

test('regional scatter gives the same placements as Studio Populate without intermediate editor batches',()=>{
  const map=field('rolling'),before=editorJSON(map)
  const settings={...populationSettings(map),biome:'forest',radius:65,seed:315,count:85}
  const generated=generateScatter(map,settings),editor=previewPopulation(map,settings)
  assert.deepEqual(generated.items,editor.items)
  assert.equal(generated.target,85)
  assert.equal(editorJSON(map),before)
  assert.ok(generateScatter(map,{radius:2,count:5}).warnings.length)
})

test('bad site and scatter options are diagnosed before placement',()=>{
  for(const options of [{type:'__proto__'},{layout:'city'},{buildings:[]},{buildings:['guard']},{width:0},
    {slope:61},{depth:Infinity},{damage:2},{turn:4},{density:0},{seed:-1},{story:'fire'},{fog:1}]){
    assert.throws(()=>checkSite({type:'town',...options}))
  }
  for(const options of [{biome:'swamp'},{count:-2},{spacing:21},{density:101},{whole:1},{slope:null},{typo:true}])
    assert.throws(()=>checkScatter(options))
  assert.throws(()=>generateSite(field(),{type:'village',x:265}),/inside/)
  assert.throws(()=>generateScatter(field(),{radius:280}),/Radius/)
})
