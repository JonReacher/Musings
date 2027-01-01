import test from 'node:test'
import assert from 'node:assert/strict'
import {Bodycam} from '../src/bodycam.js'
import {loadTuning} from '../src/bodycam-tuning.js'
const defaults=loadTuning({})
const run=(tuning,delta=0,dt=1/30)=>{
  const r=new Bodycam(0,0,loadTuning(tuning)),i={x:0}
  r.look(delta,0)
  r.advance(dt,i,{},true)
  return {r,i}
}
test('the game and new rigs use the five requested defaults and validate saved values independently',()=>{
  assert.deepEqual(defaults,{inertia:2,follow:1.15,recoil:1.05,momentum:1.55,drift:.7})
  assert.deepEqual(new Bodycam(0,0),new Bodycam(0,0,defaults))
  assert.deepEqual(loadTuning(null),defaults)
  assert.deepEqual(loadTuning({follow:-1,recoil:2.5,drift:'bad',inertia:0,momentum:2}),{...defaults,inertia:0,momentum:2})
  const {i}=run({recoil:1.55,momentum:.5})
  assert.equal(i.bodycamMove.recoil,1.55)
  assert.equal(i.bodycamMove.momentum,.5)
})
test('independent inertia and follow curves maintain their ordering',()=>{
  function weight(inertia){return run({inertia,drift:0},.05).i.yaw}
  assert.equal(weight(0),.05)
  assert(weight(2)<weight(1)&&weight(1)<weight(.5))
  function camera(follow){return run({follow,drift:0,inertia:0},.155,.06).r.cameraYaw}
  assert.equal(camera(0),0)
  assert(camera(.5)<camera(1)&&camera(1)<camera(2))
  assert(run({follow:0},.8,.2).r.cameraYaw>.4)
})
test('drift scales both aim sway and resting offset',()=>{
  const {i:no}=run({drift:0},0,.24)
  assert(no.yaw===0&&no.pitch===0&&no.freeYaw===0&&no.freePitch===0)
  const {i:base}=run({drift:1},0,.24),{i:max}=run({drift:2},0,.24)
  assert(Math.abs(max.yaw-2*base.yaw)<1e-8&&Math.abs(max.freeYaw)>Math.abs(base.freeYaw))
})
test('the input deadzone permits fine corrections and still turns on a sweep',()=>{
  const r=new Bodycam(0,0),i={x:0}
  r.look(.03,0)
  r.advance(.2,i,{},true,5)
  assert(i.yaw>.02&&r.cameraYaw===0&&r.cameraPitch===0)
  r.look(.45,0)
  r.advance(.2,i,{},true,5)
  assert(r.cameraYaw>.25)
})
test('slider extremes stay finite at low and high refresh rates',()=>{
  for(const inertia of [0,.05,1,2])for(const follow of [0,.05,1,2])for(const dt of [1/144,1/30,.25]){
    const r=new Bodycam(0,0,{inertia,follow,drift:2}),i={x:1}
    for(let j=0;j<35;j++){
      i.aim=j%7<3
      r.look(j%3?1.1:-1.8,j%2?.9:-.75)
      r.advance(dt,i,{},true)
      assert(Number.isFinite(i.bodycamRoll)&&Math.abs(i.yaw)<=2*Math.PI&&Math.abs(i.pitch)<=1.37)
      assert(Math.abs(i.freeYaw)<.26&&Math.abs(i.freePitch)<.21)
    }
  }
})
