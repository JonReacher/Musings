// From ridgeline/: node tests/territory-profile.mjs --seconds 1800 --seed 7
// Comparison maps: --map ../ghost-studio/examples/cinder-lane.json or
// --map ../ghost-studio/examples/inferno/ember-square.json
// Add --cpu on Node >=24.6 to sample host thread CPU time alongside wall
// timing. Kernel accounting can round short CPU samples to zero. Use wall
// distributions for short operations and CPU totals for cross-run context.
// Host simulation only. No combat shortcuts, rendering, sleeps or transport.
// The trajectory checksum compares deterministic outcomes across revisions.
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {parseArgs} from 'node:util'
import {Mission} from '../src/sim.js'
import {DEFAULT_SQUAD} from '../src/kits.js'
import {deploymentWorld} from '../src/world.js'
import {countForces} from '../src/inferno/territory.js'

const {values}=parseArgs({options:{cpu:{type:'boolean'},map:{type:'string'},seed:{type:'string',default:'7'},seconds:{type:'string',default:'300'}}})
const seed=Number(values.seed),seconds=Number(values.seconds)
if(!Number.isSafeInteger(seconds)||seconds<1||seconds>10800||!Number.isSafeInteger(seed))throw Error('Use whole seconds (1–10800) and an integer seed.')
const source=readFileSync(values.map??new URL('../missions/cinder-inferno.json',import.meta.url))
const checksum=createHash('sha256').update(source)
function threadMs(){
  const {user,system}=process.threadCpuUsage()
  return (user+system)/1000
}
const when=values.cpu?threadMs:()=>performance.now()
const round=v=>+v.toFixed(4)
const summarize=values=>{
  const n=values.length
  if(!n)return {samples:0}
  values.sort((a,b)=>a-b)
  const pct=f=>round(values[Math.ceil(n*f)-1])
  return {samples:n,median:pct(.5),mean:round(values.reduce((a,b)=>a+b)/n),p95:pct(.95),p99:pct(.99),max:pct(1)}
}
const loading=when()
const world=deploymentWorld(JSON.parse(source)),sim=new Mission(world.map,{world,battleSeed:seed,squads:[DEFAULT_SQUAD]})
const b=sim.battlefield,t=sim.territory
const fleet=b?.vehicles??[]
// The browser builds collision geometry once when attaching its view.
world.prepareSurfaces()
const loadMs=when()-loading
const times=[],waves=[],nav=[],controls=[],infantry=[],vehicles=[],heap=[]
const wall=values.cpu?{hostMs:[],waveMs:[],pathMs:[],countMs:[]}:null
const path=world.nav.path
let navMs=0
world.nav.path=function(a,b){
  const wallStart=wall&&performance.now()
  const start=when(),route=path.call(this,a,b),ms=when()-start
  wall?.pathMs.push(performance.now()-wallStart)
  navMs+=ms;nav.push(ms)
  return route
}
const clock=performance.now()
for(let i=1;i<=seconds*30&&sim.status==='live';i++){
  const wallStart=wall&&performance.now(),before=when()
  sim.step(1/30)
  const ms=when()-before
  times.push(ms)
  wall?.hostMs.push(performance.now()-wallStart)
  if(sim.events.some(e=>e.event==='infantry.wave')){
    waves.push(ms)
    wall?.waveMs.push(wall.hostMs.at(-1))
  }
  sim.events.length=0
  infantry.push(t?t.active[0]+t.active[1]:sim.combatants.reduce((n,u)=>n+Number(u.hp>0&&!u.dead),0))
  vehicles.push(fleet.reduce((n,v)=>n+Number(v.active&&v.hp>0),0))
  if(i%30===0){
    heap.push(process.memoryUsage().heapUsed/(1<<20))
    // Recount into separate scratch counters outside the measured tick.
    if(t){
      const sample={units:sim.units,map:sim.map,territory:{active:[0,0],counts:[0,0],report:{samples:[]}}}
      const wallStart=wall&&performance.now(),start=when()
      for(let n=0;n<64;n++)countForces(sample)
      controls.push((when()-start)/64)
      wall?.countMs.push((performance.now()-wallStart)/64)
    }
    checksum.update(JSON.stringify([sim.status,t?.counts,t?.reserves,t?.held,b?.stats,
      sim.units.map(u=>[u.x,u.z,u.hp,u.ammo]),fleet.map(v=>[v.x,v.z,v.hp])]))
  }
}
const elapsed=performance.now()-clock
console.log(JSON.stringify({map:world.map.name,node:process.version,mapHash:createHash('sha256').update(source).digest('hex'),seed,seconds:round(sim.time),status:sim.status,
  timing:values.cpu?'thread CPU':'wall',loadMs:round(loadMs),elapsedWallMs:round(elapsed),
  hostMs:summarize(times),waveMs:summarize(waves),pathMs:summarize(nav),pathTotalMs:round(navMs),
  heapMiB:summarize(heap),countMs:summarize(controls),activeInfantry:summarize(infantry),activeVehicles:summarize(vehicles),
  counts:t?.counts,reserves:t?.reserves,shots:b?.stats.shots,losses:b?.stats.losses,
  wall:wall?Object.fromEntries(Object.entries(wall).map(([k,v])=>[k,summarize(v)])):undefined,
  digest:checksum.digest('hex')}))
