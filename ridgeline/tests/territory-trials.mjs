// From ridgeline/: node tests/territory-trials.mjs --rounds 8 --jobs 2 > trials.jsonl
// Use --map file.json for the real authored rules and --seconds 3600 for a
// longer observation window. A live cutoff never becomes a simulated draw.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseArgs} from 'node:util'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {Mission} from '../src/sim.js'
import {DEFAULT_SQUAD} from '../src/kits.js'
import {deploymentWorld,dist2,item,pos} from '../src/world.js'
import {infernoMap} from '../src/inferno/map.js'

// A short, rotationally paired district for command comparisons. Preserve
// the two armies' real weapons, movement, director and combat resolution.
function district(){
  const map=infernoMap(),b=map.battlefield
  map.name='Ash Crossing trials'
  map.collectIntel=false
  map.items=map.items.filter(o=>['alpha','bravo','extract','prisoner'].includes(o.k))
  delete map.terrainPaint
  b.points.forEach((p,i)=>p.x=18*(i-1))
  b.events=[]
  b.bases=[pos(0,36),pos(0,-36)]
  b.territory={x:0,z:0,radius:26,hold:30,sides:[0,1].map(()=>({
    start:16,cap:20,reserve:16,wave:4,interval:16,replacements:1
  }))}
  b.vehicles=[];b.barrages=[]
  for(const f of [0,1]){
    const d=f?-1:1
    for(const [k,x,z] of [['shopHit',31,11],['warehouseHit',-34,18],['shed',-23,9],
      ['wall',19,8],['crate',20,14],['sandbags',5,11],['sandbags',-5,22],['crate',-5,4]])
      map.items.push(item(k,x*d,z*d,2*f))
    const at=(x,z)=>pos(x*d,z*d)
    b.vehicles.push({kind:'tank',f,from:at(-12,37),to:at(-12,8),delay:4,respawn:40},
      {kind:'mg',f,from:at(12,18),to:at(12,0),delay:0,respawn:40})
    for(const [kind,x,delay,interval] of [['mortar',18,10,26],['artillery',5,20,32]])
      b.barrages.push({kind,...at(x,0),spread:9,radius:6,delay,interval,rounds:3,
        spacingMs:1000,duration:8,cosmetic:false})
  }
  return map
}

// Test fixture only. Return the five player seats to the starting allotment.
// The actual opening muster fills those vacancies at the gate on tick one.
// No player enters perception queries or contributes casualties or kills.
function autonomous(s){
  for(const u of s.friendlies)Object.assign(u,{hp:0,dead:true,waiting:true})
  s.players.length=0
  s.territory.starting[0]-=s.friendlies.length
  s.territory.deployed[0]-=s.friendlies.length
  s.battlefield.openingRetry[0]=0
}

// Isolate command choices. Same default kits and stationary, non-firing
// commander for all four policies. Never aim or teleport a squad member.
function orders(s,mode,tick){
  if(mode==='ai')return
  const b=s.battlefield,zone=b.config.territory
  if(!tick){
    const inside=b.points.filter(p=>dist2(p,zone)<zone.radius**2)
    if(mode==='idle'){s.order(0,0,'hold');s.order(0,0,'silent')}
    if(mode==='bad'){s.order(0,0,'silent');s.order(0,0,'move',b.config.bases[1])}
    if(mode==='average')s.order(0,0,'move',inside[Math.floor(inside.length/2)])
    if(mode==='effective'){
      s.order(0,1,'push',inside[0])
      s.order(0,2,'push',inside.at(-1))
      s.order(0,0,'sneak')
    }
  }
  if(mode==='effective'&&tick%90===0&&s.friendlies.some(u=>!u.dead&&!u.hp)&&
    !s.friendlies.some(u=>u.rescue!=null))s.order(0,0,'help')
}

function trial(source,{mode,seed},seconds){
  const world=deploymentWorld(source)
  const s=new Mission(world.map,{world,battleSeed:seed,squads:[DEFAULT_SQUAD]})
  const b=s.battlefield,t=s.territory,zone=b.config.territory
  if(mode==='ai')autonomous(s)
  const held=[0,0],starts=[0,0],vehiclesLost=[0,0],vehicleDowns=[0,0],barrageDowns=[0,0]
  let contested=0,empty=0,noLead=0,previous=-1
  for(let tick=0;tick<seconds*30&&s.status==='live';tick++){
    if(tick%90===0)orders(s,mode,tick)
    s.step(1/30)
    if(!tick&&mode==='ai'){
      assert.equal(s.players.length,0)
      assert.ok(s.friendlies.every(u=>u.dead&&u.waiting&&!u.hp))
      for(const f of [0,1]){
        assert.equal(t.starting[f],b.teams[f].filter(u=>u.hp>0).length)
        assert.equal(t.reserves[f],zone.sides[f].reserve)
      }
    }
    if(t.leader!==-1){
      held[t.leader]++
      if(previous!==t.leader)starts[t.leader]++
    }else if(!t.counts[0]&&!t.counts[1])empty++
    else if(t.counts[0]&&t.counts[1])contested++
    else noLead++
    previous=t.leader
    // Resolve unowned support hits in emission order. Cannon hits and
    // barrage impacts precede their own damage. Mounted bursts use "shot".
    let barrage=false
    for(const e of s.events){
      if(e.type==='battle'){
        if(e.event==='vehicle.loss')vehiclesLost[e.f]++
        if(e.event==='vehicle.hit')barrage=false
        if(e.event==='barrage.impact')barrage=true
      }
      if(e.type==='damage'&&e.down&&e.by==null){
        const downs=e.cause==='blast'&&barrage?barrageDowns:vehicleDowns
        downs[+(s.units[e.id].side===2)]++
      }
    }
    s.events.length=0
  }
  const squadDead=mode==='ai'?0:s.friendlies.filter(u=>u.dead).length
  const squadDown=mode==='ai'?0:s.friendlies.filter(u=>!u.dead&&!u.hp).length
  const deaths=[b.stats.losses[0]+squadDead,b.stats.losses[1]]
  const spent=zone.sides.map((side,f)=>side.reserve-t.reserves[f])
  for(const f of [0,1]){
    assert.equal(t.deployed[f],t.starting[f]+spent[f])
    assert.equal(t.deployed[f],t.active[f]+deaths[f]+(f?0:squadDown))
  }
  return {mode,seed,status:s.status,reason:t.reason||'cutoff',seconds:round(s.time),
    starting:t.starting,deployed:t.deployed,deaths,spent,reserves:t.reserves,remaining:t.active,zone:t.counts,
    contested:duration(contested),empty:duration(empty),belowMinimum:duration(noLead),superior:held.map(duration),
    countdowns:starts,vehiclesLost,vehicleDowns,barrageDowns,mortars:b.stats.impacts.mortar,
    artillery:b.stats.impacts.artillery,squadDead,squadDown,squadKills:s.stats.neutralized,
    revives:s.stats.revives,commands:s.stats.commands,leaderShots:s.stats.shots}
}
const round=n=>Math.round(n*100)/100
const duration=ticks=>round(ticks/30)
function mean(values){
  if(!values.length)return null
  if(Array.isArray(values[0]))return values[0].map((_,i)=>mean(values.map(v=>v[i])))
  return round(values.reduce((sum,n)=>sum+n,0)/values.length)
}
function summarize(rows){
  const results=Object.fromEntries(['won','lost','draw','live'].map(k=>[k,rows.filter(r=>r.status===k).length]))
  const ended=rows.filter(r=>r.status!=='live')
  const victories=ended.filter(r=>r.status!=='draw').map(r=>r.seconds).sort((a,b)=>a-b)
  const metrics=Object.keys(rows[0]).filter(k=>!['mode','seed','status','reason'].includes(k))
  return {rounds:rows.length,...results,friendlyWinPct:ended.length?round(100*results.won/ended.length):null,
    enemyWinPct:ended.length?round(100*results.lost/ended.length):null,
    victoryRange: victories.length?[victories[0],victories.at(-1)]:null,
    victoriesUnder15Minutes:victories.filter(t=>t<900).length,
    completedMeans:Object.fromEntries(metrics.map(k=>[k,mean(ended.map(r=>r[k]))]))}
}
const profiles=['ai','idle','bad','average','effective']
const emit=value=>console.log(JSON.stringify(value))
if(isMainThread){
  const {values:v}=parseArgs({options:Object.fromEntries(['map','jobs','seed','rounds','seconds','modes'].map(k=>[k,{type:'string'}]))})
  const source=v.map?JSON.parse(readFileSync(v.map,'utf8')):district()
  const modes=v.modes?.split(',')??profiles
  const jobs=Number(v.jobs??1),rounds=Number(v.rounds??6),first=Number(v.seed??1),seconds=Number(v.seconds??300)
  assert([rounds,jobs,seconds].every(n=>Number.isSafeInteger(n)&&n>0)&&jobs<=16)
  assert(Number.isSafeInteger(first)&&first>=0&&first+rounds<=2**32)
  assert(modes.every(m=>profiles.includes(m))&&new Set(modes).size===modes.length)
  const zone=deploymentWorld(source).map.battlefield?.territory
  assert(zone,'Supply a Territorial Supremacy mission')
  emit({map:source.name,zone,modes,rounds,first,seconds,pairs:['friendly','enemy']})
  const tasks=Array.from({length:rounds},(_,i)=>modes.map(mode=>({mode,seed:first+i}))).flat()
  const results=[]
  function save(row){results.push(row);emit(row)}
  if(jobs===1)for(const task of tasks)save(trial(source,task,seconds))
  else await Promise.all(Array.from({length:Math.min(jobs,tasks.length)},(_,i)=>new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:{source,seconds,tasks:tasks.filter((_,j)=>j%jobs===i)}})
    worker.on('message',save).on('error',reject).on('exit',code=>code?reject(Error('Worker exit '+code)):resolve())
  })))
  emit({summary:Object.fromEntries(modes.map(mode=>[mode,summarize(results.filter(r=>r.mode===mode))]))})
}else{
  for(const task of workerData.tasks)parentPort.postMessage(trial(workerData.source,task,workerData.seconds))
}
