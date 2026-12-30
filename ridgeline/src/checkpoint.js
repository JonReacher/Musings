// One in-memory checkpoint, created only at a solo stage boundary. Never
// serialize the simulation, a user's map, or the terrain/navigation cache.
// Keep shared identities between the squads, in-flight rounds and units.
import {attachSites} from './environment-sites.js'
import {rng} from './world.js'
import {copySpentMarker} from './equipment.js'

function copyRun(source){
  const seen=new Map()
  for(const u of source.units){
    if(u.primary)seen.set(u.primary,u.primary)
    if(u.sidearm)seen.set(u.sidearm,u.sidearm)
  }
  function copy(value){
    if(typeof value==='function'&&value.state)return rng(value.state(),true)
    if(!value||typeof value!=='object')return value
    if(seen.has(value))return seen.get(value)
    if(value instanceof Map){
      const map=new Map()
      seen.set(value,map)
      for(const [k,v] of value)map.set(copy(k),copy(v))
      return map
    }
    if(value instanceof Set){
      // Shotgun pellets share one hit and warning record.
      const set=new Set()
      seen.set(value,set)
      for(const x of value)set.add(copy(x))
      return set
    }
    const result=Array.isArray(value)?[]:{}
    seen.set(value,result)
    for(const k of Object.keys(value))result[k]=copy(value[k])
    return result
  }
  const state=copy(source)
  for(const team of source.teams)for(const {mark} of team)if(mark)copySpentMarker(mark,seen.get(mark))
  return state
}
export function saveStage(sim){
  if(sim.coop||!sim.operation?.stage||!sim.random.state||sim.players[0].hp<=0)return
  const {map,world,vehicles,random,events,checkpoint,...state}=sim
  sim.checkpoint={state:copyRun(state),seed:random.state(),integrity:vehicles.map(v=>v.integrity)}
}
export function retryStage(sim){
  if(!sim?.checkpoint||sim.coop||sim.status==='won')return false
  const {state,seed,integrity}=sim.checkpoint
  Object.assign(sim,copyRun(state))
  if(sim.battlefield){
    sim.world.mobiles=sim.battlefield.vehicles
    sim.world.craters=sim.battlefield.craters
  }
  sim.world.setJeeps(sim.jeeps)
  attachSites(sim)
  sim.vehicles.forEach((v,i)=>{v.integrity=integrity[i]})
  sim.random=rng(seed,true)
  sim.events.length=0
  sim.message('Checkpoint  /  '+sim.operation.stages[sim.operation.stage].name)
  return true
}
