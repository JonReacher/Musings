import {esc,key} from './ui.js'
import {promptFor} from './bindings.js'
import {groupName} from './squad.js'

// Binding IDs stay the same in both modes. Display the current recipient.
export function actionLabel({sim,side},{id,name}){
  if(!sim?.coop)return name
  if(id==='pair1'||id==='pair2')return 'Select '+groupName(sim,side,+id.at(-1))
  if(id==='all')return 'Select both'
  if(id==='mapPoint')return 'Select soldier / place point'
  if(id.startsWith('soldier')){
    const u=sim.squads[side][+id.at(-1)]
    return u?'Switch to '+u.name:name+' (solo)'
  }
  return name
}

// Render both versions so the active device can change without a reload.
export function keyHint(settings,id,keyboard,xbox,gamepadId=id){
  const label=(name,pad,text)=>{
    if(!name)return text
    const value=promptFor(settings,name,pad,text)
    return value===text?text:esc(value)
  }
  return key(label(id,false,keyboard),label(gamepadId,true,xbox))
}
