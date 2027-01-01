// One optional scan, independent of validation, mouse movement and autosave.
// Compare equal-size views, stepping one of landscape.js's 27 m scenery
// tiles at a time. Include a square against each map edge so an author
// near the boundary is compared with the same area as one in the centre.
import {hasVillage,villageCost} from '../../ridgeline/src/canal-village.js'
import {clamp,fieldTypes,isSolid,item,mapBound,rng} from '../../ridgeline/src/world.js'
import {planInteriors} from '../../ridgeline/src/rooms.js'
import {Batch} from '../../ridgeline/src/mesh.js'
import {populate} from '../../ridgeline/src/scenery.js'
import {NightLights} from '../../ridgeline/src/night.js'
import {firesEnabled} from '../../ridgeline/src/fire.js'
import {assetQuality} from '../../ridgeline/src/asset-quality.js'
import {packCards} from '../../ridgeline/src/undergrowth.js'
import {crownCards} from '../../ridgeline/src/high/canopy.js'
import {particleLimit} from '../../ridgeline/src/embers.js'

const half=27
export const areaSide=half*2

// Nine 512px surface layers and nine 256px relief layers in surfaces.js.
// These RGBA arrays are shared. Do not charge an image per placement.
export const sheetBytes=9*4*(512**2+256**2)
// High retains the original sheet, develops nine colour layers and adds
// one painted atlas. Neither estimate includes mipmaps or renderer copies.
export const highSheetBytes=9*4*512**2+4*1024**2

function axes(n,limit){
  const x=half*Math.floor(n/half),values=[]
  if(x>=-limit&&x<=limit)values.push(x)
  if(x+half>=-limit&&x+half<=limit)values.push(x+half)
  if(limit%half){
    if(n< -limit+half)values.push(-limit)
    if(n>=limit-half)values.push(limit)
  }
  return values
}
function area(x,z){
  return {x,z,count:0,triangles:0,solid:0,boxes:0,rooms:0,leaves:0,fires:0,lamps:0}
}
// Crossed foliage planes built by landscape.foliage(), excluding automatic
// backdrop trees and ground grass. These are counts, not FPS weights.
function foliage(o,decorated,high){
  const {k}=o
  if(k==='fir')return 2
  if(k==='bush')return 4
  if(!decorated||!['hedge','oak','poplar'].includes(k))return 0
  let cards=0
  const emit=high?crownCards:packCards
  emit(o,()=>0,()=>cards++)
  return cards
}
// Run the same builders as the thumbnail catalogue but only count their
// primitives. Retain no meshes, drafts or light fields. This is a sample
// on level ground. Seeded details, wall skirts and room layouts can vary.
class Tally extends Batch{
  constructor(high){super();this.high=high;this.triangles=0}
  use(){return this}
  fine(){return this}
  detail(){return this}
  solid(...args){this.box(...args)}
  put(g){this.triangles+=(g.index?.count??g.attributes.position.count)/3}
  tri(){this.triangles++}
}
const models=new Map()
function sample(k,theater,night,fixtures,high){
  const key=[k,theater?.region,theater?.detail,night,fixtures,high].join('/')
  if(models.has(key))return models.get(key)
  const o=item(k,0,0),batch=new Tally(high)
  const map={version:theater?4:1,theater,seed:443,terrain:{height:()=>0},items:[o]}
  batch.blackout=night&&!fixtures
  if(fixtures)batch.night=new NightLights([o])
  planInteriors(map)
  populate(map,rng(map.seed),()=>batch)
  const leaves=foliage(o,theater?.detail==='high',high),solid=+isSolid(k)
  const stats={solid,leaves,rooms:o.plan?1:0,boxes:o.plan?.solids.length??solid,
    triangles:batch.triangles+leaves*(k==='fir'?4:2),
    fires:+(k==='blaze'),lamps:batch.night?.lights.length??0}
  models.set(key,stats)
  return stats
}
function add(a,obj,index){
  if(!a.count)a.first=index
  a.last=index
  a.count++
  a.triangles+=obj.triangles
  a.solid+=obj.solid
  a.boxes+=obj.boxes
  a.rooms+=obj.rooms
  a.leaves+=obj.leaves
  a.fires+=obj.fires
  a.lamps+=obj.lamps
}

export function performanceReview(map,focus={x:0,z:0},assets){
  const quality=assetQuality(assets)
  const bound=mapBound(map),limit=bound-half
  const local=area(clamp(focus.x,-limit,limit),clamp(focus.z,-limit,limit))
  const all=area(0,0),cells=new Map(),seen=new Map(),overlaps=[]
  const night=map.version>=3&&map.environment.time==='night'
  const fixtures=night&&map.environment.fixtures
  const active=firesEnabled(map,night)
  const theater=map.version>=4?map.theater:null,types=new Map()
  if(hasVillage(map))Object.assign(all,villageCost(map))
  let copies=0
  for(let index=0;index<map.items.length;index++){
    const {k,x,z,r,s}=map.items[index]
    if(!fieldTypes[k][3])continue

    // Only compare visible placement attributes. Two coincident records
    // can still own distinct author metadata, objectives and batch history.
    const key=[k,x,z,r,s].join('/')
    const previous=seen.get(key)
    if(previous==null)seen.set(key,index)
    else{
      let match=previous
      if(typeof previous==='number'){
        match={first:previous,count:1}
        overlaps.push(match)
        seen.set(key,match)
      }
      match.last=index;match.count++;copies++
    }

    if(!types.has(k))types.set(k,sample(k,theater,night,fixtures,quality==='high'))
    const obj=types.get(k)
    add(all,obj,index)
    if(x>=local.x-half&&x<local.x+half&&z>=local.z-half&&z<local.z+half)add(local,obj,index)
    const cols=axes(x,limit),rows=axes(z,limit)
    for(const u of cols)for(const v of rows){
      const id=u+v*(2*bound)
      let cell=cells.get(id)
      if(!cell){cell=area(u,v);cells.set(id,cell)}
      add(cell,obj,index)
    }
  }

  // Show different places to inspect. Two windows can have nearly the
  // same centre on a clipped edge. Avoid a list of almost identical jumps.
  const areas=[{key:'local',area:local}]
  for(const key of ['count',...(active?['fires']:[]),'triangles','lamps','rooms','leaves','solid']){
    if(areas.length===4||all.count===local.count)break
    let best
    for(const a of cells.values()){
      if(!a[key]||best&&(a[key]<best[key]||a[key]===best[key]&&a.triangles<=best.triangles))continue
      if(areas.some(({area:b})=>Math.max(Math.abs(b.x-a.x),Math.abs(b.z-a.z))<half||
        a.count===b.count&&a.first===b.first&&a.last===b.last))continue
      best=a
    }
    if(best)areas.push({key,area:best})
  }
  // Use the runtime ceiling, including ember trails and any sills.
  // The distant skyline has a separate budget.
  const siteBytes=hasVillage(map)?9*4*(quality==='high'?1024:512)**2:0
  return {quality,siteBytes,bound,night,fixtures,active,skyline:active&&theater.skyline,
    sprites:active?particleLimit(theater.detail==='high'):0,all,areas,copies,overlaps}
}

// Read only a completed Studio frame. A pending redraw after undo or a
// settings preview must not attribute the previous frame to the new map.
export function previewCosts(view,map){
  if(!view?.env||view.dirty||view.indexed!==map||view.disposed)return null
  const {env,renderer,solidCount}=view
  const {calls,triangles}=renderer.info.render
  // Use the same visibility and live index ranges as backgroundMeshes.
  // Shared indices and unused patch capacity still occupy memory. Count
  // each geometry buffer once, excluding textures and renderer copies.
  const grass=env.cover?.grass,buffers=new Set()
  let grassBytes=0,grassTriangles=0,waterTriangles=0
  for(const mesh of grass?.children??[]){
    const {index,attributes,drawRange}=mesh.geometry
    for(const attr of [index,...Object.values(attributes)])buffers.add(attr.array.buffer)
    if(renderer.tuft&&grass.visible&&mesh.visible)grassTriangles+=Math.min(index.count,drawRange.count)/3
  }
  for(const buffer of buffers)grassBytes+=buffer.byteLength
  if(env.water)for(const mesh of env.scenery){
    if(!mesh.visible)break
    if(mesh.userData.water){
      const {index,drawRange}=mesh.geometry
      waterTriangles+=Math.min(index.count,drawRange.count)/3
    }
  }
  return {calls,triangles,solidCount,width:renderer.w,height:renderer.h,
    grassBytes,grassTriangles,waterTriangles,
    lights:env.night?.lights.length??0,particles:env.fire?.count??0,
    lightBytes:(env.night?.data.byteLength??0)+(env.fire?.field?.data.byteLength??0)}
}
