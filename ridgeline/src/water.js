import {noise2,ramp} from './terrain-noise.js'

// Shallow water is part of the terrain recipe. A level surface intersects
// a sloping bed. Feet, wheels, projectiles and the nav grid use the bed.
export const waterSizes={pond:10,lake:23,creek:30}
export const maxWaters=64
export const waterReach=radius=>Math.ceil(Math.max(radius*1.14,.86*radius+6))+9

export function cleanWater(list,bound){
  if(!Array.isArray(list)||!list.length||list.length>maxWaters)throw Error('Invalid number of water features.')
  const out=[]
  for(const raw of list){
    const {kind,x,z,radius,level,seed}=raw??{}
    if(typeof kind!=='string'||!Object.hasOwn(waterSizes,kind)||
        !Number.isInteger(radius)||radius<7||radius>48||
        !Number.isFinite(x)||!Number.isFinite(z)||Math.max(Math.abs(x),Math.abs(z))+waterReach(radius)>bound||
        !Number.isInteger(seed)||seed<0||seed>4294967295||
        !Number.isFinite(level)||level< -49||level>69)
      throw Error('Check the water feature, its elevation and the space for its banks.')
    if(out.some(w=>Math.hypot(x-w.x,z-w.z)<waterReach(radius)+waterReach(w.radius)))
      throw Error('Water features need separate banks.')
    out.push({kind,x,z,radius,level,seed})
  }
  return out
}

export function basin(record){
  const {kind,x,z,radius:r,level,seed}=record
  const angle=(seed%360)*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle)
  const narrow=kind==='creek',reach=waterReach(r)
  const axis=u=>.21*r*noise2(seed,0,u,.56*r)+.085*r*noise2(seed+1,3,u,.28*r)
  function course(u,v){
    const offset=axis(u)+v
    return {x:x+c*u-s*offset,z:z+s*u+c*offset}
  }
  function shore(a,b){
    const u=(a-x)*c+(b-z)*s,v=(b-z)*c-(a-x)*s
    if(narrow){
      const end=Math.max(0,Math.abs(u)-.84*r)
      return Math.sqrt((v-axis(u))**2+end*end)-3.5-1.5*noise2(seed+2,u,v,11)
    }
    const d=Math.sqrt(u*u+1.56*v*v)
    const inlet=.22*noise2(seed,a,b,r*.79)+.083*noise2(seed+1,a,b,Math.max(5.5,r*.36))
    return Math.max(d-r*1.04,d-r*(.84+inlet))
  }
  function bed(a,b,original){
    const d=shore(a,b)
    if(d>=8)return original
    // A nonzero grade across the shoreline keeps the filtered waterline
    // smooth. A flat tangent here exaggerates tiny grid differences.
    const depth=narrow?.44:.62
    if(d<0)return level-depth*(1-Math.max(0,1+d/(8*depth))**2)
    // Keep a dry lip above the waterline before blending back into the
    // undisturbed surface, even on the downhill side of the pool.
    const lip=level+.34*(1-Math.max(0,1-d/2.72)**2)
    return lip+(original-lip)*ramp((d-2.8)/5.2)
  }
  return {x,z,level,reach,radius:r,kind,shore,bed,course}
}

// Clip the very same two triangles as gridHeight. A later grade can fill
// all or part of a pool. Do not project water into a neighbouring gully.
export function waterTriangles(w,ground,emit){
  const {x,z,level,reach,shore}=w
  const left=2*Math.floor((x-reach)/2)
  function row(b){
    const points=[]
    for(let a=left;a<x+reach+2;a+=2)
      points.push({x:a,z:b,depth:level-ground(a,b),bank:2.8-shore(a,b)})
    return points
  }
  // Clip depth first so the edge follows the true bed even at steep
  // banks. Limit artificially lowered ground to the local basin as well.
  function cut(p,key){
    const out=[]
    let a=p.at(-1)
    for(const b of p){
      if((a[key]>0)!==(b[key]>0)){
        const t=a[key]/(a[key]-b[key])
        out.push({x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z),
          depth:key==='depth'?0:a.depth+t*(b.depth-a.depth),bank:key==='bank'?0:a.bank+t*(b.bank-a.bank)})
      }
      if(b[key]>0)out.push(b)
      a=b
    }
    return out
  }
  const wet=p=>p.depth>0&&p.bank>0
  function clip(a,b,c){
    // A steep drop just beyond the lip can put a vertex below water
    // outside the basin. It must not create an isolated sliver of water.
    if(!wet(a)&&!wet(b)&&!wet(c))return
    const full=a.depth>0&&b.depth>0&&c.depth>0,inside=a.bank>0&&b.bank>0&&c.bank>0
    if(full&&inside){emit(a,b,c);return}
    let p=full?[a,b,c]:cut([a,b,c],'depth')
    if(!inside)p=cut(p,'bank')
    for(let i=2;i<p.length;i++)emit(p[0],p[i-1],p[i])
  }
  let b=2*Math.floor((z-reach)/2),north=row(b)
  for(;b<z+reach;b+=2){
    const south=row(b+2)
    for(let i=1;i<north.length;i++){
      clip(north[i-1],south[i-1],north[i])
      clip(south[i-1],south[i],north[i])
    }
    north=south
  }
}

export function nearWater(waters,x,z,margin=0){
  return waters?.some(w=>Math.abs(w.x-x)<w.reach+margin&&Math.abs(w.z-z)<w.reach+margin&&w.shore(x,z)<margin)
}
