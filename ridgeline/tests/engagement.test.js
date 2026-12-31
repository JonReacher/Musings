import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {advanceRounds,launch} from '../src/ballistics.js'
import {alpine,bearing,dist,emptyMap,item,rng,up} from '../src/world.js'
import {aimPitch} from '../src/trajectory.js'
import {SquadRadio} from '../src/radio.js'
import {identify,updateSync} from '../src/sync.js'
import {Replica,snapshot} from '../src/network.js'
import {equipGuard} from '../src/kits.js'
import {ARMORY} from '../src/arsenal.js'

function field(n=1,difficulty='regular',coop=false){
  const map=emptyMap()
  map.terrain={...alpine,height:()=>0}
  for(let i=0;i<n;i++)map.items.push(item('guard',i*4,-15))
  const s=new Mission(map,{difficulty,coop,jeeps:false})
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

test('focus, suppress, assault and a numbered sync shot reach past 100 ft',()=>{
  for(const cmd of ['focus','suppress','push','identify']){
    const s=field(),a=s.squads[0][0],g=s.guards[0],o=s.teams[0][0]
    g.z=-40
    if(cmd==='identify'){
      assert(identify(s,0,1,g))
      assert(!s.rounds.length)
      s.shoot(0)
    }else{
      assert(s.order(0,1,cmd,g))
      assert.equal(s.squadTarget(a,o),g)
      a.aimTarget=g.id
      s.engage(a,g,.1,true,null,o)
    }
    assert(s.rounds.some(r=>r.shooter===a),cmd)
  }
})

test('passive sightings create IDs, require a real shot and do not immediately re-arm',()=>{
  const s=field(2),p=s.players[0],a=s.squads[0][0]
  s.order(0,0,'hold')
  for(let i=0;i<22;i++)s.step(1/30)
  assert(s.sync[0].targets.every(t=>t.auto))
  assert.equal(s.sync[0].targets.length,2)
  assert.equal(a.ammo,30)
  const g=s.guards[0]
  p.yaw=bearing(p,g);p.pitch=Math.atan2(up(g)-up(p),dist(p,g))
  s.shoot(0)
  assert.equal(a.ammo,29)
  assert.equal(s.sync[0].targets.length,0)
  for(let i=0;i<15;i++)s.step(1/30)
  assert.equal(s.sync[0].targets.length,0)
})

test('the third mark and the player’s reticle reservation survive a co-op snapshot',()=>{
  const s=field(5,'regular',true),copy=field(5,'regular',true)
  for(const g of s.guards)s.order(0,0,'mark',g)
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
