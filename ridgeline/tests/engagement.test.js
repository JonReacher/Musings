import test from 'node:test'
import assert from 'node:assert/strict'
import {infernoMap} from '../src/inferno/map.js'
import {Mission} from '../src/sim.js'
import {advanceRounds,launch} from '../src/ballistics.js'
import {alpine,bearing,dist,emptyMap,item,rng,up} from '../src/world.js'
import {aimPitch} from '../src/trajectory.js'
import {SquadRadio} from '../src/radio.js'
import {identify,updateSync,guardMarker} from '../src/sync.js'
import {Replica,snapshot} from '../src/network.js'
import {DEFAULT_SQUAD_RANGE,normalizeSquadRange} from '../src/engagement.js'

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

test('settled rounds at two distances match Scout, Regular, Veteran, friendly and sync accuracy',()=>{
  for(const [level,chance] of [['scout',.4],['regular',.55],['veteran',.7],['ally',.6],['sync',.6]]){
    const s=field(1,level)
    const ally=s.squads[0][0],g=s.guards[0],friendly=level==='ally'||level==='sync'
    const [u,v]=friendly?[ally,g]:[g,ally]
    for(const d of [6,30]){
      g.z=-d
      let hits=0
      if(!friendly){
        u.yaw=bearing(u,v);u.cool=20
        for(let tick=0;tick<390;tick++){
          s.time+=1/30
          assert(s.engage(u,v,1/30))
        }
      }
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

test('guards fire on exposed leaders and squadmates at 100 and 250 feet on every difficulty',()=>{
  for(const level of ['scout','regular','veteran'])for(const metres of [30.48,76.2]){
    for(const coop of [false,true]){
      const side=+coop,s=field(1,level,coop,5),g=s.guards[0]
      s.players.forEach(p=>s.order(p.side,0,'hold'))
      for(const u of s.friendlies)Object.assign(u,{x:65,z:60})
      const target=coop?s.squads[side][0]:s.players[side]
      Object.assign(target,{x:0,z:0})
      s.inputs[side].crouch=coop
      Object.assign(g,{z:-metres,yaw:Math.PI,heading:Math.PI,home:{x:0,z:-metres}})
      for(let i=0;i<210&&!g.flash;i++)s.step(1/30)
      assert.equal(g.target,target.id)
      assert(s.events.some(e=>e.type==='shot'&&e.id===g.id),level+' at '+metres)
    }
  }
})

test('guards recheck the 250 ft boundary before acquisition and each round',()=>{
  const s=field(),g=s.guards[0],a=s.squads[0][0]
  g.yaw=Math.PI;g.z=-76.21
  s.perceive(g,3)
  assert(!g.sighted)
  g.z=-76.2
  s.perceive(g,4)
  assert.equal(g.target,a.id)
  g.z=-76.21
  assert(!s.engage(g,a,1/30))
  assert(!s.fireAI(g,a))
})

test('Veterans can turn to answer a shot from behind with suppression off',()=>{
  const s=field(1,'veteran'),g=s.guards[0],a=s.squads[0][0]
  g.yaw=0;g.z=-50
  s.perceive(g,1)
  assert(!g.sighted)
  s.aiSuppression='off'
  launch(s,a,.015,aimPitch(a.primary,50,0))
  for(let i=0;i<3;i++)advanceRounds(s,1/30)
  assert.equal(g.hp,60)
  s.perceive(g,1)
  assert(g.sighted&&g.target===a.id)
  assert(s.engage(g,a,1/30))
})

test('battlefield rifles and mounted guns engage across grid cells out to 250 feet',()=>{
  for(const mounted of [false,true]){
    const map=emptyMap()
    map.terrain={...alpine,height:()=>0}
    const {points,bases,waveSeconds}=infernoMap().battlefield
    map.battlefield={points,bases,waveSeconds,squads:1,vehicles:mounted?[
      {kind:'mg',f:1,from:{x:-1,z:0},to:{x:1,z:0},delay:0,respawn:20}
    ]:[]}
    const s=new Mission(map,{coop:true,battleSeed:7,jeeps:false}),b=s.battlefield
    const target=s.squads[1][0],gun=mounted?b.vehicles[0]:b.teams[1][0]
    for(const u of b.units)if(u!==gun)u.hp=0
    for(const u of s.friendlies)Object.assign(u,{x:65,z:65})
    Object.assign(target,{x:75.21,z:0})
    s.players.forEach(p=>s.order(p.side,0,'hold'))
    if(!mounted)Object.assign(gun,{x:-1,z:0,goal:{x:-1,z:0}})
    const fired=()=>s.events.some(e=>mounted?e.event==='vehicle.fire':e.type==='shot'&&e.id===gun.id)
    for(let i=0;i<90;i++)s.step(1/30)
    assert(!fired())
    target.x=75.2
    for(let i=0;i<120&&!fired();i++)s.step(1/30)
    assert(fired(),mounted?'mounted gun':'rifle')
    assert.equal(gun.target,mounted?target:target.id)
  }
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

test('squad sightings never add or renew enemy markers for either commander',()=>{
  for(const kit of ['rifleman','recon']){
    const s=field(2,'regular',true,8,kit),a=s.squads[0][0],[g,h]=s.guards
    const ammo=a.ammo,charges=a.charges
    s.order(0,0,'hold')
    h.known=h.tagged=.1
    assert(s.world.visible(a,g)&&s.world.visible(a,h))
    for(let i=0;i<20;i++)s.step(1/30)
    for(const guard of s.guards){
      assert.equal(guard.known,0)
      assert.equal(guard.tagged,0)
      for(const side of [0,1])assert.equal(guardMarker(s,side,guard),null)
    }
    assert.equal(s.stats.scanTags,0)
    assert(s.sync.every(plan=>!plan.targets.length))
    assert.equal(a.charges,charges)
    assert.equal(a.ammo,ammo)
    s.shoot(0)
    assert.equal(a.ammo,ammo)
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

test('fog bounds recognition, fire, return fire and radio sightings even as weather changes',()=>{
  const s=field(1,'veteran',false,140),g=s.guards[0],a=s.squads[0][0]
  s.map.version=3;s.map.environment={visibility:65}
  for(const u of s.friendlies)if(u!==a)Object.assign(u,{x:66,z:42})
  Object.assign(g,{z:-42,yaw:Math.PI})
  s.perceive(g,4)
  assert(!g.sighted)
  assert(!s.fireAI(g,a))
  assert(!s.fireAI(a,g,null,'head'))
  assert(!new SquadRadio(s,0).step([],0))
  s.damage(a,g,1)
  assert.equal(g.target,null)
  assert(!s.seen&&g.phase==='search')
  assert(g.last.z>g.z&&g.last.x!==a.x)
  s.fogOverride=0
  s.perceive(g,4)
  assert.equal(g.target,a.id)
  assert(s.fireAI(g,a))
  s.fogOverride=65
  assert(!s.engage(g,a,1/30))
  assert.equal(s.squadTarget(a,s.teams[0][0]),null)
  s.fogOverride=null
  s.operation={visibility:120}
  assert(s.engage(g,a,1/30))
  s.operation.visibility=25
  assert(!s.engage(g,a,1/30))
  g.z=-12
  assert(s.engage(g,a,1/30))
})
