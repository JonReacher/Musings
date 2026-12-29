// Optional field checks. Run node ghost-studio/check-operations.mjs when
// changing templates, buildings, route checks or seeded deployment.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {at,dist,deploymentWorld} from '../ridgeline/src/world.js'
import {configureOperations,editableMap,editorJSON} from '../ridgeline/src/editor-state.js'
import {templates,createOperation} from '../ridgeline/src/operation-plan.js'
import {Mission} from '../ridgeline/src/sim.js'

const dir=new URL('./examples/',import.meta.url)
const read=name=>JSON.parse(readFileSync(new URL(name,dir)))
let deployments=0,templatesChecked=0,routes=0
function check(map,index,seed,coop){
  const label=map.name+' / '+map.operations[index-1].name+' / '+seed+(coop?' shared':' solo')
  const source=map.operations[index-1]
  const world=deploymentWorld(map,{index,seed},coop)
  const {operation:op}=world.map
  const sim=new Mission(world.map,{world,coop})
  const leaders=[at(world.map,'alpha'),at(world.map,'bravo')]
  const fits=(p,area)=>dist(p,area)<=area.radius+1e-6||area.other&&dist(p,area.other)<=area.other.radius+1e-6
  function route(a,b){
    assert(world.nav.reachable(a,b),label+' has no route from '+a.x+','+a.z+' to '+b.x+','+b.z)
    routes++
  }
  function point(p,area){
    assert(fits(p,area),label+' outside region')
    assert(!world.blocked(p.x,p.z,.41),label+' blocked at '+p.x+','+p.z)
    for(const a of leaders)route(a,p)
  }
  assert.equal(op.name,source.name)
  assert.equal(op.seed,seed)
  point(leaders[0],source.alpha)
  point(leaders[1],source.bravo)
  assert(dist(...leaders)>=3,label)
  point(sim.extract,source.exit)
  if(op.support>1)point(op.rally,source.rally)
  assert.equal(op.posts.length,source.posts.filter(p=>coop||!p.coop).length,label)
  assert.equal(sim.guards.length,op.posts.length,label)
  assert(sim.guards.filter(g=>g.hp>0).length<=op.cap,label)
  for(const unit of sim.friendlies)assert(!world.blocked(unit.x,unit.z,.36),label)
  for(const [i,p] of op.posts.entries()){
    const post=source.posts[p.slot]
    point(p.at,post.at)
    if(!p.stage){
      for(const a of leaders)assert(dist(a,p.at)>=16-1e-6,label)
      for(let j=0;j<i;j++)if(!op.posts[j].stage)assert(dist(p.at,op.posts[j].at)>=1.4-1e-6,label)
    }
    if(p.to){
      point(p.to,post.to)
      assert(dist(p.at,p.to)>=1-1e-6,label)
      route(p.at,p.to)
    }
  }
  let from=leaders[0]
  for(const [j,stage] of op.stages.entries())for(const [i,g] of stage.goals.entries()){
    point(g,g.kind==='extract'?source.exit:source.stages[j].goals[i].at)
    if(g.kind==='disable')assert(dist(g,sim.vehicles[g.vehicle])<=12,label)
    if(g.kind==='survive')continue
    // Verify the path used by a squad following the objectives in order.
    assert(world.nav.path(from,g).length||dist(from,g)<=1,label+' cannot walk to '+g.name)
    from=g
  }
  deployments++
  return op
}

for(const file of readdirSync(dir).filter(s=>s.endsWith('.json'))){
  const raw=read(file)
  for(const template of Object.keys(templates)){
    const map=editableMap(raw)
    configureOperations(map,[createOperation(map,template)],{index:1,seed:42})
    if(template==='sabotage'&&!map.items.some(o=>o.k==='armor'||o.k==='truck')){
      assert.throws(()=>deploymentWorld(map),/truck or carrier/)
      continue
    }
    check(map,1,0,false)
    check(map,1,42,true)
    check(map,1,4294967295,false)
    templatesChecked++
  }
  console.log(raw.name,'templates passed')
}
const field=editableMap(read('iron-junction.json')),file=editorJSON(field)
const seeds=[0,1,42,4294967295,...Array.from({length:124},(_,i)=>Math.imul(2654435761,i+2)>>>0)]
assert.equal(new Set(seeds).size,128)
for(let index=1;index<=field.operations.length;index++){
  const patrols=new Set()
  for(const seed of seeds){
    const solo=check(field,index,seed,false),shared=check(field,index,seed,true)
    assert.deepEqual(solo.stages,shared.stages)
    assert.equal(solo.issue,shared.issue)
    patrols.add(JSON.stringify(solo.posts.map(p=>[p.at,p.to,p.delay])))
  }
  assert(patrols.size>1)
  console.log(field.operations[index-1].name,seeds.length,'seeds,',patrols.size,'different post and arrival layouts')
}
assert.equal(editorJSON(field),file)
console.log(templatesChecked,'map/template pairs,',deployments,'deployments and',routes,'route checks passed.')
