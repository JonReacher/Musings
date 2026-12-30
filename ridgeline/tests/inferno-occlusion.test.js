import test from 'node:test'
import assert from 'node:assert/strict'
import {World,emptyMap,item} from '../src/world.js'
import {CombatFeedback} from '../src/combat-feedback.js'
import {BattleAudio} from '../src/battle-audio.js'
import {spatial} from '../src/weapon-feedback.js'

function lane(...props){
  const map=emptyMap()
  map.items.push(...props)
  const world=new World(map)
  const p={x:-10,z:0,yaw:0,crouch:true,hp:60,ground:world.height}
  const v={index:0,kind:'tank',x:0,z:0,y:world.height(0,0),yaw:0,hp:2,active:true}
  world.mobiles=[v]
  const at={x:v.x,y:v.y+1.33,z:v.z}
  const blast={type:'blast',kind:'armor',...at,sourceMobile:0}
  const sim={world,units:[],battlefield:{vehicles:world.mobiles}}
  return {sim,p,v,world,at,blast}
}

test('cannon, destruction and strike layers exclude the emitting hull in the battlefield mixer',()=>{
  const {sim,p,v,at}=lane(),calls=[]
  const sound={ctx:{currentTime:0},weaponsAudible:true,app:{settings:{blastHearing:false}},
    sample:(id,make,gain,opts)=>calls.push({id,opts})}
  const audio=new BattleAudio(sound)
  const event={type:'battle',event:'vehicle.fire',vehicle:0,...at}
  audio.events([event],sim,p)
  assert.deepEqual(calls.map(c=>c.id),['audio.cannon'])
  sound.ctx.currentTime++
  // Vehicle 1 fires into the rear of vehicle 0.
  sim.world.mobiles.push({...v,index:1,x:12})
  audio.events([{...event,event:'vehicle.hit',vehicle:1,sourceMobile:0}],sim,p)
  assert.equal(calls.length,3)
  sound.ctx.currentTime++
  v.hp=0
  audio.events([{...event,event:'vehicle.loss'}],sim,p)
  assert.equal(calls.length,5)
  assert(calls.every(c=>c.opts.blocked===false))
  sim.world.mobiles[1].x=-5 // The shooter is now between the listener and the impact.
  sound.ctx.currentTime++
  audio.events([{...event,event:'vehicle.hit',vehicle:1,sourceMobile:0}],sim,p)
  assert.equal(calls.length,7)
  assert(calls.slice(-2).every(c=>c.opts.blocked))
  const impact={type:'impact',solid:true,material:'metal',end:at,sourceMobile:0}
  for(const blocked of [true,false]){
    sim.world.mobiles[1].x=blocked?-5:12
    sound.ctx.currentTime++
    audio.events([impact],sim,p)
    assert.equal(calls.at(-1).id,'audio.debris')
    assert.equal(calls.at(-1).opts.blocked,blocked)
  }
})

test('only explicit hull sources bypass a mobile for translated blasts and mounted muzzles',()=>{
  const {world,p,v,at,blast}=lane()
  const blocked=e=>spatial(world,p,e,true).blocked
  assert(!blocked(blast))
  assert(!blocked({...at,x:1.2,sourceMobile:0}))
  assert(blocked({...at,event:'vehicle.hit',vehicle:0}))
  assert(blocked({...at,type:'blast',kind:'armor',vehicle:0}))
  assert(blocked({...at,sourceMobile:'0'}))
  assert(blocked({...at,sourceMobile:12}))
  v.hp=0
  assert(!blocked(blast))
})

test('pressure, glare and reports respect nearby masonry and same-index map armor',()=>{
  function feedback({world,p,blast}){
    const fx=new CombatFeedback()
    fx.event(blast,p,0,world,0)
    return {pressure:fx.pressure,glare:fx.glare,pan:fx.pan,delay:fx.delay,blocked:spatial(world,p,blast,true).blocked}
  }
  const open=feedback(lane())
  assert(open.glare>0&&open.pan>0&&!open.blocked)
  const traffic=lane()
  traffic.world.mobiles.push({...traffic.v,index:1,x:-5})
  for(const scene of [traffic,lane(item('wall',-2.6,0,1)),lane(item('armor',-6,0))]){
    const covered=feedback(scene)
    assert(covered.blocked&&covered.pressure<open.pressure&&covered.pressure>0)
    assert.equal(covered.glare,0)
    assert.equal(covered.delay,open.delay)
  }
})

test('mobile engines, tracks and wrecks preserve cover immediately outside the chassis',()=>{
  function cutoff({sim,p,v},kind){
    const {machines}=new BattleAudio({})
    machines.sim=sim
    let hz
    machines.mix=(slot,name,gain,pan,cutoff)=>{hz=cutoff}
    machines.ground(kind,kind,p,v,4)
    return hz
  }
  const open=lane(),covered=lane(item('wall',-2.6,0,1))
  for(const kind of ['engine','tracks','wreck']){
    assert(cutoff(open,kind)>1000)
    assert(cutoff(covered,kind)<1000)
  }
})
