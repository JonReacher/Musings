import {at,mapBound,round} from '../../ridgeline/src/world.js'
import {maxRadius,configureTheater,editableMap} from '../../ridgeline/src/editor-state.js'
import {habitat,cutGrass,localDensity,species} from '../../ridgeline/src/ecology.js'
import {mapSizes} from '../../ridgeline/src/landform.js'
import {featureSettings,featureTypes,previewFeatures} from '../src/features.js'
import {populationBatch,populationSettings,previewPopulation,removePopulation,manualMask} from '../src/population.js'
import {packPreset} from '../src/packs.js'
import {slopeDegrees,sitePlan} from '../src/sites.js'
import {configureTerrain,levelBrush,limitTerrain,sculptBrush,terrainSettings} from '../src/terrain.js'
import {performanceReview} from '../src/performance.js'
import {brushes,fields} from './recipe.mjs'
import {gradeRoad} from './landscape.mjs'
import {change,choice,flag,index,line,number,xy} from './action-tools.mjs'

const coverage=['whole','x','z','radius']
const featureOptions={
  nature:['seed','replace'],site:['seed','build','replant','links'],
  grass:['zone','eraseZone'],water:['seed','waterRadius','replant']
}
export const featureFields=kind=>['count','size',...coverage,...featureOptions[featureTypes[kind].group]]
export const landscapeActions={
  'feature.place':{fields:['kind','options','allowPartial'],use:'Studio Features. See catalog features for options by kind. Preview reports surveyed positions, approaches and shortfalls.'},
  'population.add':{fields:['options','allowPartial'],use:'Studio Populate. Supply any population settings from catalog biomes. Count overrides density.'},
  'population.remove':{fields:['index'],use:'Remove only unchanged members of the selected item’s generated batch.'},
  'terrain.setup':{fields:['settings','clear','removeWater'],use:'Modify terrain settings, optionally reset paint and grades or remove listed zero-based water indices.'},
  'terrain.brush':{fields:['brush','path','radius','step','mode','fixed','blend'],use:'A continuous stroke. Flat uses start, average or fixed elevation and a blended perimeter.'},
  'terrain.grade':{fields:['path','cap','radius','blend'],use:'Smooth and grade the selected road section. Defaults to a 9 m radius and 0.73 falloff.'},
  'terrain.limit':{fields:['min','max'],use:'Clip the elevation range of the existing terrain in metres.'},
  'terrain.survey':{fields:['path','radius'],use:'Sample ground height, slope, painted ground, habitat, local grass, water and species along [x,z] points.'},
  'map.pack':{fields:['pack'],use:'Apply a Studio pack to an existing map, retaining placements.'},
  'map.cost':{fields:['at','quality'],use:'Local and highest cost areas, geometry, duplicates and effects at basic or high asset quality.'}
}

function planting(map,a,result){
  const feature=a.op==='feature.place',options=a.options===undefined?{}:a.options
  const defaults=feature?featureSettings(map,choice(a.kind,Object.keys(featureTypes),'feature')):populationSettings(map)
  fields(options,feature?featureFields(a.kind):Object.keys(defaults),'options')
  for(const key of ['whole','build','replace','replant','links','eraseZone','cover','keepGrades'])
    if(Object.hasOwn(options,key))flag(options[key],key)
  if(a.allowPartial!==undefined)flag(a.allowPartial,'allowPartial')
  if(options.zone!==undefined){
    const zone=map.landform?.grassZones?.[index(map.landform?.grassZones,options.zone,'grass circle')]
    if(!zone)throw Error('Choose an existing grass circle.')
    Object.assign(defaults,{whole:false,x:zone.x,z:zone.z,radius:zone.radius,count:zone.density})
    if(options.whole)throw Error('A selected grass circle cannot use whole map.')
  }else if(options.eraseZone)throw Error('Choose a zone to remove.')
  if(options.size!==undefined){
    choice(options.size,mapSizes,'size')
    if(options.size<mapBound(map)*2)throw Error('Use terrain.setup to shrink a map.')
  }
  const settings={...defaults,...options}
  if(settings.whole&&['x','z','radius'].some(k=>Object.hasOwn(options,k)))
    throw Error('Use whole:false to set a search circle.')
  const preview=feature?previewFeatures(map,settings):previewPopulation(map,settings)
  const {items=[],sites=[],warning,idle,moved,replaced,links,removed,error}=preview
  const found=preview.found??items.length,target=preview.target??settings.count
  Object.assign(result,{settings,target,found,items,sites:sites.map(({moves,...s})=>({...s,...(moves&&{moves:[...moves]})})),
    warning,idle,moved,replaced,links,removed})
  if(error||found<target&&!a.allowPartial)
    throw Object.assign(Error(error??'Only '+found+' of '+target+' fit. Adjust the settings or explicitly allowPartial.'),{result})
  return preview.map
}

function survey(map,a){
  const radius=number(a.radius??2,1,mapBound(map),'radius')
  const {ground,terrain}=sitePlan(map),read=habitat(map,terrain)
  const protect=manualMask(map,terrain.bound,true),cut=cutGrass(map,terrain.bound)
  const region=map.theater?.region??'classic',{grassDensity=100,grassZones=[]}=map.landform??{}
  return line(map,a.path).map(p=>{
    const {x,z}=p,patch=read(x,z),box={x,z,a:radius,b:radius}
    return {x,z,height:round(ground(x,z)),slope:round(slopeDegrees(box,ground)),habitat:patch,
      protected:!!protect?.(box),cut:!!cut?.(x,z),density:round(localDensity(grassDensity,grassZones,x,z)),
      trees:species(region,'trees',patch),shrubs:species(region,'shrubs',patch),rocks:species(region,'rocks',patch)}
  })
}
function setup(map,a){
  const {settings={},clear=false,removeWater=[]}=a
  fields(settings,['base','size','seed','relief','wallSmoothing','grassDensity'],'settings')
  if(!Array.isArray(removeWater))throw Error('Choose water indices in a list.')
  return change(map,draft=>{
    if(removeWater.length){
      const list=draft.landform?.waterBodies
      for(const i of removeWater)index(list,i,'water feature')
      const keep=list.filter((_,i)=>!removeWater.includes(i))
      if(keep.length)draft.landform.waterBodies=keep
      else delete draft.landform.waterBodies
    }
    configureTerrain(draft,{...terrainSettings(draft),...settings},flag(clear,'clear'))
  })
}
function paint(map,a,result){
  const {brush,mode='start',fixed,step=1,blend=8}=a
  const path=line(map,a.path),radius=number(a.radius??8,1,maxRadius(mapBound(map)),'radius')
  choice(brush,Object.keys(brushes),'brush')
  if(brush!=='flat'&&['mode','fixed','blend'].some(k=>Object.hasOwn(a,k)))throw Error('Only flat accepts elevation and blend.')
  if(brush==='flat'){
    choice(mode,['start','average','fixed'],'elevation mode')
    if(mode==='fixed')number(fixed,-50,70,'fixed height')
    else if(fixed!==undefined)throw Error('Use fixed height with fixed mode.')
    choice(blend,[4,8,14,22,32],'edge blend')
  }
  const stroke=brush==='flat'?levelBrush(map,radius,path[0],{mode,fixed,blend}):
    sculptBrush(map,brushes[brush],radius,path[0],number(step,.01,120,'step'))
  for(const p of path.slice(1))stroke.stroke(p)
  result.level=stroke.level
  return change(map,draft=>stroke.apply(draft))
}

export function landscapeAction(map,a,result){
  switch(a.op){
    case 'feature.place':case 'population.add':return planting(map,a,result)
    case 'population.remove':
      index(map.items,a.index,'batch member')
      result.batch=populationBatch(map,a.index)
      return change(map,draft=>removePopulation(draft,a.index))
    case 'terrain.survey':
      result.samples=survey(map,a)
      return map
    case 'terrain.setup':return setup(map,a)
    case 'terrain.brush':return paint(map,a,result)
    case 'terrain.grade':{
      const path=line(map,a.path,2)
      if(a.cap!==undefined)number(a.cap,-50,70,'cap')
      if(a.radius!==undefined)number(a.radius,1,maxRadius(mapBound(map)),'radius')
      if(a.blend!==undefined)number(a.blend,.01,1,'blend')
      if(!map.terrain)throw Error('Set up terrain before grading roads.')
      return gradeRoad(editableMap(map),path,a)
    }
    case 'terrain.limit':
      if(!map.landform)throw Error('Set up terrain before limiting elevations.')
      number(a.min,-50,70,'min');number(a.max,a.min,70,'max')
      return change(map,draft=>limitTerrain(map,draft,a.min,a.max))
    case 'map.cost':
      result.cost=performanceReview(map,a.at===undefined?at(map,'alpha'):xy(map,a.at),
        choice(a.quality??'high',['basic','high'],'asset quality'))
      return map
    case 'map.pack':{
      const {theater,environment}=packPreset(map,a.pack)
      return change(map,draft=>configureTheater(draft,theater,environment))
    }
  }
}
