import test from 'node:test'
import assert from 'node:assert/strict'
import {OrdnanceAudio} from '../src/battle-ordnance.js'
import {BattleMachines} from '../src/battle-machines.js'

function setup(director){
  const p={id:0,x:0,z:0,hp:60,yaw:0,ground:()=>0},calls=[]
  const param=()=>({value:0,cancelScheduledValues(){},setTargetAtTime(value,t){
    if(t<=ctx.currentTime)this.value=value
  }})
  const ctx={currentTime:0,
    createBuffer:(_,n)=>({getChannelData:()=>new Float32Array(n)}),
    createGain:()=>({gain:param(),connect(){}}),
    createBufferSource:()=>({playbackRate:param(),connect(){},start(){},stop(){}})}
  const sound={weaponsAudible:true,ctx,effects:{},sample:(id,make,gain)=>calls.push({id,gain})}
  const sim={status:'live',time:0,alertUntil:1000,units:[p],shells:[],
    battlefield:{director},map:{version:4,battlefield:{},theater:{ambience:true}},
    world:{height:()=>0,trace:()=>2},vehicles:[{k:'armor',integrity:2,x:5,z:4}]}
  const machines=new BattleMachines(sound),ordnance=new OrdnanceAudio(sound)
  const frame=dt=>{
    sim.time+=dt;ctx.currentTime+=dt
    machines.frame(sim,p,dt)
    ordnance.frame(sim,p,dt)
  }
  const play=id=>ordnance.trigger('audio.'+id,{x:8,y:1.62,z:0,remaining:.7},sim,p)
  return {calls,machines,frame,play,sim,sound}
}

test('lulls pause distant activity, surges advance it without accelerating the active flyover',()=>{
  const director={ambient:0,audio:.35}
  const {frame,machines,calls}=setup(director)
  frame(30)
  assert.equal(calls.length,0)
  assert.equal(machines.flyover,null)
  director.ambient=2
  frame(3)
  assert.equal(calls.length,1)
  assert.equal(calls[0].id,'audio.artillery')
  frame(6)
  assert(machines.flyover)
  director.ambient=0
  frame(10)
  assert.equal(machines.flyover,null)
})

test('the director can attenuate spatial loops and tails without boosting or masking warnings',()=>{
  const levels=audio=>{
    const {frame,play,calls,machines}=setup(audio==null?undefined:{ambient:1,audio})
    frame(.1)
    for(const cue of ['artillery','mortar','snap','cannon'])play(cue)
    return [machines.voices.get('engine').level.gain.value,...calls.map(c=>c.gain)]
  }
  const reference=levels(),quiet=levels(.35)
  assert.equal(reference.length,5)
  assert.deepEqual(levels(1),reference)
  assert.deepEqual(levels(2),reference)
  for(let i=0;i<2;i++)assert(Math.abs(quiet[i]/reference[i]-.35)<1e-6)
  assert.deepEqual(quiet.slice(2),reference.slice(2))
})

test('the director never overrides disabled atmosphere or muted weapons',()=>{
  const {frame,calls,sim,sound,machines}=setup({ambient:2,audio:1})
  sim.map.theater.ambience=false
  frame(30)
  sim.map.theater.ambience=true
  sound.weaponsAudible=false
  frame(30)
  assert.equal(machines.voices.size,0)
  assert.equal(calls.length,0)
})
