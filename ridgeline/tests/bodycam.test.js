import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {Bodycam,bodycamLens} from '../src/bodycam.js'
import {aimCamera} from '../src/optic.js'

function rig(){
  // Check the original 100% response curve independently of the preset.
  const rig=new Bodycam(0,0,{inertia:1,follow:1,drift:1}),input={x:0}
  return {rig,input,step(dt=1/60){rig.advance(dt,input,{},true)}}
}

test('a nudge moves the bore, a sweep draws the camera around, and both carry through release',()=>{
  const {rig:r,input:i,step}=rig()
  r.look(.033,.014)
  step()
  const yaw=i.yaw
  assert(yaw>0&&yaw<.033&&Math.abs(r.cameraYaw)<yaw*.1)
  step()
  assert(i.yaw>yaw&&i.freeYaw>.015)
  r.look(.45,0)
  step(.06)
  assert(r.cameraYaw>.15&&i.freeYaw>.1)
  const pan=r.cameraYaw
  step(.05)
  assert(r.cameraYaw>pan&&r.yaw>r.targetYaw)
  step(.25)
  assert(Math.abs(r.yaw-r.targetYaw)<.001&&Math.abs(i.freeYaw)<.09)
})

test('idle drift is bounded and seats into the sight without changing the intended heading',()=>{
  const {rig:r,input:i,step}=rig()
  const offsets=[]
  for(let n=0;n<420;n++){
    step()
    offsets.push(i.yaw)
  }
  assert(Math.max(...offsets)-Math.min(...offsets)>.019)
  assert(Math.max(...offsets.map(Math.abs))<.016)
  assert(i.freeYaw>.01&&i.freePitch<-.01)
  i.aim=true
  step(.25)
  assert(Math.hypot(i.freeYaw,i.freePitch)<.006)
  assert.equal(r.targetYaw,0)
  assert.equal(r.targetPitch,0)
})

test('repeated turns and pitch limits preserve the camera offset at different frame rates',()=>{
  const results=[30,60,120].map(rate=>{
    const {rig:r,input:i,step}=rig()
    for(let n=0;n<rate*3;n++){
      r.look(3.1/rate,1/rate)
      step(1/rate)
      assert(Math.abs(i.yaw)<=2*Math.PI&&i.pitch<=1.29)
      assert(Math.abs(i.freeYaw)<.25&&Math.abs(i.freePitch)<.2)
    }
    step(.2)
    return i
  })
  for(const i of results){
    assert(Math.abs(i.yaw-results[0].yaw)<.001)
    assert(Math.abs(i.freeYaw-results[0].freeYaw)<.005)
  }
})

test('the camera feels a delayed kick while both lenses track the actual recoil displaced sight',()=>{
  const p={rise:.008,drift:.001}
  const input={freeYaw:.07,freePitch:-.02}
  const view={feedbackTime:0,feedback:{shot:0,kick:1},settings:{motion:true,shake:1,aimDeadzone:0},
    camera:new PerspectiveCamera(67,16/9),handcam:new PerspectiveCamera(53,16/9)}
  const now=bodycamLens(view,p,input)
  view.feedbackTime=.05
  const later=bodycamLens(view,p,input)
  assert(now.freePitch>input.freePitch+.006&&later.freePitch<now.freePitch-.005)
  const yaw=input.freeYaw+p.drift,pitch=input.freePitch+p.rise
  for(const lens of [now,later]){
    aimCamera(view,yaw,pitch,lens,.024,14)
    const c=Math.cos(pitch)
    const point=new Vector3(Math.sin(yaw)*c,Math.sin(pitch),-Math.cos(yaw)*c).project(view.camera)
    const optical=new Vector3(0,0,-1).project(view.handcam)
    assert(Math.hypot(point.x-optical.x,point.y-optical.y)<1e-8)
    assert(Math.hypot(point.x-view.aimX,point.y-view.aimY)<1e-8)
  }
  assert.equal(input.freePitch,-.02)
})
