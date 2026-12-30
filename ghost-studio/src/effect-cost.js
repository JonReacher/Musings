// Count requested instances before distance culling, slot replacement,
// coalescing and audio cooldowns. These are workload estimates, not FPS.
import {budgets,environmentCatalog} from '../../ridgeline/src/effect-catalog.js'
import {cueBudget} from '../../ridgeline/src/cue-player.js'
import {clamp,lerp,mapBound,point,rng,TAU} from '../../ridgeline/src/world.js'

// Lifetimes from FieldEffects, Damage, CombatLights and BattleAudio.
// Tracks, aircraft and hearing each have one dedicated mixer slot.
const blast=['Bursts',budgets.blasts,2.45]
const units={
  'combat.blast':blast,'environment.secondary':blast,
  'combat.muzzle':['Flash lights',budgets.lights,.107],
  'combat.round':['Tracers',budgets.traces,.115],
  'environment.power':['Circuits',budgets.circuits,32],
  'environment.sparks':['Fragments',budgets.shards,2,15],
  'environment.glass':['Fragments',budgets.shards,2,15],
  'audio.flyover':['Aircraft',1,9],'audio.tracks':['Tracks',1,3],
  'audio.concussion':['Hearing',1,2.7]
}
const lengths={snap:.125,echo:.414,debris:.51,artillery:2.16,mortar:.63,cannon:.95}
for(const [k,t] of Object.entries(lengths))units['audio.'+k]=['Sound voices',budgets.voices,t]
for(const [id,s] of Object.entries(environmentCatalog))if(s.limit)
  units[id]=[s.kind[0].toUpperCase()+s.kind.slice(1)+' sites',s.limit,s.duration]

function estimate(cue){
  const [pool,limit,life,slots=1]=units[cue.id]
  const duration=cue.duration??cue.remaining??life
  const {delay=0,interval=0,until=0,chance=100}=cue
  const instances=cue.disabled||!chance?0:cue.count??1
  const repeats=interval>0&&(!until||until>=delay+interval)
  // A repeat in a fixed facade or circuit extends the original site.
  const refresh=cue.mode!=='area'&&['environment.structure','environment.power'].includes(cue.id)
  const overlap=t=>instances*(!repeats?1:Math.min(Math.ceil(t/interval),
    until?1+Math.floor((until-delay)/interval):Infinity))
  const active=refresh?instances:overlap(duration)
  const rate=repeats?instances*chance/100/interval:0
  return {instances,rate,active,pool,limit,duration,slots,overlap}
}
const decimal=v=>Math.round(v*100)/100
export function effectCost(cue){
  const {instances,rate,active,pool,limit,slots}=estimate(cue)
  const label=instances?`${instances} per activation · ${pool} ${active*slots}/${limit}`:'Inactive'
  return {instances,rate:decimal(rate),active,pool,limit,label}
}

// Sample the first placement pattern with the same private seed as CuePlayer.
// Listener-relative sources have no stable map coordinates.
function locations(map,cue,i,count,out){
  const edge=mapBound(map)-1
  const random=rng(map.seed^Math.imul(i+1,0x9e3779b9))
  random() // probability draw
  for(let j=0;j<count;j++){
    let {x,z}=cue
    if(cue.mode==='area'){
      const p=point(cue,random()*TAU,cue.spread*Math.sqrt(random()))
      x=clamp(p.x,-edge,edge);z=clamp(p.z,-edge,edge)
    }else if(cue.mode==='path'){
      const u=count===1?.5:j/(count-1)
      x=lerp(x,cue.to.x,u);z=lerp(z,cue.to.z,u)
    }
    out.push({x,z})
  }
}
function densest(points){
  const radius=27
  let peak=null
  for(const {x,z} of points){
    let instances=0
    for(const p of points)if((p.x-x)**2+(p.z-z)**2<=radius**2)instances++
    if(!peak||instances>peak.instances)peak={x:decimal(x),z:decimal(z),instances,radius}
  }
  return peak
}

// Compare the busiest part of one salvo, before skipped strikes or lulls.
// Gameplay sites have a separate host pool. Explosions still share the view.
function barrage(r,add){
  const count=t=>Math.min(r.rounds,Math.ceil(1000*t/r.spacingMs))
  add('Shells in flight',16,count(.7))
  if(r.kind==='flare'||r.kind==='smoke'){
    const [pool,limit,life]=units['environment.'+r.kind],n=count(r.cosmetic?life:r.duration)
    add(r.cosmetic?pool:'Shared '+pool.toLowerCase(),limit,n)
    if(r.kind==='flare')add('Site lights',budgets.continuousLights,n)
  }else{
    add(blast[0],blast[1],count(blast[2]))
    add('Pressure rings',budgets.waves,count(.45))
    if(!r.cosmetic&&r.kind!=='distant')add('Terrain craters',12,count(r.duration))
  }
}
export function effectLoad(map){
  let cues=0,instances=0,rate=0,active=0,global=0
  const uses=new Map(),points=[],starts=new Map(),warnings=[]
  // Compare coincident launch times separately from long-lived pool load.
  // Pool sums assume all schedules in the same lighting state overlap.
  function add(key,limit,n,time,store=uses){
    if(!store.has(key))store.set(key,{day:0,night:0,limit})
    const use=store.get(key)
    if(time!=='night')use.day+=n
    if(time!=='day')use.night+=n
  }
  for(const [i,cue] of (map.studioEffects?.cues??[]).entries()){
    const e=estimate(cue)
    if(!e.instances)continue
    cues++;instances+=e.instances;rate+=e.rate;active+=e.active
    if(cue.mode==='global')global+=e.instances
    else locations(map,cue,i,e.instances,points)
    add(e.pool,e.limit,e.active*e.slots,cue.time)
    add(cue.trigger?.kind??cue.delay??0,cueBudget,e.instances,cue.time,starts)
    if(['environment.structure','environment.wreck','environment.flare'].includes(cue.id))
      add('Site lights',budgets.continuousLights,e.active,cue.time)
    if(units[cue.id]===blast){
      add('Pressure rings',budgets.waves,e.overlap(.36+.09*(cue.scale??1)),cue.time)
      add('Flash lights',budgets.lights,e.overlap(.48*(cue.scale??1)),cue.time)
    }
    if(cue.id==='combat.round'&&cue.material!=='air')
      add('Impacts',budgets.impacts,e.overlap(.84),cue.time)
  }
  for(const r of map.battlefield?.barrages??[])barrage(r,add)
  const peak=densest(points)
  const high=u=>Math.max(u.day,u.night)
  const burst=Math.max(0,...[...starts.values()].map(high))
  if(burst>cueBudget)warnings.push(`${burst} instances may start together. Stagger starts to stay within ${cueBudget} per frame.`)
  const pools=Array.from(uses,([pool,u])=>({pool,active:high(u),limit:u.limit}))
  for(const p of pools)if(p.active>p.limit)
    warnings.push(`${p.pool} could need ${p.active} of ${p.limit} slots. Reduce overlap or increase intervals.`)
  rate=decimal(rate)
  return {cues,instances,rate,active,global,peak,pools,warnings,
    label:`${instances} instances · ${rate}/s repeats · ${active} active if aligned`}
}
