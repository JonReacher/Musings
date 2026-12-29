import {editableMap,place} from '../../ridgeline/src/editor-state.js'
import {fieldTypes,mapBound,pos,round,singles,size} from '../../ridgeline/src/world.js'

// A duplicate is an independent object. Keep even the author-only properties
// on its patrol endpoint. Translate both ends together at the playable edge.
export function duplicate(map,index){
  const original=map.items[index]
  if(!original||singles.includes(original.k))throw Error('Required markers can only be moved.')
  const copy=editableMap(map).items[index],limit=mapBound(map)-1
  const {w,d}=size(copy)
  const dx=Math.ceil(w)+1,dz=Math.ceil(d)+1
  const offsets=[[dx,0],[-dx,0],[0,dz],[0,-dz],[1,0],[-1,0],[0,1],[0,-1]]
  const fits=({x,z})=>Math.max(Math.abs(x),Math.abs(z))<=limit
  for(const [x,z] of offsets){
    const shift=p=>pos(round(p.x+x),round(p.z+z))
    const p=shift(copy),end=copy.to&&shift(copy.to)
    if(!fits(p)||end&&!fits(end))continue
    // Use the same guard, object and patrol limits as ordinary placement.
    place(map,copy.k,p,copy.r,copy.s,end)
    Object.assign(copy,p)
    if(end)Object.assign(copy.to,end)
    map.items[map.items.length-1]=copy
    return
  }
  throw Error('Move this patrol away from the boundary before duplicating it.')
}

export const normalize=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
export function toolKeywords(kind,label,category){
  return normalize([kind,label,fieldTypes[kind]?.[0],category].join(' '))
}
