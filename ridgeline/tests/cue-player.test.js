import assert from 'node:assert/strict'
import test from 'node:test'
import {CuePlayer,cueBudget} from '../src/cue-player.js'
import {cleanStudioEffects} from '../src/studio-cues.js'
import {emptyMap,item} from '../src/world.js'

function stage(cues,night=false){
  const map=emptyMap(),calls=[]
  map.items.unshift(item('wall',11,9))
  map.studioEffects=cleanStudioEffects({version:1,cues},map)
  const world={bound:80,meshGround:(x,z)=>x-z}
  const sim={map,world,night,status:'live',time:0,players:[{x:1,z:3},{x:12,z:4}],
    random:()=>assert.fail('cosmetic cues must not draw from the simulation')}
  const player=new CuePlayer(sim)
  const trigger=(id,e)=>{calls.push({id,...e});return true}
  function frame(t,side=0){
    sim.time=t
    player.frame({sim,side,view:{inferno:{trigger}},sound:{battle:{trigger}}})
  }
  return {player,sim,calls,frame}
}
const blast={id:'combat.blast',x:2,z:4}

test('authored space resolves to terrain, paths, direction, scenery and the current listener',()=>{
  const {calls,frame,sim}=stage([
    {...blast,height:3},{...blast,mode:'attached',item:0},
    {id:'audio.cannon',mode:'global'},
    {...blast,id:'combat.muzzle',mode:'direction',direction:180},
    {...blast,mode:'path',count:3,to:{x:-10,z:0}},
    {...blast,mode:'path',count:1,to:{x:-10,z:0}}
  ])
  const before=JSON.stringify(sim.map)
  frame(0,1)
  assert.equal(calls.length,8)
  assert.deepEqual(calls.map(c=>c.x??c.start.x),[2,11,12,2,2,-4,-10,-4])
  assert.deepEqual(calls.map(c=>c.y??c.start.y),[1,2,8,-2,-2,-6,-10,-6])
  assert.equal(calls[3].yaw,Math.PI)
  frame(.03)
  assert.equal(calls.length,8)
  assert.equal(JSON.stringify(sim.map),before)
})

test('only live and enabled cues run within their time windows',()=>{
  const cues=[{...blast,time:'day',delay:1,interval:2,until:5},{...blast,time:'night'},
    {...blast,disabled:true},{...blast,chance:0},{...blast,delay:.78,until:.78}]
  const {calls,frame,sim}=stage(cues)
  for(const t of [0,.5,.75,.8,.99,1,1,2.9,3.1,4.99,5.02,7])frame(t)
  assert.equal(calls.length,4)
  const night=stage(cues,true)
  night.frame(0)
  assert.equal(night.calls.length,1)
  sim.status='won'
  new CuePlayer(sim).frame({sim:{...sim,time:1},view:{inferno:{trigger:()=>assert.fail()}}})
})

test('area distribution and repeat jitter are seeded independently of frame rate',()=>{
  const cues=[{...blast,mode:'area',spread:7,count:5,interval:2,jitter:60,chance:67},
    {...blast,mode:'area',spread:100,count:4,x:79,z:79}]
  const a=stage(cues),b=stage(cues)
  for(let i=0;i<301;i++)a.frame(i/10)
  for(let i=0;i<901;i++)b.frame(i/30)
  assert.deepEqual(a.calls,b.calls)
  assert(a.calls.length>9&&a.calls.length<84)
  assert(a.calls.every(p=>Math.max(Math.abs(p.x),Math.abs(p.z))<=79))
  assert(a.calls.slice(9).every(p=>Math.hypot(p.x-2,p.z-4)<=7))
  assert.equal(a.player.rows[0].next,b.player.rows[0].next)
})

test('joining or retrying seeks remaining fire without replaying stale bursts or missed sounds',()=>{
  const cues=[blast,{...blast,id:'environment.structure',duration:54},
    {...blast,id:'audio.echo',interval:2},{...blast,id:'environment.smoke',duration:2}]
  const {calls,frame,player}=stage(cues)
  frame(7)
  assert.deepEqual(calls.map(c=>[c.id,c.duration]),[['environment.structure',47]])
  assert.equal(player.rows[2].next,8)
  frame(8)
  assert.equal(calls.at(-1).id,'audio.echo')
  frame(60000)
  assert.equal(calls.length,3)
  assert.equal(player.rows[2].next,60002)
})

test('overload is bounded and advances through every emitter',()=>{
  const cues=Array.from({length:96},(_,i)=>({...blast,mode:'path',x:i-48,count:12,to:{x:i-48,z:9},interval:.5}))
  const {calls,frame,player}=stage(cues)
  for(let i=0;i<48;i++){
    const count=calls.length
    frame(i*.25)
    assert(calls.length-count<=cueBudget)
  }
  assert.equal(new Set(calls.map(c=>c.x)).size,96)
  assert.equal(player.played,calls.length)
})
