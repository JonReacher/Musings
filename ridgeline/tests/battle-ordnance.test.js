import test from 'node:test'
import assert from 'node:assert/strict'
import {OrdnanceAudio} from '../src/battle-ordnance.js'
import {audioCatalog} from '../src/effect-catalog.js'

function setup(){
  const p={id:0,x:0,z:0,yaw:0,hp:60,kit:'support',ground:()=>0}
  const calls=[],ctx={currentTime:0,createBuffer(channels,n,hz){
    assert.equal(channels,1)
    const data=new Float32Array(n)
    return {data,duration:n/hz,getChannelData:()=>data}
  }}
  const sound={ctx,weaponsAudible:true,sample:(id,make,gain,opts)=>calls.push({id,make,gain,opts})}
  const sim={status:'live',time:0,alertUntil:0,map:{},units:[p],shells:[],
    world:{bound:80,height:()=>0,trace:()=>2}}
  const ordnance=new OrdnanceAudio(sound)
  function frame(dt=.1){
    sim.time+=dt;ctx.currentTime+=dt;ordnance.frame(sim,p,dt)
  }
  const trigger=(id,e)=>ordnance.trigger(id,e,sim,p)
  return {p,calls,sound,sim,frame,trigger,ordnance}
}
const at={x:4,y:1.62,z:0}

test('All six ordnance cues render bounded mono buffers with clean endpoints and finite gain',()=>{
  const {calls,trigger,sound}=setup()
  for(const [id,group] of Object.entries(audioCatalog)){
    if(group!=='ordnance')continue
    trigger(id,{...at,id:0,returns:[{at,d:4}]})
  }
  assert.equal(calls.length,6)
  let bytes=0
  for(const {id,make,gain,opts} of calls){
    const {data}=make(sound.ctx)
    bytes+=data.byteLength
    assert(data.every(n=>Number.isFinite(n)&&Math.abs(n)<.95),id)
    assert(data.some(n=>Math.abs(n)>.9),id)
    assert(data[0]===0&&data.at(-1)===0,id)
    assert(gain>0&&gain<=1&&opts.rate>0&&opts.delay>=0,id)
  }
  assert(bytes<450*1024)
})

test('Artillery tail changes with distance and cover. Snap and debris layers throttle independently',()=>{
  const {calls,trigger,frame,sound,sim,ordnance}=setup()
  trigger('audio.artillery',at)
  frame(1)
  trigger('audio.artillery',{...at,x:-112})
  const [close,far]=calls
  assert(close.gain>far.gain&&close.opts.cutoff>far.opts.cutoff&&close.opts.delay<far.opts.delay)
  assert(close.opts.pan>0&&far.opts.pan<0)
  sim.world.trace=()=>.4
  frame(1)
  trigger('audio.artillery',at)
  assert(calls[2].gain<close.gain)
  trigger('audio.debris',{type:'impact',solid:false,end:at})
  trigger('audio.debris',{type:'impact',solid:true,end:{...at,x:89}})
  assert.equal(calls.length,3)
  for(let i=0;i<50;i++){
    trigger('audio.debris',{type:'impact',solid:true,end:at})
    trigger('audio.snap',{...at,x:.3})
  }
  assert.equal(calls.length,5)
  assert.equal(calls[4].opts.priority,3)
  ordnance.reset()
  trigger('audio.snap',at)
  assert.equal(calls.length,6)
  sound.weaponsAudible=false
  trigger('audio.cannon',at)
  assert.equal(calls.length,6)
})

test('Slapback uses the acoustic survey and its path length, and respects suppressors',()=>{
  const {p,calls,sim,trigger,frame}=setup()
  sim.world.trace=()=>{throw Error('Repeated an existing survey')}
  const shot={type:'shot',id:p.id,returns:[{wood:true,at,d:3},{at,d:4}]}
  trigger('audio.echo',shot)
  frame()
  trigger('audio.echo',shot)
  assert.equal(calls.length,1)
  assert.equal(calls[0].opts.delay,.031+8/343)
  assert.equal(calls[0].opts.pan,1)
  frame()
  p.primary={role:'support',suppressed:true}
  trigger('audio.echo',shot)
  assert.equal(calls.length,1)
})

test('One descending grenade whistle for a persistent host flight or replaced guest snapshots',()=>{
  for(const guest of [false,true]){
    const {sim,calls,frame,ordnance}=setup()
    const shell={kind:'grenade',owner:0,x:0,y:2,z:0,...(guest?{}:{age:.12,vy:2})}
    sim.shells=[shell]
    frame()
    assert.equal(calls.length,0)
    for(let i=1;i<=5;i++){
      if(guest)sim.shells=[{...shell,x:i*3,y:2-.3*i}]
      else Object.assign(shell,{x:i*3,y:2-.3*i,vy:-3,age:.12+i*.1})
      frame()
    }
    assert.deepEqual(calls.map(c=>c.id),['audio.mortar'])
    assert(calls[0].opts.pan>0)
    sim.shells=[]
    frame()
    assert.equal(ordnance.flights.length,0)
  }
})

test('Distant fire requires an active large battle with ambience enabled',()=>{
  const {sim,calls,frame}=setup()
  sim.world.bound=160
  frame(12)
  assert.equal(calls.length,0)
  sim.alertUntil=100
  sim.map.theater={ambience:false}
  frame(12)
  assert.equal(calls.length,0)
  sim.map.theater.ambience=true
  frame(7)
  assert.equal(calls.length,1)
  assert.equal(calls[0].id,'audio.artillery')
  assert(calls[0].opts.distance>170)
  frame(2)
  assert.equal(calls.length,1)
})

test('Remote returns sample surrounding masonry only as the listener changes position',()=>{
  const {p,sim,calls,trigger,frame}=setup()
  let rays=0
  sim.world.trace=(a,b,ya,yb,pad,ignore,any,surface)=>{
    if(!surface)return 2
    rays++
    surface.material='stone'
    return .24
  }
  const shot={type:'shot',id:1,start:at}
  trigger('audio.echo',shot)
  frame(.15)
  trigger('audio.echo',shot)
  assert.equal(calls.length,2)
  assert.equal(rays,4)
  p.x+=4
  frame(.15)
  trigger('audio.echo',shot)
  assert.equal(rays,8)
})

test('Heavy launcher concussion stays centered locally and distant armor is quieter',()=>{
  const {p,frame,trigger,calls}=setup()
  trigger('audio.cannon',{type:'tool',id:p.id,kind:'heavyrocket'})
  frame(.2)
  trigger('audio.cannon',{type:'blast',...at,x:-23,kind:'armor'})
  const [local,remote]=calls
  assert.equal(local.opts.at,null)
  assert.equal(local.opts.delay,0)
  assert.equal(remote.opts.pan,-1)
  assert(remote.gain<local.gain)
})
