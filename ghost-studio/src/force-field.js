import {at,dist,mapBound,pos} from '../../ridgeline/src/world.js'
import {cleanForces,forceLimits} from '../../ridgeline/src/forces/format.js'
import {near} from './battle-draft.js'
import {availableId} from './force-draft.js'

export const fieldPins={starts:'Assembly',gates:'Gate',route:'Waypoint',destinations:'Destination'}
export const factionNames=['friendly','enemy']
export const mirrorKeys=['start','reserve','cap','interval','wave','setback','clearance','vehicles','replacements']
export function mirrorField(source,target){
  if(source===target||source?.policy!=='territorial'||target?.policy!=='territorial')
    throw Error('Select two different field formations.')
  for(const key of mirrorKeys)target[key]=source[key]
}
export function fieldOwners(layer,v){
  return layer.groups.filter(g=>g.policy==='territorial'&&g.faction===factionNames[v.f])
}
// When a second formation would make the implicit choice ambiguous,
// record the old owner before adding it. Leave other routes untouched.
export function retainOwners(map,layer,links,faction){
  for(const [i,v] of (map.battlefield?.vehicles??[]).entries()){
    if(links[i]||faction!==factionNames[v.f])continue
    const owners=fieldOwners(layer,v)
    if(owners.length===1)links[i]=owners[0].id
  }
}
function nextId(groups){return availableId('group-',new Set(groups.map(o=>o.id)))}

export function copyGroup(layer,g,id=nextId(layer.groups)){
  const copy={...structuredClone(g),id,name:g.name.slice(0,34)+' copy',enabled:false}
  layer.groups.push(copy)
  return copy
}

// Search only on creation. Subsequent edits always preserve authored pins.
// Opposing formations use the same line of contact and opposite approaches.
export function createGroup(scene,layer,policy,{id=nextId(layer.groups),faction}={}){
  const {world:w}=scene,{map,bound}=w,{groups}=layer
  if(groups.length>=forceLimits.groups)throw Error('Group limit reached.')
  const value={id,policy,seed:map.seed}
  if(policy==='garrison'){
    Object.assign(value,{name:'Garrison '+(groups.length+1),faction,
      area:{x:0,z:0,radius:Math.min(35,bound-2)},reserve:3})
  }else if(policy==='territorial'){
    const alpha=at(map,'alpha')
    faction??=groups.some(g=>g.policy===policy&&g.faction==='friendly')?'enemy':'friendly'
    const sign=(Math.sign(alpha.z)||1)*(faction==='friendly'?1:-1)
    const radius=Math.min(48,Math.floor(bound*.32)),area={x:0,z:0,radius}
    const setback=Math.min(24,bound-radius-16)
    function place(depth,limit,test=()=>true){
      const result=near(pos(0,sign*depth),limit,p=>{
        if(Math.max(Math.abs(p.x),Math.abs(p.z))<=bound-1&&test(p)&&
          !w.blocked(p.x,p.z,.7)&&!w.roomAt(p.x,p.z)&&w.nav.reachable(alpha,p))return p
      })
      // Leave an obstructed pin visible and editable on dense maps.
      // Shared deployment validation prevents a blocked route from playing.
      return result??pos(0,sign*depth)
    }
    const target=place(0,radius,p=>dist(p,area)<=radius)
    const gate=place(Math.min(220,bound-9),40,p=>Math.max(Math.abs(p.x),Math.abs(p.z))<=bound-5&&dist(p,area)>=radius+setback+5)
    const start=place(radius+9,25,p=>sign*p.z>=radius)
    Object.assign(value,{faction,name:(faction==='friendly'?'Friendly':'Enemy')+' formation '+(groups.length+1),
      area,setback,starts:[start],gates:[{...gate,radius:5}],destinations:[target]})
  }else throw Error('Choose garrison or territorial.')
  const g=cleanForces({version:1,groups:[value]},bound).groups[0]
  groups.push(g)
  return g
}

// Opt-in conversion reads Commander's resolved sides. Never reapply the
// city preset to an existing sparse file. Keep the victory zone intact.
export function importFormations(map,layer){
  const {battlefield:b}=map,zone=b?.territory
  if(!zone)throw Error('Choose an existing territorial battlefield to import.')
  if(layer.groups.some(g=>g.policy==='territorial'))throw Error('This map already has field formations.')
  const bound=mapBound(map),{x,z}=zone
  const destinations=b.points.map(({x,z,radius})=>({x,z,radius}))
  const radius=Math.ceil(Math.max(...destinations.map(p=>dist(p,zone)+p.radius)))
  const area={x,z,radius:Math.max(3,Math.min(radius,Math.floor(bound-Math.max(Math.abs(x),Math.abs(z)))))}
  const groups=[...layer.groups]
  const owners=zone.sides.map(({starts,spawns,route,...settings},f)=>{
    const id=nextId(groups)
    const gates=spawns.map(p=>({...p,radius:Math.max(1,Math.min(5,Math.floor(bound-Math.max(Math.abs(p.x),Math.abs(p.z)))))}))
    groups.push({id,name:f?'Enemy formation':'Friendly formation',faction:factionNames[f],
      policy:'territorial',includeSquads:!f,area,seed:map.seed,...settings,starts,gates,route,destinations})
    return id
  })
  layer.groups=cleanForces({...layer,groups},bound).groups
  return (b.vehicles??[]).map(v=>owners[v.f])
}
