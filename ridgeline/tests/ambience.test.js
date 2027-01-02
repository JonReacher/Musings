import assert from 'node:assert/strict'
import test from 'node:test'
import {bedGain,FieldAudio,noiseLoop} from '../src/ambience.js'
import {theaterDefaults,regionNames} from '../src/theater.js'
import {item} from '../src/world.js'

function context(stereo=true){
  const sources=[],panners=[],gains=[]
  const value=()=>({value:0,setTargetAtTime(v){this.value=v}})
  const base={connect(){},disconnect(){}}
  const ctx={currentTime:0,
    createBuffer(_,n){return {getChannelData:()=>new Float32Array(n)}},
    createBufferSource(){
      const source={...base,start(){this.live=true},stop(when){this.live=false;this.end=when}}
      sources.push(source);return source
    },
    createGain(){
      const gain=value()
      gains.push(gain)
      return {...base,gain}
    },
    createStereoPanner:stereo?()=>{
      const pan=value()
      panners.push(pan)
      return {...base,pan}
    }:undefined}
  return {ctx,sources,panners,gains}
}
const field=(region,n=1)=>({version:4,theater:{...theaterDefaults,region},terrain:{bound:80},
  items:Array.from({length:n},()=>item('blaze',6,0))})

test('regional and fire samples loop cleanly, are finite and respect the master ambience setting',()=>{
  for(const region of Object.keys(regionNames)){
    const theater=field(region).theater
    assert.ok(bedGain(theater,false,0)>bedGain(theater,true,2))
    assert.equal(bedGain({...theater,ambience:false},false,0),0)
    const a=noiseLoop('wind',region)
    assert.equal(Math.abs(a[0]),0)
    assert.equal(Math.abs(a.at(-1)),0)
    let energy=0
    for(const n of a)energy+=n*n
    assert.ok(energy/a.length>.0005&&energy/a.length<.25)
  }
  const pops=noiseLoop('fire','europe')
  assert.ok(pops.some(v=>Math.abs(v)>.4))
  assert.ok(pops.every(v=>Math.abs(v)<=1))
})

test('one spatial fire layer follows the listener across hundreds of sites and releases both sources',()=>{
  const {ctx,sources,gains,panners}=context()
  const a=new FieldAudio(ctx,{},field('europe',500),true)
  assert.equal(sources.length,2)
  a.frame({x:2,z:0,yaw:0},0)
  assert.ok(panners[0].value>.7)
  const near=gains[0].value
  ctx.currentTime++
  a.frame({x:2,z:0,yaw:Math.PI},0)
  assert.ok(panners[0].value<-.7)
  ctx.currentTime++
  a.frame({x:2,z:-15,yaw:0},2)
  assert.ok(near>gains[0].value*4)
  ctx.currentTime++
  a.frame({x:2,z:65,yaw:0},0)
  assert.equal(gains[0].value,0)
  a.stop()
  assert.ok(sources.every(s=>!s.live&&s.end>ctx.currentTime))
  assert.ok(gains.every(g=>g.value===0))
})

test('daylight coast has stronger surf near the north border and works without StereoPanner',()=>{
  const {ctx,sources,gains}=context(false)
  const a=new FieldAudio(ctx,{},field('coast'),false)
  assert.equal(sources.length,1)
  a.frame({x:5,z:25,yaw:Math.PI},0)
  const inland=gains[0].value
  ctx.currentTime+=1
  a.frame({x:5,z:-72,yaw:0},0)
  assert.ok(gains[0].value>inland*1.5)
  a.stop()
})

test('the regional wind channel runs at one quarter gain indoors and out',()=>{
  const {ctx,gains}=context()
  const a=new FieldAudio(ctx,{},field('europe',0),false)
  for(const [shelter,level] of [1,.61,.28].entries()){
    a.frame({x:0,z:0,yaw:0},shelter)
    assert.equal(gains[0].value,.25*.57*level)
    ctx.currentTime++
  }
})
