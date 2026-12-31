import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {bearing,checkMission,defaultMap,deploymentWorld,dist,emptyMap,item,MAX_JEEPS,point} from '../src/world.js'
import {Mission,neutral} from '../src/sim.js'
import {applyCommand} from '../src/commands.js'
import {localPoint,seats} from '../src/jeeps.js'
import {siestaMap} from '../src/siesta.js'
import {infernoMap} from '../src/inferno/map.js'
import {Replica,snapshot} from '../src/network.js'

const dt=1/30
function mount(s,side=0){
  const v=s.jeeps[side],p=s.players[side]
  Object.assign(p,localPoint(v,-1.76,-.23))
  assert.equal(s.nextInteraction(side)?.action,'drive')
  applyCommand(s,side,'interact',[])
  assert.equal(p.transport,v.id)
  assert.equal(s.nextInteraction(side).action,'exit')
  return v
}
function seated(s,side=0){
  const v=s.jeeps[side]
  for(const u of s.rosters[side]){
    assert.equal(u.transport,v.id)
    assert(dist(u,localPoint(v,...seats[u.slot+1]))<1e-5)
    assert.equal(u.yaw,v.yaw)
    assert(!u.aim&&!u.sprinting&&!u.moving)
  }
}
function onFoot(s,side=0){
  for(const u of s.rosters[side]){
    assert(u.transport==null&&!s.world.blocked(u.x,u.z))
    assert(!s.rosters[side].some(a=>a!==u&&dist(u,a)<.7))
  }
}
function run(s,n,controls={}){
  Object.assign(s.inputs[0],neutral(),controls)
  for(let i=0;i<n;i++)s.step(dt)
}

test('both insertions have a jeep and four distinct passenger seats across terrain and mission types',()=>{
  for(const map of [defaultMap(),siestaMap(),infernoMap()]){
    const s=new Mission(map,{coop:true,battleSeed:4})
    assert.equal(s.jeeps.length,2)
    for(const side of [0,1]){
      assert(dist(s.players[side],s.jeeps[side])<11)
      mount(s,side)
      seated(s,side)
    }
    s.step(dt)
    for(const side of [0,1]){
      seated(s,side)
      s.interact(side)
      onFoot(s,side)
    }
  }
})

test('city insertions leave room for both crews and followers walk around cover to board',()=>{
  for(const path of ['../missions/cinder-inferno.json','../../ghost-studio/examples/cinder-lane.json']){
    const map=checkMission(JSON.parse(readFileSync(new URL(path,import.meta.url))))
    for(const coop of [false,true]){
      const s=new Mission(map,{coop,battleSeed:42})
      assert(s.jeeps.length>=s.players.length)
      for(const [side,p] of s.players.entries()){
        const v=s.jeeps[side]
        for(let j=0;j<90&&s.nextInteraction(side)?.action!=='drive';j++){
          s.inputs[side]={...neutral(),yaw:bearing(p,v),z:1}
          s.step(dt)
        }
        s.interact(side)
        assert.equal(p.transport,v.id)
      }
      run(s,120)
      for(const [side] of s.players.entries())seated(s,side)
    }
  }
})

test('driving replaces foot movement and weapons, steers, brakes and reverses, then restores the squad',()=>{
  const s=new Mission(emptyMap())
  assert(s.switchSoldier(0,3))
  const v=mount(s),start={...v},ammo=s.players[0].ammo
  run(s,36,{z:1,x:.45,fire:true,aim:true,crouch:true,sprint:true})
  seated(s)
  assert(dist(v,start)>4&&v.speed>7&&v.yaw>start.yaw)
  assert.equal(s.players[0].ammo,ammo)
  assert.equal(s.stats.shots,0)
  for(const cmd of ['tool','switch','vault','swap','reload','takedown'])assert.equal(applyCommand(s,0,cmd,[]),false)
  run(s,35)
  assert.equal(v.speed,0)
  const atRest={...v}
  run(s,24,{z:-1})
  assert(v.speed<0&&dist(v,point(atRest,atRest.yaw,-2))<.4)
  seated(s)
  s.interact(0)
  onFoot(s)
  const parked={...v},p={...s.players[0]}
  run(s,18,{x:-1,yaw:v.yaw})
  assert.equal(dist(parked,v),0)
  assert(dist(p,s.players[0])>1)
  assert(s.switchSoldier(0))
})

test('hold orders, distant troops and casualties stay behind. An arriving follower can join at a stop',()=>{
  const s=new Mission(emptyMap()),[a,b,c,d]=s.squads[0]
  s.order(0,1,'hold')
  Object.assign(c,{x:-30,z:22})
  s.damage(s.players[0],d,60)
  const v=mount(s)
  assert([a,b,c,d].every(u=>u.transport==null))
  Object.assign(c,localPoint(v,2,0))
  s.step(dt)
  assert.equal(c.transport,v.id)
  assert.equal(d.hp,0)
  assert.equal(s.teams[0][0].mode,'hold')
  s.damage(s.players[0],c,60)
  assert.equal(v.side,-1)
  assert(s.players[0].transport==null&&c.transport==null)
  assert(!s.world.blocked(c.x,c.z))
  assert(s.switchSoldier(0,a.id))
})

test('a moving jeep stops at cover and the map edge. Parked hulls block foot travel and low shots',()=>{
  const m=emptyMap()
  m.items.push(item('wall',0,0))
  const s=new Mission(m),v=mount(s)
  Object.assign(v,{x:0,z:12,yaw:0})
  run(s,100,{z:1})
  assert(v.z>2&&v.z<4&&v.speed===0)
  const a=localPoint(v,-4,0),b=localPoint(v,4,0),surface={}
  assert(!s.world.clear(a,b))
  assert(s.world.trace(a,b,v.y+.65,v.y+.65,0,false,false,surface)<1)
  assert.equal(surface.mobile,v)
  assert.equal(surface.material,'metal')
  run(s,450,{z:-1})
  assert(v.speed===0&&v.z>75&&v.z<s.world.bound-2)
  s.interact(0)
  onFoot(s)
})

test('the First Light jeep is reachable by backing up and roadside posts stop a moving jeep',()=>{
  const s=new Mission(defaultMap()),p=s.players[0]
  run(s,12,{yaw:p.yaw,z:-1})
  assert.equal(s.nextInteraction(0)?.action,'drive')
  s.interact(0)
  seated(s)
  const v=s.jeeps[p.transport]
  run(s,60,{z:1})
  assert(v.travel>12)
  const pole=point(v,v.yaw,5)
  s.world.posts.push(pole)
  run(s,15,{z:1})
  assert.equal(v.speed,0)
  assert(dist(v,pole)>2.25&&dist(v,pole)<2.6)
  s.interact(0)
  onFoot(s)
})

test('co-op predicts only the local jeep, reconciles its seats and rejects invalid crew snapshots atomically',()=>{
  const host=new Mission(emptyMap(),{coop:true}),guest=new Mission(emptyMap(),{coop:true})
  const replica=new Replica(guest)
  mount(host,0);mount(host,1)
  assert(replica.accept(snapshot(host,0)))
  seated(guest,0);seated(guest,1)
  const start=guest.jeeps.map(v=>({...v}))
  const input={...neutral(),z:1,x:.23}
  host.inputs[1]=input
  for(let i=0;i<33;i++){replica.predict(input,dt);host.step(dt)}
  assert.equal(dist(guest.jeeps[0],start[0]),0)
  assert(dist(guest.jeeps[1],start[1])>3)
  seated(guest,1)
  assert(replica.accept(snapshot(host,33)))
  assert(dist(guest.jeeps[1],host.jeeps[1])<.01)
  const previous={...guest.jeeps[1]}
  for(const [index,value] of [[0,1e9],[3,9999],[5,0],[6,30],[6,63]]){
    const state=snapshot(host,33)
    state.jeeps[1][index]=value
    assert.equal(replica.accept(state),false)
    assert.deepEqual(guest.jeeps[1],previous)
    seated(guest,1)
  }
  host.interact(1)
  assert(replica.accept(snapshot(host,33)))
  onFoot(guest,1)
  seated(guest,0)
})

function motorPool(){
  const map={...emptyMap(),version:2,landform:{size:160,seed:1,base:'flat',relief:100}}
  map.items.push(item('jeep',-10,48,1),item('jeep',18,20,2),item('jeep',40,-24,3))
  return map
}

test('placed jeeps replace automatic parking, leave no static collision and reset on retry',()=>{
  const world=deploymentWorld(motorPool()),map=world.map
  const parked=map.items.slice(-3).map(({x,z,r},id)=>[id,x,z,r*Math.PI/2])
  const positions=s=>s.jeeps.map(({id,x,z,yaw})=>[id,x,z,yaw])
  const s=new Mission(map,{world})
  assert.deepEqual(positions(s),parked)
  const a={x:-10,z:44},b={x:-10,z:52},h=s.jeeps[0].y+.6
  assert(world.blocked(-10,48))
  assert(world.trace(a,b,h,h)<1)
  const v=mount(s)
  run(s,55,{z:1})
  assert(v.x>0)
  assert(!world.blocked(-10,48))
  assert(world.trace(a,b,h,h)>1)
  assert.deepEqual(positions(new Mission(map,{world})),parked)
  assert(world.blocked(-10,48))
})

test('a co-op guest can drive the third authored jeep and synchronize its crew',()=>{
  const make=()=>new Mission(checkMission(motorPool()),{coop:true})
  const host=make(),guest=make(),replica=new Replica(guest)
  const v=host.jeeps[2],p=host.players[1]
  Object.assign(p,localPoint(v,-1.76,-.23))
  host.interact(1)
  assert.equal(p.transport,2)
  assert(replica.accept(snapshot(host,0)))
  assert.equal(guest.players[1].transport,2)
  host.inputs[1]={...neutral(),z:1}
  for(let i=0;i<36;i++)host.step(dt)
  assert(v.x<36)
  assert(replica.accept(snapshot(host,36)))
  assert(dist(guest.jeeps[2],v)<.01)
  assert.equal(guest.jeeps[0].side,-1)
})

test('placed jeeps use the live hull for marker clearance and enforce vehicle limits',()=>{
  const m=motorPool(),v=m.items.at(-1)
  v.s=1.2
  assert.throws(()=>checkMission(m),/100% scale/)
  Object.assign(v,item('jeep',-9,56))
  assert.throws(()=>checkMission(m),/blocked/)
  m.items.push(...Array.from({length:MAX_JEEPS},()=>item('jeep',0,0)))
  assert.throws(()=>checkMission(m),/jeeps/)
})
