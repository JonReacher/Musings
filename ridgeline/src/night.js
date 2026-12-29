import {DataArrayTexture,LinearFilter,Vector3} from 'three'
import {LAMP,STEEL} from './scenery.js'
import {bearing,diff,dist2} from './world.js'
import {porchCage,streetShade,solarFrame,floodGuard} from './high/landmarks.js'
import {europeanTypes} from './europe-types.js'
import {streetSurface} from './theater.js'

// Distances are in metres. The colour ratios are in display space, from
// tungsten and sodium through to the cooler LED work lights at roadblocks.
const lamps={
  window: {radius:5.8,power:4.1,r:1,g:.61,b:.30},
  porch:  {radius:7,  power:8,  r:1,g:.66,b:.35,down:.68},
  lantern:{radius:6,  power:5.8,r:1,g:.62,b:.32},
  candle: {radius:2,  power:.9, r:1,g:.54,b:.19},
  pendant:{radius:8,  power:8.8,r:1,g:.74,b:.46,down:.38},
  strip:  {radius:10, power:18, r:1,g:.97,b:.82,down:.78},
  road:   {radius:13, power:28, r:1,g:.69,b:.34,down:.97},
  flood:  {radius:14, power:31, r:.84,g:.94,b:1},
  sign:   {radius:6,  power:7.2,r:1,g:.85,b:.64,down:.93},
  marker: {radius:1.6,power:.64,r:.29,g:1,b:.68}
}
const layers=5
const roadside=new Set(['cabin','chapel','barn','shed','casa','posada','bodega','iglesia',
  'kiosk','tent','truck','armor','barrier','mast','tank','cargo','sandbags','lampPost',...Object.keys(europeanTypes)])

// Legacy trails use the original eastward offset. On streets follow the
// sidewalk instead, moving the support back from a crossing if necessary.
// The lamp arm points inward and the wires follow the same crossbar ends.
export function utilityPoles({map,world}){
  const streets=map.version>=4&&streetSurface(map)
  const occupied=streets?map.items.filter(o=>o.k==='lampPost'):[]
  const clear=(x,z)=>!world.blocked(x,z,.28)&&!world.roomAt(x,z,.39)
  return map.roads.slice(0,world.terrain.arid?1:4).map(line=>{
    if(!streets)return line.map(p=>({x:p.x+3.46,z:p.z+.4})).filter(p=>clear(p.x,p.z))
    const posts=[]
    for(let i=0;i<line.length;i++){
      const p=line[i],a=line[i-1]??p,b=line[i+1]??p
      const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)
      if(len<.01)continue
      const nx=-dz/len,nz=dx/len
      for(const along of [0,3.46,-3.46,5,-5]){
        const x=p.x+3.46*nx+along*nz,z=p.z+3.46*nz-along*nx
        const d=world.roadDistance(x,z)
        if(d<3.1||d>3.84||!clear(x,z)||world.roomAt(x,z,.96)||
           occupied.some(o=>(o.x-x)**2+(o.z-z)**2<3**2))continue
        const post={x,z,nx,nz}
        if(posts.length&&!clearSpan(world,posts.at(-1),post))post.breakBefore=true
        posts.push(post)
        occupied.push(post)
        break
      }
    }
    return posts
  })
}

// A skipped support can leave a chord across a building at the next
// bend. Check both sagging lines for roof clearance before joining them.
function clearSpan(world,a,b){
  const length=Math.hypot(a.x-b.x,a.z-b.z)
  if(length>52)return false
  const y0=world.height(a.x,a.z),y1=world.height(b.x,b.z)
  const steps=Math.ceil(length*2.5)
  for(let i=0;i<=steps;i++){
    const t=i/steps
    const y=y0+(y1-y0)*t+5.82-.52*Math.sin(t*Math.PI)
    for(const s of [-.56,.56]){
      const x=(a.x+s*a.nx)*(1-t)+(b.x+s*b.nx)*t
      const z=(a.z+s*a.nz)*(1-t)+(b.z+s*b.nz)*t
      if(world.roomAt(x,z,.58)||world.height(x,z)>y-2.5)return false
      const cell=world.cells?.[world.grid.index(x,z)]
      if(cell?.some(o=>o.y+o.h>y-.35&&x>o.left-.35&&x<o.right+.35&&z>o.top-.35&&z<o.bottom+.35))return false
    }
  }
  return true
}

// Clip each wall to a horizontal row once, then to a receiver's X/Z
// segment once. The five heights share the same horizontal intervals.
// Leave the endpoint allowance and all wall tests in double precision.
function rowWalls(boxes,dz,row){
  const w=1/(dz||1e-7)
  let at=0
  for(let i=0;i<boxes.length;i++){
    const a=boxes[i],near=a.z0*w,far=a.z1*w
    const lo=Math.max(.001,Math.min(near,far)),hi=Math.min(1,Math.max(near,far))
    if(lo>=hi)continue
    row[at++]=a.x0;row[at++]=a.x1;row[at++]=lo;row[at++]=hi
    row[at++]=a.y0;row[at++]=a.y1
  }
  return at
}
function intervals(row,n,dx,out){
  const u=1/(dx||1e-7)
  let at=0
  for(let i=0;i<n;i+=6){
    const a=row[i]*u,b=row[i+1]*u
    const lo=Math.max(row[i+2],Math.min(a,b)),hi=Math.min(row[i+3],Math.max(a,b))
    if(lo>=hi)continue
    out[at++]=lo;out[at++]=hi;out[at++]=row[i+4];out[at++]=row[i+5]
  }
  return at
}
function blocked(walls,n,dy,end){
  const v=1/(dy||1e-7)
  for(let i=0;i<n;i+=4){
    const base=walls[i+2]*v,top=walls[i+3]*v
    if(Math.max(walls[i],Math.min(base,top))<Math.min(end,walls[i+1],Math.max(base,top)))return true
  }
  return false
}
function occluders(world,{x,y,z,radius}){
  const out=[]
  for(const s of world.solids){
    if(s.k==='fence'||s.h<.5||s.left>x+radius||s.right<x-radius||s.top>z+radius||s.bottom<z-radius)continue
    const a={x0:s.left-x,x1:s.right-x,y0:s.y-y-.24,y1:s.y+s.h-y,z0:s.top-z,z1:s.bottom-z}
    if(a.x0<=0&&a.x1>=0&&a.z0<=0&&a.z1>=0&&a.y1>=0&&a.y0<=0)continue
    out.push(a)
  }
  return out
}

export class NightLights{
  constructor(items=[]){
    this.lights=[]
    this.sites=items.filter(o=>roadside.has(o.k))
  }
  add(batch,kind,x,y,z,nx=0,nz=0){
    const p=new Vector3(x,y,z).applyMatrix4(batch.location)
    const n=new Vector3(nx,0,nz).transformDirection(batch.location)
    const bulb=kind==='window'?.42:kind==='marker'?.11:.22
    const glare=kind==='window'?34:kind==='flood'?99:68
    this.lights.push({kind,bulb,glare,...lamps[kind],x:p.x,y:p.y,z:p.z,nx:n.x,nz:n.z})
  }
  // Keep every light on a visible fixture. None of the decorative mounts
  // participate in navigation, ballistics, or the map's seeded variations.
  porch(b,y,z){
    const e=b.location.elements
    if(Math.abs(Math.round(e[12]*3+e[14]*7))%3===1)return
    b.use(STEEL).box(0,y+.12,z+.055,.16,.29,.08,0x312e27)
    b.rod(0,y+.19,z+.06,0,y+.19,z+.49,.028,0x342f28)
    b.tube(0,y+.10,z+.49,.19,.14,0x39403b,.26)
    if(b.high)porchCage(b,y,z+.49)
    b.use(LAMP).oval(0,y,z+.49,.093,.094,.093,0xffdea1)
    this.add(b,'porch',0,y,z+.49)
  }
  street(b,p,y,prev,next){
    // Light sharp bends and the stretch serving a settlement or checkpoint.
    // A second line sharing a junction shouldn't get a second lamp.
    const bend=prev&&next&&Math.abs(diff(bearing(prev,p),bearing(p,next)))>50*Math.PI/180
    if(!bend&&!this.sites.some(o=>dist2(o,p)<14**2))return
    const {nx=1,nz=0}=p
    if(this.lights.some(l=>l.kind==='road'&&(l.x-p.x+1.74*nx)**2+(l.z-p.z+1.74*nz)**2<14**2))return
    const x=p.nx==null?p.x:0,z=p.nx==null?p.z:0
    b.use(STEEL).tube(x,y+4.23,z,.122,.42,0x524c3d,1,7)
    b.rod(x,y+4.37,z,x-1.69,y+4.85,z,.043,0x55564a)
    b.rod(x,y+4.04,z,x-1.12,y+4.68,z,.026,0x424436)
    b.rod(x-1.66,y+4.84,z,x-1.77,y+4.73,z,.05,0x535145)
    b.tube(x-1.74,y+4.68,z,.327,.159,0x555349,.46,10)
    if(b.high)streetShade(b,x-1.74,y+4.54,z)
    b.use(LAMP).tube(x-1.74,y+4.553,z,.171,.106,0xffdc99,1.44,10)
    this.add(b,'road',x-1.74,y+4.54,z)
  }
  sign(b){
    // A small solar panel supplies a shielded downlight over the lettering.
    b.use(STEEL).box(0,3.06,0,.095,.37,.09,0x4c504f)
    b.box(0,3.25,-.07,.81,.047,.45,0x1e3542,-.32)
    for(const s of [-1,1])b.rod(0,3.04,0,.46*s,3.04,.49,.026,0x333736)
    b.box(0,3.04,.49,1.43,.11,.207,0x423d35)
    if(b.high)solarFrame(b)
    b.use(LAMP).box(0,2.981,.49,1.36,.036,.155,0xffffd8)
    this.add(b,'sign',0,2.964,.49)
  }
  checkpoint(b){
    const p=new Vector3(1.55,0,0).applyMatrix4(b.location)
    if(this.lights.some(l=>l.kind==='flood'&&(l.x-p.x)**2+(l.z-p.z)**2<18**2))return
    b.use(STEEL).box(1.55,1.12,0,.32,.12,.29,0x41423b)
    b.tube(1.55,2.19,0,.049,2.13,0x494d49,.84)
    b.box(1.55,2.6,0,.13,.16,.14,0x171b18)
    b.box(1.55,3.32,0,.61,.35,.18,0x252926,.69)
    if(b.high)floodGuard(b)
    b.use(LAMP).box(1.55,3.254,.08,.514,.251,.036,0xe2f5ff,.69)
    this.add(b,'flood',1.55,3.24,.1,0,1)
  }
  // One terrain-following, cropped field of incident light shared by both
  // renderers. Static occlusion is baked once, while moving characters and
  // weapons sample the field at their current positions every frame.
  bake(world,step=1.5){
    this.step=step
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
    for(const {x,z,radius:r} of this.lights){
      left=Math.min(left,x-r);top=Math.min(top,z-r)
      right=Math.max(right,x+r);bottom=Math.max(bottom,z+r)
    }
    if(!this.lights.length)left=top=right=bottom=0
    const dx=right-left,dz=bottom-top
    const cell=Math.max(.165,dx/2040,dz/2040,Math.sqrt(dx*dz/1050000))
    const w=Math.ceil(dx/cell)+3,h=Math.ceil(dz/cell)+3,size=w*h
    const x0=left-cell,z0=top-cell,data=new Uint8Array(size*layers*4)
    Object.assign(this,{w,h,x0,z0,cell,data,texels:new Uint32Array(data.buffer)})
    // Reserve alpha zero outside the field. Studio's generated maps allow
    // grades from -50 to +70 m. Preserve the finer step on original maps.
    const floorOrigin=this.floorOrigin=world.terrain?.generated?-54:-48
    const floorUnit=this.floorUnit=world.terrain?.generated?.5:1/3
    for(const l of this.lights){
      const {x,y,z,radius:r,power,nx,nz,down,kind}=l,boxes=occluders(world,l)
      const startX=Math.ceil((x-r-x0)/cell),endX=Math.floor((x+r-x0)/cell)
      const startZ=Math.ceil((z-r-z0)/cell),endZ=Math.floor((z+r-z0)/cell)
      const row=new Float64Array(boxes.length*6),walls=new Float64Array(boxes.length*4)
      for(let j=startZ;j<=endZ;j++){
        const sz=z0+j*cell,dz=sz-z,active=rowWalls(boxes,dz,row)
        for(let i=startX;i<=endX;i++){
          const sx=x0+i*cell,dx=sx-x,d2=dx*dx+dz*dz
          if(d2>=r*r)continue
          const k=4*(j*w+i)
          const floor=data[k+3]||Math.max(1,Math.min(255,Math.round((world.height(sx,sz)-floorOrigin)/floorUnit)))
          data[k+3]=floor
          let count=active?-1:0
          for(let layer=0;layer<layers;layer++){
            const dy=floorOrigin+floor*floorUnit+layer*step-y,d=d2+dy*dy
            if(d>=r*r)continue
            const length=Math.sqrt(d+.001)
            let cone=1
            if(down)cone=1-down+down*Math.max(0,-dy/length)
            else if(kind==='window')cone=.14+.86*Math.max(0,(dx*nx+dz*nz)/length)
            else if(kind==='flood'){
              const aim=((dx*nx+dz*nz)*.77-dy*.638)/length
              cone=.045+.955*Math.min(1,Math.max(0,(aim-.24)*1.46))**2
            }
            const edge=1-d/(r*r),energy=power*cone*edge*edge/(1.35+d)
            const light=128*energy/(1+.32*energy)
            if(light<.5)continue
            if(count<0)count=intervals(row,active,dx,walls)
            if(count&&blocked(walls,count,dy,1-(.14+cell*.44)/length))continue
            const at=k+layer*size*4
            data[at]=Math.min(255,data[at]+light*l.r+.5)
            data[at+1]=Math.min(255,data[at+1]+light*l.g+.5)
            data[at+2]=Math.min(255,data[at+2]+light*l.b+.5)
          }
        }
      }
    }
    const texture=this.texture=new DataArrayTexture(data,w,h,layers)
    texture.minFilter=texture.magFilter=LinearFilter
    texture.needsUpdate=true
  }
}
