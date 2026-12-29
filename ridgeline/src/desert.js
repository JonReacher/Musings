// Siesta's desert meshes share vertex shading across the two renderers.
import {BufferGeometry,Float32BufferAttribute,Vector3} from 'three'
import {PI,TAU,rng} from './world.js'

function mesh(positions,indices,shade){
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setAttribute('shade',new Float32BufferAttribute(shade,1))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}

function profile(sides,levels,sample,wraps=1){
  const positions=[],uv=[],shade=[],indices=[],stride=sides+1
  for(let j=0;j<levels;j++)for(let i=0;i<=sides;i++){
    if(i===sides&&j===levels-1)break
    const [x,y,z,v,light]=sample(i%sides,j)
    positions.push(x,y,z)
    uv.push(i/sides*wraps,v)
    shade.push(light)
    if(i===sides||j===levels-1)continue
    const a=j*stride+i,b=a+stride
    indices.push(a,a+1,b)
    // The last ring collapses to the centre of the cap.
    if(j<levels-2)indices.push(a+1,b+1,b)
  }
  const g=mesh(positions,indices,shade)
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  // Join the lighting across the wrap without smearing the UV seam.
  const n=g.attributes.normal,v=new Vector3(),w=new Vector3()
  for(let j=0;j<levels-1;j++){
    const a=j*stride,b=a+sides
    v.fromBufferAttribute(n,a).add(w.fromBufferAttribute(n,b)).normalize()
    n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)
  }
  return g
}

// A vertical joint runs through the whole cliff. The softer seams
// recede between harder beds, with a small sun-bleached lip above each.
const cliffs=[]
export function sandstone(seed,distant=false){
  const key=seed+(distant?24:0)
  if(cliffs[key])return cliffs[key]
  const r=rng(739+seed*12971),sides=16
  const cut=.07+r()*.24,rim=.47+r()*.17,lean=r()*.32-.16
  const beds=[[-1.15,.82,.69],[-.31,1,.89],[cut-.105,.97,.98],
    [cut-.044,.88,.74],[cut,.86,.63],[cut+.038,.96,1.07],
    [rim-.08,.89,1],[rim-.03,.82,.72],[rim,.865,1.11],
    [.78,.74,1.04],[.855,.58,1.14],[.89,0,1.08]]
  const joints=Array.from({length:sides},(_,i)=>{
    const a=(i+.48*(r()-.5))*TAU/sides,x=Math.sin(a),z=Math.cos(a)
    const split=i%5===2&&r()<.8
    const radius=(.87+.15*r()-(split?.14:0))/Math.pow(x**4+z**4,.19)
    return {x:x*radius,z:z*radius,tilt:.14*x-.08*z+.13*(r()-.5),light:split?.72:.94+r()*.12}
  })
  // Keep the same joint angles, topmost lip and base at a distance.
  // Only the inset seams between horizontal beds can disappear.
  const levels=distant?[0,1,5,8,10,11]:null
  const g=profile(sides,levels?.length||beds.length,(i,j)=>{
    if(levels)j=levels[j]
    const {x,z,tilt,light}=joints[i],[h,width,shade]=beds[j]
    const d=width*(1+.045*Math.sin(i*43+j*2+seed))
    const y=h+tilt*width*(j<9?.55:.95)
    return [x*d+h*lean,y,z*d,(h+1.15)/PI,shade*light]
  })
  return cliffs[key]=g
}

// Sweep alternating valleys and ribs along each elbow. The longitudinal
// coordinate tracks arc length so rows of spine clusters follow the bend.
export function cardon(ribs,path){
  const length=[0]
  for(let j=1;j<path.length;j++){
    const [x,y]=path[j],[u,v]=path[j-1]
    length.push(length[j-1]+Math.hypot(x-u,y-v))
  }
  return profile(2*ribs,path.length,(i,j)=>{
    const [x,y,angle,radius,tone]=path[j]
    const u=i/(2*ribs),a=TAU*u,d=radius*(i%2?.845:1)
    const v=d*Math.sin(a)
    return [x+v*Math.cos(angle),y-v*Math.sin(angle),d*Math.cos(a),length[j],tone*(i%2?.73:1.12)]
  },ribs)
}

// A folded blade with pale margins and a darker underside. Outer
// leaves arch down to the soil while the heart grows almost upright.
function blade(bow){
  const a=.39+bow,b=.78+bow*.76
  const p=[0,0,0, -1,a,.34, 0,a-.08,.37, 1,a,.34,
    -.64,b,.74, 0,b-.046,.75, .64,b,.74, 0,1,1]
  const face=[0,1,2,0,2,3, 1,4,2,2,4,5, 2,5,6,2,6,3, 4,7,5,5,7,6]
  const tone=[.44,1.02,.78,1.02,1.19,1,1.19,1.26]
  const back=face.map(i=>i+8).reverse()
  return mesh(p.concat(p),face.concat(back),tone.concat(tone.map(v=>v*.86)))
}
export const blades=[blade(.51),blade(.17),blade(-.04)]
