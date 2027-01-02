import {cleanStudioEffects,trackAttachments} from './studio-cues.js'
import {actors,at,BOUND,checkMission,clamp,cleanMap,dist,edgeDist,item,mapBound,MAX_GUARDS,MAX_JEEPS,pos,round,singles,size,fieldTypes} from './world.js'
import {encodePaint,paintString} from './landform.js'
import {cleanEnvironment,environmentDefaults} from './environment.js'
import {cleanOperations} from './operation-format.js'

import {cleanTheater,isTheaterProp,theaterDefaults} from './theater.js'
export {environmentDefaults}

// Keep authoring data on the corresponding object through moves, splices and
// undo. Only editor files and browser storage see it, never the live mission.
const extra=new WeakMap()
function keep(src,dest){
  // Derived, non-enumerable terrain must not displace an author's "terrain" field.
  const fields=extra.get(src)??Object.fromEntries(Object.entries(src).filter(([key])=>!Object.prototype.propertyIsEnumerable.call(dest,key)))
  if(Object.keys(fields).length)extra.set(dest,fields)
}
function keepOperation(src,dest){
  if(src==null)return // Defaults can introduce new lists and nested positions.
  // Walk the bounded, validated tree. Unknown author data stays opaque.
  if(!Array.isArray(dest))keep(src,dest)
  for(const key of Object.keys(dest))if(dest[key]&&typeof dest[key]==='object')keepOperation(src[key],dest[key])
}
export function editableMap(raw){
  const map=cleanMap(raw)
  if(map.battlefield)keepOperation(raw.battlefield,map.battlefield)
  if(map.studioEffects)keepOperation(raw.studioEffects,map.studioEffects)
  if(map.operations){
    keepOperation(raw.operations,map.operations)
    keep(raw.deployment,map.deployment)
  }
  keep(raw,map)
  if(map.landform){
    keep(raw.landform,map.landform)
    if(map.landform.waterBodies)keepOperation(raw.landform.waterBodies,map.landform.waterBodies)
    if(map.landform.grassZones)keepOperation(raw.landform.grassZones,map.landform.grassZones)
  }
  if(map.environment)keep(raw.environment,map.environment)
  if(map.theater)keep(raw.theater,map.theater)
  map.items.forEach((o,i)=>{
    keep(raw.items[i],o)
    if(o.to)keep(raw.items[i].to,o.to)
  })
  map.roads.forEach((road,i)=>road.forEach((p,j)=>keep(raw.roads[i][j],p)))
  return map
}
export const editorFields=(_,v)=>extra.has(v)?{...extra.get(v),...v}:v
export const editorJSON=(map,indent)=>JSON.stringify(map,editorFields,indent)

// Check every conflict before mutating a working copy. Rescue options can
// stay on v1/v2. Appearance changes and the three-case mission require v3,
// leaving the existing terrain representation and sampled heights intact.
export function configureMission(draft,{teamRescue,initialRoe,environment,collectIntel},upgrade=false){
  const fields=editorFields('',draft)
  const conflict=key=>{
    throw Error('This mission has custom “'+key+'” data. Rename that field in a copy before changing this setting.')
  }
  if(teamRescue!==undefined&&typeof teamRescue!=='boolean')throw Error('Choose a solo or team release.')
  if(collectIntel!==undefined&&typeof collectIntel!=='boolean')throw Error('Choose a rescue or intel mission.')
  if(initialRoe!==undefined&&initialRoe!=='free'&&initialRoe!=='return')throw Error('Choose an initial fire order.')
  const release=teamRescue!==undefined&&teamRescue!==(draft.teamRescue===true)
  const order=initialRoe!==undefined&&initialRoe!==(draft.initialRoe==='return'?'return':'free')
  if(release&&Object.hasOwn(fields,'teamRescue')&&typeof fields.teamRescue!=='boolean')conflict('teamRescue')
  if(order&&Object.hasOwn(fields,'initialRoe')&&!['free','return'].includes(fields.initialRoe))conflict('initialRoe')
  const clean=environment===undefined?null:cleanEnvironment(environment)
  if(draft.version>=3){
    if(clean)Object.assign(draft.environment,clean)
    if(collectIntel!==undefined&&collectIntel!==!!draft.collectIntel)draft.collectIntel=collectIntel
  }else if(upgrade||collectIntel||clean&&Object.keys(clean).some(key=>clean[key]!==environmentDefaults[key])){
    if(Object.hasOwn(fields,'environment'))conflict('environment')
    if(Object.hasOwn(fields,'collectIntel'))conflict('collectIntel')
    if(draft.version===1&&Object.hasOwn(fields,'landform'))conflict('landform')
    draft.version=3
    draft.environment=clean??{...environmentDefaults}
    if(collectIntel)draft.collectIntel=true
  }
  if(release){
    if(teamRescue)draft.teamRescue=true
    else delete draft.teamRescue
  }
  if(order){
    if(initialRoe==='return')draft.initialRoe='return'
    else delete draft.initialRoe
  }
}

// Author fields on a version 1–3 file cannot turn into active settings
// simply because an asset is stamped. Check before changing the version.
export function configureTheater(draft,theater=theaterDefaults,environment){
  const clean=cleanTheater(theater)
  if(draft.version<4)for(const key of ['theater','battlefield'])if(Object.hasOwn(editorFields('',draft),key))
    throw Error('Custom “'+key+'” data is already in use. Rename it in a copy before adding a pack or object.')
  configureMission(draft,{environment},true)
  if(draft.version>=4)Object.assign(draft.theater,clean)
  else{draft.version=4;draft.theater=clean}
}

// A fifth-version file contains one complete classic layout plus a small
// set of independent orders. Removing the last plan keeps the same scenery.
export function configureOperations(draft,operations,deployment){
  if(Array.isArray(operations)&&!operations.length){
    if(draft.version===5){
      if(!draft.battlefield&&Object.hasOwn(editorFields('',draft),'battlefield'))
        throw Error('Rename custom “battlefield” data in a copy before removing the last operation.')
      delete draft.operations
      delete draft.deployment
      draft.version=4
    }
    return
  }
  if(draft.battlefield&&!draft.forces&&!operations.every(op=>op.story))throw Error('Use Story operations or remove the battlefield.')
  if(!draft.battlefield&&operations.some(op=>op.story)&&Object.hasOwn(editorFields('',draft),'battlefield'))
    throw Error('Rename custom “battlefield” data before enabling Story operations.')
  if(draft.version<5){
    for(const key of ['operations','deployment'])if(Object.hasOwn(editorFields('',draft),key))
      throw Error('Custom “'+key+'” data is already in use. Rename it in a copy before creating operations.')
  }
  const clean=cleanOperations({operations,deployment},mapBound(draft))
  keepOperation(operations,clean.operations)
  keep(deployment,clean.deployment)
  if(draft.version<4)configureTheater(draft)
  if(draft.deployment){
    const fields={...extra.get(draft.deployment),...extra.get(clean.deployment)}
    if(Object.keys(fields).length)extra.set(clean.deployment,fields)
  }
  Object.assign(draft,clean,{version:5})
}

// Effects can be added to any mission version without upgrading its terrain.
export function configureEffects(draft,cues){
  if(!draft.studioEffects&&Object.hasOwn(editorFields('',draft),'studioEffects'))
    throw Error('Custom “studioEffects” data is already in use. Rename it in a copy before adding cues.')
  const source={version:1,cues}
  const clean=cleanStudioEffects(source,draft)
  if(!clean.cues.length&&!extra.has(draft.studioEffects)){
    delete draft.studioEffects
    return
  }
  if(draft.studioEffects)keep(draft.studioEffects,clean)
  keepOperation(cues,clean.cues)
  draft.studioEffects=clean
}

// Preserve the previous reader's 512 KiB interoperability threshold.
// Large local missions use compact JSON, with every author field intact.
export const fileWarning=512*1024
export function exportMission(map){
  const compact=editorJSON(map)
  if(compact.length>=fileWarning)return compact
  const pretty=editorJSON(map,2)
  return new Blob([pretty]).size<=fileWarning?pretty:compact
}

// A complete brush stroke or drag is a single, reversible edit. The live map
// never sees a partial patrol or an unfinished trail with just one handle.
export class MapEdits{
  constructor(map){
    this.map=editableMap(map)
    this.past=[]
    this.future=[]
  }
  change(fn){
    const draft=editableMap(this.map)
    const reconcile=trackAttachments(draft)
    const result=fn(draft)
    reconcile?.(draft.items)
    const next=editableMap(result?.version?result:draft)
    if(editorJSON(next)===editorJSON(this.map))return false
    this.past.push(this.map)
    if(this.past.length>50)this.past.shift()
    this.future=[]
    this.map=next
    return true
  }
  undo(){
    if(!this.past.length)return false
    this.future.push(this.map)
    this.map=this.past.pop()
    return true
  }
  redo(){
    if(!this.future.length)return false
    this.past.push(this.map)
    this.map=this.future.pop()
    return true
  }
}

// Chart always has eight labelled sectors along each axis.
export function gridName(p,bound=BOUND){
  const tile=n=>clamp(Math.floor((n+bound)*4/bound),0,7)
  return String.fromCharCode(65+tile(p.x))+(tile(p.z)+1)
}
export const maxRadius=bound=>bound>112?96:32
export function cursorAt(p,snap=true,bound=BOUND){
  const n=v=>clamp(snap?Math.round(v):round(v),1-bound,bound-1)
  return pos(n(p.x),n(p.z))
}
// Paint the whole segment between pointer samples, even on a fast drag.
// The fixed-size working copy also previews erasure without touching history.
export function terrainBrush(map,code,radius,start,touch){
  const bound=mapBound(map),side=bound+1
  // Each code is one ASCII byte. A two-kilometre field needs just 1 MB
  // of scratch space instead of a million string references per stroke.
  const cells=new TextEncoder().encode(paintString(map)??'.'.repeat(side**2)),pending=[]
  const mark=code.charCodeAt(0)
  let from=start
  const first=n=>Math.max(0,Math.ceil((n+bound-radius)/2))
  const last=n=>Math.min(side-1,Math.floor((n+bound+radius)/2))
  function stroke(to){
    const x0=first(Math.min(from.x,to.x)),x1=last(Math.max(from.x,to.x))
    const z0=first(Math.min(from.z,to.z)),z1=last(Math.max(from.z,to.z))
    // The swept disk intersects each row in one interval. Only update
    // those texels for the live preview, even on a kilometre-wide field.
    for(let j=z0;j<=z1;j++){
      let left=-1,right
      for(let i=x0;i<=x1;i++){
        const distance=edgeDist(from,to,2*i-bound,2*j-bound)
        if(distance>radius)continue
        const index=i+j*side
        cells[index]=mark
        touch?.(index,distance)
        if(left<0)left=i
        right=i
      }
      if(left>=0)pending.push(left,j,right-left+1)
    }
    from=to
  }
  stroke(start)
  return {type:'brush',cells,pending,stroke,apply(draft){
    encodePaint(draft,new TextDecoder().decode(cells))
  }}
}
export function uniqueName(name,maps){
  const existing=new Set(maps.map(m=>m.name.toLowerCase()))
  if(!existing.has(name.toLowerCase()))return name
  const base=name.replace(/ \d+$/,'')
  if(existing.has(base.toLowerCase()))name=base
  for(let i=2;;i++){
    const suffix=' '+i
    const next=name.slice(0,32-suffix.length).trimEnd()+suffix
    if(!existing.has(next.toLowerCase()))return next
  }
}
export function mapStatus(map){
  try{
    const m=checkMission(map)
    if(m.battlefield?.territory)return {ok:true,message:'Both squads can reach the control zone. Check deployments in Battlefield.'}
    if(m.operations)return {ok:true,message:'Classic and '+m.operations.length+' operation'+(m.operations.length===1?'':'s')+' ready. Both squads have routes.'}
    return {ok:true,message:m.intel?'Both squads can reach all three cases and extraction.':'Both squads can reach the prisoner and extraction.'}
  }
  catch(e){
    const problem={ok:false,message:e.message}
    if(e.point)problem.point=e.point
    if(e.index)problem.operation=e.index
    if(e.marker)problem.operationMarker=e.marker
    return problem
  }
}
export function objectAt(map,sel){
  if(!sel)return null
  return sel.line!=null?map.roads[sel.line]?.[sel.node]:map.items[sel.index]
}

// Markers win over props at the same point, so a blocked marker stays editable.
// Choose the nearest centre when multiple objects share a small map footprint.
export function hit(map,p,tolerance=1.85,skipRequired=false){
  let closest=null,best=Infinity
  function consider(score,which){
    if(score<best){closest=which;best=score}
  }
  for(let i=map.items.length-1;i>=0;i--){
    const o=map.items[i],d=dist(o,p)
    if(skipRequired&&singles.includes(o.k))continue
    if(singles.includes(o.k)||actors.includes(o.k)){
      if(d<(o.k==='extract'?Math.max(tolerance,4.8):tolerance))consider(d-20,{index:i})
      if(o.to&&dist(o.to,p)<tolerance)consider(dist(o.to,p)-17,{index:i,end:true})
    }else{
      const {w,d:length}=size(o)
      if(d<tolerance || (Math.abs(o.x-p.x)<=w/2+.25 && Math.abs(o.z-p.z)<=length/2+.25))consider(d,{index:i})
    }
  }
  if(closest)return closest
  map.roads.forEach((line,i)=>{
    line.forEach((q,j)=>{
      const d=dist(q,p)
      if(d<tolerance)consider(d-4,{line:i,node:j})
      if(j===0)return
      const score=edgeDist(line[j-1],q,p.x,p.z)
      if(score<Math.max(1,tolerance))consider(score,{line:i,segment:j})
    })
  })
  return closest
}

export function place(map,kind,p,rotation=0,scale=1,to){
  if(singles.includes(kind)){Object.assign(at(map,kind),pos(p.x,p.z));return}
  if(kind==='jeep'&&map.items.filter(o=>o.k==='jeep').length>=MAX_JEEPS)throw Error('Up to '+MAX_JEEPS+' jeeps per mission.')
  if(actors.includes(kind)&&map.items.filter(o=>actors.includes(o.k)).length>=MAX_GUARDS)throw Error('Up to 20 guards per mission. Remove a guard first.')
  if(!Object.hasOwn(fieldTypes,kind)||kind==='road')throw Error('Choose an object to place.')
  if(map.version<4&&isTheaterProp(kind))configureTheater(map)
  const o=item(kind,p.x,p.z,rotation,scale)
  if(kind==='patrol'){
    if(!to||dist(p,to)<1)throw Error('Place the patrol endpoint at least 1 m from its start.')
    o.to=pos(to.x,to.z)
  }
  map.items.push(o)
}
export function move(map,sel,p){
  const o=objectAt(map,sel)
  if(!o)return
  if(o.to&&dist(sel.end?o:o.to,p)<1)throw Error('Keep the patrol endpoints at least 1 m apart.')
  if(sel.line!=null){
    const line=map.roads[sel.line]
    if([line[sel.node-1],line[sel.node+1]].some(q=>q&&dist(q,p)<1))throw Error('Keep trail points at least 1 m apart.')
  }
  Object.assign(sel.end?o.to:o,pos(p.x,p.z))
}
export function remove(map,sel,whole=false){
  if(sel?.line!=null){
    const line=map.roads[sel.line]
    if(!whole&&line.length>2&&sel.node!=null)line.splice(sel.node,1)
    else map.roads.splice(sel.line,1)
    return
  }
  const o=objectAt(map,sel)
  if(!o)return
  if(singles.includes(o.k))throw Error('This marker is required. Drag it to move it.')
  map.items.splice(sel.index,1)
}
export function addTrail(map,start,p,line,fromStart=false){
  if(dist(start,p)<1)throw Error('Pick another point at least 1 m away.')
  if(map.roads.reduce((n,r)=>n+r.length,0)+(line==null?2:1)>240)throw Error('Trail limit reached. Remove a trail or a bend.')
  if(line==null){
    if(map.roads.length>=46)throw Error('Up to 46 trails per mission. Remove a trail first.')
    map.roads.push([pos(start.x,start.z),pos(p.x,p.z)])
  }else if(fromStart)map.roads[line].unshift(pos(p.x,p.z))
  else map.roads[line].push(pos(p.x,p.z))
}
export function insertBend(map,{line,segment},p){
  const path=map.roads[line]
  if(!path?.[segment-1]||!path[segment]||!p)throw Error('Select a trail segment first.')
  if(map.roads.reduce((n,r)=>n+r.length,0)>=240)throw Error('Trail limit reached. Remove a trail or a bend.')
  if([path[segment-1],path[segment]].some(q=>dist(q,p)<1))throw Error('Choose a point at least 1 m from each end.')
  path.splice(segment,0,pos(p.x,p.z))
}
export function importMap(text){
  let raw
  try{raw=JSON.parse(text)}catch{throw Error('Choose a valid JSON file exported by Ghost Commander.')}
  return editableMap(raw)
}
