import {cursorAt,mapStatus,place} from '../../ridgeline/src/editor-state.js'
import {dist,edgeDist,fieldTypes,item,mapBound,MAX_JEEPS,pos,rng,size,TAU} from '../../ridgeline/src/world.js'
import {plantingSites} from './population.js'
import {sitePlan} from './sites.js'

// One working set per stroke. Record indices into the untouched original
// so overlapping passes erase each matching centre just once. Replacing
// the filtered array preserves the editor fields on every survivor.
export function assetStroke(map,{kind,mode,radius,spacing,rotation,scale,snap},start){
  if(!Object.hasOwn(fieldTypes,kind)||!fieldTypes[kind][3])throw Error('Select an environmental asset.')
  if(!Number.isFinite(radius)||radius<=0||!Number.isFinite(spacing)||spacing<1)throw Error('Invalid brush dimensions.')
  const points=[]
  let from=start
  if(mode==='erase'){
    const {grid}=sitePlan(map),removed=new Set()
    function stroke(to,restart=false){
      if(restart)from=to
      const a=Math.abs(from.x-to.x)/2+radius,b=Math.abs(from.z-to.z)/2+radius
      const centre=pos((from.x+to.x)/2,(from.z+to.z)/2)
      grid.some(centre,a,b,({index:i})=>{
        const o=map.items[i]
        if(o.k===kind&&!removed.has(i)&&edgeDist(from,to,o.x,o.z)<=radius){
          removed.add(i)
          points.push(o)
        }
      })
      from=to
    }
    stroke(start)
    return {type:'asset',mode,points,stroke,apply(draft){
      draft.items=draft.items.filter((_,i)=>!removed.has(i))
    }}
  }

  if(mode!=='paint')throw Error('Choose Paint or Erase.')
  const limit=kind==='jeep'?MAX_JEEPS-map.items.filter(o=>o.k==='jeep').length:Infinity
  if(kind==='jeep')scale=1
  const accept=plantingSites(map,{spacing}),bound=mapBound(map)
  const random=rng(map.seed+map.items.length+Math.round(start.x*197+start.z*7919))
  const {w,d}=size({k:kind,r:rotation,s:scale})
  const pitch=Math.max(spacing,Math.min(w,d)+.4)
  const attempts=Math.ceil(Math.PI*(radius/pitch)**2*1.65)
  function plant(p){
    const o=item(kind,p.x,p.z,rotation,scale)
    if(points.length<limit&&accept(o))points.push(o)
  }
  function dab(p){
    // A small brush still paints a single row. Keep the centre precise,
    // then sample the rest of the disk uniformly, using the normal snap.
    const centre=cursorAt(p,snap,bound)
    if(dist(p,centre)<=radius)plant(centre)
    for(let i=0;i<attempts;i++){
      const angle=random()*TAU,r=Math.sqrt(random())*radius
      const q=cursorAt(pos(p.x+Math.cos(angle)*r,p.z+Math.sin(angle)*r),snap,bound)
      if(dist(p,q)<=radius)plant(q)
    }
  }
  // March by distance, carrying the fractional step around corners. The
  // same line gets the same dabs with one pointer event or a hundred.
  const step=Math.max(radius*.55,pitch)
  let next=step
  function stroke(to,restart=false){
    if(restart){from=to;next=step;dab(to);return}
    const length=dist(from,to)
    if(!length)return
    while(next<=length+1e-8){
      const t=Math.min(next/length,1)
      dab(pos(from.x+(to.x-from.x)*t,from.z+(to.z-from.z)*t))
      next+=step
    }
    next-=length
    from=to
  }
  dab(start)
  return {type:'asset',mode,points,stroke,limit,apply(draft,checkRoutes=true){
    for(const p of points)place(draft,kind,p,rotation,scale)
    if(checkRoutes){
      const status=mapStatus(draft)
      if(!status.ok)throw Error(status.message+' Try a smaller brush or wider spacing.')
    }
  }}
}
