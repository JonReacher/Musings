import {editorFields} from '../../ridgeline/src/editor-state.js'
import {round} from '../../ridgeline/src/world.js'

// Audio and the illumination pool use one sampled position.
export const singleSource=c=>c.id==='environment.flare'||c.id?.startsWith('audio.')
export function placeCue(cue){
  const count=singleSource(cue)?1:3
  if(cue.mode==='area')return {spread:8,count,...cue}
  if(cue.mode==='path')return {to:{x:cue.x+(cue.x>0?-10:10),z:cue.z},count,...cue}
  return cue
}
export const copyCue=c=>({...editorFields('',c),...(c.to?{to:{...editorFields('',c.to)}}:{})})
export function translateCue(c,dx,dz){
  if(['attached','global'].includes(c.mode))return
  for(const p of c.to?[c,c.to]:[c]){p.x=round(p.x+dx);p.z=round(p.z+dz)}
}
export function duplicateCues(cues,indices){
  const added=[]
  for(const i of indices){
    const c=copyCue(cues[i])
    translateCue(c,c.x>0?-2:2,0)
    added.push(cues.push(c)-1)
  }
  return added
}
