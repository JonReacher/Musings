import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission,neutral,up} from '../src/sim.js'
import {sightAngles} from '../src/handling.js'
import {ARMORY} from '../src/arsenal.js'
import {launch,advanceRounds} from '../src/ballistics.js'
import {emptyMap,item} from '../src/world.js'
import {snapshot,Replica} from '../src/network.js'
import {clearPressure,recoverPressure,setSuppression,suppressPasses} from '../src/suppression.js'

const close=(a,b,tolerance=1e-8)=>assert(Math.abs(a-b)<tolerance,a+' != '+b)
const dt=1/30
function field(options={}){
  const map=emptyMap()
  map.items.push(item('guard',0,-12))
  return new Mission(map,options)
}
function pass(s,u,d=.55,above=0,round=null){
  const y=up(u)+above
  const from={x:u.x+d,y,z:u.z-10},to={...from,z:u.z+10}
  const shot=round??{shooter:u.side===2?s.players[0]:s.guards[0],start:from}
  suppressPasses(s,[u],shot,from,to,null)
  return shot
}

test('both face bands include their exact 3D boundaries on leaders, allies and guards',()=>{
  const s=field()
  assert.equal(s.humanSuppression,'full')
  assert.equal(s.aiSuppression,'full')
  for(const u of [s.players[0],s.squads[0][0],s.guards[0]]){
    for(const crouch of [false,true]){
      u.crouch=crouch
      for(const [distance,above,amount] of [[.6096,0,1],[.60961,0,.5],[0,.6096,1],[.5,.5,.5],[1.8288,0,.5],[1.82881,0,0],[1.6,1,0],[0,1.83,0]]){
        clearPressure(u)
        pass(s,u,distance,above)
        close(u.suppression,amount/3)
      }
    }
  }
})

test('a stopped round and an intervening solid cannot transmit pressure through cover',()=>{
  const s=field(),p=s.players[0]
  const start={x:p.x+.5,z:p.z-4,y:up(p)}
  const shot={start,shooter:s.guards[0]}
  suppressPasses(s,[p],shot,start,{...start,z:p.z-.2},null)
  assert.equal(p.suppression,0)
  suppressPasses(s,[p],shot,start,{...start,z:p.z+1},p)
  assert.equal(p.suppression,0)
  const trace=s.world.trace.bind(s.world)
  s.world.trace=()=>.1
  pass(s,p)
  assert.equal(p.suppression,0)
  s.world.trace=trace
  pass(s,p)
  assert(p.suppression>0)
})

test('a real hostile round counted once across substeps, with no friendly or phantom end-of-ray penalty',()=>{
  const s=field(),p=s.players[0],g=s.guards[0]
  Object.assign(p,{x:0,z:0})
  Object.assign(g,{x:.54,z:10})
  launch(s,g,0,Math.atan2(up(p)-up(g),10))
  for(let i=0;i<15;i++)advanceRounds(s,1/240)
  close(p.suppression,1/3)
  assert.equal(p.hp,60)
  const ally=s.squads[0][0]
  Object.assign(ally,{x:-.53,z:10})
  launch(s,ally,0,Math.atan2(up(p)-up(ally),10))
  for(let i=0;i<15;i++)advanceRounds(s,1/240)
  close(p.suppression,1/3)
})

test('use the closest pellet once per shell, or one contribution each from multiple bullets',()=>{
  const s=field(),u=s.guards[0],group={}
  const shot=pass(s,u,1.2,0,{group,shooter:s.players[0],start:s.players[0]})
  pass(s,u,.46,0,{...shot});pass(s,u,.42,0,{...shot});pass(s,u,1.2,0,shot)
  close(u.suppression,1/3)
  const next=pass(s,u)
  pass(s,u,.5,0,next)
  close(u.suppression,2/3)
  for(let i=0;i<10;i++)pass(s,u)
  close(u.suppression,1)
  recoverPressure(s,u,.3)
  close(u.suppression,1)
  recoverPressure(s,u,.745)
  close(u.suppression,.5)
  recoverPressure(s,u,1)
  assert.equal(u.suppression,0)
})

test('suppressed AI loses precision progressively, independent of human intensity',()=>{
  const s=field(),p=s.players[0],g=s.guards[0]
  s.random=()=>.95
  const angle=()=>{
    g.cool=0
    s.fireAI(g,p)
    return s.events.filter(e=>e.type==='shot').at(-1).yaw
  }
  const clean=angle()
  pass(s,g)
  const once=angle()
  pass(s,g);pass(s,g)
  const triple=angle()
  assert(triple>once&&once>clean)
  close(triple-clean,(once-clean)*3)
  setSuppression(s,'off','half')
  for(let i=0;i<16;i++){pass(s,g);pass(s,p)}
  close(g.suppression,.5)
  close((angle()-clean)*2,triple-clean)
  assert.equal(p.suppression,0)
  setSuppression(s,'half','off')
  for(let i=0;i<16;i++){pass(s,g);pass(s,p)}
  close(angle(),clean)
  assert.equal(g.stress,0)
  assert.equal(g.suppression,0)
  close(p.suppression,.5)
  setSuppression(s,'bad',undefined)
  assert.equal(s.humanSuppression,'full')
  assert.equal(s.aiSuppression,'full')
})

test('the sight, projectile and corrected guest agree during suppression, including reconnect and handoff',()=>{
  const s=field({coop:true,humanSuppression:'half',aiSuppression:'full'}),p=s.players[1]
  p.aim=true;p.sightTime=4
  const before=sightAngles(p)
  pass(s,p);pass(s,p)
  const after=sightAngles(p)
  assert(Math.hypot(before.yaw-after.yaw,before.pitch-after.pitch)>.0008)
  const r=new Replica(field({coop:true}))
  assert(r.accept(snapshot(s,0)))
  const q=r.sim.players[1]
  assert.equal(r.sim.humanSuppression,'half')
  close(q.suppression,p.suppression,.00001)
  close(sightAngles(q).pitch,after.pitch,.00051)
  s.random=()=>.5
  s.shoot(1)
  const {velocity:v,weapon}=s.rounds[0]
  close(Math.asin(v.y/weapon.speed)-weapon.zeroAngle,after.pitch)
  close(Math.atan2(v.x,-v.z),after.yaw)
  const next=s.squads[1][0]
  pass(s,next)
  s.switchSoldier(1,next.id)
  close(p.suppression,2/3)
  close(next.suppression,1/6)
  s.inputs[1]=neutral()
  s.damage(s.guards[0],next,60)
  close(next.suppression,0)
})

test('sync fire retains its settled precision bonus but is still affected by recent hostile volume',()=>{
  const s=field(),u=s.squads[0][0],target=s.guards[0]
  Object.assign(u,{x:0,z:2})
  s.random=()=>1
  const shot=sync=>{
    u.cool=0
    assert(s.fireAI(u,target,null,sync?'head':null))
    return s.events.filter(e=>e.type==='shot').at(-1).yaw
  }
  const steady=shot(true),normal=shot(false)
  pass(s,u,.45)
  const first=shot(true)
  pass(s,u,.45);pass(s,u,.45)
  const full=shot(true)
  assert(steady>0&&steady<first&&first<full&&full<normal)
  close((first-steady)*3,full-steady)
  setSuppression(s,'off','half')
  close(shot(true)-steady,(full-steady)/2)
  setSuppression(s,'full','off')
  close(shot(true),steady)
})

test('separate strengths rescale the current effect and preserve damage reactions',()=>{
  const s=field(),u=s.guards[0],p=s.players[0]
  pass(s,p,.5);pass(s,u,1.6)
  close(p.suppression,1/3);close(u.suppression,1/6)
  setSuppression(s,'half','half')
  close(p.suppression,1/6);close(u.suppression,1/12)
  s.damage(p,u,10)
  setSuppression(s,'off','off')
  close(u.suppression,0);close(p.suppression,0)
  close(u.pinTime,0)
  assert(u.stress>0&&u.hp===50)
})

test('a wound keeps its previous aim penalty even when suppression is disabled and never doubles it',()=>{
  const s=field({aiSuppression:'off'}),g=s.guards[0],p=s.players[0]
  Object.assign(p,{x:0,z:-28})
  s.random=()=>1
  const shoot=()=>{
    g.cool=0
    assert(s.fireAI(g,p))
    return s.events.filter(e=>e.type==='shot').at(-1).yaw
  }
  const normal=shoot()
  pass(s,g)
  close(shoot(),normal)
  s.damage(p,g,5)
  const injured=shoot()
  close(injured,normal*2.4)
  setSuppression(s,'full','full')
  for(let i=0;i<3;i++)pass(s,g)
  close(g.suppression,1)
  close(shoot(),injured)
  setSuppression(s,'full','off')
  close(g.suppression,0)
  close(shoot(),injured)
})

test('relative motion tests the face at the instant the round passes',()=>{
  const s=field(),p=s.players[0],shooter=s.guards[0]
  const start={x:0,z:-3,y:s.world.height(0,0)+1.62}
  p.previous={x:-2,z:0,lift:0}
  Object.assign(p,{x:2,z:0})
  suppressPasses(s,[p],{start,shooter},start,{...start,z:3},null)
  close(p.suppression,1/3)
  clearPressure(p)
  // The segment ends early. The face travels only part of its tick.
  suppressPasses(s,[p],{start,shooter},start,{...start,z:.5},null,.03)
  close(p.suppression,0)
})

test('a Suppress order builds pressure through real bursts and stops for a friendly in the lane',()=>{
  function setup(gun){
    const map=emptyMap()
    map.items.push(item('guard',0,-34))
    const s=new Mission(map),u=s.squads[0][0]
    Object.assign(u,{x:0,z:5,yaw:0,kit:gun.role,primary:gun,ammo:gun.mag})
    Object.assign(s.teams[0][0],{mode:'suppress',mark:{x:0,z:-34},until:5})
    for(const other of s.squads[0].slice(1))other.cool=100
    // A stationary target with a repeatable rightward miss at 39 m.
    s.guardAI=()=>{}
    s.random=()=>gun===ARMORY.carbine?.81:.98
    return {s,u,g:s.guards[0]}
  }
  for(const [gun,count,weight] of [[ARMORY.carbine,3,1/3],[ARMORY.lmg,5,1/6]]){
    const {s,u,g}=setup(gun)
    let rise=0,rounds=0
    for(let i=0;i<23;i++){
      const before=g.suppression
      s.step(dt)
      if(g.suppression>before)close(g.suppression,++rounds*weight)
      rise=Math.max(rise,u.climb||0)
    }
    assert.equal(g.hp,60)
    assert.equal(gun.mag-u.ammo,count)
    assert.equal(rounds,count)
    assert(rise>0)
  }
  const {s,u}=setup(ARMORY.lmg)
  for(let i=0;i<11;i++)s.step(dt)
  assert.equal(u.burst,4)
  Object.assign(s.players[0],{x:0,z:-5})
  for(let i=0;i<12;i++)s.step(dt)
  assert.equal(u.burst,0)
  assert.equal(ARMORY.lmg.mag-u.ammo,1)
})
