import assert from 'node:assert/strict'
import test from 'node:test'
import {BattleMachines} from '../src/battle-machines.js'

function setup(stereo=true){
  const sources=[],buffers=[]
  const node=()=>({connect(bus){this.bus=bus},disconnect(){this.bus=null}})
  const param=()=>({value:0,cancelScheduledValues(){},setTargetAtTime(value,t){
    if(t<=ctx.currentTime)this.value=value
    else this.pending=[value,t]
  }})
  const ctx={sampleRate:44100,currentTime:0,
    createBuffer(_,n){
      const samples=new Float32Array(n)
      buffers.push(samples)
      return {getChannelData(){return samples}}
    },
    createBufferSource(){
      const source={...node(),playbackRate:param(),start(){this.live=true},stop(t){this.stopTime=t}}
      sources.push(source);return source
    },
    createGain:()=>({...node(),gain:param()}),
    createBiquadFilter:()=>({...node(),frequency:param(),Q:param()}),
    createStereoPanner:stereo?()=>({...node(),pan:param()}):undefined}
  const sound={ctx,weaponsAudible:true,effects:{}},machines=new BattleMachines(sound)
  const sim={time:0,map:{version:4,theater:{ambience:true}},world:{trace:()=>2,height:()=>0},vehicles:[]}
  const p={x:0,z:0,hp:60,yaw:0,ground:()=>0}
  const frame=(dt=.1,shelter=0)=>{
    sim.time+=dt;ctx.currentTime+=dt
    for(const source of sources)if(source.live&&source.stopTime<=ctx.currentTime){
      source.live=false;source.onended()
    }
    machines.frame(sim,p,dt,shelter)
  }
  return {sim,p,sound,machines,frame,sources,buffers,voices:machines.voices}
}

test('static engines follow listener, occlusion and damage without playing tracks',()=>{
  const {sim,p,frame,voices,sources}=setup()
  const carrier={k:'armor',x:8,z:0,integrity:2,tracked:true}
  sim.vehicles.push(carrier)
  frame()
  assert.equal(voices.size,1)
  const idle=voices.get('engine'),near=idle.level.gain.value
  assert(idle.stereo.pan.value>.7)
  p.yaw=Math.PI
  frame(.1,2)
  assert(idle.stereo.pan.value<-.7)
  assert(idle.filter.frequency.value<1800&&idle.level.gain.value<near*.5)
  sim.world.trace=()=>.3
  frame()
  assert(idle.filter.frequency.value<1000)
  sim.world.trace=()=>2
  carrier.x=36;frame()
  assert(idle.level.gain.value<near*.25)
  assert.equal(sources.length,1)
  carrier.integrity=0;frame()
  assert.equal(idle.level.gain.value,0)
  assert(voices.get('wreck').level.gain.value>0)
  frame(.8)
  assert(!voices.has('engine')&&!idle.source.bus)
})

test('tracks need actual movement or a direct trigger and work without a stereo panner',()=>{
  const {sim,p,machines,voices,frame}=setup(false)
  const v={k:'tank',x:8,z:0,integrity:1}
  sim.vehicles.push(v)
  frame()
  assert(!voices.has('tracks'))
  v.x+=.6;frame()
  const tracks=voices.get('tracks')
  assert(Math.abs(tracks.source.playbackRate.value-1.2)<.001)
  frame()
  assert.equal(tracks.level.gain.value,0)
  assert(machines.trigger('audio.tracks',{speed:1.75,duration:2},sim,p))
  frame()
  assert.equal(tracks.source.playbackRate.value,.51)
  assert(tracks.level.gain.value>0)
  assert(!machines.trigger('audio.tracks',{speed:NaN},sim,p))
  assert(!machines.trigger('audio.tracks',{speed:0},sim,p))
  for(let i=0;i<22;i++)frame()
  assert.equal(machines.tracks,null)
  v.vx=8;frame()
  assert.equal(tracks.source.playbackRate.value,1.6)
})

test('flyover passes across the listener, rises in level then drops in pitch and fades',()=>{
  const {sim,p,machines,voices,frame}=setup()
  assert(machines.trigger('audio.flyover',{duration:6,heading:Math.PI/2},sim,p))
  frame(.5)
  const jet=voices.get('flyover')
  const approaching=jet.level.gain.value
  assert(jet.stereo.pan.value<-.8&&jet.source.playbackRate.value>1.2)
  for(let i=0;i<5;i++)frame(.5)
  assert(jet.level.gain.value>approaching*3)
  assert(Math.abs(jet.stereo.pan.value)<.01)
  for(let i=0;i<5;i++)frame(.5)
  assert(jet.stereo.pan.value>.8&&jet.source.playbackRate.value<.8)
  frame(.5)
  assert.equal(jet.level.gain.value,0)
  frame(.8)
  assert(!voices.size&&!jet.source.bus&&!jet.level.bus&&!jet.stereo.bus)
})

test('automatic flights need combat, respect theater and mute, and never draw gameplay randomness',()=>{
  const {sim,p,machines,sound,frame,voices}=setup()
  sim.random=()=>assert.fail('used simulation random')
  frame(30)
  assert.equal(machines.flyover,null)
  sim.noise=.4;frame();frame(.5)
  assert(voices.has('flyover'))
  sim.map.theater.ambience=false
  frame()
  assert.equal(voices.size,0)
  assert(!machines.trigger('audio.flyover',{},sim,p))
  sim.map.version=3 // older maps ignore the theater metadata
  assert(machines.trigger('audio.flyover',{},sim,p))
  sound.weaponsAudible=false;frame()
  assert(!voices.size&&!machines.sim)
  assert(!new BattleMachines({}).trigger('audio.flyover',{},sim,p))
})

test('hundreds of vehicles share five strips and four finite, bounded noise loops',()=>{
  const {sim,sound,p,machines,frame,buffers,voices,sources}=setup()
  for(let i=0;i<400;i++)sim.vehicles.push({k:'tank',x:i+1,z:3,integrity:i%4,speed:7})
  machines.trigger('audio.flyover',{},sim,p)
  for(let i=0;i<18;i++)frame()
  assert.equal(voices.size,5)
  assert.equal(buffers.length,4)
  assert.equal(sources.length,5)
  for(const v of voices.values()){
    assert.equal(v.stereo.bus,sound.effects)
    assert(v.source.loop&&v.source.stopTime>sound.ctx.currentTime)
  }
  for(const data of buffers){
    let energy=0
    for(const n of data){assert(Math.abs(n)<=1);energy+=n*n}
    assert(energy/data.length>.003&&energy/data.length<.1)
    assert(!data[0]&&!data.at(-1))
  }
  machines.reset()
  assert(!voices.size)
  assert(sources.every(s=>s.stopTime<=sound.ctx.currentTime+.061))
  frame()
  assert.equal(buffers.length,4)
})

test('mobile tank, APC and helicopter share the existing cap without sounding inactive reserves or tripods',()=>{
  const {sim,voices,frame,sources}=setup()
  const tank={kind:'tank',k:'armor',x:5,z:1,y:0,active:false,hp:0,integrity:0}
  const apc={kind:'apc',k:'armor',x:8,z:4,y:0,active:true,hp:2,integrity:2,speed:5}
  const heli={kind:'heli',k:'armor',x:12,z:3,y:23,active:true,hp:2,integrity:2}
  sim.battlefield={vehicles:[{kind:'mg',k:'truck',x:1,z:0,active:true,hp:1},tank,apc]}
  frame()
  assert.equal(voices.size,1)
  assert(voices.has('engine')&&!voices.has('tracks'))
  Object.assign(tank,{active:true,hp:2,integrity:2,speed:3.3,progress:.5})
  sim.vehicles.push({k:'truck',x:19,z:4,integrity:1},{k:'armor',x:26,z:4,integrity:0})
  sim.battlefield.vehicles.push(heli)
  frame()
  assert.equal(voices.size,5)
  assert.equal(sources.length,5)
  assert.equal(voices.get('flyover').kind,'rotor')
  assert(voices.get('flyover').stereo.pan.value>0)
  assert.equal(voices.get('tracks').source.playbackRate.value,3.3/5)
  tank.progress=1;heli.x=-12
  frame()
  assert(voices.get('flyover').stereo.pan.value<0)
  assert.equal(voices.get('tracks').level.gain.value,0)
  heli.hp=heli.integrity=0;frame()
  assert(voices.get('flyover').source.playbackRate.value<1)
  heli.crashed=true;frame()
  assert.equal(voices.get('flyover').level.gain.value,0)
  assert(voices.get('wreck').stereo.pan.value<0)
})

test('guest transform deltas drive tracks across sparse snapshots without mutating platforms',()=>{
  const {sim,voices,frame}=setup()
  const tank={kind:'tank',k:'armor',x:6,z:0,y:0,hp:2,active:true,speed:0}
  sim.battlefield={vehicles:[tank]}
  frame()
  assert(!voices.has('tracks'))
  tank.x-=.39
  const before=JSON.stringify(tank)
  frame();frame()
  assert(voices.get('tracks').level.gain.value>0)
  frame()
  assert.equal(voices.get('tracks').level.gain.value,0)
  assert.equal(JSON.stringify(tank),before)
})
