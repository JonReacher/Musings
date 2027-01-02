import {forceId} from '../../ridgeline/src/forces/format.js'
import {emptyForces,forceMap,forceScene,populatePosts,presetCounts,suggest,supportLinks} from '../src/force-draft.js'
import {copyGroup,createGroup,importFormations,mirrorField} from '../src/force-field.js'
import {battleMap,startBattle,supportRow} from '../src/battle-draft.js'
import {startTerritory} from '../src/territory-draft.js'
import {fields} from './recipe.mjs'
import {patch} from './edit.mjs'
import {open} from './produce.mjs'

// One transaction against the editable file. Operations reuse the same
// draft constructors as Studio. They never replace recipe provenance.
export const actions={
  'force.add':{fields:['policy','id','faction'],use:'Create a garrison or territorial formation with Studio defaults. The ID and faction are optional.'},
  'force.import':{fields:[],use:'Copy both resolved legacy sides and link their vehicle routes. Keep the original objective.'},
  'force.edit':{fields:['id','changes'],use:'Merge a portable group patch by ID. Renames update support links.'},
  'force.duplicate':{fields:['id','copy'],use:'Disabled copy with a new optional ID.'},
  'force.delete':{fields:['id'],use:'Remove a group. Repair any affected vehicle links before exporting.'},
  'force.mirror':{fields:['id','target'],use:'Copy balance to a second formation without moving its pins.'},
  'force.assign':{fields:['vehicle','id'],use:'Bind a zero-based vehicle route index to a formation. Pass null for automatic assignment.'},
  'force.generate':{fields:['id','preset'],use:'Generate posts and allocate reserves from the current seed.'},
  'force.posts':{fields:['id','visible','patrols'],use:'Generate visible placements only. Patrols default to half.'},
  'force.allocate':{fields:['id','site'],use:'Redistribute the reserve among free walk-in buildings, optionally at one site.'},
  'battlefield.enable':{fields:[],use:'Create a Battlefield with the standard point and base placement search.'},
  'battlefield.control':{fields:['enabled'],use:'Toggle the classic control zone. Keep explicit force groups and Director settings.'},
  'battlefield.add':{fields:['section','kind'],use:'Create a vehicles, barrages or events entry with Studio defaults.'}
}
function actionGroup(layer,id){
  const g=layer.groups.find(o=>o.id===id)
  if(!g)throw Error('No force group with ID '+id+'.')
  return g
}
function forceAction(map,a){
  const scene=forceScene(map),layer=structuredClone(map.forces??emptyForces())
  let links=supportLinks(map)
  if(a.op==='force.add')createGroup(scene,layer,a.policy,a)
  else if(a.op==='force.import')links=importFormations(map,layer)
  else if(a.op==='force.assign'){
    if(!Number.isInteger(a.vehicle)||a.vehicle<0||a.vehicle>=links.length)throw Error('Unknown vehicle route index.')
    links[a.vehicle]=a.id===null?'':forceId(a.id,'vehicle.force')
  }else{
    const g=actionGroup(layer,a.id),index=layer.groups.indexOf(g)
    if(a.op==='force.delete')layer.groups.splice(index,1)
    else if(a.op==='force.duplicate')copyGroup(layer,g,a.copy)
    else if(a.op==='force.mirror')mirrorField(g,actionGroup(layer,a.target))
    else if(a.op==='force.edit'){
      if(!a.changes)throw Error('Choose group changes.')
      const next=patch(g,a.changes)
      if(next.policy!==g.policy)throw Error('Create a new group to change deployment policy.')
      layer.groups[index]=next
      if(next.id!==g.id)links=links.map(id=>id===g.id?next.id:id)
    }else{
      if(g.policy!=='garrison')throw Error(a.op+' needs a garrison.')
      if(a.op==='force.generate'){
        const {visible,reserve}=presetCounts(a.preset,g.seed)
        g.cap=Math.max(12,visible+4);g.reserve=reserve
        suggest(scene,layer,g)
        populatePosts(scene,layer,g,visible)
      }else if(a.op==='force.posts')populatePosts(scene,layer,g,a.visible,a.patrols)
      else if(a.op==='force.allocate'){
        if(a.site!==undefined&&(!a.site||typeof a.site!=='string'||!scene.rooms.some(r=>r.gs==='sites.'+a.site)))
          throw Error('Choose a site with walk-in buildings.')
        suggest(scene,layer,g,a.site)
      }
    }
  }
  return forceMap(map,layer,scene.ids,links)
}

function battleAction(map,a){
  let b=structuredClone(map.battlefield)
  if(a.op==='battlefield.enable')b??=startBattle(map)
  else if(a.op==='battlefield.control'){
    if(typeof a.enabled!=='boolean')throw Error('Set enabled to true or false.')
    if(a.enabled)b=startTerritory(map,b)
    else if(b?.territory){
      if(!map.forces)throw Error('Import or author force groups before removing legacy sides.')
      delete b.territory
    }else return map
  }else{
    if(!b||!['vehicles','barrages','events'].includes(a.section))throw Error('Enable Battlefield and choose a support section.')
    const row=supportRow(a.section,a.kind,map,b)
    ;(b[a.section]??=[]).push(row)
  }
  return battleMap(map,b)
}

export function applyActions(source,steps){
  if(!Array.isArray(steps)||!steps.length)throw Error('Use --actions with a nonempty array. See catalog actions.')
  let map=open(source)
  for(const [index,a] of steps.entries()){
    if(!Object.hasOwn(actions,a?.op))throw Error('Unknown action at index '+index+'. See catalog actions.')
    fields(a,['op',...actions[a.op].fields],'actions.'+index)
    map=a.op.startsWith('force.')?forceAction(map,a):battleAction(map,a)
  }
  return {map,actions:steps.map(a=>a.op)}
}
