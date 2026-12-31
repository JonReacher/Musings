import test from 'node:test'
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'
import {ShaderMaterial} from 'three'
import {Mission} from '../src/sim.js'
import {emptyMap} from '../src/world.js'
import {recoilStrength} from '../src/handling.js'
import {CombatFeedback} from '../src/combat-feedback.js'
import {positionWeapon,weapon} from '../src/models.js'

function burst(strength,coop=false){
  const sim=new Mission(emptyMap(),{coop}),p=sim.players[0],input=sim.inputs[0]
  if(strength!=null)input.bodycamMove={recoil:strength,yaw:input.yaw}
  input.fire=true
  const ticks=[]
  for(let n=0;n<30;n++){
    const shots=sim.stats.shots
    sim.step(1/30)
    if(sim.stats.shots!==shots)ticks.push(n)
  }
  const {rise,drift,climb,restPitch,ammo}=p
  return {ticks,ammo,impulses:[rise,drift,climb,restPitch]}
}

test('solo recoil scales the moving sight without changing automatic cadence or ammo',()=>{
  const normal=burst(1)
  assert.deepEqual(normal,burst())
  assert(normal.ticks.length>10&&normal.impulses.every(n=>n!==0))
  for(const scale of [0,.5,2]){
    const {ticks,ammo,impulses}=burst(scale)
    assert.deepEqual(ticks,normal.ticks)
    assert.equal(ammo,normal.ammo)
    impulses.forEach((n,i)=>assert(Math.abs(n-scale*normal.impulses[i])<1e-9))
  }
})

test('only the controlled solo player on foot can change recoil',()=>{
  assert.deepEqual(burst(0,true),burst(undefined,true))
  const sim=new Mission(emptyMap()),p=sim.players[0]
  for(const [value,want] of [[NaN,1],['0',1],[-1,0],[3,2],[0,0]]){
    sim.inputs[0].bodycamMove={recoil:value}
    assert.equal(recoilStrength(sim,p),want)
  }
  assert.equal(recoilStrength(sim,sim.squads[0][0]),1)
  p.transport=0
  assert.equal(recoilStrength(sim,p),1)
})

test('kick moves the gun and camera while the first round and flash stay intact',async()=>{
  // Exercise the shot handler without loading the browser rasterizer or textures.
  const hook=registerHooks({load(url,context,next){
    if(url.includes('/pixels.ts')||url.includes('/assets/'))
      return {format:'module',shortCircuit:true,source:'export default ""'}
    return next(url,context)
  }})
  const {View}=await import('../src/view.js').finally(()=>hook.deregister())
  const sim=new Mission(emptyMap()),p=sim.players[0],input=sim.inputs[0]
  const gun=weapon(new ShaderMaterial(),0,p.primary)
  const view=Object.assign(Object.create(View.prototype),{sim,gun,side:0,clock:1,
    settings:{motion:true},feedback:new CombatFeedback(),inferno:{event(){}}})
  const results=[]
  for(const scale of [0,1,2]){
    input.bodycamMove={recoil:scale}
    p.cool=0
    p.ammo=p.primary.mag
    p.rise=p.drift=p.climb=0
    sim.random=()=>.73
    sim.shoot(0)
    view.event(sim.events.findLast(e=>e.type==='shot'))
    positionWeapon(gun,0,view.actionKick,0,0,p,view.clock,0,0,false,true,false,1,input,view.kickScale)
    assert(gun.userData.flare.visible)
    assert.deepEqual(sim.rounds.at(-1).velocity,sim.rounds[0].velocity)
    results.push([view.kick,view.feedback.kick,gun.userData.rifle.position.z])
  }
  results[0].forEach((zero,i)=>{
    assert(results[1][i]>zero)
    assert(Math.abs(results[2][i]-zero-2*(results[1][i]-zero))<1e-9)
  })
})
