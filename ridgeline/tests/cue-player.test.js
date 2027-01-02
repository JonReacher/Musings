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
  function frame(t,side=0,events=[]){
    sim.time=t
    player.frame({sim,side,view:{inferno:{trigger}},sound:{battle:{trigger}}},events)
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

const on=(kind,x,opts={})=>({...blast,x,trigger:{kind,...opts}})
const battle=(event,data={})=>({type:'battle',event,...data})

test('portability keeps group names and supported trigger inputs, rejecting corrupt settings',()=>{
  const {sim}=stage([{...on('loss',1,{point:0,script:'ignored'}),group:'  South bridge  '}])
  const [cue]=sim.map.studioEffects.cues
  assert.equal(cue.group,'South bridge')
  assert.deepEqual(cue.trigger,{kind:'loss',point:0})
  for(const group of ['','  ','A'.repeat(33),'A\nB',0,null])assert.throws(()=>stage([{...blast,group}]),/group/)
  for(const trigger of [null,{kind:'toString'},{kind:'enter'},{kind:'threshold',threshold:2.01},
    {kind:'enter',radius:0},{kind:'loss',point:-1},{kind:'capture',point:1.5}])
    assert.throws(()=>stage([{...blast,trigger}]),/Effect 1/)
  assert.throws(()=>stage([{...on('enter',1,{radius:5}),mode:'global'}]),/fixed location/)
})

test('host notifications handle silent losses, static vehicle kills, point ownership, waves and barrages',()=>{
  const {calls,frame}=stage([on('alarm',1),on('capture',2,{point:0}),on('loss',3),
    {...on('destroyed',4),interval:1},on('wave',5),on('impact',6)])
  frame(.1,0,[battle('position.taken',{f:1,previous:-1,point:0}),battle('position.taken',{f:0,previous:-1,point:2}),
    battle('barrage.incoming'),{type:'blast',kind:'rocket'}])
  assert.equal(calls.length,0)
  frame(.2,0,[{type:'alarm'},battle('position.taken',{f:0,previous:1,point:0}),
    battle('position.taken',{f:1,previous:0,point:2}),battle('vehicle.loss',{silent:true}),
    battle('infantry.wave'),battle('barrage.impact')])
  assert.deepEqual(calls.map(c=>c.x),[1,2,3,4,5,6])
  frame(.3,0,[{type:'alarm'},{type:'blast',kind:'armor'}])
  frame(1.2,0,[{type:'blast',kind:'truck'}])
  assert.deepEqual(calls.slice(6).map(c=>c.x),[4])
})

test('entry and director are rising edges, rearmed by a cooldown within absolute mission times',()=>{
  const {sim,player,calls,frame}=stage([
    {...on('enter',1,{radius:2}),interval:1,jitter:50},
    {...on('threshold',2,{threshold:1.1}),delay:3,interval:1,until:8}])
  const d={artillery:1.4}
  sim.battlefield={director:d}
  frame(0)
  assert(player.rows[0].next>1&&player.rows[0].next<1.5)
  sim.players[0].x=5;frame(.1)
  sim.players[0].x=1;frame(.2)
  frame(4)
  assert.deepEqual(calls.map(c=>c.x),[1])
  sim.players[0].x=5;d.artillery=.5;frame(5)
  sim.players[0].x=1;d.artillery=1.1;frame(6)
  frame(7)
  d.artillery=.2;frame(8)
  d.artillery=2;frame(9)
  assert.deepEqual(calls.map(c=>c.x),[1,1,2])
})

test('late guest baselines territory, reinforcements, position and director before detecting changes',()=>{
  const {sim,frame,calls}=stage([on('capture',1),on('loss',2,{point:0}),on('wave',3),
    on('threshold',4,{threshold:1}),on('enter',12,{radius:2})])
  const b=sim.battlefield={director:{artillery:2},points:[{owner:0},{owner:1}],units:[{hp:40},{hp:0}]}
  frame(60,1)
  assert.equal(calls.length,0)
  b.director.artillery=.5
  sim.players[1].x=0
  frame(61,1)
  b.points[0].owner=1;b.points[1].owner=0;b.units[1].hp=40
  b.director.artillery=1;sim.players[1].x=12
  frame(62,1)
  frame(63,1)
  assert.deepEqual(calls.map(c=>c.x),[1,2,3,4,12])
})

test('one-shot triggers survive frame budget deferral without repeating or queuing simulations',()=>{
  const {frame,calls}=stage(Array.from({length:60},(_,i)=>on('alarm',i)))
  frame(.1,0,[{type:'alarm'}])
  assert.equal(calls.length,cueBudget)
  frame(.2);frame(.3);frame(.4,0,[{type:'alarm'}])
  assert.deepEqual(calls.map(c=>c.x),Array.from({length:60},(_,i)=>i))
})

test('explicit forces use actual slot changes for wave cues on both peers',()=>{
  for(const side of [0,1]){
    const {sim,frame,calls}=stage([{...on('wave',5),interval:1}])
    sim.map.forces={version:1,groups:[]}
    const units=[{hp:100},{hp:0},{hp:0}]
    sim.battlefield={points:[],units}
    frame(0,side)
    frame(2,side)
    assert.equal(calls.length,0)
    units[1].hp=units[2].hp=100
    frame(3,side)
    frame(5,side)
    assert.equal(calls.length,1)
    units[1].hp=0
    frame(6,side)
    units[1].hp=100
    frame(7,side)
    assert.equal(calls.length,2)
  }
})
