import {forceLimits,forceRanges,garrisonPresets} from '../../ridgeline/src/forces/format.js'
import {effects} from '../../ridgeline/src/studio-effects.js'
import {cueModes,MAX_CUES} from '../../ridgeline/src/studio-cues.js'
import {effectPresets} from '../src/effect-presets.js'
import {startTerritory} from '../src/territory-draft.js'
import {infernoMap} from '../../ridgeline/src/inferno/map.js'
import {barrageKinds,incidentKinds,taskKinds} from '../../ridgeline/src/inferno/config.js'
import {presets} from '../../ridgeline/src/inferno/director.js'
import {mobileLabel} from '../../ridgeline/src/inferno/hulls.js'
import {fieldTypes,MAX_JEEPS} from '../../ridgeline/src/world.js'
import {mapSizes,terrainBases,wallSmoothingLevels,minGrade,maxGrade} from '../../ridgeline/src/landform.js'
import {waterSizes,maxWaters} from '../../ridgeline/src/water.js'
import {maxGrassZones} from '../../ridgeline/src/ecology.js'
import {roadNames,fireNames} from '../../ridgeline/src/theater.js'
import * as plans from '../../ridgeline/src/operation-plan.js'
import {assetGroups,toolKeywords,normalize} from '../src/editing.js'
import {biomes,populationSettings} from '../src/population.js'
import {packs,packPreset} from '../src/packs.js'
import {siteTypes,siteOptions} from './sites.mjs'
import {brushes,schema} from './recipe.mjs'
import {budgetKeys} from './validate.mjs'

export function catalog(topic,key){
  const topics=['schema','assets','packs','sites','biomes','terrain','operations','effects','presets','battlefield','forces','budget']
  if(!topic)return topics
  const lookup=(entries,describe=x=>x.name)=>{
    if(!key)return Object.fromEntries(Object.entries(entries).map(([k,s])=>[k,describe(s)]))
    if(!Object.hasOwn(entries,key))throw Error('Unknown '+topic+' entry '+key+'. Choose '+Object.keys(entries).join(', ')+'.')
    return entries[key]
  }
  if(topic==='schema')return key?lookup(schema):Object.keys(schema)
  if(topic==='assets')return assetGroups.flatMap(([group,keys])=>keys.flatMap(k=>{
    if(k==='road')return []
    const [name,width,depth,height]=fieldTypes[k]
    if(key&&!toolKeywords(k,name,group).includes(normalize(key)))return []
    const asset={k,name,width,depth,height,group}
    if(k==='jeep')Object.assign(asset,{drivable:true,scale:1,limit:MAX_JEEPS,replacesAutoParking:true})
    return [asset]
  }))
  if(topic==='packs')return key?{...packPreset({},key),notes:packs[key][4]}:lookup(packs,a=>a[0])
  if(topic==='biomes')return key?{...populationSettings({seed:1}),biome:key,keepGrades:false,...lookup(biomes)}:lookup(biomes)
  if(topic==='sites')return key?{...lookup(siteTypes),options:siteOptions}:lookup(siteTypes)
  if(topic==='terrain')return {size:mapSizes,base:terrainBases,wallSmoothing:wallSmoothingLevels,brushes:Object.keys(brushes),
    grassDensity:[0,150],grassZones:{fields:['x','z','radius','density'],max:maxGrassZones},
    waterBodies:{kinds:Object.keys(waterSizes),radius:[7,48],level:[-49,69],fields:['kind','x','z','radius','level','seed'],max:maxWaters},
    relief:[50,150],range:[minGrade/100,maxGrade/100],roads:roadNames,fire:fireNames}
  if(topic==='effects')return lookup(Object.fromEntries(effects.map(e=>[e.id,{...e,modes:cueModes(e.id),maxCues:MAX_CUES}])))
  if(topic==='presets')return lookup(Object.fromEntries(effectPresets.map(p=>[p.name,p])),p=>p.cues.length)
  if(topic==='forces'){
    const entries={policies:{garrison:'Reactive Garrison'},presets:garrisonPresets,
      limits:forceLimits,ranges:forceRanges,units:'Integer [min,max,default]. Metres and seconds. Angles r are quarter turns.',
      groups:'Unique id, name, policy, faction, enabled and director booleans. Place area with at and radius.',
      garrison:'Enemy only. Posts use at, r and optional to. Shelters use building ID and count. Use auto or assign walk-in props with accessible exits. Inspect with --forces.',
      example:{name:'Gate',pack:'europe',props:{lodge:{k:'terrace',at:[22,0]}},
        forces:{version:1,groups:[{id:'guard',policy:'garrison',area:{at:[22,0],radius:22},preset:'checkpoint',seed:3}]}}}
    return key?lookup(entries):entries
  }
  if(topic==='battlefield'){
    const example=infernoMap()
    const entries={presets,vehicles:mobileLabel,barrages:barrageKinds,events:incidentKinds,objectives:taskKinds,
      example:example.battlefield,territory:startTerritory(example,example.battlefield).territory}
    return key?lookup(entries):entries
  }
  if(topic==='operations')return Object.fromEntries(Object.entries(plans).filter(([,v])=>typeof v==='object'))
  if(topic==='budget')return budgetKeys
  throw Error('Choose '+topics.join(', ')+'.')
}
