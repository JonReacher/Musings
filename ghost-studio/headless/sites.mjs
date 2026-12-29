import {mapBound} from '../../ridgeline/src/world.js'
import {populationItems,populationSettings,validatePopulation} from '../src/population.js'
import {siteTypes,planSite} from '../src/site-recipes.js'
import {assetGroups} from '../src/editing.js'

export {siteTypes}
export const siteOptions={
  layout:['street','square','compound','dispersed'],
  story:['battle','evacuation','supply','quiet'],
  width:[24,2000],depth:[24,2000],turn:[0,1,2,3],density:[.1,2],damage:[0,1],slope:[0,60]
}
const buildings=new Set(assetGroups.filter(([name])=>/buildings|European town/.test(name)).flatMap(([,keys])=>keys))
function fields(s,options){
  for(const key of Object.keys(s)){
    if(!['id','seed','x','z'].includes(key)&&!Object.hasOwn(options,key))throw Error('Unknown field '+key+'.')
  }
}

export function checkSite(s){
  fields(s,{...siteOptions,type:null,buildings:null})
  if(typeof s.type!=='string'||!Object.hasOwn(siteTypes,s.type))
    throw Error('Choose a site type from '+Object.keys(siteTypes).join(', ')+'.')
  for(const key of ['layout','story','turn']){
    const options=siteOptions[key]
    if(s[key]!==undefined&&!options.includes(s[key]))throw Error(key+' must be one of '+options.join(', ')+'.')
  }
  for(const key of ['width','depth','density','damage','slope','seed','x','z']){
    const [lo,hi]=siteOptions[key]??(key==='seed'?[0,4294967295]:[-1000,1000])
    const v=s[key]
    if(v!==undefined&&(!Number.isFinite(v)||v<lo||v>hi||key==='seed'&&!Number.isInteger(v)))
      throw Error(key+' must be '+(key==='seed'?'an integer ':'')+'between '+lo+' and '+hi+'.')
  }
  if(s.buildings!==undefined&&(!Array.isArray(s.buildings)||!s.buildings.length||s.buildings.some(k=>!buildings.has(k))))
    throw Error('buildings must be a non-empty list of building asset keys, e.g. ["shop","terrace"].')
}

export function generateSite(map,s){
  checkSite(s)
  if(Math.max(Math.abs(s.x??0),Math.abs(s.z??0))>mapBound(map))throw Error('Move the site centre inside the field.')
  return planSite(map,s)
}

export function checkScatter(s){
  const defaults=populationSettings({seed:0})
  fields(s,defaults)
  for(const key of ['whole','cover','keepGrades'])if(s[key]!==undefined&&typeof s[key]!=='boolean')
    throw Error(key+' must be true or false.')
  validatePopulation({...defaults,...s},1000)
}

export function generateScatter(map,s){
  checkScatter(s)
  const work=populationItems(map,{...populationSettings(map),keepGrades:false,...s})
  let step
  do step=work.next()
  while(!step.done)
  const {items,target,error}=step.value
  const warnings=error?[error]:items.length<target?
    ['Placed '+items.length+' of '+target+' objects. Increase the area or reduce spacing.']:[]
  return {items,target,warnings}
}
