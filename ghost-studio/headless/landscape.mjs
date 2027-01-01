// Use the same placement, clearance and editable batches as Studio Features.
// A short pass needs a new survey, seed or quantity before the next pass.
import {editableMap} from '../../ridgeline/src/editor-state.js'
import {featureSettings,previewFeatures} from '../src/features.js'
import {roadProfile,sculptBrush} from '../src/terrain.js'

export function placeFeature(map,kind,options){
  const settings={...featureSettings(map,kind),...options,kind}
  const result=previewFeatures(map,settings)
  if(result.error||result.found!==settings.count)
    throw Error(kind+' · '+(result.error||result.warning||'Only '+result.found+' of '+settings.count+' fit.'))
  return result
}

// Choose just the steep section of the approach after surveying a route.
// Smooth its centreline, then grade in one continuous stroke with soft edges.
export function gradeRoad(map,line,{cap=Infinity,radius=9,blend=.73}={}){
  if(line.length<2)throw Error('Select at least two road points to grade.')
  const y=line.map(({x,z})=>Math.min(cap,map.terrain.height(x,z)))
  const heights=y.map((h,i)=>i>0&&i<y.length-1?.5*h+.25*(y[i-1]+y[i+1]):h)
  const brush=sculptBrush(map,'f',radius,line[0],1,roadProfile(map,line,heights),blend)
  for(const p of line.slice(1))brush.stroke(p)
  brush.apply(map)
  return editableMap(map)
}

// Finish water, pads, streets and patrols first. Defaults use the selected
// biome's quantities and habitat, with one independently editable batch per
// layer. A zero-density grass circle is intentional, even in a dense meadow.
export function plantLandscape(map,{grass=[],trees,shrubs,rocks}={}){
  for(const zone of grass)map=placeFeature(map,'grass',zone).map
  for(const [kind,seed,options] of [['trees',974,trees],['shrubs',482,shrubs],['rocks',150,rocks]]){
    if(options===false)continue
    map=placeFeature(map,kind,{seed,...options}).map
  }
  return map
}
