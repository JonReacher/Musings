import {gridHeight,heightRows,size} from './world.js'
import {europeanForm} from './europe-types.js'

export const isFoundation=k=>!!europeanForm(k)||['tent','iglesia','casa','bodega','posada'].includes(k)

// Leave one metre of flat ground outside every door, plus one complete
// two-metre cell so even a threshold between vertices lies on the pad.
const margin=3,apron=6
const cache=new WeakMap()

function footprints(items){
  const pads=[]
  for(const o of items)if(isFoundation(o.k)){
    const {w,d}=size(o)
    pads.push({x:o.x,z:o.z,a:w/2+margin,b:d/2+margin})
  }
  // Order must not decide which house wins where neighbouring pads meet.
  pads.sort((p,q)=>p.x-q.x||p.z-q.z||p.a-q.a||p.b-q.b)
  return pads
}

export function foundationTerrain(base,items){
  const pads=footprints(items)
  if(!pads.length)return base
  // Unrelated edits can share the editor's cached contours.
  const key=JSON.stringify(pads),last=cache.get(base)
  if(last?.key===key)return last.terrain
  const terrain=grade(base,pads)
  cache.set(base,{key,terrain})
  return terrain
}

// Hovering a building only needs its pad level. Keep the committed terrain
// cached and skip the apron pass and full-size grids on every pointer event.
export function foundationLevel(base,items,building){
  const pads=footprints(items)
  const {group}=terraces(base,pads,true)
  const g=group(pads.find(p=>p.x===building.x&&p.z===building.z))
  return Math.fround(g.sum/g.n)
}

function terraces(base,pads,preview=false){
  // Retain the original sampling extent unless a larger building needs
  // extra vertices for its apron and one cell past it at the map edge.
  let half=(base.bound+24)/2
  for(const {a,b} of pads)half=Math.max(half,Math.floor((base.bound+Math.max(a,b)+apron+2)/2))
  const side=2*half+1
  const owner=preview?Object.create(null):new Int32Array(side*side)
  function visit(p,extra,fn){
    const left=Math.ceil((p.x-p.a-extra)/2),right=Math.floor((p.x+p.a+extra)/2)
    const top=Math.ceil((p.z-p.b-extra)/2),bottom=Math.floor((p.z+p.b+extra)/2)
    for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++)
      fn(i+half+(j+half)*side,2*i,2*j)
  }

  // A shared grid vertex cannot belong to two different floor heights.
  // Join touching pads into a terrace, then average the original levels.
  function group(p){return p.parent?(p.parent=group(p.parent)):p}
  pads.forEach((p,i)=>visit(p,0,k=>{
    if(!owner[k])owner[k]=i+1
    else{
      const a=group(pads[owner[k]-1]),b=group(p)
      if(a!==b)b.parent=a
    }
  }))
  for(const p of pads){
    const g=group(p)
    g.sum=(g.sum??0)+base.height(p.x,p.z)
    g.n=(g.n??0)+1
  }
  return {side,half,owner,visit,group}
}

function grade(base,pads){
  const {side,half,owner,visit,group}=terraces(base,pads)
  const count=side*side

  // Blend the aprons of separate terraces without changing either floor.
  // The nearest pad takes over smoothly as its distance approaches zero.
  // A vertex belongs to a floor (positive pad index), a blend (negative
  // index), or neither (zero). Bound the blend storage by the number of
  // 2 m samples in the pads' outer rectangles and by the whole grid.
  let limit=0,used=0
  for(const {a,b} of pads)limit+=(Math.ceil(a+apron)+1)*(Math.ceil(b+apron)+1)
  limit=Math.min(count,limit)
  const weighted=new Float64Array(limit),weight=new Float64Array(limit)
  const strength=new Float32Array(limit),covered=new Uint8Array(count)
  for(const p of pads){
    const g=group(p),level=g.sum/g.n
    visit(p,apron+2,(k,x,z)=>{
      covered[k]=1
      if(owner[k]>0)return
      const dx=Math.max(0,Math.abs(x-p.x)-p.a),dz=Math.max(0,Math.abs(z-p.z)-p.b)
      const u=Math.hypot(dx,dz)/apron
      if(u>=1)return
      const fade=u*u*(3-2*u),w=(1-fade)/Math.max(fade,1e-12)
      if(!owner[k])owner[k]=-(++used)
      const i=-owner[k]-1
      strength[i]=Math.max(strength[i],1-fade)
      weighted[i]+=level*w
      weight[i]+=w
    })
  }
  const elevations=new Float32Array(count),done=pads.length+1
  // Interpolation at the fringe can touch the next pair of triangles
  // beyond the coverage mask. Sample one extra grid cell on all sides,
  // once per vertex, instead of scanning a million distant vertices.
  for(const p of pads)visit(p,apron+4,(k,x,z)=>{
    if(Math.max(Math.abs(x),Math.abs(z))>half*2||owner[k]===done)return
    if(owner[k]>0){
      const g=group(pads[owner[k]-1])
      elevations[k]=g.sum/g.n
    }else{
      const y=base.height(x,z)
      const i=-owner[k]-1
      elevations[k]=i>=0&&weight[i]?y+(weighted[i]/weight[i]-y)*strength[i]:y
    }
    owner[k]=done
  })

  // Match the mesh and projectile triangles throughout the grade. Ease
  // back to the original continuous alpine height in the untouched fringe.
  function sample(x,z,original){
    if(Math.max(Math.abs(x),Math.abs(z))>=2*half)return original??base.height(x,z)
    const f=gridHeight(covered,half,x,z)
    if(!f)return original??base.height(x,z)
    const y=gridHeight(elevations,half,x,z)
    if(f===1)return y
    const source=original??base.height(x,z)
    return source+(y-source)*f
  }
  const height=(x,z)=>sample(x,z)
  // Reuse the fast alpine contour pass when a building is moved.
  if(!base.painted)height.rows=(count,step,origin)=>{
    const source=heightRows(count,step,origin,base.height)
    return z=>{
      const row=source(z)
      for(let i=0;i<count;i++)row[i]=sample(origin+i*step,z,row[i])
      return row
    }
  }
  return {...base,base,graded:true,height}
}
