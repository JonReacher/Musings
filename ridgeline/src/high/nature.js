import {BufferGeometry,Float32BufferAttribute} from 'three'
import {FLAT,BARK} from '../scenery.js'
import {tint} from '../mesh.js'
import {PI,TAU,clamp} from '../world.js'

// Blue wax over the central fold and yellowed tips on the outer row.
// There are thousands of leaves. Keep the folded leaf's eight vertices
// per side and colour the margins in the batch builder.
const rosettes=new WeakMap()
export function waxedLeaf(original){
  if(rosettes.has(original))return rosettes.get(original)
  const leaf=original.clone(),col=[]
  for(let side=0;side<2;side++){
    col.push(.76,.89,.84, 1.17,1.06,.83, .68,.91,1.16, 1.12,1.04,.92,
      1.21,1.07,.88, .85,.97,1.17, 1.15,1.02,.85, 1.39,.94,.51)
  }
  leaf.setAttribute('patina',new Float32BufferAttribute(col,3))
  rosettes.set(original,leaf)
  return leaf
}
export function nopalSpines(b){
  const d=b.detail().use(FLAT)
  for(let j=0;j<10;j++){
    const x=.249*Math.sin(.59*j),y=.209+.44*Math.cos(.59*j)
    for(const s of [-1,1]){
      d.tri(x-.017,y,s*.049,x+.013,y+.021,s*.052,x*1.32,y+.069,s*.096,0xe4ba73)
    }
  }
}

export function blossom(b,x,y,z){
  const d=b.detail().use(FLAT)
  d.tri(x-.047,y-.019,z+.116,x+.029,y-.033,z+.119,x+.014,y+.053,z+.124,0xffe691)
  d.tri(x-.056,y-.013,z+.106,x-.207,y-.112,z+.148,x-.111,y-.109,z+.096,0x77943b)
}

// No extra cutout cards or transparency sorting. Give the lower trunk
// some depth where the player can actually stand underneath the branches.
export function trunk(b,profile){
  const f=b.fine().use(BARK),d=b.detail().use(BARK)
  const phase=b.location.elements[12]
  f.rod(0,-.26,0,0,1.083,0,.459,0x635240,.61,8,true)
  for(let i=0;i<5;i++){
    const a=i*2.4+phase,x=Math.sin(a),z=Math.cos(a),len=.773+.22*z
    const ground=profile?.(x*len,z*len)??0
    d.rod(.21*x,.255+.14*x,.21*z,len*x,ground-.094,len*z,.191,0x645139,.33,5,true)
    const y=1.97+i*.518
    d.rod(.184*x,y,.184*z,x*.749,y-.092,z*.749,.068,0x4a3326,.38,5)
  }
}
export function shrub(b,profile){
  const d=b.detail().use(BARK)
  for(let i=0;i<6;i++){
    const x=Math.sin(i*2.4),z=Math.cos(i*2.4),y=profile?.(x*.22,z*.22)??0
    d.rod(x*.22,y-.096,z*.22,x*.749,y+.693,z*.73,.043,0x615235,.19,4,true)
  }
}

// Subdivide the existing surface, so all six boulders keep their original
// corners and creases. Mid-edge displacements are a function of position
// alone, including across UV seams. The shadow inside a joint and lichen
// on upward faces are baked into the mesh, never per pixel.
const weathered=new Map()
export function fissures(original,seed,arid,main){
  const id=seed+(arid?6:0)+(main?12:0)
  if(weathered.has(id))return weathered.get(id)
  const pos=[],tex=[],shade=[],indices=[],moss=[],points=new Map(),smooth=[]
  const {position:p,uv,normal}=original.attributes
  const add=(a,b=a)=>{
    const x=(p.getX(a)+p.getX(b))*.5,y=(p.getY(a)+p.getY(b))*.5,z=(p.getZ(a)+p.getZ(b))*.5
    const u=(uv.getX(a)+uv.getX(b))*.5,v=(uv.getY(a)+uv.getY(b))*.5
    // Share the new corners as well as the old, except across UV seams.
    // Three de-indexed 80-face stones used 720 vertices per outcrop.
    const key=[x,y,z,u,v].join(',')
    if(points.has(key))return points.get(key)
    const id=pos.length/3
    points.set(key,id)
    const strata=Math.sin(10*y+seed+1.56*x+z*1.48)
    const split=Math.cos(7*x+4*z+y*1.7+seed*.63)
    const joint=clamp((Math.max(strata,split)-.883)*9,0,1)
    const mottling=Math.sin(9*z+seed+.8)*Math.cos(7*y+11*x)
    const f=a===b?1:1+.033*mottling-.048*joint
    pos.push(x*f,y*f,z*f)
    tex.push(u,v)
    smooth.push(normal.getX(a)+normal.getX(b),normal.getY(a)+normal.getY(b),normal.getZ(a)+normal.getZ(b))
    shade.push(1.08+.089*mottling-.317*joint+.07*strata)
    const l=clamp((mottling+.33)*1.3,0,1)*clamp(y+.39,0,1)
    if(arid)moss.push(1+.095*l,1-.11*l,1-.17*l)
    else moss.push(1-.082*l,1-.016*l,1-.217*l)
    return id
  }
  for(let i=0;i<p.count;i+=3){
    const a=add(i),b=add(i+1),c=add(i+2)
    if(main){
      const ab=add(i,i+1),bc=add(i+1,i+2),ca=add(i+2,i)
      indices.push(a,ab,ca, ab,b,bc, ca,bc,c, ab,bc,ca)
    }else indices.push(a,b,c)
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new Float32BufferAttribute(tex,2))
  g.setAttribute('shade',new Float32BufferAttribute(shade,1))
  g.setAttribute('patina',new Float32BufferAttribute(moss,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  const n=g.attributes.normal
  for(let i=0;i<n.count;i++){
    n.setXYZ(i,n.getX(i)+.63*smooth[3*i],n.getY(i)+.63*smooth[3*i+1],n.getZ(i)+.63*smooth[3*i+2])
  }
  g.normalizeNormals()
  weathered.set(id,g)
  return g
}

export function cardonBloom(b,h){
  const f=b.fine().use(FLAT),d=b.detail().use(FLAT)
  const hue=h>4.77?0xffbb68:0xf46838
  for(let i=0;i<5;i++){
    const a=i*2.4,x=Math.sin(a)*.145,z=Math.cos(a)*.145
    const y=h+.179+.045*Math.sin(a)
    f.tube(x,y,z,.044,.145,hue,1.59,6,.26*Math.cos(a),0,-.26*Math.sin(a))
    d.oval(x*1.152,y+.089,z*1.152,.054,.051,.056,0xffdfa2)
  }
  // A few broken lines of actual thorns catch light on the silhouette.
  for(let i=0;i<8;i++){
    const a=i*PI/3+(i>5?.5:0),x=Math.sin(a),z=Math.cos(a)
    for(let j=0;j<8;j++){
      const y=.56+j*.359+.102*Math.cos(a),r=.288-.018*y
      d.tri(x*r,y-.029,z*r,x*r,y+.037,z*r,x*(r+.064),y+.047,z*(r+.064),0xffda97)
    }
  }
}

export function palmTrunk(b){
  const f=b.fine().use(BARK),d=b.detail().use(BARK)
  f.rod(0,-.17,0,0,.71,0,.417,0x866042,.684,9,true)
  for(let j=0;j<16;j++){
    const y=.649+j*.346,r=.368-.018*y
    d.rod(0,y,0,0,y+.106,0,r,0x97704e,.846,8,true)
  }
  for(let j=0;j<10;j++){
    const x=Math.sin(j*2.4),z=Math.cos(j*2.4)
    f.rod(.23*x,6.321,.23*z,.61*x,6.925,.61*z,.18,0x775035,.58,5,true)
    if(j%3===0)f.oval(.583*x,6.719,.583*z,.176,.267,.185,0x997327)
  }
}

// At distance the individual leaflets merge into one curved frond.
// Retain all 19 tips, their original bends and the shaded undersides.
export function frond(b,path,green){
  let left=path(0),right=left
  const dark=tint(green,.896),pale=tint(green,1.13)
  for(let i=1;i<=4;i++){
    const a=path(i*.25,-.896),c=path(i*.25,.896)
    if(i>1){
      b.tri(...left,...right,...a,pale)
      b.tri(...a,...right,...left,dark)
    }
    if(i<4){
      b.tri(...a,...right,...c,pale)
      b.tri(...c,...right,...a,dark)
    }
    left=a;right=c
  }
}

// Each pinna splits from a continuous arched spine. Paired faces let
// callers see the paler tops and shaded undersides from street level.
export function pinnae(b,path,index,green){
  const sections=12
  for(const side of [-1,1]){
    for(let j=0;j<sections;j++){
      const t=j/sections,u=(j+1)/sections
      const seed=Math.sin(index*8+j*17+side)
      const a=path(t),v=path(u),w=side*(1.094+seed*.135)
      const tip=path(Math.min(.977,t+.099),w),tail=path(Math.min(.996,u+.055),w*.78)
      tip[1]-=.146+.085*seed
      const shade=tint(green,(side===1?1.23:1.036)*(1+seed*.122))
      for(const [p,q,r] of [[a,tip,tail],[a,tail,v]]){
        b.tri(...p,...q,...r,shade)
        b.tri(...r,...q,...p,tint(shade,.852))
      }
    }
  }
  const d=b.detail().use(FLAT)
  for(let j=0;j<6;j++)d.rod(...path(j/6),...path((j+1)/6),.031,tint(green,1.52),.51,3,true)
}
