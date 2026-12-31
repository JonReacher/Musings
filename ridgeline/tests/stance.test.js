import test from 'node:test'
import assert from 'node:assert/strict'
import {emptyMap,item,eyes,eye,base} from '../src/world.js'
import {Mission,movePlayer,neutral,aimRay,acquire,seesGuard} from '../src/sim.js'
import {braced} from '../src/arsenal.js'
import {weaponFor} from '../src/kits.js'
import {Replica,snapshot,decodeInput} from '../src/network.js'
import {moveAim,response} from '../src/aim.js'
import {RangeSession} from '../src/range-session.js'

const dt=1/30
const close=(a,b,tolerance=1e-7)=>assert(Math.abs(a-b)<tolerance,a+' != '+b)
function scene(items=[],kit='support'){
  const map=emptyMap()
  map.items.push(...items)
  const s=new Mission(map,{coop:true,squads:[[kit],[kit]]})
  const p=s.players[0]
  Object.assign(p,{x:0,z:.8,yaw:0,pitch:0})
  return {s,p,move:(input,n=1)=>{
    for(let i=0;i<n;i++)movePlayer(s.world,p,{...neutral(),...input},dt)
  }}
}

test('vault roadblocks and sandbags in both directions, respecting the swept landing',()=>{
  for(const kind of ['barrier','sandbags'])for(const turn of [0,1,2,3]){
    const {s,p,move}=scene([item(kind,0,0,turn)])
    const yaw=turn*Math.PI/2
    p.x=-.8*Math.sin(yaw);p.z=.8*Math.cos(yaw)
    move({yaw,aim:true})
    assert.ok(p.mountHeight>1.2)
    assert.ok(s.vault(0,yaw))
    assert.equal(p.mountHeight,0)
    move({yaw},21)
    assert.equal(p.vault,null)
    assert.ok(p.x*Math.sin(yaw)-p.z*Math.cos(yaw)>1)
    assert.ok(!s.world.blocked(p.x,p.z))
  }
  const {s}=scene([item('barrier',0,0),item('crate',0,-1.7)])
  assert.equal(s.vault(0,0),false)
  assert.equal(scene([item('barrier',0,0,0,1.6)]).s.vault(0,0),false)
})

test('flat tops support a bipod at actual height, dropping aim, moving and drawing a pistol release it',()=>{
  const {s,p,move}=scene([item('barrier',0,0)])
  const gun=weaponFor(p)
  move({aim:true,crouch:true})
  assert.ok(eye(p)>1.3&&eye(p)<1.5)
  assert.ok(braced(gun,p)<braced(gun,{crouch:true}))
  s.shoot(0)
  assert.ok(s.rounds[0].start.y>base(p)+1.1)
  assert.ok(aimRay(s.world,p,0,0).range>3)
  move({crouch:true})
  assert.equal(p.mountHeight,0)
  assert.ok(aimRay(s.world,p,0,0).range<1)
  move({aim:true})
  assert.ok(p.mountHeight)
  move({aim:true,x:1})
  assert.equal(p.mountHeight,0)
  move({aim:true});s.swapWeapon(0);move({aim:true})
  assert.equal(p.mountHeight,0)
  assert.equal(braced(weaponFor(p),p),1)
  const crate=scene([item('crate',0,0)])
  Object.assign(crate.p,{x:-.45,z:1.12})
  crate.move({aim:true})
  assert.ok(crate.p.mountHeight>1.5)
  for(const o of [item('shed',0,0),item('fir',0,0),item('barrier',0,-3)]){
    const {move,p}=scene([o])
    move({aim:true})
    assert.equal(p.mountHeight,0)
  }
})

test('a peek moves the sight, marking ray and shot past a corner while the feet stay put',()=>{
  const {s,p,move}=scene([item('wall',-2.8,0),item('guard',.46,-4)])
  const target=s.guards[0]
  move({crouch:true})
  assert.equal(seesGuard(s.world,p,target),false)
  move({lean:1,crouch:true},6)
  assert.equal(p.x,0)
  close(eyes(p).x,.46)
  assert.ok(seesGuard(s.world,p,target))
  assert.equal(acquire(s,p,0,0)?.hit,target)
  s.shoot(0)
  close(s.rounds[0].start.x,eyes(p).x)
  move({lean:-1,crouch:true},12)
  close(eyes(p).x,-.46)
  move({lean:1,sprint:true,z:1})
  assert.equal(p.lean,0)
  const blocked=scene([item('wall',.69,0,1)])
  blocked.move({lean:1,crouch:true},6)
  assert.ok(eyes(blocked.p).x<.31)
})

test('a belt-fed primary reduces sprint only while drawn',()=>{
  const {s,p,move}=scene()
  move({z:1,sprint:true});close(p.moving,5.9)
  move({z:1});close(p.moving,3.95)
  s.swapWeapon(0)
  move({z:1,sprint:true});close(p.moving,6.4)
  const rifle=scene([],'rifleman')
  rifle.move({z:1,sprint:true});close(rifle.p.moving,6.4)
})

test('Bravo predicts cover and lean while a joining peer receives both leaders’ poses',()=>{
  const field=()=>scene([item('barrier',0,0)]).s
  const host=field(),guest=field(),r=new Replica(guest)
  Object.assign(host.players[1],{x:1,z:.8,yaw:0})
  assert.ok(r.accept(snapshot(host,0)))
  for(let i=1;i<=7;i++){
    const input={...neutral(),aim:true,lean:i>1?1:0}
    host.inputs[0]={...neutral(),aim:true}
    host.inputs[1]=decodeInput(r.predict(input,dt))
    host.step(dt)
    close(guest.players[1].lean,host.players[1].lean,.001)
    close(guest.players[1].mountHeight,host.players[1].mountHeight,.001)
    assert.ok(r.accept(snapshot(host,i)))
  }
  assert.ok(guest.players[0].mountHeight>1.3)
  assert.equal(guest.players[1].lean,1)
  const bad=snapshot(host,7)
  bad.units[0][33]=1001
  assert.equal(r.accept(bad),false)
})

test('the outdoor range keeps the same free aim as the field until a target is recentered',()=>{
  const range=new RangeSession(weaponFor(scene().p))
  range.setRange(true)
  const p=range.p,start=p.yaw
  range.look(.025,.012,4,67)
  close(p.yaw-p.freeYaw,start)
  close(p.pitch-p.freePitch,0)
  range.select(1)
  assert.equal(p.freeYaw,0);assert.equal(p.freePitch,0)
})

test('free aim has a circular camera stop, respects pitch limits and scales down for scopes',()=>{
  const input={yaw:0,pitch:0}
  moveAim(input,.02,.01,4,67)
  close(input.yaw-input.freeYaw,0)
  close(input.pitch-input.freePitch,0)
  moveAim(input,.09,.02,4,67)
  close(Math.hypot(input.freeYaw,input.freePitch),4*Math.PI/180)
  const camera=input.yaw-input.freeYaw
  moveAim(input,-.01,0,4,67)
  close(input.yaw-input.freeYaw,camera)
  moveAim(input,0,2,4,6)
  assert.ok(Math.hypot(input.freeYaw,input.freePitch)<.006)
  assert.equal(input.pitch,1.29)
  moveAim(input,0,0,0,67)
  assert.equal(input.freePitch,0);assert.equal(input.freeYaw,0)
  assert.equal(response(.1,0),1)
  assert.equal(response(1,100),1)
  assert.ok(response(.1,60)<response(.8,60))
})
