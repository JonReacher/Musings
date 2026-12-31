import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {advanceRounds,launch} from '../src/ballistics.js'
import {alpine,bearing,dist,emptyMap,item,rng,up} from '../src/world.js'
import {aimPitch} from '../src/trajectory.js'
import {SquadRadio} from '../src/radio.js'
import {identify,updateSync,guardMarker} from '../src/sync.js'
import {Replica,snapshot} from '../src/network.js'
import {DEFAULT_SQUAD_RANGE,normalizeSquadRange} from '../src/engagement.js'
import {equipGuard} from '../src/kits.js'
import {ARMORY} from '../src/arsenal.js'

function field(n=1,difficulty='regular',coop=false,squadRange,kit='rifleman'){
  const map=emptyMap()
  map.terrain={...alpine,height:()=>0}
  for(let i=0;i<n;i++)map.items.push(item('guard',i*4,-15))
  const s=new Mission(map,{difficulty,coop,jeeps:false,squadRange,squads:[['rifleman',kit]]})
  for(const u of s.friendlies)Object.assign(u,{x:28+u.id*2,z:32,yaw:0})
  Object.assign(s.players[0],{x:-5,z:4,yaw:0})
  Object.assign(s.squads[0][0],{x:0,z:0})
  return s
}

test('real rounds at two distances match Scout, Regular, Veteran, friendly and sync accuracy',()=>{
  for(const [level,chance] of [['scout',.4],['regular',.55],['veteran',.7],['ally',.6],['sync',.6]]){
    const s=field(1,level)
    const ally=s.squads[0][0],g=s.guards[0],friendly=level==='ally'||level==='sync'
    const [u,v]=friendly?[ally,g]:[g,ally]
    for(const d of [6,30]){
      g.z=-d
      let hits=0
      s.random=rng(9471)
      s.damage=(_,target)=>{if(target===v)hits++}
      for(let i=0;i<1000;i++){
        u.cool=0;u.ammo=30
        assert(s.fireAI(u,v,null,level==='sync'?'head':null))
        for(let j=0;j<6&&s.rounds.length;j++)advanceRounds(s,1/30)
        s.rounds.length=0
      }
      assert(Math.abs(hits/1000-chance)<.04,level+' '+d+'m '+hits+' hits')
    }
  }
})

test('100 ft bounds routine fire and callouts, including visibility and trigger-time movement',()=>{
  const s=field(),a=s.squads[0][0],g=s.guards[0],o=s.teams[0][0]
  const radio=new SquadRadio(s,0)
  g.z=-30.49
  assert(!radio.step([],0))
  assert.equal(s.squadTarget(a,o),null)
  o.roe='free'
  assert.equal(s.squadTarget(a,o),null)
  g.z=-30.48
  assert.equal(s.squadTarget(a,o),g)
  assert.equal(radio.step([],.2)?.actor,a)
  a.aimTarget=g.id
  g.z=-30.49
  assert(!s.engage(a,g,1/30,false,null,o))
  assert(!s.rounds.length)
  g.z=-16
  s.world.visible=()=>false
  assert(!new SquadRadio(s,0).step([],1))
})

test('only the attacked squad may reply at distance, even after a miss, and permission expires',()=>{
  const s=field(2,'veteran',true),[g,h]=s.guards
  const a=s.squads[0][0],b=s.squads[1][0]
  Object.assign(b,{x:3,z:1});g.z=h.z=-40
  g.phase=h.phase='engage'
  s.random=()=>.99
  assert(s.fireAI(g,s.players[0]))
  assert.equal(s.squadTarget(a,s.teams[0][0]),g)
  assert.equal(s.squadTarget(b,s.teams[1][0]),null)
  s.time=7.01
  assert.equal(s.squadTarget(a,s.teams[0][0]),null)
})

test('Veterans wait beyond 150 ft except for recon or a shot passing them with suppression off',()=>{
  const s=field(1,'veteran'),g=s.guards[0],a=s.squads[0][0]
  g.yaw=Math.PI;g.lookout=true;g.z=-45.73
  s.perceive(g,1)
  assert(!g.sighted)
  g.z=-45.72
  s.perceive(g,1)
  assert(g.sighted)
  g.z=-50
  assert(!s.engage(g,a,1/30))
  equipGuard(g,ARMORY.svd)
  s.perceive(g,1)
  assert(g.sighted)
  equipGuard(g,ARMORY.ak47)
  s.aiSuppression='off'
  launch(s,a,.015,aimPitch(a.primary,50,0))
  for(let i=0;i<3;i++)advanceRounds(s,1/30)
  assert.equal(g.hp,60)
  s.perceive(g,1)
  assert(g.sighted&&g.target===a.id)
  assert(s.engage(g,a,1/30))
})

test('the chosen skill range governs routine fire, callouts and the guest snapshot',()=>{
  assert.equal(normalizeSquadRange(NaN),DEFAULT_SQUAD_RANGE)
  assert.equal(normalizeSquadRange(-1),5)
  assert.equal(normalizeSquadRange(1e6),150)
  for(const range of [8,48,90]){
    const s=field(1,'regular',true,range),a=s.squads[0][0],g=s.guards[0],o=s.teams[0][0]
    assert(s.order(0,1,'free'))
    g.z=-range-.1
    assert(!s.squadTarget(a,o))
    assert(!new SquadRadio(s,0).step([],0))
    g.z=-range
    assert.equal(s.squadTarget(a,o),g)
    assert.equal(new SquadRadio(s,0).step([],0)?.actor,a)
    a.aimTarget=g.id
    assert(s.engage(a,g,1/30,false,null,o))
    assert(s.rounds.some(r=>r.shooter===a))
    const copy=field(1,'regular',true)
    assert(new Replica(copy).accept(snapshot(s,0)))
    assert.equal(copy.squadRange,range)
  }
})

test('a numbered sync shot reaches past the normal skill range under either fire rule',()=>{
  for(const cmd of ['silent','free']){
    const s=field(1,'regular',false,8),a=s.squads[0][0],g=s.guards[0]
    g.z=-40
    assert(s.order(0,1,cmd))
    assert(identify(s,0,1,g))
    assert(!s.rounds.length)
    s.shoot(0)
    assert(s.rounds.some(r=>r.shooter===a))
  }
})

test('extending skill range also lets a numbered rifle take a normally available shot',()=>{
  const s=field(1,'regular',false,90),a=s.squads[0][0],g=s.guards[0]
  g.z=-90
  assert(s.order(0,1,'free'))
  assert.equal(s.squadTarget(a,s.teams[0][0]),g)
  assert(identify(s,0,1,g))
  assert.equal(s.sync[0].assignments[0],1)
  s.shoot(0)
  assert(s.rounds.some(r=>r.shooter===a))
})

test('a visible numbered target beyond rifle range gets attention from its selected group',()=>{
  const s=field(1,'regular',true),[a,b]=s.squads[0],g=s.guards[0]
  Object.assign(b,{x:3,z:0})
  g.z=-90
  assert(identify(s,0,1,g))
  assert.deepEqual(s.sync[0].assignments,[0,0])
  assert(!s.squadTarget(a,s.teams[0][0]))
  assert.equal(a.attention,g.id)
  assert(!s.squadTarget(b,s.teams[0][1]))
  assert.equal(b.attention,null)
})

test('only Recon specialists automatically tag sightings, without charges or numbered targets',()=>{
  for(const kit of ['rifleman','recon']){
    const s=field(2,'regular',false,8,kit),a=s.squads[0][0],[g,h]=s.guards
    const ammo=a.ammo,charges=a.charges
    s.order(0,0,'hold')
    h.z=-101
    for(let i=0;i<20;i++)s.step(1/30)
    assert.deepEqual(guardMarker(s,0,g),kit==='recon'?{number:0}:null)
    assert(!guardMarker(s,0,h))
    assert.equal(s.stats.scanTags,kit==='recon'?1:0)
    assert.equal(s.sync[0].targets.length,0)
    assert.equal(a.charges,charges)
    assert.equal(a.ammo,ammo)
    s.shoot(0)
    assert.equal(a.ammo,ammo)
    if(kit==='recon'){
      s.world.visible=()=>false
      g.known=g.tagged=.1
      for(let i=0;i<10;i++)s.step(1/30)
      assert(!guardMarker(s,0,g))
      a.hp=0
      s.world.visible=()=>true
      for(let i=0;i<10;i++)s.step(1/30)
      assert(!guardMarker(s,0,g))
    }
  }
})

test('the third mark and the player’s reticle reservation survive a co-op snapshot',()=>{
  const s=field(5,'regular',true),copy=field(5,'regular',true)
  for(const g of s.guards)identify(s,0,0,g)
  const p=s.players[0],g=s.guards[2]
  p.yaw=bearing(p,g);p.pitch=Math.atan2(up(g)-up(p),dist(p,g))
  updateSync(s,0)
  assert.equal(s.sync[0].targets.length,3)
  assert.equal(s.sync[0].player,3)
  assert(new Replica(copy).accept(snapshot(s,0)))
  assert.deepEqual(copy.sync,s.sync)
})

test('patrol issue reserves a few separated sniper positions for open lanes',()=>{
  function deploy(bound,count,spacing,z){
    const map=emptyMap()
    map.terrain={...alpine,bound,height:()=>0}
    for(let i=0;i<count;i++)map.items.push(item('guard',(i-(count-1)/2)*spacing,z))
    return new Mission(map,{jeeps:false}).guards
  }
  const snipers=guards=>guards.filter(g=>g.kit==='recon')
  const compact=deploy(65,16,6,10),open=deploy(260,16,8,10)
  assert.equal(snipers(compact).length,0)
  assert(compact.filter(g=>g.primary.id==='aks').length>open.filter(g=>g.primary.id==='aks').length)
  assert.equal(snipers(deploy(260,4,8,10)).length,0)
  assert.equal(snipers(deploy(80,16,6,-70)).length,0,'posts face the map edge')
  assert.equal(snipers(deploy(260,16,2,10)).length,1,'posts too close for separate nests')
  const pair=snipers(open)
  assert.equal(pair.length,2)
  assert(dist(...pair)>=75)
})
