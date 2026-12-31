import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission,neutral,movePlayer} from '../src/sim.js'
import {defaultMap} from '../src/world.js'
import {VillageSurface} from '../src/village-traversal.js'

const dt=1/30
function firstLight(){
  const s=new Mission(defaultMap()),p=s.players[0]
  const motion={yaw:0}
  const step=(input,n=1)=>{
    s.inputs[0]={...neutral(),bodycamMove:motion,...input}
    for(let j=0;j<n;j++)s.step(dt)
  }
  return {s,p,motion,step}
}

test('bodycam moves with the camera, then coasts along the original heading after a turn',()=>{
  for(const sprint of [false,true]){
    const {p,motion,step}=firstLight(),x=p.x
    const input={z:1,yaw:.14,sprint},speed=sprint?6.4:3.95
    step(input)
    assert(p.moving>0&&p.moving<speed)
    step(input,5)
    assert(Math.abs(p.moving-speed)<1e-8)
    assert.equal(p.yaw,input.yaw)
    const z=p.z
    motion.yaw=Math.PI/2
    step({},3)
    assert(p.moving>0&&p.moving<speed&&p.z<z)
    step({},3)
    assert.equal(p.x,x)
    assert.equal(p.moving,0)
    assert(z-p.z<.5)
  }
})

test('zero momentum starts and stops immediately along the camera heading',()=>{
  const {p,motion,step}=firstLight()
  const x=p.x
  motion.momentum=0
  step({z:1,yaw:.14})
  assert.equal(p.x,x)
  assert(Math.abs(p.moving-3.95)<1e-8)
  const z=p.z
  step({})
  assert.equal(p.z,z)
  assert.equal(p.moving,0)
})

test('momentum changes acceleration and stopping distance without changing walking speed',()=>{
  function walk(momentum){
    const {p,motion,step}=firstLight()
    motion.momentum=momentum
    step({z:1})
    const start=p.moving
    step({z:1},6)
    assert(Math.abs(p.moving-3.95)<1e-8)
    const z=p.z
    step({},8)
    assert.equal(p.moving,0)
    return {start,coast:z-p.z}
  }
  const baseline=walk(),light=walk(.5),heavy=walk(2)
  assert.deepEqual(walk(1),baseline)
  assert(light.start>baseline.start&&baseline.start>heavy.start)
  assert(light.coast<baseline.coast&&baseline.coast<heavy.coast)
})

test('the village wall stops the forward component while preserving lateral movement',()=>{
  const {s,p,motion,step}=firstLight()
  Object.assign(p,{x:7,z:7.6})
  step({x:.5,z:1},16)
  assert(p.z>6&&!s.world.blocked(p.x,p.z,.35))
  assert.equal(motion.vz,0)
  const {x,z}=p
  step({})
  assert(p.x>x)
  assert.equal(p.z,z)
})

test('Canal Village walls stop both classic movement and bodycam momentum',()=>{
  const body={attributes:{position:{array:new Float32Array([0,0,-5,0,4,-5,0,4,5,0,0,5])}},
    index:{array:[0,1,2,2,3,0]}}
  const world={village:new VillageSurface([{body,page:1}]),height:()=>0,gridGround:()=>0,blocked:()=>false}
  for(const bodycamMove of [null,{yaw:0,momentum:1.55}]){
    const p={x:-1,z:0,lift:0}
    const i={...neutral(),x:1,bodycamMove}
    for(let j=0;j<18;j++)movePlayer(world,p,i,dt)
    assert(p.x>-.4&&p.x<=-.215)
    assert.equal(p.moving,0)
    if(bodycamMove)assert.equal(bodycamMove.vx,0)
  }
})

test('resetting controls or going down discards momentum, ordinary play still stops instantly',()=>{
  const {p,step}=firstLight()
  step({z:1},5)
  step({bodycamMove:{}})
  assert.equal(p.moving,0)
  step({z:1},5)
  p.hp=0
  step({})
  p.hp=100
  step({})
  assert.equal(p.moving,0)
  step({z:1,bodycamMove:null})
  assert(Math.abs(p.moving-3.95)<1e-8)
  step({bodycamMove:null})
  assert.equal(p.moving,0)
})
