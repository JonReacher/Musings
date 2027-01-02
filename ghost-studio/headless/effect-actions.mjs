import {configureEffects,editorJSON} from '../../ridgeline/src/editor-state.js'
import {cleanStudioEffects} from '../../ridgeline/src/studio-cues.js'
import {duplicateCues,translateCue,placeCue} from '../src/effect-draft.js'
import {effectPresets,makePreset,stampPreset} from '../src/effect-presets.js'
import {available} from '../src/trigger-options.js'
import {effectCost,effectLoad} from '../src/effect-cost.js'
import {change,index,number,xy} from './action-tools.mjs'
import {fields} from './recipe.mjs'

const select=['indices','group']
export const effectActions={
  'effect.inspect':{fields:[],use:'Resolved cues, single-cue costs and simultaneous load.'},
  'effect.add':{fields:['cue'],use:'Append a portable Studio cue. Use an item index for attached mode.'},
  'effect.edit':{fields:[...select,'changes'],use:'Set common fields on the selection. Pass null to remove a group or trigger.'},
  'effect.move':{fields:[...select,'by'],use:'Translate the selection by [dx,dz]. Linked and global cues stay in place.'},
  'effect.duplicate':{fields:select,use:'Copy a selection with Studio offset and preserve groups.'},
  'effect.remove':{fields:select,use:'Delete selected cues.'},
  'effect.preset':{fields:[...select,'name'],use:'Return a reusable preset with relative coordinates in results[].preset.'},
  'effect.stamp':{fields:['preset','at'],use:'Place a built-in name or an exported preset object at [x,z].'}
}
function selection(cues,a){
  if((a.group!==undefined)===(a.indices!==undefined))throw Error('Select a group name or a list of cue indices.')
  if(a.group!==undefined&&(typeof a.group!=='string'||!a.group.trim()))throw Error('Use a nonempty group name.')
  const indices=a.group?cues.flatMap((c,i)=>c.group===a.group?[i]:[]):a.indices
  if(!Array.isArray(indices)||!indices.length||new Set(indices).size!==indices.length)
    throw Error('Select one or more distinct existing cues.')
  return indices.map(i=>index(cues,i,'cue'))
}
function edit(map,cue,changes){
  // The shared reader validates mode, trigger and effect-specific ranges.
  // Reject typos even on files carrying unrelated author-only metadata.
  const updated={...cue,...changes}
  for(const k of ['group','trigger'])if(changes?.[k]===null)delete updated[k]
  const [checked]=cleanStudioEffects({version:1,cues:[updated]},map).cues
  fields(changes,[...Object.keys(checked),'group','trigger'],'cue')
  if(changes.to)fields(changes.to,['x','z'],'cue.to')
  if(changes.trigger)fields(changes.trigger,Object.keys(checked.trigger),'cue.trigger')
  if(changes.id&&cue.id&&changes.id!==cue.id)throw Error('Add a new cue to change its effect type.')
  return updated
}

export function effectAction(map,a,result){
  const cues=JSON.parse(editorJSON(map.studioEffects?.cues??[]))
  if(a.op==='effect.inspect'){
    result.cues=cues
    result.triggers=available(map)
    result.inactive=cues.flatMap((c,i)=>c.trigger&&!available(map,[c])[c.trigger.kind]?[i]:[])
    result.costs=cues.map(c=>effectCost(c))
    result.load=effectLoad(map)
    return map
  }
  if(a.op==='effect.stamp'){
    const preset=typeof a.preset==='string'?effectPresets.find(p=>p.name===a.preset):a.preset
    if(!preset)throw Error('Choose a known preset name or an exported preset.')
    const added=stampPreset(preset,xy(map,a.at),map)
    result.group=added[0].group
    result.indices=added.map((_,i)=>cues.length+i)
    cues.push(...added)
  }else if(a.op==='effect.add'){
    if(!a.cue||typeof a.cue.id!=='string')throw Error('Choose a Studio cue by ID.')
    result.index=cues.push(edit(map,{},placeCue(a.cue)))-1
  }else{
    const ids=selection(cues,a)
    switch(a.op){
      case 'effect.preset':
        result.preset=makePreset(a.name,ids.map(i=>cues[i]))
        return map
      case 'effect.duplicate':
        result.indices=duplicateCues(cues,ids)
        break
      case 'effect.remove':
        for(const i of ids.sort((x,y)=>y-x))cues.splice(i,1)
        break
      case 'effect.edit':
        for(const i of ids)cues[i]=edit(map,cues[i],a.changes)
        break
      case 'effect.move':
        if(!Array.isArray(a.by)||a.by.length!==2)throw Error('Choose an offset [dx,dz].')
        for(const d of a.by)number(d,-2000,2000,'offset')
        for(const i of ids)translateCue(cues[i],...a.by)
    }
  }
  return change(map,draft=>configureEffects(draft,cues))
}
