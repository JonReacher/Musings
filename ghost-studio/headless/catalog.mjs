import {fieldTypes} from '../../ridgeline/src/world.js'
import {mapSizes,terrainBases,wallSmoothingLevels,minGrade,maxGrade} from '../../ridgeline/src/landform.js'
import {roadNames,fireNames} from '../../ridgeline/src/theater.js'
import * as plans from '../../ridgeline/src/operation-plan.js'
import {assetGroups,toolKeywords,normalize} from '../src/editing.js'
import {biomes,populationSettings} from '../src/population.js'
import {packs,packPreset} from '../src/packs.js'
import {siteTypes,siteOptions} from './sites.mjs'
import {brushes,schema} from './recipe.mjs'
import {budgetKeys} from './validate.mjs'

export function catalog(topic,key){
  const topics=['schema','assets','packs','sites','biomes','terrain','operations','budget']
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
    return !key||toolKeywords(k,name,group).includes(normalize(key))?[{k,name,width,depth,height,group}]:[]
  }))
  if(topic==='packs')return key?{...packPreset({},key),notes:packs[key][4]}:lookup(packs,a=>a[0])
  if(topic==='biomes')return key?{...populationSettings({seed:1}),biome:key,keepGrades:false,...lookup(biomes)}:lookup(biomes)
  if(topic==='sites')return key?{...lookup(siteTypes),options:siteOptions}:lookup(siteTypes)
  if(topic==='terrain')return {size:mapSizes,base:terrainBases,wallSmoothing:wallSmoothingLevels,brushes:Object.keys(brushes),
    relief:[50,150],range:[minGrade/100,maxGrade/100],roads:roadNames,fire:fireNames}
  if(topic==='operations')return Object.fromEntries(Object.entries(plans).filter(([,v])=>typeof v==='object'))
  if(topic==='budget')return budgetKeys
  throw Error('Choose '+topics.join(', ')+'.')
}
