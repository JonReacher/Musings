import {gridHeight,heightRows,size} from './world.js'

export const isFoundation=k=>['tent','iglesia','casa','bodega','posada'].includes(k)

// Leave one metre of flat ground outside every door, plus one complete
// two-metre cell so even a threshold between vertices lies on the pad.
const margin=3,apron=6
const cache=new WeakMap()

export function foundationTerrain(base,items){
  const pads=[]
  for(const o of items)if(isFoundation(o.k)){
    const {w,d}=size(o)
    pads.push({x:o.x,z:o.z,a:w/2+margin,b:d/2+margin})
  }
  if(!pads.length)return base
  // Unrelated edits can share the editor's cached contours. Order must
  // not decide which house wins where neighbouring foundations meet.
  pads.sort((p,q)=>p.x-q.x||p.z-q.z||p.a-q.a||p.b-q.b)
  const key=JSON.stringify(pads),last=cache.get(base)
  if(last?.key===key)return last.terrain
  const terrain=grade(base,pads)
  cache.set(base,{key,terrain})
  return terrain
}

function grade(base,pads){
  // Include the largest rotated building, its apron and a cell beyond it
  // even when the building's centre is on the playable boundary.
  const half=(base.bound+24)/2,side=2*half+1,count=side*side
  function visit(p,extra,fn){
    const left=Math.ceil((p.x-p.a-extra)/2),right=Math.floor((p.x+p.a+extra)/2)
    const top=Math.ceil((p.z-p.b-extra)/2),bottom=Math.floor((p.z+p.b+extra)/2)
    for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++)
      fn(i+half+(j+half)*side,2*i,2*j)
  }

  // A shared grid vertex cannot belong to two different floor heights.
  // Join touching pads into a terrace, then average the original levels.
  const owner=new Array(count)
  function group(p){return p.parent?(p.parent=group(p.parent)):p}
  for(const p of pads)visit(p,0,k=>{
    if(!owner[k])owner[k]=p
    else{
      const a=group(owner[k]),b=group(p)
      if(a!==b)b.parent=a
    }
  })
  for(const p of pads){
    const g=group(p)
    g.sum=(g.sum??0)+base.height(p.x,p.z)
    g.n=(g.n??0)+1
  }

  // Blend the aprons of separate terraces without changing either floor.
  // The nearest pad takes over smoothly as its distance approaches zero.
  const weighted=new Float64Array(count),weight=new Float64Array(count)
  const strength=new Float32Array(count),covered=new Uint8Array(count)
  for(const p of pads){
    const g=group(p),level=g.sum/g.n
    visit(p,apron+2,(k,x,z)=>{
      covered[k]=1
      if(owner[k])return
      const dx=Math.max(0,Math.abs(x-p.x)-p.a),dz=Math.max(0,Math.abs(z-p.z)-p.b)
      const u=Math.hypot(dx,dz)/apron
      if(u>=1)return
      const fade=u*u*(3-2*u),w=(1-fade)/Math.max(fade,1e-12)
      strength[k]=Math.max(strength[k],1-fade)
      weighted[k]+=level*w
      weight[k]+=w
    })
  }
  const elevations=new Float32Array(count)
  for(let k=0;k<count;k++){
    if(owner[k]){
      const g=group(owner[k])
      elevations[k]=g.sum/g.n
    }else{
      const y=base.height((k%side-half)*2,(Math.floor(k/side)-half)*2)
      elevations[k]=weight[k]?y+(weighted[k]/weight[k]-y)*strength[k]:y
    }
  }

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
