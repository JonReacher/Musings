import {editorJSON,configureMission,configureTheater} from '../../ridgeline/src/editor-state.js'
import {theaterDefaults} from '../../ridgeline/src/theater.js'
import {parse} from '../src/files.js'
import {fields} from './recipe.mjs'
import {open} from './produce.mjs'
import {environmentDefaults} from '../../ridgeline/src/environment.js'

const object=v=>v&&typeof v==='object'&&!Array.isArray(v)
function safe(k){
  if(!k||['__proto__','constructor','prototype'].includes(k))throw Error('Unsafe or empty edit key.')
}
export function patch(base,changes={},assignments=[]){
  const next=structuredClone(base)
  function merge(out,delta){
    if(!object(delta))throw Error('A patch must be a JSON object.')
    for(const [key,value] of Object.entries(delta)){
      safe(key)
      if(value===null)delete out[key]
      else if(object(value)){
        if(!object(out[key]))out[key]={}
        merge(out[key],value)
      }else out[key]=structuredClone(value)
    }
  }
  merge(next,changes)
  for(const expr of assignments){
    const i=expr.indexOf('=')
    if(i<=0)throw Error('Use --set field.path=value.')
    const keys=expr.slice(0,i).split('.'),value=expr.slice(i+1)
    let parent=next
    for(const [n,k] of keys.entries()){
      safe(k)
      if(Array.isArray(parent)&&(!/^\d+$/.test(k)||!Object.hasOwn(parent,k)))throw Error('Unknown array index '+k+' in '+expr)
      if(!parent||typeof parent!=='object')throw Error('Cannot descend into '+expr)
      if(n===keys.length-1){
        const literal=/^(?:[\[{"-]|\d|true$|false$|null$)/.test(value)
        parent[k]=literal?parse(value):value
      }else{
        if(!Object.hasOwn(parent,k))parent[k]={}
        parent=parent[k]
      }
    }
  }
  return next
}
export function edit(source,changes,assignments){
  const map=open(source)
  const before=JSON.parse(editorJSON(map)),desired=patch(before,changes,assignments)
  if(JSON.stringify(before.studioRecipe)!==JSON.stringify(desired.studioRecipe))
    throw Error('Use update to edit a recipe. Its history is protected.')
  if(desired.version!==before.version)throw Error('Do not change the file version directly.')
  function changed(key){return JSON.stringify(before[key])!==JSON.stringify(desired[key])}
  if(changed('forces')&&Object.hasOwn(desired,'forces')&&desired.forces?.version!==1)
    throw Error('Use forces version 1 with a groups array.')
  if(changed('battlefield')&&Object.hasOwn(desired,'battlefield')&&desired.version!==4&&!(desired.version===5&&(desired.forces||desired.operations.every(op=>op.story))))
    throw Error('Use a version 4 classic mission or Story operations for a battlefield. Adopt older files before adding one.')
  if(changed('studioEffects')&&Object.hasOwn(desired,'studioEffects')&&desired.studioEffects?.version!==1)
    throw Error('Use studioEffects version 1 with a cues array.')
  if(changed('theater')){
    fields(desired.theater,[...Object.keys(theaterDefaults),...Object.keys(before.theater??{})],'theater')
    configureTheater(map,{...theaterDefaults,...desired.theater})
  }
  if(changed('environment'))fields(desired.environment,[...Object.keys(environmentDefaults),...Object.keys(before.environment??{})],'environment')
  if(['environment','initialRoe','collectIntel','teamRescue'].some(changed)){
    configureMission(map,{environment:changed('environment')?{...environmentDefaults,...desired.environment}:undefined,
      initialRoe:changed('initialRoe')?desired.initialRoe??'free':undefined,
      collectIntel:changed('collectIntel')?desired.collectIntel??false:undefined,
      teamRescue:changed('teamRescue')?desired.teamRescue??false:undefined},changed('environment'))
  }
  // Re-attach author metadata through the original records. Unknown fields
  // on legacy files are protected by configureMission/configureTheater.
  const settings=JSON.parse(editorJSON(map))
  for(const k of ['version','environment','theater','initialRoe','collectIntel','teamRescue']){
    if(k==='environment'&&before.version>=3||k==='theater'&&before.version>=4)continue
    if(Object.hasOwn(settings,k))desired[k]=settings[k]
    else delete desired[k]
  }
  return open(JSON.stringify(desired))
}
