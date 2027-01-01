import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {checkMission,deploymentWorld,dist,emptyMap,item} from '../src/world.js'
import {configureOperations,editableMap,editorJSON,mapStatus} from '../src/editor-state.js'
import {createOperation,createGoal,createPost,createStage,zone} from '../src/operation-plan.js'
import {advanceOperation} from '../src/operation.js'
import {retryStage} from '../src/checkpoint.js'
import {Mission,EXFIL} from '../src/sim.js'
import {DEFAULT_SQUAD,KITS,seat} from '../src/kits.js'
import {ARMORY} from '../src/arsenal.js'
import {launch,up} from '../src/ballistics.js'

const point=(x,z,radius=0)=>zone({x,z},radius)
const task=(kind,x=0,z=0,seconds=2,params={})=>({...createGoal(emptyMap(),kind),at:point(x,z),seconds,...params})
const stage=(...goals)=>({...createStage(emptyMap()),goals})
const post=(x,z,params={})=>({...createPost({x,z}),...params})
function scenario(stages,params={},objects=[]){
  const map=emptyMap()
  map.items.push(...objects)
  const op={...createOperation(map),posts:[],stages,alpha:point(0,40),bravo:point(10,40),
    exit:point(0,-50),recovery:0,jitter:0,...params}
  configureOperations(map,[op],{index:1,seed:0})
  return map
}
const example=JSON.parse(readFileSync(new URL('../../ghost-studio/examples/iron-junction.json',import.meta.url)))
const deploy=(map,seed=0,coop=false)=>new Mission(map,{selection:{index:1,seed},coop})
const current=sim=>sim.operation.stages[sim.operation.stage].goals
const move=(p,q)=>{p.x=q.x;p.z=q.z}
const tick=(sim,seconds=1)=>{
  for(let i=0;i<Math.round(30*seconds)&&sim.status==='live';i++)sim.step(1/30)
}
// Freeze movement and line of fire only when testing exact rule boundaries.
const rules=(sim,seconds=1)=>{
  for(let i=0;i<Math.round(30*seconds)&&sim.status==='live';i++){
    sim.time+=1/30
    advanceOperation(sim,1/30,EXFIL)
  }
}

test('the classic game and restored author data survive selecting operations and rolling seeds',()=>{
  const raw=structuredClone(example),before=JSON.stringify(raw)
  const file=editableMap(raw),classic=new Mission(file,{selection:{index:0,seed:31}})
  assert.ok(classic.prisoner&&!classic.operation)
  assert.equal(classic.map.version,4)
  assert.equal(classic.guards.length,4)
  assert.deepEqual(classic.map.items,checkMission(raw).items)
  const chosen=new Mission(file)
  assert.ok(!chosen.prisoner&&!chosen.intel)
  assert.equal(chosen.operation.name,'Paper Trail')
  assert.equal(chosen.difficulty,'scout')
  assert.equal(chosen.operation.seed,42)
  assert.equal(chosen.night,false)
  assert.equal(chosen.map.seed,classic.map.seed)
  assert.equal(chosen.map.rooms.length,51)
  assert.equal(JSON.stringify(raw),before)
  assert.deepEqual(JSON.parse(editorJSON(file)),raw)
  assert.ok(!Object.hasOwn(JSON.parse(JSON.stringify(chosen.map)),'operation'))
  const saved=JSON.stringify(chosen.map.operation)
  tick(chosen)
  assert.equal(JSON.stringify(chosen.map.operation),saved)
})

test('ordinary intel play stays separate, without hidden operations or an accidental migration',()=>{
  const raw=JSON.parse(readFileSync(new URL('../../ghost-studio/examples/relay-station.json',import.meta.url)))
  const file=editableMap(raw)
  assert.ok(file.collectIntel)
  configureOperations(file,[createOperation(file,'raid')],{index:0,seed:42})
  const classic=new Mission(file),run=deploy(file)
  assert.equal(classic.intel.length,3)
  assert.equal(classic.operation,undefined)
  assert.ok(run.operation&&!run.intel&&!run.prisoner)
  assert.ok(file.collectIntel)
  configureOperations(file,[],null)
  assert.equal(file.version,4)
  assert.equal(new Mission(file).intel.length,3)
  assert.ok(!file.operations&&!file.deployment)
})

test('untrusted plans are bounded, typed and acyclic, with useful errors for impossible orders',()=>{
  const base=scenario([stage(task('hold')),stage(task('search')),stage(task('extract'))])
  const bad=(edit,pattern)=>{
    const map=structuredClone(base)
    edit(map.operations[0],map)
    assert.throws(()=>checkMission(map),pattern)
  }
  bad((o,m)=>m.deployment.seed=4294967296,/mission seed/)
  bad((o,m)=>m.deployment.index=-1,/mission number/)
  for(const selection of [{index:3,seed:0},{index:0,seed:1.1},{index:1,seed:NaN},null])
    assert.throws(()=>deploymentWorld(base,selection))
  bad((o,m)=>m.operations=Array(9).fill(o),/1–8/)
  bad(o=>o.template='toString',/template/)
  bad(o=>o.opposition='__proto__',/enemy mix/)
  bad(o=>o.brief='two\nlines',/single line/)
  bad(o=>o.name='  ',/name/)
  bad(o=>o.stages[0].when='quiet',/unconditionally/)
  bad(o=>o.stages[1].when='bonus',/earlier optional/)
  bad(o=>o.stages[0].goals[0].optional=true,/required/)
  bad(o=>o.stages[0].goals[0].after=1,/prerequisite/)
  bad(o=>o.support=4,/second pair/)
  bad(o=>o.limit=5,/time limit/)
  bad(o=>o.mist=5,/visibility/)
  bad(o=>o.alpha.radius=41,/radius/)
  bad(o=>o.exit.x=Infinity,/within the map/)
  bad(o=>o.posts=[post(0,-10,{stage:1,trigger:'bonus'})],/optional task/)
  bad(o=>o.posts=Array(21).fill(post(0,0)),/0–20/)
  bad(o=>o.posts=Array(33).fill(post(0,0,{stage:1})),/0–32/)
  bad(o=>o.posts=[post(0,-10,{stage:1,trigger:'secure'})],/Secure objective/)
  bad(o=>o.stages[1].goals[0].holdPoint='yes',/true or false/)
  bad(o=>o.stages[1].goals[0].holdPoint=true,/Secure objective/)
  bad(o=>o.stages[0].goals.push(task('search',8,0,2,{after:1,holdPoint:true})),/Secure objective/)
  bad(o=>o.posts=[post(0,-15,{coop:1})],/true or false/)
  bad(o=>o.stages[1].goals.push(task('hold',14,4,2,{optional:true,after:1})),/stage ends/)
  bad(o=>o.stages[1].goals.push(task('hold',14,4,2,{after:1}),task('hold',14,4,2,{optional:true,after:2})),/stage ends/)
  bad(o=>o.stages[1].goals.unshift(task('search',2,3,2,{optional:true}))&&
    (o.stages[1].goals[1].after=1),/cannot depend/)
  bad(o=>o.stages[2].goals.push(task('extract')),/one extraction/)
  bad(o=>o.stages[1]={...stage(task('hold'),task('search',2,3,2,{after:1})),mode:'any'},/already finish/)
})

function checkpointMap(){
  return scenario([stage(task('secure',0,0,2,{name:'West gate'}),
    task('search',20,0,2,{after:1,holdPoint:true})),stage(task('extract'))],{
    posts:[post(-52,-16,{stage:1,trigger:'secure',delay:1})]})
}

test('a checkpoint search needs a second soldier on foot throughout and a counterattack can interrupt it',()=>{
  const sim=deploy(checkpointMap())
  const p=sim.players[0],cover=sim.friendlies.find(u=>u!==p),enemy=sim.guards[0]
  const [gate,desk]=current(sim)
  move(p,desk)
  assert.match(sim.nextInteraction(0).label,/Secure West gate first/)
  rules(sim,4)
  assert.ok(enemy.waiting)
  move(p,gate)
  rules(sim,2)
  assert.ok(gate.done&&desk.active&&enemy.waiting)
  move(p,desk)
  assert.match(sim.nextInteraction(0).label,/Send a pair/)
  move(cover,gate)
  cover.transport=0
  assert.equal(sim.nextInteraction(0).action,'needHelp')
  cover.transport=null
  sim.interact(0)
  rules(sim,1)
  assert.ok(!enemy.waiting&&desk.elapsed>.99)
  move(enemy,gate)
  rules(sim,.1)
  assert.deepEqual([desk.side,desk.elapsed],[-1,0])
  assert.match(sim.nextInteraction(0).label,/Clear West gate/)
  enemy.hp=0
  sim.interact(0)
  rules(sim,1)
  move(cover,sim.extract)
  rules(sim,.1)
  assert.deepEqual([desk.side,desk.elapsed],[-1,0])
  move(cover,gate)
  sim.interact(0)
  rules(sim,2)
  assert.ok(desk.done&&sim.checkpoint)
  assert.ok(retryStage(sim))
  assert.equal(sim.operation.stage,1)
})

test('Bravo can cover Alpha and a lone survivor can finish after bleed-out at one third speed',()=>{
  for(const coop of [true,false]){
    const sim=deploy(checkpointMap(),0,coop)
    const [gate,desk]=current(sim),[p,bravo]=sim.players
    move(bravo??p,gate)
    rules(sim,2)
    move(p,desk)
    if(!coop){
      for(const ally of sim.friendlies)if(ally!==p)ally.hp=0
      assert.equal(sim.nextInteraction(0).action,'needHelp')
      for(const ally of sim.friendlies)if(ally!==p)ally.dead=true
      assert.match(sim.nextInteraction(0).label,/Copy alone · 6 s/)
    }
    sim.interact(0)
    rules(sim,2)
    assert.equal(desk.done,coop)
    if(!coop)rules(sim,4)
    assert.ok(desk.done)
  }
})

test('both circles, every co-op post and each simultaneous objective are validated before deployment',()=>{
  const base=scenario([stage(task('hold'),task('search',7,1))],{},[item('crate',12,3)])
  const bad=(edit,pattern,marker)=>{
    const map=structuredClone(base)
    edit(map.operations[0])
    const status=mapStatus(map)
    assert.equal(status.ok,false)
    assert.equal(status.operation,1)
    assert.match(status.message,pattern)
    if(marker)assert.equal(status.operationMarker,marker)
  }
  bad(o=>o.alpha.other=point(12,3),/alternate is blocked/,'alpha')
  bad(o=>o.bravo.other=point(0,41),/Separate/,'bravo')
  bad(o=>o.exit.other=point(12,3),/alternate is blocked/,'exit')
  bad(o=>o.posts=[post(10,30,{coop:true})],/16 m/,'p0at')
  bad(o=>o.posts=[post(2,9),post(2.7,8.9)],/1.4 m/,'p1at')
  bad(o=>o.posts=[post(2,9,{to:point(2,9)})],/at least 1 m/,'p0to')
  bad(o=>o.posts=[post(2,9,{to:{...point(1,21),other:point(12,3)},stage:1,coop:true})],/patrol end alternate/,'p0to')
  bad(o=>o.stages[0].goals[1].at.other=point(0,0),/at least 5 m/,'g0-1')
  bad(o=>o.stages[0].goals[0].kind='disable',/truck or carrier/,'g0-0')
  bad(o=>{o.cap=1;o.posts=[post(-7,-9),post(2,9,{coop:true})]},/exceed/)
})

test('narrow lanes cannot strand rolled leaders, patrols or the next timed stage',()=>{
  // The clear strip between these walls is 1.3 m wide, centred between
  // two grid rows. In the middle it has no cell within the search radius.
  const walls=[]
  for(let x=3;x<28;x+=6)for(const z of [-.94,.94])walls.push(item('wall',x,z))
  const file=scenario([stage(task('secure',2,-14))],{alpha:point(-2,0,22),bravo:point(-25,20),limit:300},walls)
  const rolled=deploy(file,6,true)
  assert(rolled.world.clear(point(-2,0),point(12,-.14),.41))
  assert.equal(rolled.world.nav.closest(point(12,-.14)),-1)
  for(const leader of rolled.players)assert(rolled.world.nav.path(leader,current(rolled)[0]).length)
  const guard=scenario([stage(task('secure',2,-14))],{alpha:point(-20,0),bravo:point(-24,0),
    posts:[post(-2,0,{at:point(-2,0,22),to:point(-4,24)})]},walls)
  const sentry=deploy(guard,173,true),{at,to}=sentry.operation.posts[0]
  assert(sentry.world.nav.path(at,to).length)

  const corner=scenario([stage(task('hold',12,0)),stage(task('secure',-14,-14))],
    {alpha:point(-2,0),bravo:point(-6,0),limit:60},walls)
  const run=deploy(corner)
  const [one,two]=run.operation.stages.map(s=>s.goals[0])
  assert(!run.world.nav.reachable(one,two))
  assert(run.world.nav.reachable(one,run.players[0])&&run.world.nav.reachable(run.players[0],two))
  assert(run.operation.limit>=60)
})

test('seeds vary each approved category, sample only usable ground and never change the personal squad',()=>{
  const area=(x,z,r)=>({...point(x,z,r),other:point(-x,-z,r)})
  const file=scenario([stage(task('search',0,0,2,{at:area(32,5,20)}),task('hold',-3,12,1,{at:point(-3,12,26)})),stage(task('extract'))],
    {alpha:area(5,55,20),bravo:area(21,52,28),exit:area(44,31,32),support:2,rally:area(21,26,30),
      time:'random',visibility:0,mist:70,issue:'random',opposition:'random',vehicles:'random',jitter:18,
      posts:[post(0,1,{at:point(0,1,32),to:area(0,26,35)}),post(3,4,{at:point(3,4,23),coop:true}),
        post(-15,0,{at:area(-15,0,20),stage:1,delay:3})]},
    [item('truck',48,-6),item('armor',45,15),item('tent',12,12),item('crate',1,9)])
  const original=structuredClone(file),op=file.operations[0]
  const variety={}
  const vary=(k,v)=>(variety[k]??=new Set()).add(JSON.stringify(v))
  for(const seed of [0,4294967295,...Array.from({length:36},(_,i)=>i+1)]){
    const a=deploy(file,seed,true),b=deploy(file,seed,true)
    const plan=a.operation,w=a.world,leaders=a.players
    assert.deepEqual(a.map,b.map)
    assert.deepEqual(plan,b.operation)
    assert.deepEqual(a.units.map(u=>[u.kit,u.ammo,u.focus]),b.units.map(u=>[u.kit,u.ammo,u.focus]))
    const usable=(k,p,site)=>{
      assert.ok(!w.blocked(p.x,p.z,.41),k)
      assert.ok([site,site.other].some(c=>c&&dist(p,c)<=c.radius+1e-6),k)
      for(const start of leaders)assert.ok(w.nav.reachable(start,p),k)
      vary(k,[p.x,p.z])
    }
    usable('a',leaders[0],op.alpha)
    usable('b',leaders[1],op.bravo)
    assert.ok(dist(...leaders)>=3)
    usable('support',plan.rally,op.rally)
    usable('exit',a.extract,op.exit)
    for(const [j,g] of current(a).entries())usable('task'+j,g,op.stages[0].goals[j].at)
    assert.ok(dist(...current(a))>=5)
    for(const [j,p] of plan.posts.entries()){
      usable('guard'+j,p.at,op.posts[j].at)
      if(!p.stage)for(const leader of leaders)assert.ok(dist(leader,p.at)>=16)
      if(p.to){
        usable('patrol',p.to,op.posts[j].to)
        assert.ok(w.nav.path(p.at,p.to).length)
      }
    }
    assert.ok(dist(a.guards[0],a.guards[1])>=1.4)
    assert.ok(plan.posts[2].delay>=3&&plan.posts[2].delay<=21)
    vary('delay',plan.posts[2].delay)
    vary('weather',plan.visibility)
    vary('night',a.night)
    vary('kit',a.friendlies.map(u=>u.kit))
    vary('force',a.guards.map(g=>g.primary.id))
    vary('motor',a.vehicles.map(o=>o.k))
    const solo=deploy(file,seed)
    assert.equal(solo.guards.length,2)
    assert.deepEqual(solo.operation.posts,plan.posts.filter(p=>p.slot!==1))
    assert.deepEqual(solo.operation.stages,plan.stages)
    assert.equal(solo.night,a.night)
    assert.equal(solo.players[0].kit,DEFAULT_SQUAD[0])
  }
  assert.deepEqual(file,original)
  for(const [key,set] of Object.entries(variety))assert.ok(set.size>1,key+' did not change')
})


test('both leaders can work at once and a broken search, a switch and a loss of contact do not count',()=>{
  const file=scenario([stage(task('search',0,40),task('search',10,40)),
    stage(task('extract'))])
  const sim=deploy(file,7,true)
  const [left,right]=current(sim)
  assert.equal(sim.objective(0),left)
  assert.equal(sim.objective(1),right)
  sim.interact(0)
  assert.equal(sim.nextInteraction(0).action,'busy')
  move(sim.players[1],left)
  assert.equal(sim.nextInteraction(1).action,'busy')
  sim.interact(1)
  assert.equal(left.side,0)
  move(sim.players[1],right)
  sim.interact(1)
  assert.equal(right.side,1)
  tick(sim)
  assert.ok(left.elapsed>.99&&right.elapsed>.99)
  move(sim.players[1],point(16,40))
  sim.switchSoldier(0)
  tick(sim,.1)
  for(const g of [left,right])assert.deepEqual([g.elapsed,g.side,g.done],[0,-1,false])
  for(const [j,g] of [left,right].entries()){
    move(sim.players[j],g)
    sim.interact(j)
  }
  tick(sim,2)
  assert.equal(sim.operation.stage,1)
  assert.ok(sim.saved)
  assert.equal(sim.checkpoint,undefined)
  assert.equal(retryStage(sim),false)
  move(sim.players[0],sim.extract)
  tick(sim,3)
  assert.equal(sim.progress,0)
  move(sim.players[1],sim.extract)
  tick(sim,1)
  move(sim.players[0],point(12,18))
  tick(sim,.1)
  assert.equal(sim.progress,0)
  move(sim.players[0],sim.extract)
  tick(sim,2)
  assert.equal(sim.status,'won')
})

test('a bonus bypasses an objective, quiet and alarm branches are exclusive and skipped enemy arrivals stay inactive',()=>{
  const op=scenario([
    stage(task('search',0,40,2),task('search',8,40,1,{optional:true})),
    {...stage(task('secure',6,6)),when:'missed',visibility:25},
    {...stage(task('hold',0,40)),when:'bonus',visibility:70},
    {...stage(task('survive')),when:'alarm',visibility:85},
    {...stage(task('survive')),when:'quiet',visibility:130},
    {...stage(task('extract')),visibility:0}
  ],{posts:[post(37,0,{stage:2}),post(-37,0,{stage:3,trigger:'bonus'})]})
  const quiet=deploy(op)
  const [primary,bonus]=current(quiet)
  move(quiet.players[0],bonus)
  quiet.interact(0)
  rules(quiet)
  assert.equal(quiet.operation.bonus,1)
  move(quiet.players[0],primary)
  quiet.interact(0)
  rules(quiet,2)
  assert.equal(quiet.operation.stage,2)
  assert.equal(quiet.operation.visibility,70)
  assert.ok(quiet.guards[0].waiting&&!quiet.guards[1].waiting)
  assert.ok(!quiet.operation.posts[0].armed)
  rules(quiet,2)
  assert.equal(quiet.operation.stage,4)
  assert.equal(quiet.operation.visibility,130)
  rules(quiet,2)
  assert.equal(quiet.operation.stage,5)
  assert.equal(quiet.operation.visibility,0)
  assert.equal(quiet.map.environment.visibility,0)
  const loud=deploy(op)
  loud.seen=true
  loud.interact(0)
  rules(loud,2)
  assert.equal(loud.operation.stage,1)
  assert.equal(loud.operation.visibility,25)
  assert.ok(!loud.guards[0].waiting&&loud.guards[1].waiting)
  move(loud.players[0],current(loud)[0])
  rules(loud,2)
  assert.equal(loud.operation.stage,3)
  assert.equal(loud.operation.visibility,85)
  rules(loud,2)
  assert.equal(loud.operation.stage,5)
  assert.equal(loud.operation.bonus,0)
})

test('prerequisites, allies on the point, interruption and alternative victory stop at the correct tick',()=>{
  const sim=deploy(scenario([
    stage(task('search',0,40,1),task('secure',0,40,1,{after:1})),
    {...stage(task('hold',10,10),task('survive',0,0,60)),mode:'any'}
  ],{posts:[post(42,40)]}))
  const [search,secure]=current(sim)
  assert.ok(search.active&&!secure.active)
  rules(sim,1)
  assert.equal(secure.elapsed,0)
  sim.interact(0)
  rules(sim,1)
  assert.ok(search.done&&secure.active)
  assert.equal(secure.elapsed,0)
  move(sim.guards[0],secure)
  rules(sim,1)
  assert.ok(secure.contested&&!secure.done)
  move(sim.guards[0],point(17,0))
  rules(sim,1)
  const [hold,survive]=current(sim)
  move(sim.squads[0][0],hold)
  rules(sim,1)
  move(sim.squads[0][0],point(0,0))
  rules(sim,.1)
  assert.equal(hold.elapsed,0)
  move(sim.squads[0][0],hold)
  move(sim.guards[0],hold)
  rules(sim,2)
  assert.equal(sim.status,'won')
  assert.ok(hold.done&&!survive.done&&!survive.active)
})

test('a ten-second breach loses a required defense only after occupation and resets other defenses',()=>{
  for(const branch of ['required','optional','any']){
    const defense=task('defend',16,-5,30,{optional:branch==='optional'})
    const sim=deploy(scenario([{...stage(defense,task('survive',-25,0,90)),mode:branch==='any'?'any':'all'}],
      {posts:[post(16,-5)]}))
    const [g]=current(sim),leader=sim.players[0],enemy=sim.guards[0]
    rules(sim,12)
    assert.equal(g.breach,0)
    move(enemy,point(32,-5));move(leader,g)
    rules(sim,1)
    move(enemy,g);move(leader,point(32,-5))
    rules(sim,9)
    assert.equal(sim.status,'live')
    move(leader,g)
    rules(sim,1/30)
    assert.equal(g.breach,0)
    move(leader,point(32,-5))
    rules(sim,10)
    if(branch==='required'){
      assert.equal(sim.status,'lost')
      assert.equal(sim.operation.reason,'position')
    }else{
      assert.deepEqual([sim.status,g.breach,g.taken,g.elapsed],['live',0,false,0])
      move(enemy,point(32,-5));move(leader,g)
      rules(sim,30)
      assert.equal(g.done,true)
    }
  }
})

test('enemy arrivals are finite, spaced and gated by recovery, trigger, population and proximity',()=>{
  const sim=deploy(scenario([stage(task('survive',0,0,1)),stage(task('survive',0,0,120))],
    {cap:1,recovery:4,interval:6,support:2,rally:point(32,-28),posts:[
      post(32,-28),post(0,38,{stage:2}),post(-48,-59,{stage:2,trigger:'alarm',delay:1}),
      post(45,2,{stage:2,coop:true})]}))
  assert.equal(sim.guards.length,3)
  assert.equal(sim.friendlies.filter(u=>u.waiting).length,2)
  rules(sim,1)
  assert.ok(sim.squads[0][3].waiting)
  sim.guards[0].hp=0
  sim.seen=true
  rules(sim,3)
  assert.ok(!sim.squads[0][3].waiting)
  assert.ok(sim.guards[1].waiting&&sim.guards[2].waiting)
  rules(sim,1.1)
  assert.ok(sim.guards[1].waiting&&!sim.guards[2].waiting)
  for(const u of sim.friendlies)move(u,point(50,-35))
  rules(sim,2)
  assert.ok(sim.guards[1].waiting)
  sim.guards[2].hp=0
  rules(sim,3)
  assert.ok(sim.guards[1].waiting)
  rules(sim,1)
  assert.ok(!sim.guards[1].waiting&&sim.guards[1].hp>0)
  sim.guards[1].hp=0
  rules(sim,50)
  assert.equal(sim.guards.filter(g=>g.hp>0||g.waiting).length,0)
})

test('scheduled reinforcements join the solo squad only, with two soldiers per leader throughout co-op',()=>{
  const file=scenario([stage(task('survive',0,0,1)),stage(task('survive',0,0,2))],
    {support:2,rally:point(32,-28)})
  const shared=deploy(file,0,true),solo=deploy(file)
  const checkShared=()=>{
    assert.deepEqual(shared.squads.map(squad=>squad.length),[2,2])
    assert.equal(shared.friendlies.length,6)
    assert(shared.friendlies.every(u=>u.hp>0&&!u.waiting))
    assert(!shared.events.some(e=>e.text==='Second pair on the field'))
  }
  checkShared()
  assert.equal(solo.friendlies.filter(u=>u.waiting).length,2)
  tick(shared,1)
  assert.equal(shared.operation.stage,1)
  checkShared()
  tick(shared,2)
  assert.equal(shared.status,'won')
  checkShared()
  tick(solo,1)
  assert.equal(solo.squads[0].length,4)
  assert(solo.squads[0].every(u=>u.hp>0&&!u.waiting))
})

test('time budgets include travel and interactions, victory wins a tie and no reserves count as survivors',()=>{
  const sim=deploy(scenario([stage(task('search',0,-66,180)),stage(task('extract',0,0,35))],{limit:60}))
  assert.ok(sim.operation.limit>250)
  sim.time=sim.operation.limit-1/30
  tick(sim,1/30)
  assert.equal(sim.status,'lost')
  assert.equal(sim.operation.reason,'time')
  const down=deploy(scenario([stage(task('survive'))],{support:0}))
  assert.equal(down.friendlies.filter(u=>u.hp).length,3)
  for(const u of down.friendlies)u.hp=0
  tick(down,.1)
  assert.equal(down.operation.reason,'team')
  const tie=deploy(scenario([stage(task('survive'))],{limit:60}))
  tie.time=58
  tick(tie,2)
  assert.equal(tie.status,'won')
})


test('a needed vehicle stays in the right slot and can be disabled with a rocket or on foot',()=>{
  const map=scenario([stage(task('disable',0,15,3)),stage(task('extract'))],
    {vehicles:'none',issue:'armor'},[item('truck',16,12),item('armor',0,10),item('armor',18,32)])
  const team=['heavy','rifleman','rifleman','rifleman','rifleman']
  const rocket=new Mission(map,{squads:[team]}),p=rocket.players[0]
  assert.deepEqual(team,['heavy','rifleman','rifleman','rifleman','rifleman'])
  assert.equal(p.kit,'heavy')
  assert.equal(rocket.vehicles.length,1)
  const [hull]=rocket.vehicles
  assert.equal(current(rocket)[0].vehicle,0)
  assert.equal(hull.k,'armor')
  const pitch=Math.atan2(rocket.world.height(hull.x,hull.z)+1.2-up(p),dist(p,hull))
  assert.ok(rocket.useTool(0,0,pitch))
  assert.equal(hull.integrity,2)
  tick(rocket,1)
  assert.ok(!hull.integrity&&rocket.world.blocked(hull.x,hull.z))
  assert.equal(rocket.operation.stage,1)
  assert.equal(p.charges,0)
  const foot=deploy(map)
  assert.equal(foot.vehicles[0].integrity,2)
  move(foot.players[0],current(foot)[0])
  foot.interact(0)
  tick(foot,2)
  move(foot.players[0],point(0,28))
  tick(foot)
  assert.equal(foot.vehicles[0].integrity,2)
  assert.equal(current(foot)[0].elapsed,0)
  move(foot.players[0],current(foot)[0])
  foot.interact(0)
  tick(foot,3)
  assert.equal(foot.operation.stage,1)
  assert.equal(foot.vehicles[0].integrity,0)
  assert.equal(foot.stats.shots,0)
})

test('checkpoint restores a complete independent solo state, shared references, kit and random stream',()=>{
  const map=scenario([stage(task('survive')),stage(task('extract'))],
    {support:2,rally:point(25,30),posts:[post(21,-39,{stage:2,delay:5})]},
    [item('armor',14,20)])
  const sim=new Mission(map,{squads:[['rifleman',seat(KITS.engineer,ARMORY.m1014)]]})
  assert.equal(retryStage(sim),false)
  sim.switchSoldier(0)
  const p=sim.players[0]
  p.hp=44;p.ammo=3
  sim.vehicles[0].integrity=1
  sim.stats.revives=2
  sim.teams[0][1].draft[0]=sim.teams[0][0].draft[0]={x:0,z:-22}
  launch(sim,p,0,.05)
  const id=p.id
  rules(sim,2)
  assert.ok(sim.checkpoint)
  const {world,map:deployed,checkpoint}=sim
  assert.ok(!checkpoint.state.world&&!checkpoint.state.map&&!checkpoint.state.checkpoint)
  const random=Array.from({length:5},sim.random)
  for(let i=0;i<2;i++){
    sim.switchSoldier(0)
    for(const u of sim.units){u.hp=0;u.ammo=0}
    sim.rounds[0].group.warned.add(2)
    sim.rounds.pop()
    sim.teams[0][0].draft[0].x=80
    sim.squadRange=45+i
    sim.vehicles[0].integrity=0
    sim.operation.visibility=25
    sim.stats.revives++
    rules(sim)
    assert.equal(sim.status,'lost')
    assert.ok(retryStage(sim))
    assert.equal(sim.time,checkpoint.state.time)
    assert.equal(sim.status,'live')
    assert.equal(sim.operation.visibility,0)
    assert.equal(sim.checkpoint,checkpoint)
    assert.equal(sim.world,world)
    assert.equal(sim.map,deployed)
    assert.equal(sim.stats.revives,2)
    assert.equal(sim.vehicles[0].integrity,1)
    assert.equal(sim.vehicles[0],world.solids.find(o=>o.k==='armor'))
    const restored=sim.players[0]
    assert.equal(restored,sim.units[id])
    assert.equal(restored,sim.rosters[0][id])
    assert.equal(restored,sim.friendlies[id])
    assert.equal(restored.primary,ARMORY.m1014)
    assert.deepEqual([restored.hp,restored.ammo],[44,3])
    assert.equal(sim.rounds.length,8)
    for(const shot of sim.rounds){
      assert.equal(shot.shooter,restored)
      assert.equal(shot.group,sim.rounds[0].group)
      assert.equal(shot.group.warned.size,0)
    }
    assert.equal(sim.squadRange,45+i)
    assert.equal(sim.teams[0][0].draft[0],sim.teams[0][1].draft[0])
    assert.equal(sim.teams[0][0].draft[0].x,0)
    assert.deepEqual(Array.from({length:5},sim.random),random)
  }
  tick(sim,6)
  assert.ok(!sim.guards[0].waiting)
  move(sim.players[0],sim.extract)
  rules(sim,2)
  assert.equal(sim.status,'won')
  assert.equal(retryStage(sim),false)
})

test('all five Iron Junction missions resolve with walkable objectives and patrol routes for solo and shared play',()=>{
  const {operations}=example
  assert.deepEqual(operations.map(o=>o.name),['Paper Trail','Anchor Watch','Cold Iron','Twin Signals','Last Freight'])
  for(let index=1;index<=operations.length;index++)for(const [seed,coop] of [[42,false],[0,true]]){
    const world=deploymentWorld(example,{index,seed},coop)
    const plan=world.map.operation,sim=new Mission(world.map,{world,coop})
    assert.equal(plan.name,operations[index-1].name)
    assert.ok(plan.posts.length<=20)
    assert.equal(sim.guards.length,plan.posts.length)
    assert.equal(sim.guards.filter(g=>g.hp>0).length<=plan.cap,true)
    for(const a of sim.friendlies)assert.ok(!world.blocked(a.x,a.z,.36))
    for(const p of plan.posts)if(p.to)assert.ok(world.nav.path(p.at,p.to).length)
    for(const s of plan.stages)for(const goal of s.goals){
      assert.ok(!world.blocked(goal.x,goal.z,.41))
      if(goal.kind==='disable')assert.ok(dist(sim.vehicles[goal.vehicle],goal)<=12)
      for(const leader of sim.players)assert.ok(world.nav.reachable(leader,goal))
    }
  }
})
