import {ARMORY,SLOTS,SLOT_NAMES,configure,partLabel,readBuild} from '../src/arsenal.js'
import {presets} from '../src/armory-details.js'

const usage='Use --list [model ID] or --build <model ID or build key> [preset=ID] [slot=ID ...].'
function options(gun){
  return gun.role==='guard'?[]:presets(gun)
}

// Only catalog keys become filenames. No free-form paths or build values
// are written, even if an unknown key resembles a valid model ID.
export function exportRequest(args){
  const [mode,id,...values]=args
  if(!mode&&args.length===0)return null
  if(mode==='--list'&&args.length===1){
    return {list:[usage,...Object.values(ARMORY).map(w=>[w.id,w.name,w.role].join('\t'))].join('\n')}
  }
  if(!['--list','--build'].includes(mode)||!id)throw Error(usage)
  const base=Object.hasOwn(ARMORY,id)?ARMORY[id]:readBuild(id)
  if(!base)throw Error('Unknown firearm or build key. Use --list to see the model IDs.')
  if(mode==='--list'){
    if(values.length)throw Error(usage)
    const lines=[base.name+'   '+base.key]
    const kits=options(base)
    if(kits.length)lines.push('preset   '+kits.map(p=>p.id+' ('+p.name+')').join(', '))
    for(const s of SLOTS){
      lines.push(s+'   '+base.compatible[s].map(id=>id+' ('+partLabel(base,s,id)[0]+')').join(', '))
    }
    return {list:lines.join('\n')}
  }
  const parts={}
  let preset
  for(const value of values){
    const [slot,name,...extra]=value.split('=')
    if(extra.length||!name||slot!=='preset'&&!SLOTS.includes(slot))throw Error(usage)
    if(slot==='preset'){
      if(preset)throw Error('Duplicate preset.')
      preset=options(base).find(p=>p.id===name)
      if(!preset)throw Error('Unknown preset for '+base.name+'.')
    }else{
      if(Object.hasOwn(parts,slot))throw Error('Duplicate '+slot+'.')
      if(!base.compatible[slot].includes(name))throw Error('Invalid '+slot+' for '+base.name+'. Use --list '+base.id+'.')
      parts[slot]=name
    }
  }
  const gun=configure(base.id,{...(preset?.gun||base).slots,...parts})
  const labels=Object.fromEntries(SLOTS.map(s=>[SLOT_NAMES[s],partLabel(gun,s,gun.slots[s])[0]]))
  return {gun,labels}
}
