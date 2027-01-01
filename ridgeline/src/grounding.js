import {alpine,size} from './world.js'
import {jeepGround} from './jeep-layout.js'
import {slopeMatrix,vehicleGround} from './vehicle-ground.js'

// Props and projectile sweeps must land on the same triangles, including on
// unpainted maps where the original walking height is a continuous function.
const surfaces=new WeakMap()
// Decks and ramps supply placement heights above the underlying earth.
// Projectile sweeps test that earth and the actual deck triangles separately.
export function meshGround(terrain=alpine){
  return terrain.walk??gridGround(terrain)
}
export function gridGround(terrain=alpine){
  if(surfaces.has(terrain))return surfaces.get(terrain)
  const samples=new Map()
  function vertex(x,z){
    const key=x+z*4096
    let y=samples.get(key)
    if(y==null){y=Math.fround(terrain.height(x*2,z*2));samples.set(key,y)}
    return y
  }
  function ground(x,z){
    x*=.5;z*=.5
    let i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,d=1
    if(u+v>1){i++;j++;u=1-u;v=1-v;d=-1}
    const y=vertex(i,j)
    return y+u*(vertex(i+d,j)-y)+v*(vertex(i,j+d)-y)
  }
  surfaces.set(terrain,ground)
  return ground
}

export function localGround(o,y,ground){
  const a=o.r*Math.PI/2,c=Math.cos(a)*o.s,t=Math.sin(a)*o.s
  return (x,z)=>(ground(o.x+c*x-t*z,o.z+t*x+c*z)-y)/o.s
}

// Extrema of the clipped terrain triangles can only be at grid vertices,
// rectangle corners or crossings with the grid (including x+z diagonals).
// This also finds a crest in the middle of a building, between its corners.
export function footprintRange(o,ground){
  const {w,d}=size(o),left=o.x-w/2,right=o.x+w/2,top=o.z-d/2,bottom=o.z+d/2
  let min=Infinity,max=-Infinity
  function sample(x,z){
    const h=ground(x,z)
    min=Math.min(h,min);max=Math.max(h,max)
  }
  const first=n=>Math.ceil(n/2)*2
  for(let x=first(left);x<=right;x+=2){
    for(let z=first(top);z<=bottom;z+=2)sample(x,z)
    sample(x,top);sample(x,bottom)
  }
  for(const x of [left,right]){
    sample(x,top);sample(x,bottom)
    for(let z=first(top);z<=bottom;z+=2)sample(x,z)
    for(let t=first(x+top);t<=x+bottom;t+=2)sample(x,t-x)
  }
  for(const z of [top,bottom])
    for(let t=first(z+left);t<=z+right;t+=2)sample(t-z,z)
  return {min,max}
}

export const hasSkirt=k=>['cabin','barn','chapel','shed','kiosk','fountain','mast','kiln'].includes(k)
const supports={
  crate:[1.05,.685],desk:[.99,.525],barrier:[2,.36],wreck:[.99,2.12],
  cargo:[1.22,3.03],sandbags:[2.04,.41],logPile:[1.88,.87],hay:[1.86,.88],
  gabion:[1.81,.57],boat:[1.02,2.6]
}
export const fitsSlope=k=>k==='jeep'||k==='truck'||k==='armor'||Object.hasOwn(supports,k)

// Fit the base, keeping the long axis on its chosen compass heading. Uneven
// triangles can leave a rigid base balancing on one point. Seat the downhill
// edge slightly into the ground, limited so the prop cannot disappear.
function fitBase(o,ground){
  const {x,z,s}=o,[w,d]=supports[o.k],y=ground(x,z),at=localGround(o,y,ground)
  let dx=0,dz=0
  for(const k of [-1,0,1]){
    dx+=(at(w,d*k)-at(-w,d*k))/(6*w)
    dz+=(at(w*k,d)-at(w*k,-d))/(6*d)
  }
  const matrix=slopeMatrix(o,dx,dz)
  const e=matrix.elements
  let gap=0
  for(const a of [-w,0,w])for(const b of [-d,0,d]){
    const h=ground(x+e[0]*a+e[8]*b,z+e[2]*a+e[10]*b)
    gap=Math.max(gap,y+e[1]*a+e[9]*b-h)
  }
  const embed=o.k==='crate'?0:.1*s
  const origin=y-Math.min(.16*s,Math.max(0,gap-embed))
  matrix.setPosition(x,origin,z)
  return {matrix,y:origin,steep:Math.hypot(dx,dz)>.6||gap>.26*s}
}

export function placement(o,ground){
  if(o.k==='jeep')return jeepGround(o,ground)
  if(o.k==='truck'||o.k==='armor')return vehicleGround(o,ground)
  if(supports[o.k])return fitBase(o,ground)
  if(hasSkirt(o.k)){
    const {min,max}=footprintRange(o,ground)
    // The stone lip extends a little beyond the walls. Bury its lower edge
    // beyond the lowest terrain contact to cover that overhang as well.
    const skirt=(max-min)/o.s+.35
    return {y:max,skirt,steep:skirt>3.35}
  }
  return {y:ground(o.x,o.z)}
}
