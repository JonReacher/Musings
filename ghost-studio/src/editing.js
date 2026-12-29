import {editableMap,place} from '../../ridgeline/src/editor-state.js'
import {fieldTypes,mapBound,pos,round,singles,size,types} from '../../ridgeline/src/world.js'
import {isFoundation} from '../../ridgeline/src/foundations.js'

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
    // Use the same marker and patrol checks as ordinary placement.
    place(map,copy.k,p,copy.r,copy.s,end)
    Object.assign(copy,p)
    if(end)Object.assign(copy.to,end)
    map.items[map.items.length-1]=copy
    return
  }
  throw Error('Move this patrol away from the boundary before duplicating it.')
}

export const normalize=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
export const assetGroups=[
  ['Vegetation & rocks',['fir','bush','rock','palm','cactus']],
  ['Walk-in buildings',['casa','posada','bodega','iglesia','tent']],
  ['Solid buildings',['cabin','barn','chapel','shed']],
  ['Walls & paths',['wall','adobe','fence','barrier','sign','road']],
  ['Vehicles & cargo',['truck','armor','crate','desk']],
  ['Landmarks',['kiosk','fountain','mast','kiln']]
]
const aliases={
  fir:'tree evergreen forest conifer',palm:'tree tropical desert',cactus:'desert',
  bush:'shrub brush low ground cover concealment',rock:'stone cover',
  casa:'house home',cabin:'house home',posada:'hotel inn',bodega:'store warehouse',iglesia:'church',
  chapel:'church',tent:'camp',wall:'barrier',adobe:'barrier',fence:'barrier',barrier:'barricade',
  road:'path',mast:'antenna',kiosk:'market',kiln:'smokestack',crate:'box supplies',desk:'briefcase'
}
export function toolKeywords(kind,label,category){
  const prop=fieldTypes[kind]
  return normalize([kind,label,prop?.[0],category,aliases[kind],
    prop&&!Object.hasOwn(types,kind)?'Siesta Village':'',
    isFoundation(kind)?'enterable doors interior':'',
    category==='Walls & paths'?'infrastructure structures':'',
    category==='Solid buildings'?'structures':'',
    category==='Vegetation & rocks'||kind==='road'?'terrain':''].join(' '))
}
