import {Box3,BufferAttribute,DynamicDrawUsage,Sphere} from 'three'
import {cutGrass,grassType,habitat,localDensity} from './ecology.js'
import {fieldCover} from './regions.js'
import {streetSurface} from './theater.js'
import {villageStreet} from './canal-village.js'
import {PI,rng} from './world.js'

// The longest grass fade is 46 m. At most six 20 m cells along each
// axis can touch it, including card overhang. Reuse their buffers across
// the entire field, including in the worker's fixed-address arena.
const side=20,slots=6,half=side/2+2
const mod=k=>(k%slots+slots)%slots
const attribute=(array,n)=>new BufferAttribute(array,n).setUsage(DynamicDrawUsage)

// The index topology is fixed. A patch can change species and coverage
// without reallocating geometry or growing the software renderer's arena.
function template(capacity){
  const index=new Uint16Array(12*capacity)
  for(let j=0;j<2*capacity;j++){
    const i=j*4
    index.set([i,i+1,i+2,i,i+2,i+3],j*6)
  }
  return new BufferAttribute(index,1)
}

export function meadowPatches(grass,add,sim,mask,high,precision){
  const {map,world}=sim,{terrain}=world
  let density=map.landform?.grassDensity??100,zones=map.landform?.grassZones
  // Only the Studio density slider needs headroom for an immediate
  // transition from Bare to Lush. Play uses the actual mission maximum.
  const peak=sim.previewGrass?150:zones?Math.max(density,...zones.map(p=>p.density)):density
  if(!peak)return
  const {height,bound,span}=terrain
  const region=map.theater?.region??'classic'
  const [budget,scale]=fieldCover[region],road=streetSurface(map)?4.13:1.63
  const detail=map.theater?.detail==='basic'?.6:1
  const seed=map.landform?.seed??map.seed
  const count=rate=>Math.ceil(side*side*detail*(rate/100)*budget/(high?12100:19200))
  const capacity=count(peak)
  const index=template(capacity)
  const read=habitat(map,terrain),cut=cutGrass(map,bound)
  const {soil,samples}=mask
  let material
  for(let i=0;i<slots*slots;i++){
    const mesh=add(grass,material),g=mesh.geometry
    material=mesh.material
    mesh.matrixAutoUpdate=mesh.frustumCulled=mesh.visible=false
    mesh.userData={x:Infinity,z:Infinity,half}
    g.setAttribute('position',attribute(new Float32Array(24*capacity),3))
    g.setAttribute('tuft',attribute(new Int16Array(32*capacity),4))
    g.setIndex(index);g.setAttribute('uv',attribute(new Float32Array(16*capacity),2))
    g.boundingBox=new Box3()
    g.boundingSphere=new Sphere()
    g.setDrawRange(0,0)
  }

  function populate(i,j){
    const mesh=grass.children[mod(i)+slots*mod(j)],g=mesh.geometry
    const info=mesh.userData,x0=i*side,z0=j*side
    if(info.x===x0+side/2&&info.z===z0+side/2)return
    info.x=x0+side/2;info.z=z0+side/2
    const random=rng(seed^Math.imul(i,0x1bc471ed)^Math.imul(j,0x7143f189)^0x348cdb13)
    const {position,tuft,uv}=g.attributes,p=position.array,data=tuft.array
    // Only visit circles intersecting this slot, including the one metre
    // scatter around its outer roots. A bare field needs no remote work.
    const nearby=zones?.filter(q=>Math.max(Math.abs(q.x-info.x),Math.abs(q.z-info.z))<q.radius+side/2+1)
    const limit=nearby?.length?count(Math.max(density,...nearby.map(q=>q.density))):count(density)
    let n=0,bottom=Infinity,top=-Infinity
    function card(x,y,z,a,b,h,light,type){
      const rise=.5*(height(x+a,z+b)-height(x-a,z-b))
      const offset=n*12,col=(type&1)*.5,row=type>1?.5:0
      const lean=(random()-.5)*.32,flip=random()>.5
      for(let k=0;k<4;k++){
        const f=k===1||k===2?1:-1,u=offset+3*k,v=n*16+4*k
        const shift=k>1?lean:0
        p[u]=x+f*a+b*shift;p[u+1]=y+f*rise+(k>1?h:0);p[u+2]=z+f*b-a*shift
        uv.array[n*8+k*2]=col+((f>0)!==flip?.497:.003)
        uv.array[n*8+k*2+1]=row+(k>1?.003:high?.497:.997)
        data[v]=Math.round(precision*x);data[v+1]=Math.round(precision*z)
        data[v+2]=Math.round(h*16384);data[v+3]=Math.round(light*(k<2?.62:1)*16384)
      }
      bottom=Math.min(bottom,y-Math.abs(rise))
      top=Math.max(top,y+h+Math.abs(rise))
      n++
    }
    let cx=0,cz=0
    for(let k=0;k<limit;k++){
      // Short groups with an independent centre soften the edge of a
      // stand. Moisture, elevation and exposure open larger clearings.
      if(k%3===0){cx=x0+side*random();cz=z0+side*random()}
      const x=cx+(random()-.5)*2,z=cz+(random()-.5)*2
      if(Math.max(Math.abs(x),Math.abs(z))>=bound||villageStreet(map,x,z))continue
      const ix=Math.floor((x/span+.5)*1024)+Math.floor((z/span+.5)*1024)*1024
      if(soil?.[ix]>79||samples[4*ix+3]<247)continue
      const patch=read(x,z)
      if(patch.wet||!patch.bank&&soil?.[ix]>38||random()>patch.grass)continue
      const edge=world.roadDistance(x,z)
      if(edge<road+random()*.38||world.staticBlocked(x,z,.09)||world.roomAt(x,z,.43))continue
      const short=cut?.(x,z)
      if(short&&random()<.48)continue
      const health=Math.max(.28,Math.min(1,patch.water))
      const s=(.18+.31*random()+.15*health)*scale*(short?.45:edge<4.6?.68:patch.bank?1.45:1)
      const angle=random()*PI,radius=Math.min(.86,s*(.86+random()*.48))
      const a=Math.cos(angle)*radius,b=Math.sin(angle)*radius,y=height(x,z)-.034
      const type=high?grassType(region,patch,random()):+(random()>.5)
      card(x,y,z,a,b,s,.82+.34*random(),type)
      card(x,y,z,-b,a,s,.82+.34*random(),type===2?0:type)
      // Decide after consuming both cards' random draws. A local edit
      // cannot reseed the very next clump just outside the circle.
      if(nearby?.length&&k>=count(localDensity(density,nearby,x,z)))n-=2
    }
    const box=g.boundingBox
    if(n){
      box.min.set(x0-2,bottom-1,z0-2);box.max.set(x0+side+2,top+.2,z0+side+2)
    }else box.makeEmpty()
    box.getBoundingSphere(g.boundingSphere)
    g.setDrawRange(0,n*6)
    // A reused patch often has far less grass than the maximum density.
    // Never transfer the unused tail of its allocation when crossing a cell.
    if(n)for(const a of [position,tuft,uv]){
      a.clearUpdateRanges()
      a.addUpdateRange(0,4*n*a.itemSize)
      a.needsUpdate=true
    }
  }
  let left,top,right,bottom
  function update(eye,range){
    const reach=Math.min(46,range)+2
    const lo=x=>Math.floor(Math.max(-bound,x-reach)/side)
    const hi=x=>Math.floor(Math.min(bound,x+reach)/side)
    const x0=lo(eye.x),z0=lo(eye.z),x1=hi(eye.x),z1=hi(eye.z)
    if(left===x0&&top===z0&&right===x1&&bottom===z1)return
    left=x0;top=z0;right=x1;bottom=z1
    for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++)populate(i,j)
  }
  if(sim.previewGrass)update.setCover=recipe=>{
    density=recipe.grassDensity??100
    zones=recipe.grassZones
    left=undefined
    for(const mesh of grass.children){
      mesh.userData.x=mesh.userData.z=Infinity
      mesh.geometry.setDrawRange(0,0)
    }
  }
  return update
}
