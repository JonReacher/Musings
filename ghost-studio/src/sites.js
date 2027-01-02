import {alpine,cleanMap,fieldTypes,item,makeShape,mapBound,round,size} from '../../ridgeline/src/world.js'
import {canopyRadius} from '../../ridgeline/src/cartography.js'
import {place} from '../../ridgeline/src/editor-state.js'
import {fitsSlope,footprintRange,hasSkirt,meshGround,placement} from '../../ridgeline/src/grounding.js'
import {passable} from '../../ridgeline/src/theater.js'
import {foundationLevel,isFoundation} from '../../ridgeline/src/foundations.js'
import {planInteriors} from '../../ridgeline/src/rooms.js'
import {EXFIL} from '../../ridgeline/src/sim.js'
import {operationPoints} from './operation-draft.js'

// Every footprint is axis aligned after applying the quarter turn. Include
// the walking overhang of tilted vehicles and cargo on the downhill side.
export function footprint(o,ground){
  const {w,d}=size(o)
  let a=w/2,b=d/2
  if(ground&&fitsSlope(o.k)){
    const s=makeShape(o,ground,placement(o,ground))
    a=Math.max(a,o.x-s.left,s.right-o.x)
    b=Math.max(b,o.z-s.top,s.bottom-o.z)
  }
  if(o.k==='extract')a=b=EXFIL
  return {x:o.x,z:o.z,a,b}
}
export const overlaps=(p,q,gap=0)=>Math.abs(p.x-q.x)<p.a+q.a+gap-1e-7&&Math.abs(p.z-q.z)<p.b+q.b+gap-1e-7
export const outside=(p,bound)=>Math.max(Math.abs(p.x)+p.a,Math.abs(p.z)+p.b)>bound+1e-7

// Both production placement and validation reuse the renderer’s terrain
// fit. A rigid, upright base has neither suspension nor a foundation skirt.
// Its enclosing rectangle is conservative for round or open shapes.
export function groundRisk(o,ground){
  if((fitsSlope(o.k)||hasSkirt(o.k))&&placement(o,ground).steep)
    return 'The renderer reports extreme tilt, suspension, base gap or foundation depth.'
  if(o.k==='tank'||o.k==='hedgehog'){
    const {min,max}=footprintRange(o,ground),y=ground(o.x,o.z)
    if(Math.max(y-min,max-y)>.35*o.s)
      return 'Ground spans '+round(min-y)+' to '+round(max-y)+' m from the base. Check for gaps or burial.'
  }
}

// The ground under a tree is smaller than the clearance needed for its
// crown. Use the larger radius around roads, doors and existing objects.
function radius(o,box){
  switch(o.k){
    case 'fir':return canopyRadius('fir')*o.s
    case 'bush':return Math.max(1.55*o.s,.45+1.22*o.s)
    case 'palm':return 2.15*o.s
    case 'poplar':return 2.25*o.s
    case 'oak':return 5.1*o.s
    case 'cactus':return 1.1*o.s
    default:return Math.hypot(box.a,box.b)
  }
}
const reserves={alpha:7,bravo:7,extract:5.5,prisoner:3,guard:2,patrol:2}
export function reserve(o,box){
  const r=reserves[o.k]??(['rock','fir','palm','cactus','bush','poplar','oak'].includes(o.k)?radius(o,box):0)
  const margin=isFoundation(o.k)?3:0
  return {...box,a:Math.max(box.a+margin,r),b:Math.max(box.b+margin,r)}
}

// A 2 km field spans 200 ten-metre cells. A stride of 512 also leaves
// room for edge overhangs. A query may see one site in several cells.
export function siteGrid(){
  const cells=new Map()
  const cell=v=>Math.floor(v/10)
  const key=(x,z)=>x+z*512
  return {
    add({x,z,a,b},entry){
      for(let j=cell(z-b);j<=cell(z+b);j++)for(let i=cell(x-a);i<=cell(x+a);i++){
        const k=key(i,j)
        if(!cells.has(k))cells.set(k,[])
        cells.get(k).push(entry)
      }
    },
    some({x,z},a,b,test){
      for(let j=cell(z-b);j<=cell(z+b);j++)for(let i=cell(x-a);i<=cell(x+a);i++){
        if(cells.get(key(i,j))?.some(test))return true
      }
      return false
    }
  }
}

// Find the steepest triangle with nonzero area under a rectangle. Each
// 2 m square is split at x+z=2 in local coordinates. A centre difference
// alone can miss a cliff lip or average the two sides of a ridge to zero.
export function slopeDegrees({x,z,a,b},ground){
  const left=x-a,right=x+a,top=z-b,bottom=z+b
  let grade2=0
  for(let u=2*Math.floor(left/2);u<right;u+=2){
    for(let v=2*Math.floor(top/2);v<bottom;v+=2){
      const e=ground(u+2,v),s=ground(u,v+2)
      if(left+top<u+v+2){
        const h=ground(u,v)
        grade2=Math.max(grade2,(e-h)**2+(s-h)**2)
      }
      if(right+bottom>u+v+2){
        const h=ground(u+2,v+2)
        grade2=Math.max(grade2,(e-h)**2+(s-h)**2)
      }
    }
  }
  return Math.atan(Math.sqrt(grade2)/2)*180/Math.PI
}

// The same five-metre approaches guide hand placement and protect doors
// during population. Keep 40 cm clear at either jamb for a walking squad.
export function approaches(o){
  return o.plan.doors.map(({x,z,dx,dz,w})=>{
    const half=w/2+.4
    return {x:x+dx*2.5,z:z+dz*2.5,a:dx?2.5:half,b:dz?2.5:half,dx,dz}
  })
}

// MapEdits replaces its document on each change. Derive room variants in
// file order on a clean copy. Never attach plans to an author's records.
let lastMap,lastPlan
export function sitePlan(map){
  if(lastMap===map)return lastPlan
  const m=cleanMap(map)
  planInteriors(m)
  const terrain=m.terrain??alpine,ground=meshGround(terrain)
  const grid=siteGrid(),rooms=[],patrols=[]
  const sites=m.items.map((o,index)=>{
    const box=footprint(o,ground),space=reserve(o,box)
    const site={o,index,box,space,doors:o.plan?approaches(o):[]}
    // Leave enough space in front of an active case for two searchers.
    const search=o.k==='desk'&&m.intel?.find(s=>s.index===index)
    if(search){
      // Keep this a single entry, including when the desk is moved.
      space.a=Math.max(space.a,Math.abs(search.x-o.x)+2)
      space.b=Math.max(space.b,Math.abs(search.z-o.z)+2)
    }
    if(o.plan)rooms.push(site)
    if(o.to)patrols.push(o)
    grid.add(space,site)
    for(const lane of site.doors)grid.add(lane,site)
    return site
  })
  // Reserve the walkable centre of each possible spawn, patrol end
  // and objective. Random rolls skip obstructed spots within the ring.
  // Keep these separate from item footprints used for manual selection.
  const orders=(m.operations||m.battlefield||m.forces)&&siteGrid()
  const pin=({x,z},r)=>{
    const box={x,z,a:r,b:r}
    orders.add(box,box)
  }
  for(const g of m.forces?.groups??[])if(g.enabled){
    for(const p of g.posts??[]){
      pin(p,2)
      if(p.to){pin(p.to,2);patrols.push(p)}
    }
    for(const p of g.starts??[])pin(p,6)
    for(const p of g.gates??[])pin(p,p.radius)
    for(const p of g.route??[])pin(p,2)
    for(const p of g.destinations??[])pin(p,2)
  }
  if(m.operations)for(const op of m.operations)for(const {area,focus} of operationPoints(op)){
    const margin=focus.tab==='starts'?7:focus.tab==='enemy'?2:4.8
    for(const point of [area,area.other])if(point){
      const box={x:point.x,z:point.z,a:margin,b:margin}
      orders.add(box,box)
    }
  }
  if(m.battlefield){
    const {territory,points,bases,vehicles=[]}=m.battlefield
    for(const p of points)pin(p,3)
    for(const p of bases)pin(p,6)
    for(const v of vehicles){
      pin(v.from,4);pin(v.to,4)
      if(v.kind!=='heli')patrols.push({...v.from,to:v.to})
    }
    if(territory){
      pin(territory,4)
      if(!m.forces)for(const side of territory.sides)for(const p of [...side.starts,...side.spawns,...side.route])pin(p,4)
    }
  }
  // Keep just the current surface, even with fifty large maps in history.
  lastMap=map
  return lastPlan={terrain,ground,sites,grid,rooms,patrols,orders}
}

function proposedDoors(map,o,index,terrain,rooms){
  const copy=rooms.map(q=>({...q.o}))
  const i=rooms.findIndex(q=>q.index===index),room={...o}
  copy[i<0?copy.length:i]=room
  // In particular, a bodega's side entrance depends on the preceding rooms.
  planInteriors({version:map.version,items:copy})
  const base=terrain.base??terrain
  return {doors:approaches(room),solids:room.plan.solids,ground:meshGround(base),level:foundationLevel(base,copy,o)}
}

export function inspectSite(map,o,index){
  const {terrain,ground,sites,grid,rooms}=sitePlan(map),bound=mapBound(map)
  const box=footprint(o,ground),edge=outside(box,bound)
  const near=new Set()
  grid.some(box,box.a+5,box.b+5,q=>{if(q.index!==index)near.add(q)})
  const other=[...near].sort((a,b)=>a.index-b.index)
  const conflicts=other.filter(q=>o.k!=='blaze'&&q.o.k!=='blaze'&&overlaps(box,q.box))
  const doors=[]
  for(const q of other)for(const lane of q.doors){
    if(overlaps(box,lane,5))doors.push({...lane,blocked:!passable(o.k)&&overlaps(box,lane),owner:q.o.k})
  }
  if(isFoundation(o.k)){
    // A moving pad hasn't been graded yet. Check the undisturbed approach
    // and projected floor. After placement use the actual blended triangles.
    const source=o===map.items[index]?{doors:sites[index].doors,solids:sites[index].o.plan.solids,ground}:
      proposedDoors(map,o,index,terrain,rooms)
    // A prisoner or guard can be intentionally placed inside a building.
    // Check the actual walls and furniture with checkMission's padding.
    for(let i=conflicts.length-1;i>=0;i--){
      const q=conflicts[i].o
      if(fieldTypes[q.k][3]||q.k==='extract')continue
      if(!source.solids.some(({x,z,w,d})=>Math.abs(q.x-x)<w/2+.4&&Math.abs(q.z-z)<d/2+.4))
        conflicts.splice(i,1)
    }
    for(const lane of source.doors){
      const blocked=outside(lane,bound)||other.some(q=>fieldTypes[q.o.k][3]&&!passable(q.o.k)&&overlaps(lane,q.box))
      let slope=slopeDegrees(lane,source.ground)
      if(source.level!=null){
        const end=source.ground(lane.x+lane.dx*2.5,lane.z+lane.dz*2.5)
        slope=Math.max(slope,Math.atan(Math.abs(end-source.level)/5)*180/Math.PI)
      }
      doors.push({...lane,blocked,steep:slope>25,slope})
    }
  }
  return {box,edge,conflicts,doors}
}

export const extendable=k=>['wall','adobe','fence','barrier','sandbags','gabion','hedge'].includes(k)
export function extendSpan(map,index,sign){
  const o=map.items[index]
  if(!o||!extendable(o.k)||Math.abs(sign)!==1)throw Error('Select a wall, fence or roadblock first.')
  const {w,d}=size(o),vertical=o.r%2
  const next=item(o.k,round(o.x+(vertical?0:sign*w)),round(o.z+(vertical?sign*d:0)),o.r,o.s)
  const {edge,conflicts,doors}=inspectSite(map,next)
  if(edge||Math.max(Math.abs(next.x),Math.abs(next.z))>mapBound(map)-1)throw Error('The next span would cross the map edge.')
  if(doors.some(d=>d.blocked))throw Error('Leave the doorway clear. Use Stamp for manual placement.')
  if(conflicts.some(q=>q.index!==index))throw Error('The next span overlaps an object. Use Stamp for manual placement.')
  place(map,o.k,next,o.r,o.s)
  if(o.combatMaterial)map.items.at(-1).combatMaterial=o.combatMaterial
}
