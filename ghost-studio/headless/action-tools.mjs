import {mapBound,pos} from '../../ridgeline/src/world.js'
import {MapEdits} from '../../ridgeline/src/editor-state.js'

// Validate action parameters before entering interactive editor routines.
// In particular, a stroke may never start outside the editable world.
export function number(value,min,max,label,integer=false){
  if(!Number.isFinite(value)||value<min||value>max||integer&&!Number.isInteger(value))
    throw Error(label+' must be '+(integer?'an integer':'a number')+' between '+min+' and '+max+'.')
  return value
}
export function flag(value,label){
  if(typeof value!=='boolean')throw Error(label+' must be true or false.')
  return value
}
export function choice(value,keys,label){
  if(!keys.includes(value))throw Error('Choose '+label+' from '+keys.join(', ')+'.')
  return value
}
export function index(list,value,label='index'){
  if(!list?.length)throw Error('No entries available for '+label+'.')
  return number(value,0,list.length-1,label,true)
}
export function xy(map,p){
  if(!Array.isArray(p)||p.length!==2)throw Error('Use [x,z] coordinates in metres.')
  const edge=mapBound(map)-1
  return pos(number(p[0],-edge,edge,'x'),number(p[1],-edge,edge,'z'))
}
export function line(map,path,min=1){
  if(!Array.isArray(path)||path.length<min)throw Error('Use a path of at least '+min+' [x,z] points.')
  return path.map(p=>xy(map,p))
}
export function change(map,fn){
  // Exactly the same attachment reconciliation and reader as one
  // graphical history step. The input file remains the undo revision.
  const state=new MapEdits(map)
  state.change(fn)
  return state.map
}
