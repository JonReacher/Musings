import {at,cleanMap,dist2,mapBound,point,pos,rng,round,World} from '../../ridgeline/src/world.js'
import {editableMap,editorFields} from '../../ridgeline/src/editor-state.js'
import {centers} from '../../ridgeline/src/operation-layout.js'
import {planInteriors} from '../../ridgeline/src/rooms.js'
import {cleanForces,DEFAULT_CAP,forceLimits,garrisonPresets,identifier,inside} from '../../ridgeline/src/forces/format.js'
import {shelterPlan} from '../../ridgeline/src/forces/geometry.js'

// Draft changes affect only the small force layer and explicit attachment
// IDs. Reuse the same surveyed world until the underlying scenery changes.
export function forceScene(map){
  const m=cleanMap(map)
  planInteriors(m)
  const world=new World(m),rooms=[],ids={}
  for(const [index,o] of m.items.entries()){
    if(o.forceId)ids[index]=o.forceId
    if(!o.plan)continue
    const {gs}=editorFields('',map.items[index])
    rooms.push({index,o,gs})
  }
  return {world,rooms,ids}
}
export function forceMap(source,layer,ids,links){
  if(!source.forces&&Object.hasOwn(editorFields('',source),'forces'))
    throw Error('Rename custom forces metadata in a copy before adding AI groups.')
  if(source.version===5&&!source.battlefield&&Object.hasOwn(editorFields('',source),'battlefield'))
    throw Error('Rename custom battlefield metadata in a copy before adding AI groups.')
  const draft=editableMap(source)
  setSupportLinks(draft,links)
  draft.forces=cleanForces(layer,mapBound(source))
  for(const [i,id] of Object.entries(ids)){
    const o=draft.items[i]
    if(!o.forceId&&Object.hasOwn(editorFields('',o),'forceId'))throw Error('A building already uses custom forceId data.')
    o.forceId=id
  }
  return editableMap(draft)
}
export const emptyForces=()=>({version:1,cap:DEFAULT_CAP,groups:[]})
export function availableId(prefix,used){
  for(let n=1;;n++)if(!used.has(prefix+n))return prefix+n
}
export function buildingId(scene,layer,room){
  const {ids}=scene
  if(ids[room.index])return ids[room.index]
  const taken=new Set([...Object.values(ids),...layer.groups.flatMap(g=>g.shelters?.map(s=>s.building)??[])])
  const named=typeof room.gs==='string'&&room.gs.startsWith('props.')&&room.gs.slice(6)
  const id=named&&identifier.test(named)&&!taken.has(named)?named:availableId('building-',taken)
  return ids[room.index]=id
}
export function candidates(scene,layer,g,site){
  const used=new Set(layer.groups.flatMap(other=>other.id!==g.id&&other.enabled!==false?other.shelters?.map(s=>s.building)??[]:[]))
  const out=[]
  for(const room of scene.rooms){
    if(!inside(room.o,g.area)||site&&room.gs!=='sites.'+site)continue
    const id=scene.ids[room.index]
    const {capacity,exits}=shelterPlan(scene.world,room.o,g.area)
    out.push({...room,id,capacity,exits,used:used.has(id)})
  }
  return out
}
export function hearingShelters(rooms,g,p){
  return rooms.filter(r=>r.id&&g.shelters.some(s=>s.building===r.id)&&dist2(r.o,p)<=g.response**2)
}
export function assignShelter(scene,layer,g,room,count){
  if(!room)throw Error('Choose a walk-in building in the selected sector.')
  if(!Number.isInteger(count)||count<0||count>50)throw Error('Choose 0–50 reserves for this building.')
  if(!count&&!room.id)return
  const building=buildingId(scene,layer,room)
  const current=g.shelters.find(s=>s.building===building)
  if(current)current.count=count
  else if(count)g.shelters.push({building,count})
  if(!count)g.shelters=g.shelters.filter(s=>s.count)
  return building
}
export function generateGarrison(scene,layer,g,preset){
  const {visible,reserve}=presetCounts(preset,g.seed)
  g.cap=Math.max(12,visible+4);g.reserve=reserve
  const missing=suggest(scene,layer,g)
  populatePosts(scene,layer,g,visible)
  return {visible,patrols:Math.floor(visible/2),missing}
}
export function suggest(scene,layer,g,site){
  const random=rng(g.seed^0x20376)
  const rooms=candidates(scene,layer,g,site).filter(r=>r.capacity&&!r.used)
    .map(r=>({...r,tie:random(),count:0})).sort((a,b)=>b.capacity-a.capacity||a.tie-b.tie)
    .slice(0,forceLimits.shelters)
  let left=g.reserve
  // Allocate one place per usable building before giving a larger room
  // additional shares in proportion to the free standing positions.
  for(const room of rooms)if(left){room.count++;left--}
  while(left){
    let best=null
    for(const r of rooms)if(r.count<r.capacity&&(!best||r.count*best.capacity<best.count*r.capacity))best=r
    if(!best)break
    best.count++;left--
  }
  g.shelters=rooms.filter(r=>r.count).map(r=>({building:buildingId(scene,layer,r),count:r.count}))
  return left
}
export function presetCounts(key,seed){
  if(!Object.hasOwn(garrisonPresets,key))throw Error('Unknown garrison preset. See catalog forces presets.')
  const random=rng(seed),draw=([a,b])=>a+Math.floor(random()*(1+b-a))
  const {visible,reserve}=garrisonPresets[key]
  return {visible:draw(visible),reserve:draw(reserve)}
}
export function populatePosts(scene,layer,g,count,patrols=Math.floor(count/2)){
  if(!Number.isInteger(count)||count<0||count>forceLimits.posts||!Number.isInteger(patrols)||patrols<0||patrols>count)
    throw Error('Set a visible count of 0–'+forceLimits.posts+' with no more patrols than visible soldiers.')
  const {world:w}=scene,random=rng(g.seed^0x72593),posts=[]
  const taken=w.map.items.filter(o=>['guard','patrol','prisoner','extract'].includes(o.k))
  for(const other of layer.groups)if(other.id!==g.id&&other.enabled!==false&&other.posts)taken.push(...other.posts)
  const starts=['alpha','bravo'].map(k=>at(w.map,k))
  for(const op of w.map.operations??[]){
    starts.push(...centers(op.alpha),...centers(op.bravo))
    for(const p of op.posts)if(!p.stage)taken.push(...centers(p.at))
  }
  const open=p=>!w.blocked(p.x,p.z,.5)&&!w.roomAt(p.x,p.z)&&!starts.some(q=>dist2(p,q)<16**2)&&
    !taken.some(q=>dist2(p,q)<3.2**2)&&w.nav.reachable(starts[0],p)
  const mark=(a,d)=>{
    const {x,z}=point(a,random()*Math.PI*2,d)
    return pos(round(x),round(z))
  }
  for(let i=0;posts.length<count&&i<count*70;i++){
    const p=mark(g.area,g.area.radius*(.2+.74*Math.sqrt(random())))
    if(!open(p))continue
    p.r=Math.floor(random()*4)
    if(posts.length<patrols){
      const q=mark(p,Math.min(g.area.radius*.8,7+random()*12))
      if(!inside(q,g.area)||!open(q)||!w.nav.reachable(p,q))continue
      p.to=q
    }
    posts.push(p);taken.push(p)
  }
  if(posts.length!==count)throw Error(g.name+' · Only '+posts.length+' of '+count+' posts fit. Enlarge the sector or reduce patrols.')
  g.posts=posts
}

export function supportLinks(map){return (map.battlefield?.vehicles??[]).map(v=>v.force??'')}
export function setSupportLinks(map,links){
  if(!links)return
  for(const [i,v] of (map.battlefield?.vehicles??[]).entries()){
    if(links[i])v.force=links[i]
    else delete v.force
  }
}
