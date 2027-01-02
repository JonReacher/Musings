import {territorialRules} from '../../ridgeline/src/inferno/config.js'
import {dist,mapBound} from '../../ridgeline/src/world.js'
import cinder from '../../ridgeline/missions/cinder-inferno.json' with {type:'json'}
import {startBattle} from './battle-draft.js'

export const factions=['friendly','enemy']
export const factionNames=['Friendly','Enemy']
export const pins={starts:'Deployment',spawns:'Reinforcement',route:'Waypoint'}

// The same per-side array order is used by the inspector, map, 3D view
// and history. Keys identify the source list even when two points coincide.
export function sidePins(side){
  return Object.entries(pins).flatMap(([key,name])=>side[key].map((p,n)=>({
    p,key,n,label:name+' '+(n+1),path:key+'.'+n+'.'
  })))
}

export function mirrorForces(zone,source){
  const from=zone.sides[source],to=zone.sides[1-source]
  for(const key of ['start','reserve','interval','wave','cap','vehicles','replacements'])to[key]=from[key]
}

// Seed new drafts from the shipped battle. Keep geometry local to the map
// and leave old missions and saved presets on Commander's file defaults.
export function draftForces(sides=[{},{}],balance=cinder.battlefield.territory.sides){
  if(sides.length!==2)throw Error('Configure both territorial factions.')
  return sides.map((side,f)=>{
    const {start,reserve,interval,wave,cap,replacements}=balance[f]
    // A recipe can request a small cap or a larger initial force alone.
    // If both are supplied, let Commander check the authored values.
    return {start:Math.min(start,side.cap??cap),cap:Math.max(cap,side.start??start),
      reserve,interval,wave,replacements,...side}
  })
}

export function startTerritory(map,battle=startBattle(map,true)){
  if(battle.territory)return battle
  const {x,z}=battle.points[1]
  const radius=Math.max(4,Math.floor(Math.min(28,mapBound(map)-Math.max(Math.abs(x),Math.abs(z)),
    ...battle.bases.map(p=>dist(p,{x,z})-4))))
  const rules=territorialRules({sides:draftForces()},battle.bases)
  return {...battle,territory:{x,z,radius,ratio:2,hold:120,minimum:1,...rules}}
}

// Advisory only. Keep asymmetric scenarios playable. Actual placement,
// connectivity, numeric limits and deployment rules belong to Commander.
export function territoryWarnings(battle,forces){
  const zone=battle?.territory
  if(!zone)return []
  const warnings=[]
  let active=0
  if(!forces)for(const [f,side] of zone.sides.entries()){
    const name=factionNames[f]
    active+=side.cap
    const maximum=Math.min(side.start+side.reserve,side.cap)
    if(maximum<zone.minimum)
      warnings.push(name+' forces cannot meet the minimum occupation.')
    else if(maximum<zone.ratio)
      warnings.push(name+' forces need an empty opposing zone to reach this ratio.')
    if(side.wave>side.cap)warnings.push(name+' waves exceed the active cap and can deploy only in part.')
    if(side.reserve>300||side.wave>20&&side.interval<10)
      warnings.push(name+' reinforcement load is high. Check pacing and deployment cost.')
    const count=battle.vehicles?.filter(v=>v.f===f).length??0
    if(count&&!side.vehicles)warnings.push(name+' support routes are disabled.')
    else if(count>5||count&&side.replacements>20)warnings.push(name+' heavy support may increase frame times.')
  }
  if(active>80)warnings.push(active+' active infantry slots. Profile waves on slower devices.')
  if(zone.timeLimit&&zone.timeLimit<zone.hold)warnings.push('The clock expires before a full hold is possible.')
  return warnings
}
