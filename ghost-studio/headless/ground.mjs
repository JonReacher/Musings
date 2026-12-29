import {isDeepStrictEqual} from 'node:util'
import {emptyMap} from '../../ridgeline/src/world.js'
import {editableMap} from '../../ridgeline/src/editor-state.js'
import {configureTerrain,sculptBrush,roadProfile,limitTerrain} from '../src/terrain.js'
import {brushes} from './recipe.mjs'

function steps(terrain){
  return [
    ...terrain.regions.map(r=>({...r,key:'regions.'+r.id})),
    ...terrain.grades.map(g=>({...g,key:'roads.'+g.id,brush:'flat',radius:g.grade}))
  ]
}

// Group strokes conservatively. Each swept disk includes a margin for
// neighboring 2 m cells, paint convolution, wall smoothing and Studio's
// 18 m smoothing brush. The sum of both margins exceeds their combined
// reach. When an old and new footprint differ, consider both.
function bounds({key,line,radius}){
  const margin=radius+24
  let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
  for(const {x,z} of line){
    x0=Math.min(x0,x-margin);x1=Math.max(x1,x+margin)
    z0=Math.min(z0,z-margin);z1=Math.max(z1,z+margin)
  }
  return {key,x0,x1,z0,z1}
}

function affected(before,after,regenerate){
  const a=new Map(before.map(s=>[s.key,s])),b=new Map(after.map(s=>[s.key,s]))
  const shared=(from,to)=>[...from.keys()].filter(k=>to.has(k))
  if(!isDeepStrictEqual(shared(a,b),shared(b,a)))return null
  const dirty=new Set(regenerate.filter(k=>k.startsWith('regions.')))
  const boxes=new Map()
  for(const s of [...before,...after]){
    if(!isDeepStrictEqual(a.get(s.key),b.get(s.key)))dirty.add(s.key)
    if(!boxes.has(s.key))boxes.set(s.key,[])
    boxes.get(s.key).push(bounds(s))
  }
  // Iterating the set also visits neighbors added during the search.
  for(const key of dirty)for(const p of boxes.get(key)??[]){
    for(const [id,spans] of boxes){
      if(dirty.has(id))continue
      if(spans.some(q=>q.x0<=p.x1&&q.x1>=p.x0&&q.z0<=p.z1&&q.z1>=p.z0))dirty.add(id)
    }
  }
  return dirty.size===boxes.size?null:dirty
}

// Keep the physical layer independent of temporary terraces and craters.
export function ground(terrain,previous,data,regenerate){
  const {landform,limits}=terrain
  const after=steps(terrain),before=previous?steps(previous):[]
  const partial=previous&&!limits&&!previous.limits&&!regenerate.includes('terrain')&&
    isDeepStrictEqual(landform,previous.landform)&&affected(before,after,regenerate)
  let map=editableMap(emptyMap())
  if(partial){
    map.version=2
    map.landform=data.landform
    if(data.terrainPaint)map.terrainPaint=data.terrainPaint
  }else configureTerrain(map,landform,true)
  map=editableMap(map)
  function paint(code,{line,radius,step},profile){
    const brush=sculptBrush(map,code,radius,line[0],step,profile)
    for(const p of line.slice(1))brush.stroke(p)
    const next=editableMap(map)
    brush.apply(next)
    map=editableMap(next)
  }
  if(partial)for(const s of before)if(partial.has(s.key))paint('.',s)
  for(const s of after){
    if(partial&&!partial.has(s.key))continue
    const profile=s.grade?roadProfile(map,s.line,s.heights):s.elevation===undefined?undefined:()=>s.elevation
    paint(brushes[s.brush],s,profile)
  }
  if(limits)limitTerrain(map,map,...limits)
  data.landform=map.landform
  if(map.terrainPaint)data.terrainPaint=map.terrainPaint
  else delete data.terrainPaint
  return partial?[...partial]:'all'
}
