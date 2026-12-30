import {esc,key} from './ui.js'
import {promptFor} from './bindings.js'

// Render both versions so the active device can change without a reload.
export function keyHint(settings,id,keyboard,xbox,gamepadId=id){
  const label=(name,pad,text)=>{
    if(!name)return text
    const value=promptFor(settings,name,pad,text)
    return value===text?text:esc(value)
  }
  return key(label(id,false,keyboard),label(gamepadId,true,xbox))
}
