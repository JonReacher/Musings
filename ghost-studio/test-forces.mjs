import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {editorJSON,MapEdits,configureMission} from '../ridgeline/src/editor-state.js'
import {roster,rosterOptions,selectedMap} from '../ridgeline/src/roster.js'
import {playWorld} from '../ridgeline/src/approach.js'
import {Mission} from '../ridgeline/src/sim.js'
import {at,bearing,dist,cleanMap,deploymentWorld} from '../ridgeline/src/world.js'
import {duplicate} from './src/editing.js'
import {candidates,forceMap,forceScene,populatePosts,presetCounts,suggest} from './src/force-draft.js'
import {catalog} from './headless/catalog.mjs'
import {produce,provenance,open,adopt,verify} from './headless/produce.mjs'
import {edit,patch} from './headless/edit.mjs'
import {validate} from './headless/validate.mjs'
import {inspectForces} from './headless/forces.mjs'
import {combat} from './headless/combat.mjs'

const example=name=>readFileSync(new URL('./examples/forces/'+name+'.json',import.meta.url),'utf8')
const manual={name:'Gate',pack:'europe',seed:23,landmarks:{east:[36,0],west:[-36,0]},
  props:{inn:{k:'terrace',at:'east'},shop:{k:'shop',at:'west'}},
  forces:{groups:[
    {id:'first',policy:'garrison',area:{at:'east',radius:24},reserve:3,
      posts:[{at:{from:'east',offset:[0,15]},to:{from:'east',offset:[7,15]}}],
      shelters:[{building:'inn',count:3}]},
    {id:'second',policy:'garrison',area:{at:'west',radius:22},preset:'checkpoint',seed:2}
  ]}}

test('live force catalog and shared placement from a recipe or Studio draft agree',()=>{
  const r=catalog('forces','example')
  const generated=produce(r).map,{forces}=generated
  const counts=presetCounts('checkpoint',3)
  const source=produce({name:r.name,props:r.props,pack:r.pack}).map
  const scene=forceScene(source),layer=structuredClone(forces),[g]=layer.groups
  g.posts=[];g.shelters=[]
  assert.equal(suggest(scene,layer,g),0)
  populatePosts(scene,layer,g,counts.visible)
  const draft=forceMap(source,layer,scene.ids)
  assert.deepEqual(draft.forces,forces)
  assert.deepEqual(draft.items,generated.items)
  assert.equal(g.reserve,counts.reserve)
  assert.equal(g.shelters[0].building,'lodge')
  assert.equal(candidates(scene,layer,g)[0].exits.length,2)
  assert.equal(catalog('forces','ranges').garrison.response[2],g.response)
  assert(catalog('schema','garrison').includes('patrols'))
  assert.equal(Object.keys(catalog('forces','presets')).length,6)
  assert.deepEqual(editorJSON(produce(r).map),editorJSON(generated))
})
test('manual changes in one group survive generation of another and conflict only on replacement',()=>{
  const map=produce(manual).map
  assert.equal(validate(map).ok,true)
  const changed=edit(editorJSON(map),{},['forces.groups.0.response=47'])
  const next=patch(manual,{},['forces.groups.1.seed=5'])
  const update=produce(next,{source:changed})
  assert.deepEqual(update.changed,['forces.second'])
  assert.deepEqual(update.map.forces.groups[0],changed.forces.groups[0])
  assert.deepEqual(update.map.items,map.items)
  assert.notDeepEqual(update.map.forces.groups[1],map.forces.groups[1])
  assert.deepEqual(provenance(update.map).recipe,next)
  assert.throws(()=>produce(next,{source:update.map,regenerate:['forces.first']}),/Manual edit in forces.first/)
  assert.deepEqual(verify(update.map).differences,['forces.first'])
  const adoption=adopt(JSON.stringify(changed))
  assert.deepEqual(produce({...provenance(adoption).recipe,name:'New gate'},{source:adoption}).map.forces,changed.forces)
  assert.throws(()=>produce(manual,{source:adoption}),/Imported/)
})
test('moved, rotated, duplicated and deleted buildings retain one stable binding with reversible repair',()=>{
  const map=produce(manual).map
  const rotated=produce(patch(manual,{},['props.inn.r=1','props.inn.at=[35,1]']),{source:map}).map
  const find=m=>m.items.findIndex(o=>o.forceId==='inn')
  const index=find(rotated)
  assert.equal(rotated.items[index].x,35)
  assert.equal(rotated.items[index].r,1)
  assert.deepEqual(rotated.forces,map.forces)
  const state=new MapEdits(rotated)
  state.change(d=>duplicate(d,index))
  assert.equal(state.map.items.filter(o=>o.forceId==='inn').length,1)
  state.undo()
  state.change(d=>d.items.splice(index,1))
  assert.equal(validate(state.map).issues[0].code,'force.missing')
  state.undo()
  state.change(d=>configureMission(d,{teamRescue:true}))
  assert.deepEqual(state.map.forces,map.forces)
  state.undo();state.redo()
  const runtime=cleanMap(JSON.parse(editorJSON(state.map)))
  assert.deepEqual(runtime.forces,map.forces)
  assert.equal(runtime.items[index].forceId,'inn')
  assert(!JSON.stringify(runtime).includes('studioRecipe'))
  assert.deepEqual(open(editorJSON(state.map)),state.map)
})
test('unusable interiors and malformed force records are actionable and do not silently lower counts',()=>{
  const r=catalog('forces','example')
  const {map,notes}=produce({...r,props:{lodge:{k:'barn',at:[22,0]}}})
  assert.match(notes[0].warning,/lack a usable shelter/)
  assert.equal(validate(map).issues[0].code,'force.allocation')
  const data=JSON.parse(editorJSON(produce(manual).map))
  data.forces.groups[0].shelters[0].building='missing'
  data.forces.groups[0].posts[0].x=-15
  const result=validate(JSON.stringify(data))
  assert.equal(result.ok,false)
  assert(result.errors>=2)
  for(const v of result.issues)assert(v.code&&v.severity&&v.cause&&v.fix&&v.location.field)
  assert.throws(()=>produce(patch(r,{},['forces.groups.0.seed=-2'])),e=>!!e.issue?.location.field)
  assert.throws(()=>produce(patch(r,{},['forces.groups.0.site=unknown'])),/named site/)
  assert.throws(()=>produce(patch(r,{},['forces.groups.0.preset=city'])),/preset/)
  assert.throws(()=>produce(patch(r,{},['forces.groups.0.patrols=20'])),/patrols/)
})
test('generated sites protect allocations until explicitly regenerated',()=>{
  const map=open(example('alder-green')),r=provenance(map).recipe
  assert.equal(verify(map).ok,true)
  assert.deepEqual(produce(JSON.parse(example('recipes/alder-green'))).map,map)
  const view=inspectForces(map)
  assert.equal(view.sectors[0].shelters.length,4)
  assert(view.sectors[0].shelters.every(s=>s.capacity&&s.exits.length&&!s.used))
  assert.throws(()=>produce(r,{source:map,regenerate:['sites.hamlet']}),/Reassign/)
  const next=produce(r,{source:map,regenerate:['sites.hamlet','scatter.grove','forces.green']}).map
  // Replacing a site around the retained trees can change which buildings fit.
  assert.equal(next.forces.groups[0].shelters.reduce((n,s)=>n+s.count,0),13)
  const all=['sites.hamlet',...Object.keys(r.scatter).map(k=>'scatter.'+k),'forces.green']
  assert.deepEqual(produce(r,{source:map,regenerate:all}).map.forces,map.forces)
  assert.deepEqual(produce(r,{source:map,regenerate:['forces.green']}).map.forces,map.forces)
  assert.equal(validate(next).ok,true)
  assert.deepEqual(deploymentWorld(next,{index:1,seed:6}).map.forces,next.forces)
})
test('Commander offers the current Studio Alder Green campaign with no saved missions',()=>{
  const runtime=readFileSync(new URL('../ridgeline/missions/alder-green.json',import.meta.url),'utf8')
  assert(JSON.stringify(open(example('alder-green')))===runtime.trim(),'Sync Commander with the Studio example')
  const app={library:[],roster:roster([JSON.parse(runtime)]),choice:'roster0'}
  assert.match(rosterOptions(app,true),/Alder Green · Campaign/)
  const map=selectedMap(app)
  assert.equal(map.operations[map.deployment.index-1].name,'Search the green')
})
test('Alder Green keeps both ends of the north road quiet in classic and staged play',()=>{
  const m=open(example('alder-green'))
  assert.equal(m.landform.size,1000)
  for(const index of [0,1]){
    const {map,nav}=deploymentWorld(m,{index,seed:417},true)
    const exit=at(map,'extract')
    assert(exit.z< -440)
    assert.equal(map.forces.groups.length,5)
    for(const k of ['alpha','bravo']){
      const start=at(map,k)
      assert(start.z>440&&dist(start,exit)>900&&nav.reachable(start,exit))
      for(const g of map.forces.groups){
        assert(g.posts.length>=3&&g.shelters.length>=2&&g.reserve>0)
        for(const p of [start,exit])assert(dist(p,g.area)>g.area.radius+Math.max(180,g.response))
      }
    }
    const data=combat(m,{index,seconds:12,coop:true,fire:'loud',side:index})
    assert(data.ok&&data.shots===1&&!data.admissions.length&&!data.alarms)
  }
})
test('a rescued prisoner can walk the final northern approach without drawing fire',()=>{
  const world=playWorld(open(example('alder-green')),{index:0,seed:417})
  const s=new Mission(world.map,{world}),leader=s.players[0],input=s.inputs[0]
  // Start just beyond the village, keeping every live patrol and reserve.
  const dx=-30-leader.x,dz=-161-leader.z
  for(const u of s.friendlies)Object.assign(u,world.safe({x:u.x+dx,z:u.z+dz}))
  Object.assign(s.prisoner,{x:leader.x,z:leader.z+1})
  s.saved=true;s.escort=0
  for(const q of world.nav.path(leader,s.extract)){
    while(dist(leader,q)>.12&&s.status==='live'&&s.time<120){
      input.yaw=bearing(leader,q);input.z=Math.min(1,dist(leader,q)*4)
      s.step(1/30)
    }
  }
  input.z=0
  for(let n=0;n<90;n++)s.step(1/30)
  assert.equal(s.status,'won')
  assert(!s.seen&&!s.stats.alarms&&!s.stats.shots)
  assert(s.forces.groups.every(g=>g.awareness==='unaware'))
})
test('fixed input runs keep the operation grid and classic interiors usable in solo and co-op',()=>{
  const m=open(example('alder-green'))
  // Move this probe within earshot of the village, away from the camps.
  for(const [k,x,z] of [['alpha',-19,121],['bravo',-13,117]]){
    Object.assign(at(m,k),{x,z})
    Object.assign(m.operations[0][k],{x,z})
  }
  for(const index of [0,1]){
    const options={index,seconds:12,coop:index===1,seed:417}
    for(const fire of ['quiet','suppressed','loud']){
      const data=combat(m,{...options,fire,side:index})
      assert(data.ok,JSON.stringify(data.issues))
      assert.equal(data.shots,fire==='quiet'?0:1)
      assert.equal(data.groups[0].remaining,13-data.admissions.length)
      if(fire==='loud'){
        assert.equal(data.admissions.length,4)
        assert(new Set(data.admissions.map(v=>v.source)).size>=2)
        assert.deepEqual(combat(m,{...options,fire,side:index}),data)
      }else assert.equal(data.admissions.length,0)
    }
  }
})

test('updating an unrelated recipe group cannot silently recreate a manually removed shelter ID',()=>{
  const source=JSON.parse(editorJSON(produce(manual).map))
  delete source.items.find(item=>item.forceId==='inn').forceId
  const r=patch(manual,{},['forces.groups.1.seed=7'])
  const {map}=produce(r,{source:JSON.stringify(source)})
  assert(!map.items.some(o=>o.forceId==='inn'))
  assert(validate(map).issues.some(i=>i.code==='force.missing'))
  const repaired=produce(r,{source:map,regenerate:['forces.first']}).map
  assert(repaired.items.some(o=>o.forceId==='inn'))
  const edited=edit(editorJSON(repaired),{},['forces.groups.0.delay=14'])
  assert.throws(()=>produce(r,{source:edited,regenerate:['forces']}),/Manual edit in forces.first/)
  assert.throws(()=>produce(patch(manual,{},['forces.groups.0.posts={}'])),/posts must be a list/)
})
