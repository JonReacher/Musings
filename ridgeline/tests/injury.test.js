import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission,neutral,movePlayer} from '../src/sim.js'
import {alpine,emptyMap,item,bearing,eye,rng} from '../src/world.js'
import {downed,secondsLeft} from '../src/combat.js'
import {sightAngles} from '../src/handling.js'
import {handlingCost,mobility} from '../src/firefight.js'
import {Replica,snapshot} from '../src/network.js'
import {assessExposure} from '../src/exposure.js'

const dt=1/30
function field(firefight={},items=[],coop=false){
  const map=emptyMap()
  map.terrain={...alpine,height:()=>0}
  map.firefight=firefight
  map.items.push(...items)
  const s=new Mission(map,{jeeps:false,coop})
  for(const u of s.friendlies){
    Object.assign(u,{x:40+u.id,z:40,charges:0})
  }
  s.order(0,0,'hold')
  const p=s.players[0],g=s.guards[0]??{x:0,z:20,side:2}
  Object.assign(p,{x:0,z:0,charges:2})
  function step(n,input={}){
    s.inputs[0]={...neutral(),...input}
    for(let j=0;j<n;j++)s.step(dt)
  }
  return {s,p,g,step}
}
const close=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b)

test('one serious wound lasts 30 seconds, slows movement, disrupts aim and kills without a second rescue timer',()=>{
  const {s,g,p,step}=field()
  s.damage(g,p,48)
  assert(p.hp>0&&p.bleeding)
  const speed=mobility(p),cost=handlingCost(p)
  const offset=()=>Math.abs(sightAngles({...p,woundTime:0}).pitch-p.pitch)
  const early=offset()
  step(450)
  assert(mobility(p)<speed&&handlingCost(p)>cost&&offset()>early)
  close(p.blood,45)
  step(449)
  assert(p.hp>0&&p.drawn&&p.drop)
  step(1)
  assert(p.dead&&!downed(p)&&!p.hp&&!p.blood&&!p.bleeding)
  assert.notEqual(s.players[0],p)
  assert.equal(s.events.filter(e=>e.text==='Alpha died').length,1)
})

test('interrupted treatment restarts, fresh hits accelerate loss, a dressing requires stabilization',()=>{
  const {s,g,p,step}=field()
  s.damage(g,p,40)
  assert(!s.useTool(0))
  step(80,{bandage:true})
  assert(p.bandage>2)
  step(1,{bandage:true,z:1})
  assert.equal(p.bandage,0)
  step(45,{bandage:true})
  s.damage(g,p,36)
  assert.equal(p.bandage,0)
  close(p.bleeding,6)
  const hp=p.hp,blood=p.blood
  step(89,{bandage:true,prone:true})
  assert(p.bleeding)
  step(1,{bandage:true,prone:true})
  close(p.blood,blood-18)
  assert(!p.bleeding&&!p.bandage&&p.prone)
  step(300)
  assert.equal(p.hp,hp)
  close(p.blood,blood-18)
  assert(mobility(p)<1&&handlingCost(p)>1)
  assert(s.useTool(0))
  assert(p.hp>hp&&p.charges===1&&p.blood<100)
  s.damage(g,p,18)
  assert(p.bleeding>0)
})

test('a critical drop detaches the actual primary, even when stowed, and its owner can recover it after care',()=>{
  for(const drawn of [true,false]){
    const {s,g,p,step}=field()
    p.ammo=9;p.reserve=22;p.primaryLoad=2
    if(drawn)s.swapWeapon(0)
    s.damage(g,p,44)
    step(599)
    assert(!p.drop)
    if(!drawn)s.reload(0)
    step(2)
    assert(p.drawn&&!p.reload&&p.drop)
    assert.equal(p.ammo,p.sidearm.mag)
    assert.deepEqual([p.drop.ammo,p.drop.reserve,p.stowed,p.spare],[9,22,0,0])
    assert(!s.swapWeapon(0))
    step(90,{bandage:true})
    assert(!p.bleeding&&p.drop)
    const a=s.squads[0][0]
    Object.assign(a,{x:1,z:0,kit:'support',charges:2})
    p.reserve=0
    assert(s.switchSoldier(0,a.id))
    assert(s.useTool(0))
    assert(p.reserve>0&&!p.spare)
    assert(s.switchSoldier(0,p.id))
    assert(s.useTool(0))
    p.x=4
    assert.notEqual(s.nextInteraction(0)?.action,'recover')
    p.x=0
    assert.equal(s.nextInteraction(0).action,'recover')
    s.interact(0)
    assert(!p.drop&&s.swapWeapon(0))
    assert.deepEqual([p.ammo,p.reserve,p.primaryLoad],[9,22,2])
  }
})

test('severe injuries, impact casualties and configurable timing use the shorter remaining clock',()=>{
  const {s,g,p,step}=field({bleedSeconds:20,criticalBlood:45,bandageSeconds:1,slowPercent:60})
  s.damage(g,p,88)
  assert(p.blood/p.bleeding<12)
  step(180)
  assert(p.drop)
  close(mobility(p),.4)
  s.damage(g,p,88)
  assert(downed(p)&&secondsLeft(p)<6)
  step(180)
  assert(p.dead)
})

test('prone followers and suppressed guards replicate, crawl and rise without putting legs through walls',()=>{
  const setup=()=>field({},[item('guard',0,25),item('wall',0,3)],true)
  const {s,p,g,step}=setup(),a=s.squads[0][0]
  Object.assign(a,{x:4,z:0})
  s.order(0,0,'follow')
  s.alarm(g,p);g.suppression=1;g.pressureHold=.3;g.cool=60
  step(1,{prone:true})
  assert(a.prone&&a.crouch&&g.prone&&p.prone)
  assert(a.moving<=.851)
  const guest=new Replica(setup().s)
  assert(guest.accept(snapshot(s,0)))
  assert(guest.sim.units[a.id].prone&&guest.sim.units[g.id].prone)
  for(let j=0;j<100;j++)movePlayer(s.world,p,{...neutral(),prone:true,z:-1},dt)
  assert(p.z>.9&&p.z<1.06)
  movePlayer(s.world,p,neutral(),dt)
  assert(!p.prone&&eye(p)===1.62)
  p.z=2
  movePlayer(s.world,p,{...neutral(),prone:true,crouch:true},dt)
  assert(!p.prone&&p.crouch)
})

test('a wounded commander can break contact behind nearby cover, issue orders and bandage under live fire',t=>{
  let survived=0
  for(let seed=1;seed<=20;seed++){
    const {s,g,p,step}=field({},[item('guard',0,25),item('wall',5,4,0,1.5)])
    s.random=rng(seed)
    g.yaw=bearing(g,p);g.cool=0;s.alarm(g,p)
    assert(assessExposure(s.world,g,p).mark)
    s.damage(g,p,48)
    step(40,{x:1})
    assert(s.order(0,0,'hold'))
    assert(p.x>4&&p.x<6)
    step(90,{prone:true,bandage:true})
    assert(!assessExposure(s.world,g,p).mark)
    if(p.hp&&!p.bleeding&&p.blood>60&&p.blood<100)survived++
  }
  t.diagnostic(survived+' of 20 stabilized behind the wall')
  assert(survived>=18)
})

test('a commander hit by live patrol fire can break sight and stabilize behind flanking cover',t=>{
  for(const count of [1,8,32]){
    let hit=0,instant=0,covered=0,stable=0
    for(let seed=1;seed<=40;seed++){
      const {s,p,step}=field({},[...Array.from({length:count},(_,j)=>item('guard',j-(count-1)/2,25)),item('wall',6,2,0,1.5)])
      for(const a of s.squads[0])Object.assign(a,{hp:0,dead:true})
      s.random=rng(seed)
      for(const u of s.guards){u.yaw=bearing(u,p);u.cool=0;s.alarm(u,p)}
      for(let j=0;j<600&&p.hp===60;j++)step(1)
      if(p.hp===60)continue
      hit++
      if(!p.hp){instant++;continue}
      // Allow a third of a second to react, then sprint east behind the wall.
      step(10)
      step(34,{yaw:Math.PI/2,z:1,sprint:true})
      if(!p.hp)continue
      step(90,{yaw:Math.PI/2,prone:true,bandage:true})
      if(s.guards.some(u=>assessExposure(s.world,u,p).mark))continue
      covered++
      if(p.hp&&!p.bleeding&&p.blood>0&&p.blood<100)stable++
    }
    t.diagnostic(JSON.stringify({count,hit,instant,covered,stable}))
    assert.equal(hit,40)
    assert(instant<=2&&stable>=30)
  }
})

test('nearby riflemen allow a player to stabilize first, then spend one charge on follow-up care',()=>{
  const {s,g,p,step}=field()
  const medic=s.squads[0][0]
  Object.assign(medic,{x:1,z:0,charges:2})
  s.damage(g,p,45)
  step(120)
  assert.equal(medic.charges,2)
  step(90,{bandage:true})
  const blood=p.blood
  assert(!p.bleeding&&blood<80)
  step(110)
  close(p.blood,blood)
  assert.equal(medic.charges,2)
  step(20)
  assert.equal(medic.charges,1)
  assert(p.blood>blood)
})

test('a dressing in progress cannot survive a trigger press, a handoff or a new hit',()=>{
  const {s,g,p,step}=field()
  s.damage(g,p,18)
  step(40,{bandage:true})
  step(1,{fire:true,bandage:true})
  assert(!p.bandage&&p.bleeding)
  step(40,{bandage:true})
  assert(p.bandage>0)
  s.damage(g,p,16)
  assert(!p.bandage&&p.bleeding)
  step(40,{bandage:true})
  const blood=p.blood
  assert(s.switchSoldier(0))
  assert(!p.bandage&&p.bleeding&&p.blood===blood)
  assert(s.players[0].blood===100)
})
