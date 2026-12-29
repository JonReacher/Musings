import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {Mission,neutral,acquire,aimRay,up,eye} from '../src/sim.js'
import {item,pos,height,diff,dist,bearing,emptyMap,World} from '../src/world.js'
import {launch,advanceRounds} from '../src/ballistics.js'
import {trajectoryAt} from '../src/trajectory.js'
import {weaponFor} from '../src/kits.js'
import {MAX_HP} from '../src/combat.js'
import {coverSpot} from '../src/tactics.js'

const dt=1/30
function field(...items){
  const m=emptyMap()
  m.items.push(...items)
  const s=new Mission(m)
  s.order(0,0,'hold');s.order(0,0,'silent')
  return s
}
function aim(p,q,h){
  p.yaw=bearing(p,q)
  p.pitch=Math.atan2(height(q.x,q.z)+h-up(p),dist(p,q))
}

test('Crate gaps, stacked cover and exposed shoulders use the line through the reticle',()=>{
  for(const [x,target,clear] of [[.55,.55,true],[-.55,-.55,false],[.23,-.08,true]]){
    const s=field(item('crate',0,0),item('guard',target,-4))
    const g=s.guards[0],p=s.players[0]
    Object.assign(p,pos(x,4))
    aim(p,pos(x,-4),.98)
    assert(!s.world.clear(p,g),'the stack still blocks walking')
    assert.equal(!!acquire(s,p),clear)
    if(x!==target)assert(!s.world.visible(p,g,eye(p),.98),'centre hidden by the stack')
    const r=aimRay(s.world,p)
    if(!clear){
      // A pitched stack moves the hit along the ray. It should still
      // strike the front slat, 73 cm from the stack's local origin.
      const hit=new Vector3(r.x,r.y,r.z).applyMatrix4(s.world.solids[0].matrix.clone().invert())
      assert(Math.abs(hit.z-.73)<1e-5)
    }
    s.random=()=>.5
    s.shoot(0)
    assert.equal(g.hp,MAX_HP)
    assert.equal(s.rounds.length,1)
    advanceRounds(s,dt)
    assert.equal(g.hp,clear?22:MAX_HP)
    assert.equal(s.stats.hits,Number(clear))
    assert.equal(s.events.filter(e=>e.type==='impact').length,1)
  }
})

test('Rotated props, wall caps, rail gaps, truck bed, tapered trunks and roof pitches match their profiles',()=>{
  const y=height(0,0)
  for(const [k,x,h,clear] of [['wall',0,1.53,true],['wall',0,1.47,false],
    ['fence',.5,.7,true],['fence',.5,.88,false],['fence',0,.7,false],
    ['truck',0,.34,true],['truck',0,.65,false],['fir',.29,3.5,true],['fir',.09,3.5,false],
    ['cabin',3.3,5.4,true],['cabin',0,5.4,false],['bush',0,1,true]]){
    const w=new World({items:[item(k,0,0)]})
    assert.equal(w.trace(pos(x,5),pos(x,-5),y+h,y+h)>1,clear,k+' at '+h)
  }
  const w=new World({items:[item('crate',0,0,1,1.5)]})
  assert(w.trace(pos(4,.85),pos(-4,.85),y+1.4,y+1.4)>1)
  assert(w.trace(pos(4,-.85),pos(-4,-.85),y+1.4,y+1.4)<1)
  // A downward shot can enter above the lid, then strike the top.
  const top=w.trace(pos(0,-.85),pos(0,-.85),y+4,y)
  assert(top>.45&&top<.5)
  const ground=new World(emptyMap()).trace(pos(0,0),pos(0,0),y+1,y-1)
  assert(Math.abs(ground-.5)<1e-6)
})

test('Rifle travel, drop, moving targets and swept wall impacts share one physical path',()=>{
  function fire(range,lead=0,wall=false){
    const obstacles=wall?[item('wall',0,1)]:[]
    const s=field(item('guard',0,-range/2),...obstacles)
    const g=s.guards[0],p=s.players[0]
    Object.assign(p,pos(0,range/2))
    aim(p,pos(lead,g.z),1.12)
    launch(s,p,p.yaw,p.pitch)
    const ticks=Math.ceil(trajectoryAt(weaponFor(p),range).time/dt)
    for(let i=0;i<ticks;i++){
      assert.equal(g.hp,MAX_HP)
      assert.equal(s.rounds.length,1)
      g.previous=pos(g.x,g.z);g.x+=4*dt
      advanceRounds(s,dt)
    }
    for(let i=0;i<12;i++)advanceRounds(s,dt)
    assert.equal(s.rounds.length,0)
    assert.equal(s.events.filter(e=>e.type==='impact').length,1)
    return s.stats.hits
  }
  assert.equal(fire(25),1)
  assert.equal(fire(100),0)
  assert.equal(fire(100,.5),1)
  assert.equal(fire(25,0,true),0)
})

test('A round hits the nearest soldier once, leaves the scout safe and keeps its original shooter after a switch',()=>{
  const s=field(item('guard',0,-7),item('guard',0,-2))
  const p=s.players[0],a=s.squads[0][0]
  Object.assign(p,pos(0,6))
  Object.assign(a,pos(0,3),{crouch:false})
  Object.assign(s.prisoner,pos(0,1))
  aim(p,s.guards[1],1.13)
  launch(s,p,p.yaw,p.pitch)
  assert.ok(s.switchSoldier(0,a.id))
  advanceRounds(s,dt);advanceRounds(s,dt)
  assert.deepEqual(s.guards.map(g=>g.hp),[MAX_HP,MAX_HP])
  assert(a.hp<MAX_HP)
  assert.equal(s.stats.hits,0)
  assert.equal(s.events.filter(e=>e.type==='damage').length,1)
  Object.assign(a,pos(5,3))
  assert.ok(s.switchSoldier(0,p.id))
  launch(s,p,p.yaw,p.pitch)
  s.switchSoldier(0,s.squads[0][1].id)
  advanceRounds(s,dt)
  assert.deepEqual(s.guards.map(g=>g.hp),[MAX_HP,13])
  assert.equal(s.prisoner.hp,MAX_HP)
  assert.equal(s.stats.hits,1)
})

test('An engaged guard must turn, reacquire, and settle after switching targets or losing sight',()=>{
  const s=field(item('guard',0,0),item('wall',-5,0,1))
  const g=s.guards[0],p=s.players[0],first=s.squads[0][0]
  Object.assign(first,pos(0,-12))
  Object.assign(p,pos(12,-9))
  g.cool=0;g.phase='engage';g.target=first.id;g.sighted=true;g.noticed=.23
  g.aimTarget=first.id;g.aim=true;g.settle=0
  s.alarm(g,p)
  let ticks=0
  while(!g.flash&&ticks++<60){
    const yaw=g.yaw
    s.guardAI(g,dt)
    assert(Math.abs(diff(yaw,g.yaw))<=Math.PI/45+1e-9)
  }
  assert(ticks>=28&&ticks<=42)
  assert(Math.abs(diff(g.yaw,bearing(g,p)))<.01)
  g.cool=0;g.flash=0
  Object.assign(p,pos(-9,0))
  s.guardAI(g,dt)
  assert(!g.flash&&!g.aim)
  assert.equal(g.aimTarget,null)
  Object.assign(p,pos(12,-9))
  s.alarm(g,p);g.sighted=true
  s.guardAI(g,dt)
  assert(!g.flash&&g.settle>.5)
})

test('Patrols glance off the path, stop, scan and reverse. A sentry stays on post',()=>{
  const s=field({...item('patrol',0,-4),to:pos(0,-9)},item('guard',10,-4))
  const [g,h]=s.guards
  let glanced=false,waiting=false,reversed=false,scanned=false
  for(let i=0;i<330;i++){
    s.step(dt)
    if(g.patrolOut&&g.moving>1&&Math.abs(g.yaw)>.12)glanced=true
    if(g.wait>0&&!g.moving)waiting=true
    if(!g.patrolOut&&g.moving>1)reversed=true
    if(Math.abs(h.yaw)>.26)scanned=true
  }
  assert(glanced&&waiting&&reversed&&scanned)
  assert.equal(dist(h,h.home),0)
})

test('Under fire a guard moves into real cover, ducks, then peeks and aims again',()=>{
  const s=field(item('guard',3.6,-1.5,2),item('wall',0,0))
  const g=s.guards[0],p=s.players[0]
  Object.assign(p,pos(1,10))
  assert(s.world.visible(g,p))
  const spot=coverSpot(s,g,p)
  assert(spot&&!s.world.visible(p,spot,eye(p),1.05))
  s.damage(p,g,1)
  let ducked=false,peeked=false
  for(let i=0;i<100;i++){
    s.step(dt)
    if(g.shelter?.phase==='duck'){
      assert(!s.world.visible(p,g,eye(p),eye(g)))
      assert(!g.aim&&!g.flash)
      ducked=true
    }
    if(ducked&&g.shelter?.phase==='peek'&&g.aim)peeked=true
  }
  assert(ducked&&peeked)
  assert(s.events.some(e=>e.type==='shot'&&e.id===g.id))
})

test('A near miss can move a follower to cover. Hold, Watch and directed moves take priority',()=>{
  const s=field(item('guard',1,10),item('wall',0,0))
  const p=s.players[0],g=s.guards[0],a=s.squads[0][0]
  Object.assign(p,pos(3,-1));Object.assign(a,pos(3.6,-1.5))
  s.order(0,1,'follow')
  aim(g,pos(4.5,-1.5),1.1)
  launch(s,g,g.yaw,g.pitch);advanceRounds(s,dt)
  assert(a.stress>0&&a.hp===MAX_HP)
  s.squadAI(0,dt,true)
  assert(a.shelter)
  for(const cmd of ['hold','watch','move','slip','push']){
    const goal=pos(8,-4)
    s.inputs[0]={...neutral(),crouch:true}
    p.crouch=true
    s.order(0,1,cmd,goal)
    a.stress=1;a.threat=g
    const before=pos(a.x,a.z)
    s.squadAI(0,dt,true)
    assert(!a.shelter)
    assert.equal(dist(a,before)>0,!['hold','watch'].includes(cmd))
    if(cmd==='push')assert(!a.crouch&&s.teams[0][0].roe==='free')
    if(cmd==='slip')assert(a.crouch&&s.teams[0][0].roe==='hold')
  }
})
