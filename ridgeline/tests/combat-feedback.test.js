import test from 'node:test'
import assert from 'node:assert/strict'
import {CombatFeedback} from '../src/combat-feedback.js'
import {up} from '../src/combat.js'

const player=Object.freeze({id:4,x:0,z:0,yaw:0,hp:60,ground:()=>0})
const clear={trace:()=>2},wall={trace:()=>.6}
const settings={motion:true,combatEffects:1,shake:1}
const blast={type:'blast',kind:'rocket',x:5,y:up(player),z:-5}
const pass={type:'pass',side:1,id:4,x:.4,y:up(player),z:0}
function pulse(event,world=clear){
  const feedback=new CombatFeedback()
  feedback.event(event,player,1,world,0)
  return feedback
}
function camera(feedback,time,locked=false,options=settings){
  const cam={rotation:{x:.1,y:.25,z:0},position:{y:0}}
  const fov=feedback.camera(cam,options,time,locked)
  assert.equal(cam.rotation.x,.1)
  assert.equal(cam.rotation.y,.25)
  return {roll:cam.rotation.z,height:cam.position.y,fov}
}

test('blast pressure follows sound travel and decays separately from light and ground motion',()=>{
  const right=pulse(blast),left=pulse({...blast,x:-5})
  const quiet={roll:0,height:0,fov:0}
  assert.deepEqual(camera(right,0),quiet)
  assert(right.glare>0&&right.delay===Math.hypot(5,5)/343)
  const jolt=camera(right,right.delay)
  assert(jolt.roll>0&&camera(left,left.delay).roll<0)
  assert(jolt.height>0&&jolt.fov>0)
  assert.equal(camera(right,right.delay,true).height,0)
  assert.notEqual(camera(right,.62).height,0)
  assert.deepEqual(camera(right,1.2),quiet)
  assert(pulse({...blast,kind:'armor'}).pressure>right.pressure)
  assert(pulse({...blast,x:20}).pressure<right.pressure)
  assert(pulse({...blast,z:5}).glare<right.glare)
  const hidden=pulse(blast,wall)
  assert(hidden.pressure<right.pressure&&hidden.pressure>0)
  assert.equal(hidden.glare,0)
  assert.equal(hidden.cursor,0)
  const beyond=pulse({...blast,x:90},{trace:()=>assert.fail('unneeded ray')})
  assert.equal(beyond.pressure,0)
})

test('only the addressed player flinches and a volley cannot saturate the screen forever',()=>{
  assert.equal(pulse({...pass,id:0}).suppression,0)
  assert.equal(pulse({...pass,side:0}).suppression,0)
  const fx=pulse(pass)
  assert(camera(fx,0).roll>0)
  assert(pulse({...pass,x:2.3}).suppression<fx.suppression)
  for(let i=0;i<100;i++)fx.event({...pass,x:-.4},player,1,clear,.01)
  assert.equal(fx.suppression,1)
  assert(camera(fx,.01).roll<0)
  assert.equal(camera(fx,.27).roll,0)
  fx.draw(null,800,600,.7,settings)
})

test('shake scales independently from exposure, with an exact off state and no stale handoff',()=>{
  const fx=pulse(blast),t=fx.delay
  const half=camera(fx,t,false,{...settings,shake:.5,combatEffects:0})
  assert.equal(half.roll*2,camera(fx,t).roll)
  for(const disabled of [{motion:false},{motion:true,shake:0}]){
    assert.deepEqual(camera(fx,t,false,disabled),{roll:0,height:0,fov:0})
  }
  const c={save(){},restore(){},fillRect(){this.level=this.globalAlpha}}
  fx.draw(c,800,600,0,settings)
  assert(c.level>0&&c.level<=.46)
  fx.draw(null,800,600,0,{combatEffects:0})
  const pool=fx.grit.slice()
  for(let i=0;i<90;i++)fx.event({type:'impact',solid:true,end:pass},player,1,clear,0)
  assert(fx.cursor>pool.length)
  assert(pool.every((chip,i)=>chip===fx.grit[i]))
  assert.equal(fx.grit.length,pool.length)
  fx.reset()
  fx.draw(null,800,600,.05,settings)
  assert.equal(camera(fx,t).roll,0)
  fx.recoil(t,.5)
  const light=camera(fx,t,true)
  fx.recoil(t,1.25)
  assert(camera(fx,t,true).roll>light.roll)
  assert.equal(camera(fx,t+.16,true).roll,0)
})
