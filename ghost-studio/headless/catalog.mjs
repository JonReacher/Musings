import {materialOptions} from '../../ridgeline/src/combat-materials.js'
import {featureFields} from './landscape-actions.mjs'
import {featureTypes,featureSettings} from '../src/features.js'
import {emptyMap,actors,isSolid,singles,MAX_GUARDS} from '../../ridgeline/src/world.js'
import {editableMap} from '../../ridgeline/src/editor-state.js'
import {createRequire} from 'node:module'
import {labels} from '../src/trigger-options.js'
import {collection} from '../src/effect-collection.js'
import {actions} from './actions.mjs'
import {fieldPins,mirrorKeys} from '../src/force-field.js'
import {fieldDefaults,forceLimits,forceRanges,garrisonPresets,policies,groupFields} from '../../ridgeline/src/forces/format.js'
import {effects} from '../../ridgeline/src/studio-effects.js'
import {cueModes,defaultCue,MAX_CUES} from '../../ridgeline/src/studio-cues.js'
import {effectPresets} from '../src/effect-presets.js'
import {directorPreview} from '../src/battle-draft.js'
import {fireFields} from '../../ridgeline/src/firefight.js'
import {environmentDefaults} from '../../ridgeline/src/environment.js'
import {fogPresets} from '../../ridgeline/src/fog.js'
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

function templates(){
  // Node 24 can load the shared ESM library on demand. Keep normal
  // builds, validation and other catalogs independent of example files.
  const {studioTemplates}=createRequire(import.meta.url)('../src/templates.js')
  return Object.fromEntries(studioTemplates().map(([map,description])=>[
    normalize(map.name).replace(/[^a-z0-9]+/g,'-'),{map,description}
  ]))
}
export function template(key){
  const all=templates()
  if(!Object.hasOwn(all,key))throw Error('Choose a template from catalog templates.')
  return editableMap(all[key].map)
}

export function catalog(topic,key){
  const topics=['schema','templates','assets','markers','packs','sites','biomes','features','terrain','environment','firefight','operations','library','effects','triggers','presets','battlefield','forces','actions','budget']
  if(!topic)return topics
  const lookup=(entries,describe=x=>x.name)=>{
    if(!key)return Object.fromEntries(Object.entries(entries).map(([k,s])=>[k,describe(s)]))
    if(!Object.hasOwn(entries,key))throw Error('Unknown '+topic+' entry '+key+'. Choose '+Object.keys(entries).join(', ')+'.')
    return entries[key]
  }
  if(topic==='schema')return key?lookup(schema):Object.keys(schema)
  if(topic==='templates')return lookup(Object.fromEntries(Object.entries(templates()).map(([id,{map,description}])=>
    [id,{name:map.name,version:map.version,description,items:map.items.length,groups:map.forces?.groups.length}])))
  if(topic==='markers')return lookup(Object.fromEntries([...singles,...actors].map(k=>[k,{
    name:fieldTypes[k][0],required:singles.includes(k),combinedLimit:actors.includes(k)?MAX_GUARDS:undefined,
    apply:{op:'asset.place',kind:k,at:[20,0],...(k==='patrol'?{to:[25,0]}:{})}
  }])))
  if(topic==='assets')return assetGroups.flatMap(([group,keys])=>keys.flatMap(k=>{
    if(k==='road')return []
    const [name,width,depth,height]=fieldTypes[k]
    if(key&&!toolKeywords(k,name,group).includes(normalize(key)))return []
    const asset={k,name,width,depth,height,group}
    const options=materialOptions(k,isSolid(k))
    if(options.length)asset.combatMaterials=options
    if(k==='jeep')Object.assign(asset,{drivable:true,scale:1,limit:MAX_JEEPS,replacesAutoParking:true})
    return [asset]
  }))
  if(topic==='packs')return key?{...packPreset({},key),notes:packs[key][4]}:lookup(packs,a=>a[0])
  if(topic==='biomes')return key?{...populationSettings({seed:1}),biome:key,keepGrades:false,...lookup(biomes)}:lookup(biomes)
  if(topic==='sites')return key?{...lookup(siteTypes),options:siteOptions}:lookup(siteTypes)
  if(topic==='firefight'){
    const entries=Object.fromEntries(Object.entries(fireFields).map(([key,[label,value,min,max]])=>
      [key,{label,default:value,min,max}]))
    return key?lookup(entries):entries
  }
  if(topic==='environment'){
    const entries={defaults:environmentDefaults,fog:fogPresets,visibility:'0 or whole metres from 25 to 500',
      time:['day','night'],exposure:[60,140],fixtures:[true,false],sky:['alpine','desert'],backdrop:['pines','open']}
    return key?lookup(entries):entries
  }
  if(topic==='terrain')return {size:mapSizes,base:terrainBases,wallSmoothing:wallSmoothingLevels,brushes:Object.keys(brushes),
    grassDensity:[0,150],grassZones:{fields:['x','z','radius','density'],max:maxGrassZones},
    waterBodies:{kinds:Object.keys(waterSizes),radius:[7,48],level:[-49,69],fields:['kind','x','z','radius','level','seed'],max:maxWaters},
    relief:[50,150],range:[minGrade/100,maxGrade/100],roads:roadNames,fire:fireNames}
  if(topic==='triggers')return lookup(Object.fromEntries(Object.entries(labels).map(([kind,name])=>[kind,{
    name,trigger:kind==='schedule'?null:{kind,...(kind==='enter'&&{radius:12}),...(kind==='threshold'&&{threshold:1})},
    ...(kind==='enter'&&{radius:[1,100]}),...(kind==='threshold'&&{threshold:[.1,2]}),
    ...(['capture','loss'].includes(kind)&&{point:'Optional 0, 1 or 2'})
  }])))
  if(topic==='library')return lookup(Object.fromEntries(collection.map(e=>[e.id,e])))
  if(topic==='effects')return lookup(Object.fromEntries(effects.map(e=>[e.id,{
    ...e,modes:cueModes(e.id),defaults:defaultCue(e.id),maxCues:MAX_CUES
  }])))
  if(topic==='presets')return lookup(Object.fromEntries(effectPresets.map(p=>[p.name,p])),p=>p.cues.length)
  if(topic==='features')return lookup(Object.fromEntries(Object.entries(featureTypes).map(([kind,info])=>{
    const fields=featureFields(kind),settings=featureSettings(emptyMap(),kind)
    const defaults=Object.fromEntries(fields.filter(k=>k in settings).map(k=>[k,k==='seed'?'map seed':
      k==='count'&&info.group==='nature'?'by region and map size':k==='count'&&kind==='grass'?'map density':settings[k]]))
    return [kind,{...info,fields,defaults,apply:{op:'feature.place',kind,options:{count:info.count}}}]
  })))
  if(topic==='actions')return key?lookup(actions):actions
  if(topic==='forces'){
    const entries={policies,fields:groupFields,presets:garrisonPresets,
      limits:forceLimits,ranges:forceRanges,units:'Integer [min,max,default]. Metres and seconds. Angles r are quarter turns.',
      groups:'Unique id, name, policy, faction, enabled and director booleans. Place area with at and radius.',
      garrison:'Enemy only. Posts use at, r and optional to. Shelters use building ID and count. Use auto or assign walk-in props with accessible exits. Inspect with --forces.',
      territorial:{pins:fieldPins,defaults:fieldDefaults,mirror:mirrorKeys,faction:['friendly','enemy'],
        order:'Assembly is for mission start. Later arrivals follow the ordered route from any eligible gate to a destination inside area.',
        safety:'Keep every gate radius outside area plus setback. Clearance and geometric visibility apply to both commanders.',
        support:'vehicles defaults true. Use battlefield.vehicles[].force to link a formation. includeSquads defaults false.'},
      field:{name:'Field',pack:'europe',size:320,landmarks:{bridge:[0,0]},forces:{groups:['friendly','enemy'].map((faction,f)=>{
        const sign=f?-1:1
        return {policy:'territorial',id:f?'north':'south',faction,...fieldDefaults,area:{at:'bridge',radius:36},
          starts:[[0,65*sign]],gates:[{at:[4,145*sign],radius:6}],route:[[8,97*sign]],destinations:['bridge']}
      })}},
      example:{name:'Gate',pack:'europe',props:{lodge:{k:'terrace',at:[22,0]}},
        forces:{version:1,groups:[{id:'guard',policy:'garrison',area:{at:[22,0],radius:22},preset:'checkpoint',seed:3}]}}}
    return key?lookup(entries):entries
  }
  if(topic==='battlefield'){
    const example=infernoMap()
    const phases=Object.fromEntries(Object.keys(presets).map(id=>[id,directorPreview(id)]))
    const entries={presets,phases,vehicles:mobileLabel,barrages:barrageKinds,events:incidentKinds,objectives:taskKinds,
      example:example.battlefield,territory:startTerritory(example,example.battlefield).territory}
    return key?lookup(entries):entries
  }
  if(topic==='operations')return Object.fromEntries(Object.entries(plans).filter(([,v])=>typeof v==='object'))
  if(topic==='budget')return budgetKeys
  throw Error('Choose '+topics.join(', ')+'.')
}
