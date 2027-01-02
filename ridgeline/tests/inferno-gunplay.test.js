import assert from 'node:assert/strict'
import test from 'node:test'
import {Mission,up} from '../src/sim.js'
import {blastStress,setSuppression} from '../src/suppression.js'
import {CombatFeedback} from '../src/combat-feedback.js'
import {advanceMotor} from '../src/inferno/motor.js'
import {infernoMap} from '../src/inferno/map.js'
import {Replica,snapshot} from '../src/network.js'

// Feed a shot to the live vehicle impact path. The stable section slots
// and team target lists come from the battlefield, not the squad roster.
function salvo(s,p,offset,stop=-2,f=1){
  const b=s.battlefield,v=b.vehicles.find(o=>o.kind==='mg'&&o.f===f)
  const start={x:p.x+offset,y:up(p),z:p.z+2}
  b.salvos.push({v,start,end:{...start,z:p.z+stop},arrival:s.time,cannon:false})
  advanceMotor(s,1/30)
}

test('mounted rounds respect the two distance bands, soldier allegiance and separate host settings',()=>{
  const s=new Mission(infernoMap(),{battleSeed:2,humanSuppression:'half'})
  const p=s.players[0],[ally,enemy]=s.battlefield.teams.map(list=>list.find(u=>u.hp))
  for(const u of [ally,enemy])Object.assign(u,{x:p.x,z:p.z,crouch:false})
  salvo(s,p,1.829)
  assert.equal(p.suppression+ally.suppression+enemy.suppression,0)
  salvo(s,p,1.5)
  assert.equal(p.suppression,1/12)
  assert.equal(ally.suppression,1/6)
  assert.equal(enemy.suppression,0)
  salvo(s,p,.5)
  assert.equal(p.suppression,.25)
  assert.equal(ally.suppression,.5)
  assert.equal(enemy.suppression,0)
  assert.deepEqual(s.events.filter(e=>e.type==='pass').map(e=>e.weight),[.5,1])
  salvo(s,p,.5,-2,0)
  assert.equal(enemy.suppression,1/3)
  assert.equal(ally.suppression,.5)
  assert.equal(p.suppression,.25)
  setSuppression(s,'full','off')
  salvo(s,p,.5)
  assert.equal(ally.suppression+enemy.suppression+ally.stress+enemy.stress,0)
  assert.equal(p.suppression,.5+1/3)
})

test('direct hits and blasts keep their own reactions when near misses are disabled',()=>{
  const s=new Mission(infernoMap(),{battleSeed:3})
  const p=s.players[0],ally=s.battlefield.teams[0].find(u=>u.hp)
  // A swept round stops at the first body. Exercise both direct hits
  // separately rather than damaging two coincident endpoints at once.
  Object.assign(ally,{x:p.x+3,z:p.z,crouch:false})
  salvo(s,p,.1,0)
  assert.equal(p.hp,43)
  assert.equal(ally.injuryTime,0)
  salvo(s,ally,.1,0)
  assert.equal(p.suppression+ally.suppression,0)
  assert(ally.injuryTime>0)
  salvo(s,p,.55)
  salvo(s,ally,.55)
  assert(ally.suppression>0)
  blastStress(ally,p,1.8)
  setSuppression(s,'off','off')
  salvo(s,p,.55)
  assert.equal(ally.stress,1.8)
  assert.equal(ally.suppression+p.suppression,0)
  assert.deepEqual(s.events.filter(e=>e.type==='pass').map(e=>e.weight),[1,0])
})

test('an audible crack alone cannot shake the camera outside the suppression bands',()=>{
  const s=new Mission(infernoMap(),{battleSeed:3}),p=s.players[0],fx=new CombatFeedback()
  const pass={type:'pass',id:p.id,side:0,x:p.x+.5,y:up(p),z:p.z}
  fx.event({...pass,weight:0},p,0,s.world,0)
  fx.event({...pass,x:p.x+2.1},p,0,s.world,0)
  fx.event(pass,p,0,s.world,0,0)
  assert.equal(fx.suppression,0)
  for(let i=0;i<8;i++)fx.event(pass,p,0,s.world,.01*i,.5)
  assert.equal(fx.suppression,.5)
})

test('the guest receives mounted suppression and sight recovery alongside the active battle',()=>{
  const host=new Mission(infernoMap(),{battleSeed:2,coop:true,humanSuppression:'half',aiSuppression:'off'})
  const replica=new Replica(new Mission(infernoMap(),{battleSeed:6,coop:true}))
  const p=host.players[1]
  for(let i=0;i<3;i++)salvo(host,p,.58)
  assert.equal(p.suppression,.5)
  assert(replica.accept(snapshot(host,0)))
  const guest=replica.sim
  assert.equal(guest.humanSuppression,'half')
  assert.equal(guest.aiSuppression,'off')
  assert.equal(guest.players[1].suppression,.5)
  assert.deepEqual(guest.battlefield.points.map(p=>p.owner),host.battlefield.points.map(p=>p.owner))
  for(let i=0;i<60;i++)host.step(1/30)
  assert(replica.accept(snapshot(host,1)))
  assert.equal(guest.players[1].suppression,0)
})

test('a mounted round stops at the first soldier even when the second is at its endpoint',()=>{
  const s=new Mission(infernoMap(),{battleSeed:3}),p=s.players[0]
  const ally=s.battlefield.teams[0].find(u=>u.hp)
  Object.assign(ally,{x:p.x,z:p.z+1,crouch:false})
  const before=ally.hp
  salvo(s,p,0,0)
  assert.equal(ally.hp,before-17)
  assert.equal(p.hp,60)
})
