// Thin surfaces and loose fragments use the existing near trim batches.
// Keep the collision panels, infantry cover, open windows and doors intact.
import {PLANK,STEEL,STONE,PLASTER,SLATE} from './scenery.js'
import {Ray,Vector3} from 'three'
import {Batch,tint} from './mesh.js'
import {rubbleCore} from './street-props.js'

const mortar=0x746053,brick=0x915840,soot=0x39312e
const fragments=[0x975c47,0x874b33,0x64605b,0x605044,0xaa9780,0x8c796b,0xa99784]

function exposedEdge(b,f,edge,dir,from,to,random){
  // Stagger the tooth of each course down the exposed end of a wall.
  // Use a header every third course, with voids left where bricks fell.
  const n=Math.ceil((to-from)/.164),pitch=(to-from)/n
  b.use(STONE,.36)
  for(let i=0;i<n;i++){
    const y=from+(i+.5)*pitch,z=f.z-f.depth*.5
    const w=i%3===0?.145:.25+random()*.08
    const inset=(i%2===0?.29:.52)*w+(random()-.5)*.073
    const x=edge+dir*inset
    const color=tint(i%4===1?mortar:brick,.64+random()*.67)
    b.box(x,y,z,w,pitch*.91,f.depth+.02+.045*random(),color,.017,.048*(random()-.5),.061*(random()-.5))
    if(i%4===2){
      b.box(x+dir*(w*.5+.078),y,f.z+.013,.141,pitch*.87,.028,tint(color,.91),0,0,.027,4)
    }
  }
}

function breakLine(b,f,random){
  const {spans,z,depth}=f
  for(let i=0;i<spans.length;i++){
    const {a,b:end,h,broken}=spans[i]
    if(!broken)continue
    const low=spans[i-1]?.b===a?spans[i-1].h:h
    const high=spans[i+1]?.a===end?spans[i+1].h:h
    if(h>low+.32)exposedEdge(b,f,a,1,low,h,random)
    if(h>high+.32)exposedEdge(b,f,end,-1,high,h,random)
    // Thin courses of chipped render follow the broken silhouette.
    const r=random(),x=a+(end-a)*(.27+.37*r)
    b.use(STONE,.33)
    b.box(x,h+.113,z-.17,.24,.13,depth*.67,tint(brick,.74+r*.68),r*.19,r*1.8,r*.32-.15)
    b.box(end-.13,h-.147,z+.023,.243,.115,.055,mortar,-.13,.064,.03)
    for(let j=0;j<3;j++){
      const w=.092+random()*.22,t=random(),s=random()
      b.box(a+(end-a)*t,w*.18,z+.13+s*s*.6,w,w*.57,w*.7,
        fragments[(i+j)%fragments.length],.17+t*.23,6*s,t*.72-.35)
    }
  }
}

function rainPipe(b,f,h){
  const x=-f.width*.5+.49,z=f.z+.207
  b.use(STEEL)
  b.rod(x,.28,z,x,h-.39,z,.055,soot,1,6,true)
  b.rod(x,.31,z,x,.13,z+.19,.059,soot,1,6,true)
  b.rod(x,h-.396,z,x,h-.27,z+.157,.063,soot,1.32,6,true)
  for(const y of [.64,2.77,h-.69]){
    b.box(x,y,z-.087,.151,.051,.22,0x494039)
    b.box(x,y,z,.124,.07,.124,0x60514a)
  }
}

export function facade(b,plan,f,colors,random){
  const {damage,home,h}=plan,{z,r}=f
  if(damage)breakLine(b,f,random)
  if(r===0&&home&&damage!==2)rainPipe(b,f,h)
  if(!home)return
  // Worn voussoirs under the stone head and a dark reveal beneath
  // the sill give the windows some relief even on the shaded side.
  for(const {x,w,bottom,top} of f.windows){
    const y=bottom-.156
    b.use(STONE,.5).box(x,y,z+.024,w+.17,.068,.056,tint(colors.wall,.61),0,0,0,4)
    if(r%2)continue
    for(let n=-2;n<=2;n++){
      const pitch=(w+.35)/5
      b.box(x+n*pitch,top+.157,z+.031,pitch-.015,n===0?.218:.159,.133,
        tint(0xc1b3a0,.83+random()*.24),0,0,.02*n,4)
    }
  }
  if(damage===2){
    // The last course of a surviving wall no longer has a coping.
    // Expose staggered masonry and short shoulders under the fracture.
    for(const span of f.spans){
      if(span.broken)continue
      const {a,b:end,h:top}=span,n=Math.ceil((end-a)/.316)
      const pitch=(end-a)/n
      b.use(STONE,.31)
      for(let i=0;i<n;i++){
        const x=a+pitch*(i+.5),j=2*Math.floor(i/5),edge=Math.min(i,n-1-i)
        const y=top+.021+random()*.074,c=fragments[(i+j)%7]
        const chip=.78+random()*.21
        b.box(x,y,z-.09,pitch*chip,.174,f.depth*.84,tint(c,chip),.138,i*.052,.11-.22*random())
        if(i%3===0||edge===0){
          b.box(x,y-.177,z+.021,pitch*.95,.148,.061,tint(c,.94),0,.041,.024,4)
          b.box(x+(i%2?.13:-.13),y-.344,z+.015,.28,.151,.045,tint(c,.73),0,.053,-.017,4)
        }
      }
    }
  }
  if(!damage||!f.sashes)return
  for(const {x,hi,lo} of f.sashes){
    b.use(PLASTER,.61)
    const top=hi+.35
    for(let j=0;j<4;j++){
      const left=x+.39*j-.78,v=top+.1*random()
      const col=tint(soot,.88+.39*random())
      b.tri(left,hi+.103,z+.012,left+.43,hi+.118,z+.012,left+random()*.446,v,z+.012,col)
    }
    b.use(STONE,.44).box(x,lo-.228,z+.029,1.54,.089,.058,tint(colors.wall,.49),0,0,0,4)
  }
}

export function timbers(b,plan,random){
  const {damage,w,d,h,home}=plan
  if(!damage||!home)return
  b.use(PLANK,.72)
  if(damage===1){
    // Splintered ends hang below the live edge of the upper floor.
    for(let j=0;j<6;j++){
      const x=w*.125-.085,y=plan.upper-.107,z=d*(.44-.064*j),len=.69+random()*.91
      b.rod(x,y,z,x+len,y-.09-random()*.33,z+.053,.083,tint(soot,.86+.4*random()),.72,4)
    }
    // Broken laths below the surviving slope. The roof hole stays open.
    for(let i=0;i<7;i++){
      const peak=plan.family==='terrace'?8.69:8.31
      const x=w*(.053+.066*i),length=.58+random()*1.46
      b.rod(x,peak,0,x+.11,peak-length*(.55+.42*random()),length,.092,0x544034,.71,4)
    }
  }else{
    // Charred beams against the tall surviving wall, some broken midspan.
    for(let i=0;i<5;i++){
      const z=-d*.44+d*.059*i,len=.32+random()*.92
      b.box((len-w)*.5+.14,h-.46+random()*.22,z,len,.105,.24,tint(soot,1+random()*.42),0,.04,random()*.31-.36)
    }
    b.box(-w*.5+.37,h-.21,-d*.3,.212,.17,d*.35,soot,.093)
  }
}

// Sample the two shared rocks in prop space once. Chips need to rest
// on the facets, including on the steep faces at each end of the pile.
let stones
function placeStones(){
  const core=new Batch()
  rubbleCore(core)
  const points=core.indices.map(i=>new Vector3().fromArray(core.positions,3*i))
  const ray=new Ray(),p=new Vector3()
  ray.direction.set(0,-1,0)
  const sample=(x,z)=>{
    ray.origin.set(x,2,z)
    let y=-Infinity
    for(let i=0;i<points.length;i+=3){
      if(ray.intersectTriangle(points[i],points[i+1],points[i+2],true,p))y=Math.max(y,p.y)
    }
    return {x,z,y}
  }
  return Array.from({length:62},(_,i)=>{
    const r=.49+.53*(i+.5)/62,angle=i*2.39996
    return sample(2*r*Math.cos(angle),1.25*r*Math.sin(angle))
  })
}

export function spalls(b,random,ground){
  // The low apron merges the heavy cover into the road, following the
  // real height of the terrain even beside a crater or a sloping street.
  for(let i=0;i<45;i++){
    const a=i*2.3999,r=.73+.47*random(),w=.084+.24*random()**2
    const x=2.15*r*Math.cos(a),z=1.46*r*Math.sin(a)
    const y=(ground?.(x,z)??0)+w*.098
    b.use(i%5===0?SLATE:STONE,.4)
    b.box(x,y,z,w,w*(.27+.42*random()),w*.72,fragments[i%fragments.length],
      random()*.73-.34,a+.23,random()-.5)
  }
  stones??=placeStones()
  b.use(STONE,.31)
  for(let i=0;i<stones.length;i++){
    const {x,y,z}=stones[i],w=.106+.29*random()
    const level=Math.max(ground?.(x,z)??0,y)
    const col=tint(fragments[i%7],.57+random()*.54)
    b.box(x,level+.042*w,z,w,w*(.34+.25*random()),w*.77,col,
      .98*random()-.49,2.3*i+.8*random(),random()-.5)
  }
  b.use(PLANK,.63)
  for(let j=0;j<5;j++){
    const len=.87+random()*1.32
    const x=(j-2)*.54,z=.43+random()*.39,dx=x+(j%2?-.29:.34),dz=z+len*.63
    b.rod(x*.75,.63+.26*random(),z,dx,ground?.(dx,dz)??0,dz,
      .092,tint(soot,1.24+random()*.83),.74,4)
  }
}
