// node tests/benchmark-simulation.mjs [other-checkout]
// Node timings only. The browser benchmark measures actual rendered frames.
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {stressMap} from './stress-map.js'

const root=process.argv[2]?pathToFileURL(resolve(process.argv[2],'src')+'/'):new URL('../src/',import.meta.url)
const {defaultMap,emptyMap,item,rng,roadDist,World}=await import(new URL('world.js',root))
const {Mission}=await import(new URL('sim.js',root))
const {mapStatus}=await import(new URL('editor-state.js',root))
const {RescueTrack}=await import(new URL('benchmark.js',root))

function summary(times){
  times.sort((a,b)=>a-b)
  const stat=q=>+times[Math.ceil(q*times.length)-1].toFixed(4)
  return {p50:stat(.5),p95:stat(.95),max:stat(1)}
}
function timed(fn,n){
  const times=[]
  for(let i=-3;i<n;i++){
    const start=performance.now()
    fn()
    if(i>=0)times.push(performance.now()-start)
  }
  return summary(times)
}
function scene(map,coop){
  const validationMs=timed(()=>assert.ok(mapStatus(map).ok),31)
  const world=new World(map)
  const distance=world.roadDistance?.bind(world)||((x,z)=>Math.min(5,roadDist(map.roads,x,z)))
  let samples
  const trailsMs=timed(()=>{
    const random=rng(321)
    samples=0
    for(let i=0;i<15500;i++){
      if(distance(random()*160-80,random()*160-80)<4.6)samples++
    }
  },11)
  const setup=[],first=[],ticks=[],runs=[]
  let status
  for(let i=-2;i<5;i++){
    const load=performance.now()
    const sim=new Mission(map,{coop,difficulty:'scout'})
    const track=coop?null:new RescueTrack(sim)
    // Keep both idle leaders low while patrols cross the editor stress map.
    if(coop)for(const input of sim.inputs)input.crouch=true
    const start=performance.now()
    for(let j=0;j<1800;j++){
      const before=performance.now()
      if(track)track.advance((j+1)/30)
      else sim.step(1/30)
      const dt=performance.now()-before
      if(i>=0)(j===0?first:ticks).push(dt)
    }
    if(i>=0){
      setup.push(start-load)
      runs.push(performance.now()-start)
    }
    status=sim.status
    assert.equal(status,coop?'live':'won')
  }
  return {items:map.items.length,trailPoints:map.roads.flat().length,nearTrailSamples:samples,
    validationMs,trailsMs,setupMs:summary(setup),firstTickMs:summary(first),
    followingTicksMs:summary(ticks),all1800TicksMs:summary(runs),status}
}

const blocked=emptyMap()
for(let x=-78;x<=78;x+=6)blocked.items.push(item('wall',x,4))
console.log(JSON.stringify({
  runtime:process.version,missionRuns:5,
  firstLight:scene(defaultMap(),false),
  editorCoop:scene(stressMap(),true),
  blockedValidationMs:timed(()=>assert.equal(mapStatus(blocked).ok,false),31)
},null,2))
