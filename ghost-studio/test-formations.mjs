import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {editorJSON} from '../ridgeline/src/editor-state.js'
import {Mission} from '../ridgeline/src/sim.js'
import {Replica,snapshot} from '../ridgeline/src/network.js'
import {at,cleanMap,checkMission,dist} from '../ridgeline/src/world.js'
import {catalog} from './headless/catalog.mjs'
import {applyActions} from './headless/actions.mjs'
import {combat} from './headless/combat.mjs'
import {validate} from './headless/validate.mjs'
import {inspectForces} from './headless/forces.mjs'
import {produce,verify,provenance,open} from './headless/produce.mjs'
import {patch} from './headless/edit.mjs'
import {walk} from './headless/walk.mjs'

const source=name=>readFileSync(new URL('./examples/forces/'+name+'.json',import.meta.url),'utf8')
const example=name=>open(source(name))
const apply=(m,...steps)=>applyActions(editorJSON(m),steps).map

test('portable field recipe uses live ranges and staging geometry in both tools',()=>{
  const r=catalog('forces','field'),m=produce(r).map
  assert.deepEqual(Object.keys(catalog('forces','policies')),['garrison','territorial'])
  assert(catalog('schema','territorial').includes('gates'))
  const {layer,formations}=inspectForces(m)
  assert.equal(formations.length,2)
  for(const [i,g] of layer.groups.entries()){
    assert(g.destinations[0].radius===catalog('forces','limits').destination[2])
    assert.equal(g.clearance,catalog('forces','ranges').territorial.clearance[2])
    assert(formations[i].assembly[0].positions>=g.start)
    assert(formations[i].gates[0].positions>=g.wave)
    assert.equal(g.route.length,1)
  }
  assert.equal(validate(m).ok,true)
  assert.throws(()=>produce(patch(r,{},['forces.groups.0.gates.0.radius=99'])),e=>e.issue.code==='force.format')
})

test('draft operations mirror only balance, retain provenance, and reject accidental edits',()=>{
  const r={name:'Crossing',size:320,pack:'europe',terrain:{base:'flat'},props:{inn:{k:'terrace',at:[28,8]}}}
  const m=produce(r).map
  const next=apply(m,{op:'force.add',id:'a',policy:'territorial'},
    {op:'force.edit',id:'a',changes:{reserve:40,wave:7,replacements:2}},
    {op:'force.add',id:'b',policy:'territorial'},
    {op:'force.mirror',id:'a',target:'b'},
    {op:'force.add',id:'guard',policy:'garrison'},
    {op:'force.generate',id:'guard',preset:'checkpoint'},
    {op:'force.posts',id:'guard',visible:4,patrols:3},
    {op:'force.allocate',id:'guard'},
    {op:'force.duplicate',id:'a',copy:'copy'})
  const [a,b,c,d]=next.forces.groups
  assert.equal(a.faction,'friendly')
  assert.equal(b.faction,'enemy')
  assert.notDeepEqual(a.gates,b.gates)
  for(const key of catalog('forces','territorial').mirror)assert.equal(a[key],b[key])
  assert.equal(c.posts.filter(p=>p.to).length,3)
  assert.equal(c.shelters[0].building,'inn')
  assert.equal(d.enabled,false)
  assert.equal(d.id,'copy')
  assert.equal(validate(next).ok,true)
  assert.equal(apply(next,{op:'force.delete',id:'copy'}).forces.groups.length,3)
  assert.deepEqual(provenance(next).recipe,r)
  assert.throws(()=>apply(next,{op:'force.delete',id:'bad'}),/No force/)
  assert.throws(()=>apply(next,{op:'force.edit',id:'a',changes:{seed:1},extra:1}),/unknown/)
  assert.throws(()=>apply(next,{op:'force.edit',id:'a',changes:{id:'b'}}),/Duplicate/)
  assert.throws(()=>apply(next,{op:'force.mirror',id:'a',target:'guard'}),/formations/)
  assert.throws(()=>apply(next,{op:'force.assign',id:'a',vehicle:20}),/route index/)
  assert.throws(()=>apply(next,{op:'force.edit',id:'a',changes:{policy:'garrison'}}),/new group/)
  const fight=apply(next,{op:'battlefield.control',enabled:true})
  const rescue=apply(fight,{op:'battlefield.control',enabled:false})
  assert.deepEqual(rescue.forces,next.forces)
  assert.equal(rescue.battlefield.territory,undefined)
  assert(fight.battlefield.territory)
  assert.deepEqual(fight.battlefield.points,rescue.battlefield.points)
})

test('converting Cinder Lane is opt-in and copies the actual stored settings',()=>{
  const raw=readFileSync(new URL('../ridgeline/missions/cinder-inferno.json',import.meta.url),'utf8')
  const old=open(raw),m=apply(old,{op:'force.import'})
  assert(!old.forces)
  assert.deepEqual(m.battlefield.territory,old.battlefield.territory)
  assert.equal(validate(m).ok,true)
  for(const [i,g] of m.forces.groups.entries()){
    const side=old.battlefield.territory.sides[i]
    for(const key of ['start','cap','wave','interval','reserve','starts','route','replacements','vehicles'])
      assert.deepEqual(g[key],side[key])
    assert.deepEqual(g.gates.map(({x,z})=>({x,z})),side.spawns)
    assert(m.battlefield.vehicles.filter(v=>v.f===i).every(v=>v.force===g.id))
  }
  const revised=apply(m,{op:'force.edit',id:'group-1',changes:{id:'west'}},
    {op:'force.assign',vehicle:0,id:'west'})
  assert(revised.battlefield.vehicles.filter(v=>!v.f).every(v=>v.force==='west'))
  assert.deepEqual(checkMission(revised).forces,revised.forces)
  assert.throws(()=>apply(m,{op:'force.import'}),/already/)
  for(const coop of [false,true]){
    const s=new Mission(m,{coop})
    assert.deepEqual(s.territory.active,[40,40])
    assert.deepEqual(s.territory.reserves,[270,255])
    assert.deepEqual(s.territory.replacements,[18,18])
    assert.equal(s.battlefield.stats.vehicles.deployed,4)
  }
  const sparse=JSON.parse(raw)
  for(const side of sparse.battlefield.territory.sides)for(const key of ['start','cap','wave','interval','reserve','replacements'])
    delete side[key]
  const layer=applyActions(JSON.stringify(sparse),[{op:'force.import'}]).map.forces
  assert.deepEqual(layer.groups.map(g=>[g.start,g.cap,g.wave,g.interval,g.reserve,g.replacements]),[[40,50,10,45,150,4],[40,50,10,45,150,4]])
})

for(const name of ['ashbrook','slate-junction'])test(name+' · fresh generation, controlled walk and normalized import',()=>{
  const m=example(name),r=JSON.parse(source('recipes/'+name))
  assert.equal(editorJSON(produce(r).map),source(name))
  assert(verify(m).ok)
  const result=validate(m)
  assert.equal(result.ok,true)
  assert(result.metrics.coop)
  assert.deepEqual(result.issues.map(i=>i.code),name==='ashbrook'?['force.queue']:[])
  assert.equal(m.deployment.index,0)
  const runtime=cleanMap(JSON.parse(editorJSON(m)))
  assert.deepEqual(m.forces,runtime.forces)
  assert.equal(walk(m,{index:1,coop:true}).ok,true)
  assert.deepEqual(combat(runtime,{seconds:12,fire:'loud'}),combat(m,{seconds:12,fire:'loud'}))
})

test('the mixed mission preserves manual edits on other groups and mobilizes only local sectors',()=>{
  const m=example('ashbrook')
  const edited=apply(m,{op:'force.edit',id:'farm',changes:{interval:7}})
  const result=produce(patch(provenance(edited).recipe,{},['forces.groups.2.reserve=21']),{source:edited})
  assert.deepEqual(result.changed,['forces.bridge'])
  assert.deepEqual(result.map.forces.groups[1],edited.forces.groups[1])
  assert.deepEqual(result.map.forces.groups[3],m.forces.groups[3])
  assert.deepEqual(verify(result.map).differences,['forces.farm'])
  const options={coop:true,seconds:15}
  for(const fire of ['quiet','suppressed','loud']){
    const run=combat(m,{...options,fire})
    assert(run.ok)
    const [green,farm,south,north]=run.groups
    assert.equal(farm.remaining,6)
    assert.equal(farm.awareness,'unaware')
    assert.equal(south.remaining,21)
    assert.equal(north.remaining,24)
    if(fire==='loud'){
      assert(green.remaining<12)
      assert(new Set(run.admissions.filter(e=>e.group==='green').map(e=>e.source)).size>1)
    }else assert.equal(green.remaining,12)
    assert.equal(run.peak<=44,true)
  }
})

test('staged play keeps deployments and Director, but the control clock is independent',()=>{
  const map=example('slate-junction'),options={selection:{index:1,seed:719},coop:true}
  const host=new Mission(map,options),guest=new Mission(map,options),replica=new Replica(guest)
  assert(host.operation&&!host.territory)
  assert(host.battlefield.director)
  assert.equal(host.battlefield.vehicles.length,2)
  assert(map.battlefield.territory)
  for(let t=0;t<23;t++){
    for(let i=0;i<30;i++)host.step(1/30)
    assert(replica.accept(snapshot(host,t)))
    assert.equal(guest.operation.stage,host.operation.stage)
  }
  assert(host.forces.fields.every(p=>p.remaining<p.spec.reserve))
})

test('stage-specific sentries screen delayed arrivals against Bravo and never spend a field reserve',()=>{
  const map=example('ashbrook'),options={selection:{index:1,seed:923},coop:true}
  const host=new Mission(map,options),u=host.guards[1]
  assert(u.waiting)
  assert(!u.force)
  const p=host.players[1],origin={x:p.x,z:p.z},destination={x:u.x,z:u.z}
  Object.assign(p,host.world.safe({x:u.x+3,z:u.z}))
  const delayed=host.operation.posts[1]
  while(host.time<delayed.delay+1.25)host.step(1/30)
  assert(u.waiting&&delayed.due>host.time,'visible arrival did not defer')
  const stock=host.forces.fields.map(p=>p.remaining)
  Object.assign(p,origin)
  for(let i=0;i<60;i++)host.step(1/30)
  assert(u.hp&&!u.waiting)
  assert(dist(u,destination)<1)
  assert.deepEqual(host.forces.fields.map(p=>p.remaining),stock)
})

test('combat diagnoses a delayed support route visible only to Bravo',()=>{
  const map=example('slate-junction')
  for(const v of map.battlefield.vehicles)v.delay=1
  Object.assign(at(map,'alpha'),{x:78.37,z:65.11})
  // Both observation points must be clear of the enemy opening formation.
  for(const [x,z,seen] of [[-60,-175,true],[-92.05,-169.82,false]]){
    Object.assign(at(map,'bravo'),{x,z})
    checkMission(map)
    const run=combat(map,{seconds:3,coop:true})
    assert(run.ok)
    assert.equal(run.deferred.north?.['vehicle observable']??0,seen?1:0)
    assert.equal(run.events.some(e=>e.group==='north'&&e.reason==='vehicle start'),!seen)
    assert.deepEqual(run.groups.map(g=>g.replacements),[2,2])
  }
})
